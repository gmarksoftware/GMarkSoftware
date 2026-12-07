import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Wrench,
  Activity,
  CalendarClock,
  ClipboardCheck,
  Package,
  PackageSearch,
  TrendingDown,
  Users,
  Cpu,
  CheckCircle2,
  Clock,
  Layers
} from 'lucide-react';

const CORE_PILLARS = [
  {
    pill: 'Man · Accountability',
    title: 'Shift & Team Accountability',
    desc: 'Assign technicians by skill, track shift handovers, and log every completed work order.',
    icon: Users,
    borderTop: 'border-t-emerald-500',
    iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
  },
  {
    pill: 'Machine · Uptime',
    title: '-42% Unplanned Downtime',
    desc: 'Monitor spindle health, vibration, and temperature thresholds before breakdowns happen.',
    icon: Cpu,
    borderTop: 'border-t-indigo-500',
    iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
  },
  {
    pill: 'Method · Compliance',
    title: '100% Digital SOP Compliance',
    desc: 'Enforce step-by-step safety lockouts, photo proof, and audit-ready inspection checklists.',
    icon: ClipboardCheck,
    borderTop: 'border-t-amber-500',
    iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
  },
  {
    pill: 'Material · Readiness',
    title: 'Zero Spare-Part Stockouts',
    desc: 'Link critical spares to work orders with automated min-max reorder alerts.',
    icon: Package,
    borderTop: 'border-t-rose-500',
    iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
  }
];

const FOUR_M_MODULES = [
  {
    id: 'cmms',
    pill: 'Core Command',
    title: '4M Smart CMMS Suite',
    subtitle: 'Work Orders & Assets',
    summary: 'Centralize work orders, asset hierarchies, and technician schedules across every plant.',
    icon: Wrench,
    borderTop: 'border-t-emerald-500',
    iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
    metrics: [
      { label: 'Work Order Closure', value: '3.2x Faster' },
      { label: 'Asset Visibility', value: '100% Plant-Wide' },
      { label: 'Mobile Adoption', value: 'Offline-Ready' }
    ],
    workflow: [
      'QR-code scan on any machine opens its full repair history and active tickets.',
      'Auto-route breakdown requests to the nearest certified shift technician.',
      'Track labor hours, parts consumed, and total maintenance cost per asset.'
    ],
    capabilities: [
      'Multi-plant asset tree with parent-child sub-assembly tracking',
      'Priority-based work order dispatch with SLA escalation timers',
      'Shift handover logs and technician workload balancing',
      'Instant PDF audit reports for ISO & safety compliance'
    ]
  },
  {
    id: 'machine-health',
    pill: 'Live Telemetry',
    title: 'Machine Health & Uptime',
    subtitle: 'Live PLC & Vibration',
    summary: 'Stream real-time PLC, vibration, and temperature signals to spot early wear.',
    icon: Activity,
    borderTop: 'border-t-indigo-500',
    iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
    metrics: [
      { label: 'OEE Improvement', value: '+18.5%' },
      { label: 'Alert Latency', value: '< 5 Sec' },
      { label: 'Sensor Support', value: 'OPC-UA / Modbus' }
    ],
    workflow: [
      'Connect existing PLCs or wireless vibration/temp sensors in minutes.',
      'Detect bearing wear, overheating, and current spikes before failure.',
      'Trigger automatic inspection tickets when readings cross safe limits.'
    ],
    capabilities: [
      'Live OEE (Availability, Performance, Quality) shop-floor dashboards',
      'Threshold-based anomaly alerts via mobile push and WhatsApp',
      'Historical trend charts for root-cause failure analysis',
      'Zero-code gateway support for legacy CNCs, presses, and conveyors'
    ]
  },
  {
    id: 'preventive',
    pill: 'Scheduled Care',
    title: 'Preventive Maintenance',
    subtitle: 'Scheduled PM Care',
    summary: 'Automate calendar and meter-based PM schedules so critical servicing is never missed.',
    icon: CalendarClock,
    borderTop: 'border-t-amber-500',
    iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
    metrics: [
      { label: 'PM Compliance', value: '98.4%' },
      { label: 'Emergency Repairs', value: '-45%' },
      { label: 'Trigger Modes', value: 'Time & Runtime' }
    ],
    workflow: [
      'Set recurring PM plans by calendar days, runtime hours, or cycle counts.',
      'Auto-generate checklists and reserve required spare parts 48 hours ahead.',
      'Verify completion with mandatory technician sign-off and photo evidence.'
    ],
    capabilities: [
      'Calendar, runtime-hour, and production-cycle PM triggers',
      'Automated spare-part kitting and reservation before PM due dates',
      'Visual PM compliance heatmaps by line, shift, and department',
      'Escalation alerts for overdue lubrication, calibration, or safety checks'
    ]
  },
  {
    id: 'digital-sops',
    pill: 'Zero Paperwork',
    title: 'Digital SOPs & Checklists',
    subtitle: 'Mobile LOTO & Audits',
    summary: 'Guide operators through Lockout/Tagout, quality checks, and visual inspections on mobile.',
    icon: ClipboardCheck,
    borderTop: 'border-t-rose-500',
    iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
    metrics: [
      { label: 'Audit Prep Time', value: '-80%' },
      { label: 'SOP Adherence', value: '100% Enforced' },
      { label: 'Media Proof', value: 'Photo & Video' }
    ],
    workflow: [
      'Technicians follow step-by-step mobile instructions with pass/fail gates.',
      'Require timestamped photos for critical safety and calibration steps.',
      'Store every signed checklist in an immutable, searchable audit trail.'
    ],
    capabilities: [
      'Drag-and-drop checklist builder with conditional branching logic',
      'Mandatory Lockout/Tagout (LOTO) safety verification before work starts',
      'Multilingual operator instructions with attached diagrams and videos',
      'One-click export for ISO 9001, IATF 16949, and OSHA audits'
    ]
  },
  {
    id: 'spare-parts',
    pill: 'Stock Control',
    title: 'Spare Parts & Inventory',
    subtitle: 'Min-Max Stock Alerts',
    summary: 'Track critical spares across storerooms, link parts to machines, and prevent stockouts.',
    icon: PackageSearch,
    borderTop: 'border-t-emerald-500',
    iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
    metrics: [
      { label: 'Stockout Events', value: 'Zero Critical' },
      { label: 'Carrying Cost', value: '-22%' },
      { label: 'Barcode / QR', value: 'Instant Issue' }
    ],
    workflow: [
      'Scan part barcodes to issue spares directly against an open work order.',
      'Track bin locations, vendor lead times, and min-max safety thresholds.',
      'Trigger automatic purchase requisitions when critical stock runs low.'
    ],
    capabilities: [
      'Multi-storeroom bin tracking with barcode and QR-code scanning',
      'Bill of Materials (BOM) mapping linking spares to exact machine models',
      'Automated low-stock alerts and vendor reorder notifications',
      'Dead-stock identification and spare-part cost attribution per asset'
    ]
  },
  {
    id: 'downtime',
    pill: 'Root Cause',
    title: 'Downtime Reduction Engine',
    subtitle: 'MTBF & Root Cause',
    summary: 'Capture every stop reason, calculate MTBF/MTTR, and eliminate recurring bottlenecks.',
    icon: TrendingDown,
    borderTop: 'border-t-indigo-500',
    iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
    metrics: [
      { label: 'MTTR Reduction', value: '-38%' },
      { label: 'Root-Cause Clarity', value: 'Pareto Ranked' },
      { label: 'Shift Visibility', value: 'Live Andon' }
    ],
    workflow: [
      'Log micro-stops and major breakdowns with standardized reason codes.',
      'Rank top recurring failure modes by lost production hours and cost.',
      'Turn chronic breakdown patterns into permanent preventive maintenance rules.'
    ],
    capabilities: [
      'Automated MTBF (Mean Time Between Failures) and MTTR tracking',
      'Pareto charts highlighting the top 20% of issues causing 80% of downtime',
      '5-Why and Fishbone root-cause analysis templates attached to tickets',
      'Shift-by-shift downtime cost calculator for plant leadership'
    ]
  }
];

