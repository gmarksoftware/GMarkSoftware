import React, { useState, useEffect, useMemo } from 'react';
import Icon from '../../components/Icon.jsx';
import { exportToCsv } from './LmsReportsPanel.jsx';

function formatDateTime(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

function getActionBadge(action) {
  const act = (action || '').toUpperCase();
  if (act.includes('DELETE') || act.includes('REMOVE')) {
    return 'bg-red-50 text-red-700 border-red-200';
  }
  if (act.includes('CREATE') || act.includes('ADD')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (act.includes('GRADE') || act.includes('REVIEW')) {
    return 'bg-purple-50 text-purple-700 border-purple-200';
  }
  if (act.includes('SETTINGS')) {
    return 'bg-amber-50 text-amber-700 border-amber-200';
  }
  if (act.includes('ASSIGN')) {
    return 'bg-indigo-50 text-indigo-700 border-indigo-200';
  }
  return 'bg-blue-50 text-blue-700 border-blue-200';
}

export default function AuditLogsPanel({ api }) {
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(25);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // Filters
  const [actionFilter, setActionFilter] = useState('all');
  const [entityFilter, setEntityFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Expanded Row for Metadata Inspection
  const [expandedLogId, setExpandedLogId] = useState(null);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      if (api.getAuditLogs) {
        const res = await api.getAuditLogs({
          page,
          limit,
          action: actionFilter !== 'all' ? actionFilter : undefined,
          entityType: entityFilter !== 'all' ? entityFilter : undefined,
          search: search.trim() || undefined,
          from: dateFrom || undefined,
          to: dateTo || undefined,
        });

        if (res && Array.isArray(res.logs)) {
          setLogs(res.logs);
          setTotal(res.total || res.logs.length);
          setTotalPages(res.totalPages || Math.ceil((res.total || 1) / limit) || 1);
        } else if (Array.isArray(res)) {
          setLogs(res);
          setTotal(res.length);
          setTotalPages(Math.ceil(res.length / limit) || 1);
        } else {
          setLogs([]);
          setTotal(0);
          setTotalPages(1);
        }
      }
    } catch (err) {
      console.error('Failed to load audit logs:', err);
      setLogs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, actionFilter, entityFilter, dateFrom, dateTo]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchLogs();
  };

  const handleExportCsv = async () => {
    setExporting(true);
    try {
      // Fetch up to 1000 matching logs for full export
      const res = await api.getAuditLogs({
        page: 1,
        limit: 1000,
        action: actionFilter !== 'all' ? actionFilter : undefined,
        entityType: entityFilter !== 'all' ? entityFilter : undefined,
        search: search.trim() || undefined,
        from: dateFrom || undefined,
        to: dateTo || undefined,
      });

      const list = res?.logs || res || [];
      if (!list.length) {
        alert('No audit logs available for export.');
        return;
      }

      const rows = list.map((item) => ({
        'Timestamp': formatDateTime(item.createdAt),
        'Actor Email': item.actorEmail || 'System',
        'Actor Role': item.actorRole || 'admin',
        'Action': item.action,
        'Entity Type': item.entityType,
        'Entity ID': item.entityId || '—',
        'Details': item.details || '—',
        'IP Address': item.ip || '—',
        'Metadata': JSON.stringify(item.metadata || {}),
      }));

      const now = new Date().toISOString().split('T')[0];
      exportToCsv(`gmark_subadmin_audit_trail_${now}.csv`, rows);
    } catch (err) {
      console.error('Audit export error:', err);
      alert('Failed to export audit logs.');
    } finally {
      setExporting(false);
    }
  };

  const toggleExpand = (id) => {
    setExpandedLogId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ── HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-soft-card">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center font-bold shadow-2xs">
            <Icon name="history" className="text-2xl" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Sub-Admin Audit Trail
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-50 text-amber-800 border border-amber-200 uppercase tracking-wide">
                Super Admin Only
              </span>
            </div>
            <p className="text-[#475569] text-xs sm:text-sm mt-0.5">
              Comprehensive immutable record of administrative actions, course modifications, assignment reviews, and settings changes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={fetchLogs}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-[#0F172A] text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Icon name="sync" className={loading ? 'animate-spin text-sm' : 'text-sm'} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={exporting}
            className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
          >
            <Icon name={exporting ? 'sync' : 'download'} className={exporting ? 'animate-spin text-sm' : 'text-sm'} />
            <span>{exporting ? 'Exporting...' : 'Export Audit CSV'}</span>
          </button>
        </div>
      </div>

      {/* ── FILTER TOOLBAR ── */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-soft-card space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap flex-1">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[220px]">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search actor email, details, entity ID..."
                className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 rounded-xl focus:border-blue-400 outline-hidden bg-slate-50/50"
              />
              <Icon name="search" className="absolute left-2.5 top-2.5 text-[#475569] text-xs" />
            </div>

            {/* Action Filter */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569]">Action:</label>
              <select
                value={actionFilter}
                onChange={(e) => {
                  setActionFilter(e.target.value);
                  setPage(1);
                }}
                className="text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden"
              >
                <option value="all">All Actions</option>
                <option value="COURSE_CREATE">Course Create</option>
                <option value="COURSE_UPDATE">Course Update</option>
                <option value="COURSE_DELETE">Course Delete</option>
                <option value="TASK_SUBMISSION_GRADE">Task / Assignment Grade</option>
                <option value="SUB_ADMIN_CREATE">Sub-Admin Create</option>
                <option value="SUB_ADMIN_UPDATE">Sub-Admin Update</option>
                <option value="SUB_ADMIN_STATUS_UPDATE">Sub-Admin Status Change</option>
                <option value="SUB_ADMIN_DELETE">Sub-Admin Delete</option>
                <option value="SUB_ADMIN_ASSIGN_VIDEOS">Content Reassignment</option>
                <option value="SITE_SETTINGS_UPDATE">Site Settings Update</option>
                <option value="USER_ROLE_UPDATE">User Role Update</option>
              </select>
            </div>

            {/* Entity Filter */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569]">Entity:</label>
              <select
                value={entityFilter}
                onChange={(e) => {
                  setEntityFilter(e.target.value);
                  setPage(1);
                }}
                className="text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden"
              >
                <option value="all">All Entities</option>
                <option value="COURSE">Course</option>
                <option value="SUBMISSION">Submission</option>
                <option value="SUB_ADMIN">Sub-Admin</option>
                <option value="SETTINGS">Site Settings</option>
                <option value="USER">User</option>
                <option value="TASK">Task</option>
              </select>
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569]">From:</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
                className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569]">To:</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
                className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden"
              />
            </div>

            {(dateFrom || dateTo || actionFilter !== 'all' || entityFilter !== 'all' || search) && (
              <button
                type="button"
                onClick={() => {
                  setDateFrom('');
                  setDateTo('');
                  setActionFilter('all');
                  setEntityFilter('all');
                  setSearch('');
                  setPage(1);
                }}
                className="text-xs text-red-600 font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <Icon name="close" className="text-xs" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-bold transition cursor-pointer self-start lg:self-auto"
          >
            Apply Search
          </button>
        </form>

        {/* ── AUDIT LOGS TABLE ── */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-16 text-center text-[#475569]">
              <Icon name="sync" className="animate-spin text-3xl mx-auto mb-2 text-[#2563EB]" />
              <p className="text-xs font-semibold">Loading audit trail entries from database...</p>
            </div>
          ) : logs.length === 0 ? (
            <div className="p-16 text-center text-[#475569] bg-slate-50/50 rounded-2xl border border-slate-100">
              <Icon name="history_toggle_off" className="text-4xl mx-auto mb-2 text-slate-400" />
              <h3 className="text-sm font-extrabold text-[#0F172A]">No Audit Logs Found</h3>
              <p className="text-xs text-[#475569] mt-0.5">
                No administrative mutations match your search and filter parameters.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[#0F172A] font-extrabold border-b border-slate-200">
                <tr>
                  <th className="p-3 whitespace-nowrap">Timestamp</th>
                  <th className="p-3">Actor</th>
                  <th className="p-3">Action</th>
                  <th className="p-3">Target Entity</th>
                  <th className="p-3">Details</th>
                  <th className="p-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {logs.map((log) => {
                  const isExpanded = expandedLogId === log.id;
                  const hasMeta = log.metadata && Object.keys(log.metadata).length > 0;

                  return (
                    <React.Fragment key={log.id}>
                      <tr className="hover:bg-slate-50/70 transition">
                        <td className="p-3 whitespace-nowrap text-[#475569] font-medium font-mono text-[11px]">
                          {formatDateTime(log.createdAt)}
                        </td>
                        <td className="p-3">
                          <div className="font-extrabold text-[#0F172A]">{log.actorEmail || 'System'}</div>
                          <div className="flex items-center gap-1 mt-0.5">
                            <span
                              className={`px-1.5 py-0.2 rounded text-[9px] font-black uppercase ${
                                log.actorRole === 'super_admin'
                                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                  : 'bg-blue-50 text-blue-800 border border-blue-200'
                              }`}
                            >
                              {log.actorRole === 'super_admin' ? 'Super Admin' : 'Sub-Admin'}
                            </span>
                            {log.ip && <span className="text-[10px] text-slate-400">({log.ip})</span>}
                          </div>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${getActionBadge(
                              log.action,
                            )}`}
                          >
                            {log.action}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-[#0F172A]">{log.entityType}</div>
                          {log.entityId && (
                            <div className="text-[10px] text-slate-500 font-mono truncate max-w-[120px]" title={log.entityId}>
                              ID: {log.entityId.slice(0, 12)}...
                            </div>
                          )}
                        </td>
                        <td className="p-3 max-w-sm truncate text-[#0F172A]" title={log.details || ''}>
                          {log.details || '—'}
                        </td>
                        <td className="p-3 text-right">
                          {hasMeta ? (
                            <button
                              type="button"
                              onClick={() => toggleExpand(log.id)}
                              className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-[#0F172A] font-bold text-[11px] transition inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                            >
                              <span>{isExpanded ? 'Hide' : 'Inspect'}</span>
                              <Icon name={isExpanded ? 'expand_less' : 'expand_more'} className="text-xs" />
                            </button>
                          ) : (
                            <span className="text-slate-400 text-[11px]">—</span>
                          )}
                        </td>
                      </tr>

                      {/* Expandable JSON Metadata Inspector */}
                      {isExpanded && (
                        <tr className="bg-slate-50/90 border-b border-slate-200">
                          <td colSpan={6} className="p-4">
                            <div className="bg-[#0F172A] text-emerald-400 rounded-xl p-4 font-mono text-[11px] overflow-x-auto shadow-inner">
                              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-2 border-b border-slate-800 pb-1">
                                Event Payload & Action Metadata (Audit ID: {log.id})
                              </div>
                              <pre>{JSON.stringify(log.metadata, null, 2)}</pre>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* ── PAGINATION CONTROLS ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <div className="text-xs text-[#475569]">
            Showing <span className="font-bold text-[#0F172A]">{logs.length}</span> of{' '}
            <span className="font-bold text-[#0F172A]">{total}</span> recorded actions (Page {page} of {totalPages})
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-[#0F172A] transition disabled:opacity-40 cursor-pointer shadow-2xs"
            >
              Previous
            </button>

            <span className="px-3 py-1.5 text-xs font-bold text-[#0F172A] bg-slate-50 rounded-xl border border-slate-200">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-[#0F172A] transition disabled:opacity-40 cursor-pointer shadow-2xs"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
