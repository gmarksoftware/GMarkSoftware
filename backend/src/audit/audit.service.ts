import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsWhere, ILike, LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { AuditLogEntity } from '../entities';

export interface LogActionParams {
  actorId: string;
  actorEmail?: string | null;
  actorRole?: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: string | null;
  metadata?: Record<string, any> | null;
  ip?: string | null;
}

export interface GetAuditLogsParams {
  page?: number;
  limit?: number;
  action?: string;
  entityType?: string;
  actorEmail?: string;
  search?: string;
  from?: string;
  to?: string;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(
    @InjectRepository(AuditLogEntity)
    private readonly auditRepo: Repository<AuditLogEntity>,
  ) {}

  /**
   * Record an administrative mutation action.
   * Fails gracefully without breaking the primary request.
   */
  async logAction(params: LogActionParams): Promise<AuditLogEntity | null> {
    try {
      const log = this.auditRepo.create({
        actorId: String(params.actorId || 'system'),
        actorEmail: params.actorEmail ? String(params.actorEmail).toLowerCase().trim() : null,
        actorRole: params.actorRole || 'admin',
        action: params.action.toUpperCase(),
        entityType: params.entityType.toUpperCase(),
        entityId: params.entityId ? String(params.entityId) : null,
        details: params.details || null,
        metadata: params.metadata || {},
        ip: params.ip || null,
      });
      return await this.auditRepo.save(log);
    } catch (err: any) {
      this.logger.error(`Failed to record audit log: ${err.message}`, err.stack);
      return null;
    }
  }

  /**
   * Retrieve paginated and filtered audit logs (for Super Admins).
   */
  async getAuditLogs(query: GetAuditLogsParams) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 25));
    const skip = (page - 1) * limit;

    const qb = this.auditRepo.createQueryBuilder('log');

    if (query.action && query.action.trim() && query.action !== 'all') {
      qb.andWhere('log.action = :action', { action: query.action.trim().toUpperCase() });
    }

    if (query.entityType && query.entityType.trim() && query.entityType !== 'all') {
      qb.andWhere('log.entityType = :entityType', { entityType: query.entityType.trim().toUpperCase() });
    }

    if (query.actorEmail && query.actorEmail.trim()) {
      qb.andWhere('LOWER(log.actorEmail) LIKE :actorEmail', {
        actorEmail: `%${query.actorEmail.trim().toLowerCase()}%`,
      });
    }

    if (query.search && query.search.trim()) {
      const s = `%${query.search.trim()}%`;
      qb.andWhere(
        '(log.details ILIKE :s OR log.action ILIKE :s OR log.entityType ILIKE :s OR log.actorEmail ILIKE :s OR log.entityId ILIKE :s)',
        { s },
      );
    }

    if (query.from && query.from.trim()) {
      const fromDate = new Date(query.from);
      if (!isNaN(fromDate.getTime())) {
        qb.andWhere('log.createdAt >= :fromDate', { fromDate });
      }
    }

    if (query.to && query.to.trim()) {
      const toDate = new Date(query.to);
      if (!isNaN(toDate.getTime())) {
        // Set to end of day if just date passed
        if (query.to.length <= 10) {
          toDate.setHours(23, 59, 59, 999);
        }
        qb.andWhere('log.createdAt <= :toDate', { toDate });
      }
    }

    qb.orderBy('log.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [logs, total] = await qb.getManyAndCount();

    return {
      logs,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  }
}
