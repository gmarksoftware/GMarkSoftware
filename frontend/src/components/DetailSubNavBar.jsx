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
  ShoppingBag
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
  'geo-punch-attendance': Clock,
  'client-visit-verification': ShieldCheck,
  'on-field-order-booking': ShoppingBag,
  'dynamic-beat-planning': Navigation,
};

export default function DetailSubNavBar({ app, onSelectApp, onNavigate }) {
  const registeredModule = getModuleById(app?.id) || getModuleById(app?.name);
  const activeModule = registeredModule || app;

  const origin = activeModule?.navigationOrigin || (activeModule?.id?.startsWith('tech-') || activeModule?.categorySlug?.includes('tech') ? 'technology' : 'solutions');

  const categorySlug = activeModule?.categorySlug || (
    activeModule?.id?.includes('erp') || ['double-entry-accounting', 'gst-eway-invoicing', 'sales-purchase-orders', 'multi-warehouse-inventory', 'branch-ledger-cashflow', 'erp-core', 'erp'].includes(activeModule?.id)
      ? 'core-erp-finance'
      : (activeModule?.id?.includes('cmms') || activeModule?.id?.includes('machine-health') || activeModule?.id?.includes('mtbf') || activeModule?.id?.includes('preventive') || activeModule?.id === 'pm' || activeModule?.id?.includes('sop') || activeModule?.id?.includes('checklist') || activeModule?.id?.includes('spare') || activeModule?.id?.includes('parts') || activeModule?.id?.includes('downtime') || activeModule?.id?.includes('iot') || activeModule?.id?.includes('g-nova') ? '4m-operations-cmms' : (activeModule?.id?.includes('track') || activeModule?.name?.toLowerCase().includes('track') ? 'field-force-telemetry' : null))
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
      className="sticky-subnav-ribbon sticky top-[54px] sm:top-[58px] lg:top-[64px] z-40 w-full bg-slate-50/80 backdrop-blur-md border-b border-slate-200/70 py-2.5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 pr-3 mr-1 border-r border-slate-200 shrink-0">
            {categoryLabel}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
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
                ((activeModule?.id?.includes('track') || activeModule?.name?.toLowerCase().includes('track')) && mod.id === 'g-track-field-operations');
              const Icon = MODULE_ICONS[mod.id] || Sparkles;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleModuleSelect(mod)}
                  className={`group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${isActive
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
