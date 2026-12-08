import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, Clock, Kanban, Layers, XCircle } from 'lucide-react';
import { SOLUTION_CATEGORIES_DATA } from '../data/solutionsCategories';

const WORKFLOW_BY_SLUG = {
  'task-project-suite': [
    { step: '01', title: 'Plan Sprints & Milestones', desc: 'Organize backlogs, Gantt timelines, and team owners in one workspace.' },
    { step: '02', title: 'Track Kanban Execution', desc: 'Move cards across stages with WIP limits and blocker flags.' },
    { step: '03', title: 'Enforce Role Approvals', desc: 'Route deliverables through multi-stage QA and manager sign-offs.' },
    { step: '04', title: 'Monitor Live KPIs', desc: 'Review burndown, SLA compliance, and capacity dashboards in real time.' }
  ],
  'core-erp-finance': [
    { step: '01', title: 'Capture Orders & Stock', desc: 'Record quotes, POs, GRNs, and multi-warehouse transfers live.' },
    { step: '02', title: 'Generate GST & E-Way', desc: 'Create IRN QR codes and e-way bills directly from billing.' },
    { step: '03', title: 'Auto-Post Ledgers', desc: 'Sync every transaction into balanced double-entry accounts.' },
    { step: '04', title: 'Control Branch Cashflow', desc: 'Track receivables, payables, and plant telemetry from one ledger.' }
  ],
  'supply-chain-logistics': [
    { step: '01', title: 'Ingest & Grade Stock', desc: 'Weigh and tag produce or parcels at village collection centers.' },
    { step: '02', title: 'Scan & Batch Route', desc: 'Cluster orders into fuel-efficient loops with QR chain-of-custody.' },
    { step: '03', title: 'Track Fleet & Riders', desc: 'Monitor live dispatch manifests and rural delivery hub handoffs.' },
    { step: '04', title: 'Verify 4-Digit OTP', desc: 'Confirm doorstep delivery with buyer OTP and release T+1 payouts.' }
  ],
  '4m-smart-maintenance': [
    { step: '01', title: 'Scan Machine QR', desc: 'Open asset history, spares, and active tickets on the shop floor.' },
    { step: '02', title: 'Stream 50Hz Telemetry', desc: 'Detect vibration spikes, overheating, and hydrant pressure drops.' },
    { step: '03', title: 'Execute Digital SOPs', desc: 'Guide technicians through LOTO checks with timestamped photo proof.' },
    { step: '04', title: 'Cut Unplanned Downtime', desc: 'Track MTBF/MTTR trends and auto-reserve critical spare parts.' }
  ]
};

const COMPARISON_BY_SLUG = {
  'task-project-suite': {
    legacy: [
      'Scattered spreadsheets and endless status-check meetings',
      'Missed sprint deadlines due to hidden leave conflicts',
      'Unlogged approvals and unclear task ownership'
    ],
    gmark: [
      'Unified Kanban, Gantt, and team capacity in one workspace',
      'Automated leave & shift sync before assigning deadlines',
      '100% logged role-based approval matrices and live SLAs'
    ]
  },
  'core-erp-finance': {
    legacy: [
      'Manual GST re-entry and error-prone spreadsheet ledgers',
      'Blind warehouse stockouts and delayed branch reconciliations',
      'Disconnected plant utility and pump monitoring'
    ],
    gmark: [
      '1-click IRN, e-way bills, and automated double-entry posting',
      'Real-time multi-warehouse batch & expiry synchronization',
      'Unified financial ledger with automated plant & pump telemetry'
    ]
  },
  'supply-chain-logistics': {
    legacy: [
      'Missing cartons and unverified paper delivery challans',
      'High fuel waste from manual route planning',
      'Fake POD claims and delayed producer settlements'
    ],
    gmark: [
      'End-to-end QR scan tracking from hub to doorstep',
      'Cluster batch routing cutting fuel costs and transit time',
      'Mandatory 4-digit buyer OTP handover with T+1 payouts'
    ]
  },
  '4m-smart-maintenance': {
    legacy: [
      'Reactive firefighting after costly machine breakdowns',
      'Paper LOTO checklists lost before safety audits',
      'Critical spare-part stockouts delaying repairs'
    ],
    gmark: [
      'Live 50Hz sensor telemetry and early vibration alerts',
      '100% enforced mobile SOPs with photo audit trails',
      'Automated min-max spare-part kitting and PM schedules'
    ]
  }
};