export default function FourMPlatformPage({ onOpenExpertModal }) {
  const [activeModuleId, setActiveModuleId] = useState(FOUR_M_MODULES[0].id);
  const activeIndex = FOUR_M_MODULES.findIndex((m) => m.id === activeModuleId);
  const activeModule = FOUR_M_MODULES[activeIndex] || FOUR_M_MODULES[0];
  const ActiveIcon = activeModule.icon;

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % FOUR_M_MODULES.length;
      setActiveModuleId(FOUR_M_MODULES[next].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + FOUR_M_MODULES.length) % FOUR_M_MODULES.length;
      setActiveModuleId(FOUR_M_MODULES[prev].id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* ===================================================================== */}
      {/* 1. HERO SECTION */}
      {/* ===================================================================== */}
      <section className="relative bg-white border-b border-slate-200/80 pt-8 md:pt-10 pb-12 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] mb-5"
          >
            <span>4M — </span>
            <span className="relative inline-block">
              <span className="relative z-10 text-[#E11D48]">Smart Manufacturing &amp; Maintenance</span>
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
            <span> Platform</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6"
          >
            Connect <strong className="text-slate-900">Man, Machine, Method, and Material</strong> with preventive maintenance, live 50Hz sensor telemetry, vibration alerts, and fire hydrant safety monitoring.
          </motion.p>

          <div className="mt-6 mb-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://4mindia.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-red-600 to-red-700 text-white px-7 py-3.5 text-base font-semibold whitespace-nowrap shadow-[0_10px_25px_-5px_rgba(220,38,38,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(220,38,38,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <span>Get Started with 4M</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>

            <button
              type="button"
              onClick={() =>
                onOpenExpertModal?.({
                  solutionArea: '4M Maintenance CMMS - Demo Request',
                  message: 'Requesting a live demo of 4M Maintenance CMMS.'
                })
              }
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-red-600 to-red-700 text-white border border-red-500/40 px-7 py-3.5 text-base font-semibold whitespace-nowrap shadow-[0_10px_25px_-5px_rgba(220,38,38,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(220,38,38,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Calendar className="w-3.5 h-3.5 text-white" />
              </span>
              <span>Request Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>
          </div>

          {/* Position 2: Key Business Benefits Strip (4-Column Equal-Height) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch max-w-5xl mx-auto text-left">
            {CORE_PILLARS.map((item, idx) => {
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
      {/* 2. INTERACTIVE SUB-POINTS SELECTOR + INSTANT DETAIL PANEL */}
      {/* ===================================================================== */}
      <section id="four-m-module-explorer" className="py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6">
        {/* 6-Item Interactive Sub-Point Selector (3x2 Balanced Grid) */}
        <div
          role="tablist"
          aria-label="4M Platform Modules"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-5xl mx-auto mb-6"
        >
          {FOUR_M_MODULES.map((mod, idx) => {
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
              {/* Middle Column: Shop-Floor Workflow */}
              <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] mb-4">
                  <Clock className="w-4 h-4 text-[#E11D48]" />
                  <span>Shop-Floor Workflow</span>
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

              {/* Right Column: Core Capabilities */}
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
