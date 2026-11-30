import React from 'react';
import {
  Layers,
  Wallet,
  Receipt,
  ShoppingCart,
  Package,
  BarChart3,
  ChevronRight
} from 'lucide-react';
import { ERP_MODULES } from '../ApplicationsGridSection';

export default function ErpModuleNavRibbon({ currentModuleId, onSelectApp }) {
  const iconMap = {
    'erp-core': Layers,
    'double-entry-accounting': Wallet,
    'gst-eway-invoicing': Receipt,
    'sales-purchase-orders': ShoppingCart,
    'multi-warehouse-inventory': Package,
    'branch-ledger-cashflow': BarChart3
  };

  const handleModuleClick = (mod) => {
    if (onSelectApp) {
      onSelectApp({ ...mod, navigationOrigin: 'solutions' });
    } else {
      window.history.pushState({ page: 'app-detail', appId: mod.id, navigationOrigin: 'solutions' }, '', `/app/${mod.id}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-slate-50/80 backdrop-blur-md border-b border-slate-200/90 py-2.5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 pr-3 mr-1 border-r border-slate-200 shrink-0">
            Core ERP &amp; Finance
          </span>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {ERP_MODULES.map((mod) => {
              const isActive = currentModuleId === mod.id || (currentModuleId === 'erp' && mod.id === 'erp-core');
              const IconComp = iconMap[mod.id] || Layers;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleModuleClick(mod)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${isActive
                      ? 'bg-[#E11D48] text-white font-semibold border border-[#E11D48] shadow-sm shadow-rose-600/20'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:border-rose-200 hover:bg-rose-50/50 hover:text-[#E11D48]'
                    }`}
                  title={mod.name}
                >
                  <IconComp size={13} className={isActive ? 'text-white' : 'text-slate-400'} />
                  <span>{mod.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white/70" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