export default function SolutionCategoryPage({ categorySlug, onOpenExpertModal }) {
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
      <section className="relative bg-white border-b border-slate-200/80 pt-24 sm:pt-28 md:pt-32 pb-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 mt-0 pt-0">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold tracking-tight leading-[1.12] text-slate-900 lg:whitespace-nowrap mb-5"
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
              className="mt-6 mb-8 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href={category.externalAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full cursor-pointer select-none px-7 py-3.5 text-base font-semibold tracking-tight text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 ${category.ctaTheme === 'emerald'
                  ? 'bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-700 shadow-[0_10px_25px_-5px_rgba(16,185,129,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(16,185,129,0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/40'
                  : category.ctaTheme === 'crimson'
                    ? 'bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 shadow-[0_10px_25px_-5px_rgba(52,211,153,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(52,211,153,0.55)] hover:from-emerald-500 hover:to-teal-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/50'
                    : category.ctaTheme === 'red-crimson'
                      ? 'bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-600 hover:via-green-600 hover:to-emerald-700 shadow-[0_10px_25px_-5px_rgba(34,197,94,0.35)] hover:shadow-[0_14px_30px_-5px_rgba(34,197,94,0.48)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/40'
                      : 'bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 shadow-[0_10px_25px_-5px_rgba(249,115,22,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(249,115,22,0.55)] ring-1 ring-inset ring-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400/40'
                  }`}
              >
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  {category.externalAppLabel || 'Get Started with SynkroBoard'}
                </span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>

              {(category.slug === 'task-project-suite' ||
                category.slug === 'core-erp-finance' ||
                category.slug === 'supply-chain-logistics' ||
                category.slug === '4m-smart-maintenance' ||
                category.slug === 'smart-maintenance') && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenExpertModal?.({
                        solutionArea:
                          category.demoSolutionArea ||
                          'Task & Project Suite (Synkro Board) - Demo Request',
                        message:
                          category.demoMessage ||
                          'Requesting a live demo of Task & Project Suite (Synkro Board).'
                      })
                    }
                    className={`group inline-flex items-center justify-center gap-2.5 rounded-full text-white px-7 py-3.5 text-base font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer ${category.ctaTheme === 'emerald'
                      ? 'bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-700 border border-emerald-400/40 shadow-[0_10px_25px_-5px_rgba(16,185,129,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(16,185,129,0.55)]'
                      : category.ctaTheme === 'crimson'
                        ? 'bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 border border-emerald-300/50 shadow-[0_10px_25px_-5px_rgba(52,211,153,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(52,211,153,0.55)] hover:from-emerald-500 hover:to-teal-600'
                        : category.ctaTheme === 'red-crimson'
                          ? 'bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-600 hover:via-green-600 hover:to-emerald-700 border border-emerald-400/40 shadow-[0_10px_25px_-5px_rgba(34,197,94,0.35)] hover:shadow-[0_14px_30px_-5px_rgba(34,197,94,0.48)]'
                          : 'bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 border border-orange-400/40 shadow-[0_10px_25px_-5px_rgba(249,115,22,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(249,115,22,0.55)]'
                      }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-white" />
                    </span>
                    <span className="whitespace-nowrap">Request Demo</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </button>
                )}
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
      {/* 1B. 4-STEP HOW IT WORKS WORKFLOW STRIP */}
      {/* ===================================================================== */}
      {WORKFLOW_BY_SLUG[category.slug] && (
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1.5 tracking-tight">
              End-to-End Operational Flow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {WORKFLOW_BY_SLUG[category.slug].map((item) => (
              <div
                key={item.step}
                className="h-full bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[#DC2626] text-xs font-extrabold mb-3">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 1C. BEFORE VS. AFTER G-MARK COMPARISON */}
      {/* ===================================================================== */}
      {COMPARISON_BY_SLUG[category.slug] && (
        <section className="pb-12 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="bg-slate-100/80 border border-slate-200/90 rounded-2xl p-6 sm:p-7">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-700 mb-4">
                Legacy Manual Operations
              </h3>
              <div className="space-y-3">
                {COMPARISON_BY_SLUG[category.slug].legacy.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-emerald-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
              <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] mb-4">
                Unified G-Mark Platform
              </h3>
              <div className="space-y-3">
                {COMPARISON_BY_SLUG[category.slug].gmark.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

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
                className={`group h-full rounded-2xl px-4 py-3.5 flex items-center gap-3.5 text-left border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${isActive
                  ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-md shadow-rose-600/20'
                  : 'bg-white hover:bg-rose-50/50 text-[#0F172A] border-slate-200/90 hover:border-rose-300 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                  }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isActive
                    ? 'bg-white/15 text-white'
                    : `border shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ${mod.iconWrap}`
                    }`}
                >
                  <TabIcon className="w-5 h-5 stroke-[2.1]" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-sm sm:text-[15px] font-bold leading-snug ${isActive ? 'text-white' : 'text-[#0F172A] group-hover:text-[#E11D48] transition-colors'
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
