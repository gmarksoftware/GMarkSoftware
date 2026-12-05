import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Kanban, Layers, Zap } from 'lucide-react';
import { SOLUTION_CATEGORIES_DATA } from '../data/solutionsCategories';

export default function SolutionCategoryPage({ categorySlug }) {
  const category =
    SOLUTION_CATEGORIES_DATA[categorySlug] ||
    SOLUTION_CATEGORIES_DATA['core-erp-finance'];

  const [activeModuleId, setActiveModuleId] = useState(category.modules[0].id);

  useEffect(() => {
    setActiveModuleId(category.modules[0].id);
  }, [category]);

  const activeIndex = category.modules.findIndex((m) => m.id === activeModuleId);
  const activeModule = category.modules[activeIndex] || category.modules[0];
  const ActiveIcon = activeModule.icon;

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % category.modules.length;
      setActiveModuleId(category.modules[next].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + category.modules.length) % category.modules.length;
      setActiveModuleId(category.modules[prev].id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* ===================================================================== */}
      {/* 1. HERO SECTION */}
      {/* ===================================================================== */}
      <section className="relative bg-white border-b border-slate-200/80 pt-12 sm:pt-16 lg:pt-20 pb-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 mt-0 pt-0">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-[#E11D48] text-xs font-bold uppercase tracking-wider mb-5"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{category.badge}</span>
          </motion.div>

          <motion.h1
<<<<<<< HEAD
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] mb-5"
=======
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold tracking-tight leading-[1.12] text-slate-900 lg:whitespace-nowrap mb-5"
>>>>>>> ef02bdc (Refine Task & Project Suite hero layout and add modern SynkroBoard CTA button)
          >
            {category.titlePrefix && <span>{category.titlePrefix}</span>}
            <span className="relative inline-block">
              <span className="relative z-10 text-[#E11D48]">{category.highlight}</span>
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 sm:h-4 pointer-events-none z-0 overflow-visible"
                viewBox="0 0 420 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M 4 14 Q 210 3 416 14"
                  stroke="#E11D48"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
            {category.titleSuffix && <span>{category.titleSuffix}</span>}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            {category.subtitle}
          </motion.p>

          {category.externalAppUrl && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 mb-10 flex justify-center"
            >
              <a
                href={category.externalAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl cursor-pointer select-none bg-[#F97316] hover:bg-[#EA580C] px-6 py-3 text-sm sm:text-[15px] font-semibold tracking-tight text-white shadow-[0_8px_20px_-4px_rgba(249,115,22,0.45)] hover:shadow-[0_12px_26px_-4px_rgba(234,88,12,0.55)] ring-1 ring-inset ring-white/20 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400/40 transition-all duration-200"
              >
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">Get Started with SynkroBoard</span>
                <span className="relative z-10 w-7 h-7 rounded-lg bg-white/15 group-hover:bg-white group-hover:text-[#EA580C] text-white flex items-center justify-center transition-all duration-200 shrink-0">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.25] group-hover:rotate-45 transition-transform duration-200" />
                </span>
              </a>
            </motion.div>
          )}

          {/* 4-Card Key Business Benefits Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch max-w-5xl mx-auto text-left">
            {category.benefits.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className={`group h-full bg-white border border-slate-200/90 ${item.borderTop} border-t-2 rounded-2xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
                >
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50/90 text-[#E11D48] border border-rose-200/70 mb-3">
                      {item.pill}
                    </span>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ${item.iconWrap}`}>
                        <IconComp className="w-5 h-5 stroke-[2.1]" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#E11D48] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. INTERACTIVE 3x2 SUB-POINT SELECTOR + INSTANT DETAIL PANEL */}
      {/* ===================================================================== */}
      <section className="py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div
          role="tablist"
          aria-label={`${category.highlight} Modules`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-5xl mx-auto mb-6"
        >
          {category.modules.map((mod, idx) => {
            const TabIcon = mod.icon;
            const isActive = mod.id === activeModuleId;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={0}
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`group h-full rounded-2xl px-4 py-3.5 flex items-center gap-3.5 text-left border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                  isActive
                    ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-md shadow-rose-600/20'
                    : 'bg-white hover:bg-rose-50/50 text-[#0F172A] border-slate-200/90 hover:border-rose-300 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : `border shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ${mod.iconWrap}`
                  }`}
                >
                  <TabIcon className="w-5 h-5 stroke-[2.1]" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-sm sm:text-[15px] font-bold leading-snug ${
                      isActive ? 'text-white' : 'text-[#0F172A] group-hover:text-[#E11D48] transition-colors'
                    }`}
                  >
                    {mod.title}
                  </div>
                  <div className={`text-xs mt-0.5 ${isActive ? 'text-rose-100' : 'text-slate-500'}`}>
                    {mod.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Instant Interactive Detail Panel */}
        <motion.div
          key={activeModule.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50/90 text-[#E11D48] border border-rose-200/70 mb-3">
                {activeModule.pill}
              </span>
              <div className="flex items-center gap-3.5 mb-4">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ${activeModule.iconWrap}`}>
                  <ActiveIcon className="w-5 h-5 stroke-[2.1]" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  {activeModule.title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {activeModule.summary}
              </p>

              {/* 3 Key Impact Metric Cards */}
              <div className="grid grid-cols-3 gap-3 items-stretch">
                {activeModule.metrics.map((m, idx) => (
                  <div key={idx} className="h-full bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 flex flex-col justify-between">
                    <div className="text-sm sm:text-base font-extrabold text-[#0F172A]">{m.value}</div>
                    <div className="text-[11px] font-medium text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle & Right Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Workflow */}
              <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] mb-4">
                  <Clock className="w-4 h-4 text-[#E11D48]" />
                  <span>Operational Workflow</span>
                </div>
                <div className="space-y-3">
                  {activeModule.workflow.map((step, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="px-1.5 py-0.5 rounded-md bg-rose-100 text-[#E11D48] font-bold text-[11px] shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Capabilities */}
              <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] mb-4">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  <span>Core Capabilities</span>
                </div>
                <div className="space-y-3">
                  {activeModule.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
