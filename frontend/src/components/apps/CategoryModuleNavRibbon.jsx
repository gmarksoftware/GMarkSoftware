import React from 'react';
import { getModulesByCategory } from '../../data/modulesRegistry';

export default function CategoryModuleNavRibbon({ currentModule, onSelectApp }) {
  if (!currentModule || !currentModule.categorySlug) return null;

  const siblingModules = getModulesByCategory(currentModule.categorySlug);
  if (!siblingModules || siblingModules.length <= 1) return null;

  return (
    <div
      className="sticky-subnav-ribbon sticky top-[54px] sm:top-[58px] lg:top-[64px] z-35 w-full bg-slate-50/80 backdrop-blur-md border-b border-slate-200/90 py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 pr-3 mr-1 border-r border-slate-200 shrink-0">
            {currentModule.category}
          </span>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {siblingModules.map((mod) => {
              const isActive = mod.id === currentModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectApp && onSelectApp(mod)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${isActive
                      ? 'bg-[#E11D48] text-white font-semibold border border-[#E11D48] shadow-sm shadow-rose-600/20'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:border-rose-200 hover:bg-rose-50/50 hover:text-[#E11D48]'
                    }`}
                >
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
