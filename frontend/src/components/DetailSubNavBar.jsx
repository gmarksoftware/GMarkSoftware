import React from 'react';
import {
  Layers,
  Scale,
  Receipt,
  ShoppingCart,
  Package,
  BarChart3,
  Sparkles,
  Wrench,
  Activity,
  Clock,
  FileCheck,
  TrendingDown,
  Zap,
  Gauge,
  Droplets,
  Flame,
  RefreshCw,
  QrCode,
  Truck,
  Users,
  Route,
  MapPin,
  ShieldCheck,
  Navigation,
  ShoppingBag,
  Sprout,
  Wallet,
  Radio,
  Bell,
  Database,
  Lock,
  Globe,
  Cpu
} from 'lucide-react';
import { getModuleById, getModulesByCategory } from '../data/modulesRegistry';

const MODULE_ICONS = {
  // Core ERP & Finance
  'erp-core': Layers,
  'double-entry-accounting': Scale,
  'gst-eway-invoicing': Receipt,
  'sales-purchase-orders': ShoppingCart,
  'multi-warehouse-inventory': Package,
  'branch-ledger-cashflow': BarChart3,
  // 4M & Industrial CMMS Suite
  'cmms-suite': Wrench,
  'cmms': Wrench,
  'machine-health-mtbf': Activity,
  'preventive-maintenance': Clock,
  'digital-sops-checklists': FileCheck,
  'spare-parts-inventory': Package,
  'downtime-reduction-engine': TrendingDown,
  // Industrial IoT & G-Nova
  'g-nova-iot-dashboard': Gauge,
  'sub-second-telemetry': Zap,
  'terrace-booster-automation': Droplets,
  'fire-hydrant-safety': Flame,
  'stp-water-automation': RefreshCw,
  'ai-vibration-diagnostics': Activity,
  // Supply Chain & Logistics
  'transporter-middle-mile': Truck,
  'shg-rural-delivery': Users,
  'qr-barcode-scan-ingest': QrCode,
  'cluster-batch-routing': Route,
  'village-node-ingestion': MapPin,
  'doorstep-buyer-otp-handover': ShieldCheck,
  // Field Force & Telemetry
  'g-track-field-operations': MapPin,
  'live-gps-telemetry-trails': Route,
  'geofenced-mobile-attendance': Clock,
  'geo-punch-attendance': Clock,
  'beat-route-planning': Navigation,
  'dynamic-beat-planning': Navigation,
  'on-field-order-booking': ShoppingBag,
  'client-visit-verification': ShieldCheck,
  // Agri-Commerce & Rural
  'gram-unnati-marketplace': Sprout,
  'farmer-fpo-producer-app': Users,
  'b2b-bulk-buyer-platform': ShoppingBag,
  'digital-mandi-price-discovery': BarChart3,
  'master-product-catalog': Package,
  't1-direct-bank-payouts': Wallet,
  // Task Management (Synkro)
  'synkroboard-workspace': Layers,
  'interactive-kanban-sprints': Activity,
  'raci-governance-matrix': ShieldCheck,
  'gantt-timelines-calendar': Clock,
  'absence-leave-scheduling': Users,
  'role-based-dashboards': BarChart3,
  // Platform & Edge Cloud
  'real-time-websocket-bus': Radio,
  'multichannel-alert-engine': Bell,
  'timescaledb-timeseries': Database,
  'digital-document-vault': Lock,
  'enterprise-rest-webhook-apis': Globe,
  'edge-microservice-gateways': Cpu,
  // Technology — Core Stack & Cloud Platform
  'tech-react-vite': Zap,
  'tech-nestjs-backend': Layers,
  'tech-postgresql-timescaledb': Database,
  'tech-redis-streaming': Activity,
  'tech-prisma-multitenancy': ShieldCheck,
};

export default function DetailSubNavBar({ app, onSelectApp, onNavigate }) {
  const registeredModule = getModuleById(app?.id) || getModuleById(app?.name);
  const activeModule = registeredModule || app;

  const origin = activeModule?.navigationOrigin || (activeModule?.id?.startsWith('tech-') || activeModule?.categorySlug?.includes('tech') ? 'technology' : 'solutions');

  const categorySlug = activeModule?.categorySlug || (
    activeModule?.id?.includes('erp') || ['double-entry-accounting', 'gst-eway-invoicing', 'sales-purchase-orders', 'multi-warehouse-inventory', 'branch-ledger-cashflow', 'erp-core', 'erp'].includes(activeModule?.id)
      ? 'core-erp-finance'
      : (activeModule?.id?.includes('gram') || activeModule?.id?.includes('unnati') || activeModule?.name?.toLowerCase().includes('gram')
        ? 'agri-commerce-rural'
        : (activeModule?.id?.includes('synkro') || activeModule?.id?.includes('task') || activeModule?.name?.toLowerCase().includes('synkro') || activeModule?.name?.toLowerCase().includes('task')
          ? 'task-management-synkro'
          : (activeModule?.id?.includes('cmms') || activeModule?.id?.includes('machine-health') || activeModule?.id?.includes('mtbf') || activeModule?.id?.includes('preventive') || activeModule?.id === 'pm' || activeModule?.id?.includes('sop') || activeModule?.id?.includes('checklist') || activeModule?.id?.includes('spare') || activeModule?.id?.includes('parts') || activeModule?.id?.includes('downtime') || activeModule?.id?.includes('iot') || activeModule?.id?.includes('g-nova') ? '4m-operations-cmms' : (activeModule?.id?.includes('track') || activeModule?.name?.toLowerCase().includes('track') ? 'field-force-telemetry' : null))))
  );

  const siblingModules = categorySlug ? getModulesByCategory(categorySlug) : [];
  const hasSiblings = siblingModules && siblingModules.length > 1;

  if (!hasSiblings) {
    return null;
  }

  const handleModuleSelect = (mod) => {
    if (onSelectApp) {
      onSelectApp({ ...mod, navigationOrigin: origin });
    } else if (onNavigate) {
      onNavigate(`app/${mod.id}`);
    }
  };

  const categoryLabel = activeModule?.category || siblingModules[0]?.category || 'INDUSTRIAL & IOT SUITE';

  return (
    <div
      className="sticky-subnav-ribbon sticky top-[54px] sm:top-[58px] lg:top-[64px] z-40 w-full max-w-full overflow-x-clip bg-slate-50/80 backdrop-blur-md border-b border-slate-200/70 py-2.5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 pr-3 mr-1 border-r border-slate-200 shrink-0">
            {categoryLabel}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {siblingModules.map((mod) => {
              const isActive = mod.id === activeModule?.id ||
                (activeModule?.id === 'erp' && mod.id === 'erp-core') ||
                (activeModule?.id === 'cmms' && mod.id === 'cmms-suite') ||
                (activeModule?.name?.toLowerCase().includes('cmms') && mod.id === 'cmms-suite') ||
                (activeModule?.id === 'machine-health' && mod.id === 'machine-health-mtbf') ||
                (activeModule?.name?.toLowerCase().includes('machine health') && mod.id === 'machine-health-mtbf') ||
                ((activeModule?.id === 'pm' || activeModule?.name?.toLowerCase().includes('preventive')) && mod.id === 'preventive-maintenance') ||
                ((activeModule?.id?.includes('sop') || activeModule?.name?.toLowerCase().includes('sop') || activeModule?.name?.toLowerCase().includes('checklist')) && mod.id === 'digital-sops-checklists') ||
                ((activeModule?.id?.includes('spare') || activeModule?.name?.toLowerCase().includes('spare') || activeModule?.name?.toLowerCase().includes('parts')) && mod.id === 'spare-parts-inventory') ||
                ((activeModule?.id?.includes('downtime') || activeModule?.name?.toLowerCase().includes('downtime')) && mod.id === 'downtime-reduction-engine') ||
                ((activeModule?.id?.includes('50hz') || activeModule?.id?.includes('sub-second') || activeModule?.name?.toLowerCase().includes('50hz')) && mod.id === 'sub-second-telemetry') ||
                ((activeModule?.id?.includes('booster') || activeModule?.name?.toLowerCase().includes('booster')) && mod.id === 'terrace-booster-automation') ||
                ((activeModule?.id?.includes('stp') || activeModule?.name?.toLowerCase().includes('stp')) && mod.id === 'stp-water-automation') ||
                ((activeModule?.id?.includes('vibration') || activeModule?.name?.toLowerCase().includes('vibration')) && mod.id === 'ai-vibration-diagnostics') ||
                ((activeModule?.id?.includes('scan') || activeModule?.id?.includes('barcode') || activeModule?.name?.toLowerCase().includes('scan') || activeModule?.name?.toLowerCase().includes('barcode')) && mod.id === 'qr-barcode-scan-ingest') ||
                ((activeModule?.id?.includes('transporter') || activeModule?.name?.toLowerCase().includes('transporter')) && mod.id === 'transporter-middle-mile') ||
                ((activeModule?.id?.includes('shg') || activeModule?.name?.toLowerCase().includes('shg') || activeModule?.id?.includes('gkart')) && mod.id === 'shg-rural-delivery') ||
                ((activeModule?.id?.includes('cluster') || activeModule?.id?.includes('routing') || activeModule?.name?.toLowerCase().includes('cluster') || activeModule?.name?.toLowerCase().includes('routing')) && mod.id === 'cluster-batch-routing') ||
                ((activeModule?.id?.includes('village') || activeModule?.name?.toLowerCase().includes('village') || (activeModule?.id?.includes('node') && !activeModule?.id?.includes('g-nova'))) && mod.id === 'village-node-ingestion') ||
                ((activeModule?.id?.includes('doorstep') || activeModule?.name?.toLowerCase().includes('doorstep') || activeModule?.id?.includes('otp') || activeModule?.name?.toLowerCase().includes('otp')) && mod.id === 'doorstep-buyer-otp-handover') ||
                ((activeModule?.id?.includes('live-gps') || activeModule?.name?.toLowerCase().includes('live gps')) && mod.id === 'live-gps-telemetry-trails') ||
                ((activeModule?.id?.includes('geofenced') || activeModule?.id?.includes('geo-punch') || activeModule?.name?.toLowerCase().includes('geo-fenced') || activeModule?.name?.toLowerCase().includes('mobile attendance')) && mod.id === 'geofenced-mobile-attendance') ||
                ((activeModule?.id?.includes('beat-route') || activeModule?.id?.includes('beat-planning') || activeModule?.name?.toLowerCase().includes('beat & route')) && mod.id === 'beat-route-planning') ||
                ((activeModule?.id?.includes('order-booking') || activeModule?.name?.toLowerCase().includes('order booking') || activeModule?.name?.toLowerCase().includes('on-field')) && mod.id === 'on-field-order-booking') ||
                ((activeModule?.id?.includes('client-visit') || activeModule?.name?.toLowerCase().includes('client visit') || activeModule?.name?.toLowerCase().includes('visit verification')) && mod.id === 'client-visit-verification') ||
                ((activeModule?.id?.includes('gram-unnati') || activeModule?.id === 'gramunnati' || activeModule?.name?.toLowerCase().includes('gramunnati')) && mod.id === 'gram-unnati-marketplace') ||
                ((activeModule?.id?.includes('bulk-buyer') || activeModule?.name?.toLowerCase().includes('bulk buyer')) && mod.id === 'b2b-bulk-buyer-platform') ||
                ((activeModule?.id?.includes('mandi-price') || activeModule?.name?.toLowerCase().includes('mandi price') || activeModule?.name?.toLowerCase().includes('price discovery')) && mod.id === 'digital-mandi-price-discovery') ||
                ((activeModule?.id?.includes('product-catalog') || activeModule?.name?.toLowerCase().includes('master product') || activeModule?.name?.toLowerCase().includes('product catalog')) && mod.id === 'master-product-catalog') ||
                ((activeModule?.id?.includes('direct-bank-payout') || activeModule?.name?.toLowerCase().includes('bank payout') || activeModule?.name?.toLowerCase().includes('t+1')) && mod.id === 't1-direct-bank-payouts') ||
                ((activeModule?.id === 'task-management' || activeModule?.id === 'synkroboard' || activeModule?.id === 'synkro' || activeModule?.id === 'synkroboard-workspace') && mod.id === 'synkroboard-workspace') ||
                ((activeModule?.id?.includes('kanban') || activeModule?.name?.toLowerCase().includes('kanban')) && mod.id === 'interactive-kanban-sprints') ||
                ((activeModule?.id?.includes('raci') || activeModule?.name?.toLowerCase().includes('raci') || activeModule?.name?.toLowerCase().includes('role & approval')) && mod.id === 'raci-governance-matrix') ||
                ((activeModule?.id?.includes('gantt') || activeModule?.name?.toLowerCase().includes('gantt') || activeModule?.name?.toLowerCase().includes('timelines & calendar')) && mod.id === 'gantt-timelines-calendar') ||
                ((activeModule?.id?.includes('absence-leave') || activeModule?.name?.toLowerCase().includes('absence') || activeModule?.name?.toLowerCase().includes('leave scheduling')) && mod.id === 'absence-leave-scheduling') ||
                ((activeModule?.id?.includes('role-based') || activeModule?.name?.toLowerCase().includes('role-based dashboard') || activeModule?.name?.toLowerCase().includes('role-based')) && mod.id === 'role-based-dashboards') ||
                ((activeModule?.id?.includes('websocket') || activeModule?.name?.toLowerCase().includes('websocket') || activeModule?.name?.toLowerCase().includes('real-time live data sync')) && mod.id === 'real-time-websocket-bus') ||
                ((activeModule?.id?.includes('multichannel') || activeModule?.id?.includes('alert-engine') || activeModule?.name?.toLowerCase().includes('multi-channel alert') || activeModule?.name?.toLowerCase().includes('alert engine')) && mod.id === 'multichannel-alert-engine') ||
                ((activeModule?.id?.includes('timescaledb') || activeModule?.name?.toLowerCase().includes('timescaledb') || activeModule?.name?.toLowerCase().includes('high-speed historical logs')) && mod.id === 'timescaledb-timeseries') ||
                ((activeModule?.id?.includes('document-vault') || activeModule?.name?.toLowerCase().includes('document vault')) && mod.id === 'digital-document-vault') ||
                ((activeModule?.id?.includes('edge-microservice') || activeModule?.name?.toLowerCase().includes('edge microservice') || activeModule?.name?.toLowerCase().includes('cloud & edge gateways')) && mod.id === 'edge-microservice-gateways') ||
                ((activeModule?.id === 'tech-react-vite' || activeModule?.name?.toLowerCase().includes('react 18 & vite') || activeModule?.name?.toLowerCase().includes('modern fast web interface')) && mod.id === 'tech-react-vite') ||
                ((activeModule?.id === 'tech-redis-streaming' || activeModule?.name?.toLowerCase().includes('redis event') || activeModule?.name?.toLowerCase().includes('high-speed live cache')) && mod.id === 'tech-redis-streaming') ||
                ((activeModule?.id === 'tech-prisma-multitenancy' || activeModule?.name?.toLowerCase().includes('prisma orm') || activeModule?.name?.toLowerCase().includes('isolated multi-company data security')) && mod.id === 'tech-prisma-multitenancy') ||
                ((activeModule?.id === 'tech-mqtt-broker' || activeModule?.name?.toLowerCase().includes('mqtt telemetry')) && mod.id === 'tech-mqtt-broker') ||
                ((activeModule?.id === 'tech-modbus-fieldbus' || activeModule?.name?.toLowerCase().includes('modbus')) && mod.id === 'tech-modbus-fieldbus') ||
                ((activeModule?.id === 'tech-aipcu-hardware' || activeModule?.name?.toLowerCase().includes('aipcu')) && mod.id === 'tech-aipcu-hardware') ||
                ((activeModule?.id === 'tech-gps-telemetry' || activeModule?.name?.toLowerCase().includes('gps telemetry') || activeModule?.name?.toLowerCase().includes('geo-fencing')) && mod.id === 'tech-gps-telemetry') ||
                ((activeModule?.id === 'tech-4m-asset-framework' || activeModule?.name?.toLowerCase().includes('4m asset governance')) && mod.id === 'tech-4m-asset-framework') ||
                ((activeModule?.id === 'tech-restful-webhooks' || activeModule?.name?.toLowerCase().includes('webhook webbus') || activeModule?.name?.toLowerCase().includes('restful apis & webhook')) && mod.id === 'tech-restful-webhooks') ||
                ((activeModule?.id === 'g-track' || activeModule?.id === 'gtrack' || activeModule?.id === 'tracking' || activeModule?.id === 'g-track-field-operations') && mod.id === 'g-track-field-operations');
              const Icon = MODULE_ICONS[mod.id] || Sparkles;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleModuleSelect(mod)}
                  className={`group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${isActive
                    ? 'bg-[#E11D48] text-white font-semibold border border-[#E11D48] shadow-sm shadow-rose-600/20'
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:border-rose-200 hover:bg-rose-50/50 hover:text-[#E11D48]'
                    }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#E11D48]'
                    }`} />
                  <span>{mod.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
