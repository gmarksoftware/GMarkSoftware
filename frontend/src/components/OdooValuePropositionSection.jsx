import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Layers,
  Settings,
  ClipboardList,
  Truck,
  ArrowRight,
  Check
} from 'lucide-react';
import ProductIconBadge from '@/components/ui/ProductIconBadge';

const VALUE_TABS = [
  {
    id: 'erp-finance',
    name: 'ERP & Financial Engine',
    shortLabel: 'ERP & Finance',
    icon: Layers,
    badgeVariant: 'blue',
    accent: '#2563EB',
    badge: 'Finance & Inventory',
    headline: 'Automated Accounting, GST & Multi-Branch Inventory',
    description: 'Eliminate duplicate data entry across branches. Inward purchase GRNs immediately reserve stock in multi-warehouse ledgers, while sales dispatches auto-generate GST E-Way invoices and balance your financial ledgers.',
    metrics: [
      { label: 'Debit = Credit Match', val: '100.0%', sub: 'Zero ledger variance' },
      { label: 'Branch Sync', val: 'Real-Time', sub: 'Zero manual entry' },
      { label: 'Tax Accuracy', val: '100%', sub: 'CGST, SGST & IGST ready' }
    ],
    features: [
      'Audit-ready double-entry bookkeeping',
      'Automated intra/inter-state GST calculation & E-Way bills',
      'Multi-warehouse Available-to-Promise (ATP) stock control',
      'Real-time consolidated branch Profit & Loss statements'
    ],
    preview: {
      type: 'erp',
      title: 'Enterprise Ledger & Tax Engine',
      status: 'Live Status',
      footerLeft: 'Instant sync across sales, purchase & inventory',
      footerRight: 'Automated GST & Ledger Engine',
      rows: [
        { desc: 'Sales Invoice #GMS-2026-894', acc: 'Accounts Receivable', amt: '₹ 1,48,500.00', status: 'Balanced' },
        { desc: 'CGST 9% + SGST 9% Inward', acc: 'Tax Payable Ledger', amt: '₹ 22,652.54', status: 'Verified' },
        { desc: 'Multi-Warehouse STO Dispatch', acc: 'Depot Stock Transit', amt: '₹ 86,200.00', status: 'Reserved' }
      ]
    }
  },
  {
    id: 'industrial-cmms',
    name: '4M Smart CMMS',
    shortLabel: '4M CMMS',
    icon: Settings,
    badgeVariant: 'crimson',
    accent: '#E11D48',
    badge: '4M Smart Maintenance',
    headline: 'Man, Machine, Material & Method Industrial Maintenance',
    description: 'Move from reactive breakdown repairs to scheduled reliability. Automatically plan preventive maintenance by machine run-hours, track operator skills, and enforce digital checklists with photo proof.',
    metrics: [
      { label: 'Downtime Drop', val: '-42%', sub: 'Scheduled maintenance' },
      { label: 'Faster Repairs', val: '-38%', sub: 'Quicker breakdown recovery' },
      { label: 'Digital Checklists', val: '100%', sub: 'Paperless shop floor' }
    ],
    features: [
      'Automatic preventive maintenance schedules by machine run-hours',
      'Real-time equipment uptime and repair time tracking',
      'Root-cause breakdown insights to prevent repeat stoppages',
      'Spare parts inventory tracking with automatic low-stock alerts'
    ],
    preview: {
      type: 'cmms',
      title: 'Plant Reliability & Asset Monitor',
      status: 'Live Status',
      footerLeft: 'Instant sync across machines, spares & shifts',
      footerRight: 'Smart Maintenance Engine',
      rows: [
        { desc: 'Line 2 Booster Pump #04', acc: 'Vibration: 1.18 mm/s', amt: 'MTBF: 1,420 Hrs', status: 'Optimal' },
        { desc: 'Hydraulic Press 500T', acc: 'PM Overhaul in 14 Hrs', amt: 'Spares Staged', status: 'Scheduled' },
        { desc: 'Technician Shift Matrix', acc: '6 Certified Operators', amt: 'Skill Level 4', status: 'Active' }
      ]
    }
  },
  {
    id: 'synkro-board',
    name: 'SynkroBoard',
    shortLabel: 'SynkroBoard',
    icon: ClipboardList,
    badgeVariant: 'amber',
    accent: '#D97706',
    badge: 'SYNKRO BOARD SUITE',
    headline: 'Unified Task, Sprint & Project Execution',
    description: 'Plan sprints, track Gantt timelines, automate multi-level approvals, and manage team leave in one visual workspace. Give managers and field teams real-time clarity on every deadline and deliverable.',
    metrics: [
      { label: 'Active Sprints', val: '14 Live', sub: 'On schedule across teams' },
      { label: 'Approval Turnaround', val: '< 2 hrs', sub: 'Automated role routing' },
      { label: 'On-Time Delivery', val: '98.4%', sub: 'Real-time SLA tracking' }
    ],
    features: [
      'Kanban sprint boards and interactive Gantt project timelines',
      'Role-based approval matrices for tasks, budgets, and sign-offs',
      'Integrated employee leave scheduling and workload capacity tracking',
      'Executive SLA dashboards with real-time bottleneck alerts'
    ],
    preview: {
      type: 'synkro',
      title: 'Live Workspace Monitor',
      status: 'Live Status',
      footerLeft: 'Real-time sprint tracking and role approvals',
      footerRight: 'Task & Project Suite',
      rows: [
        { desc: 'Q4 ERP Rollout Sprint', acc: '18/20 Tasks Completed • Gantt Sync', amt: 'Progress: 90%', status: 'On Track' },
        { desc: 'Procurement Approval Matrix', acc: 'Level-2 Manager Sign-Off Pending', amt: 'SLA: 24 mins', status: 'Active' },
        { desc: 'Team Capacity & Leave Roster', acc: '32 Active • 2 Approved Leaves', amt: 'Load: 84%', status: 'Balanced' }
      ]
    }
  },
  {
    id: 'field-fleet',
    name: 'G Track & Field Fleet',
    shortLabel: 'Field & Fleet',
    icon: Truck,
    badgeVariant: 'emerald',
    accent: '#059669',
    badge: 'G Track & Field Fleet',
    headline: 'Real-Time GPS Tracking, Staff Attendance & Delivery',
    description: 'Manage your field sales team, delivery vehicles, and customer dispatches in real time. Track live routes, verify on-site staff check-ins, and book customer orders on the spot with instant cloud sync.',
    metrics: [
      { label: 'GPS Accuracy', val: '< 3 Meters', sub: 'Live route tracking' },
      { label: 'Staff Check-Ins', val: '100%', sub: 'Location-verified visits' },
      { label: 'Delivery Handover', val: 'OTP Gated', sub: 'Verified customer sign-off' }
    ],
    features: [
      'Live staff tracking and smart daily route planning',
      'On-field digital order booking with offline catalog',
      'Transporter dispatch with instant QR package scanning',
      'Doorstep customer delivery app with secure 4-digit OTP handover'
    ],
    preview: {
      type: 'fleet',
      title: 'Field Operations & Dispatch Hub',
      status: 'Live Status',
      footerLeft: 'Live GPS dispatch & proof of delivery',
      footerRight: 'Live Field & Fleet Tracking',
      rows: [
        { desc: 'Pune Cluster Delivery #104', acc: 'Transporter: MH-12-FC-4821', amt: '8 Consignments', status: 'In Transit' },
        { desc: 'Field Executive Beat 4', acc: 'Client Visit #6 Completed', amt: 'Order: ₹ 42,000', status: 'Booked' },
        { desc: 'Regional Distribution Hub', acc: 'Doorstep OTP Verification', amt: 'Payment Verified', status: 'Settled' }
      ]
    }
  }
];

const TAB_ROUTES = {
  'erp-finance': 'solutions/core-erp-finance',
  '4m-cmms': 'solutions/4m-smart-maintenance',
  'synkro-board': 'solutions/task-project-suite',
  'field-fleet': 'solutions/field-fleet-tracking',
};

export default function OdooValuePropositionSection({ onOpenExpertModal, onNavigate, onSelectApp, activeTabId: controlledActiveTabId, onTabChange }) {
  const prefersReduced = useReducedMotion();
  const showcaseSlideRef = useRef(null);
  const [internalActiveTabId, setInternalActiveTabId] = useState('erp-finance');
  const activeTabId = controlledActiveTabId !== undefined ? controlledActiveTabId : internalActiveTabId;
  const setActiveTabId = onTabChange || setInternalActiveTabId;
  const activeTab = VALUE_TABS.find(t => t.id === activeTabId) || VALUE_TABS[0];

  const handleSelectShowcaseTab = (tabId) => {
    setActiveTabId(tabId);
    requestAnimationFrame(() => {
      const el = showcaseSlideRef.current || document.getElementById('product-showcase-slide');
      if (el) {
        const yOffset = -96; // clear fixed navbar
        const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  };

  return (
    <section
      className="w-full bg-[#F8FAFC] border-y border-slate-200/60 py-12 lg:py-16"
      style={{
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">

        {/* Section Heading */}
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-6 sm:mb-12"
        >

          <h2 className="text-[22px] xs:text-[25px] sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Everything you need with{' '}
            <span className="text-[#DC2626]">top-notch user experience.</span>
          </h2>
          <p className="mt-2.5 sm:mt-4 text-[13px] xs:text-[14px] sm:text-lg text-[#475569] font-normal leading-relaxed max-w-2xl mx-auto">
            Our apps work together in one cloud workspace—letting you automate workflows, track live data, and manage operations from any device.
          </p>
        </motion.div>

        {/* Interactive Odoo Tab Selector */}
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-4 sm:flex sm:flex-wrap items-center justify-center gap-1 sm:gap-3 mb-6 sm:mb-10 w-full max-w-full sm:max-w-4xl mx-auto px-0"
        >
          {VALUE_TABS.map((tab) => {
            const isActive = activeTabId === tab.id;
            const TabIcon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectShowcaseTab(tab.id)}
                className={`w-full sm:w-auto flex items-center justify-center gap-1 sm:gap-2 px-1 xs:px-1.5 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl text-[9.5px] xs:text-[10.5px] sm:text-sm font-bold transition-all duration-200 cursor-pointer select-none truncate ${isActive
                  ? 'bg-[#E11D48] text-white shadow-sm'
                  : 'bg-white text-[#475569] border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50 hover:text-[#0F172A]'
                  }`}
              >
                <TabIcon
                  className={`w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-4 sm:h-4 shrink-0 ${isActive ? 'text-white' : ''}`}
                  strokeWidth={2.2}
                  style={!isActive ? { color: tab.accent } : undefined}
                />
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content: Odoo Split Layout with Interactive Preview */}
        <AnimatePresence mode="wait">
          <motion.div
            ref={showcaseSlideRef}
            id="product-showcase-slide"
            key={activeTab.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md p-4 xs:p-5 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

              {/* Left Column: Description & Capabilities */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2.5 mb-3 sm:mb-4">
                  <ProductIconBadge
                    icon={activeTab.icon}
                    variant={activeTab.badgeVariant || 'blue'}
                    size="sm"
                  />
                  <span
                    className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-slate-200/60"
                    style={{
                      backgroundColor: `${activeTab.accent}15`,
                      color: activeTab.accent
                    }}
                  >
                    {activeTab.badge}
                  </span>
                  {activeTab.name && activeTab.name !== activeTab.badge && (
                    <span className="text-[11px] xs:text-xs font-semibold text-[#475569]">
                      {activeTab.name}
                    </span>
                  )}
                </div>

                <h3 className="text-[17px] xs:text-[18px] sm:text-2xl lg:text-3xl font-bold sm:font-extrabold text-[#0F172A] tracking-tight leading-snug mb-2.5 sm:mb-4">
                  {activeTab.headline}
                </h3>

                <p className="text-[12.5px] xs:text-[13px] sm:text-base text-[#475569] leading-relaxed mb-4 sm:mb-6">
                  {activeTab.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-8">
                  {activeTab.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 sm:gap-2.5 text-[11.5px] xs:text-[12px] sm:text-sm text-[#0F172A] font-medium">
                      <span
                        className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: `${activeTab.accent}15` }}
                      >
                        <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" strokeWidth={2.5} style={{ color: activeTab.accent }} />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const targetRoute = TAB_ROUTES[activeTab.id];
                      if (onNavigate && targetRoute) {
                        onNavigate(targetRoute);
                      } else if (onSelectApp) {
                        onSelectApp({ id: activeTab.id, name: activeTab.name });
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-white rounded-lg shadow-sm hover:shadow-md hover:bg-[#BE123C] transition-all cursor-pointer bg-[#E11D48]"
                  >
                    <span>Explore {activeTab.shortLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Authentic Odoo-style Enterprise Dashboard Preview Card */}
              <div className="lg:col-span-6">
                <div className="bg-[#F8FAFC] rounded-xl sm:rounded-2xl border border-slate-200 p-3.5 sm:p-6 shadow-xs">

                  {/* Mockup Window Header */}
                  <div className="flex items-center justify-between pb-2.5 sm:pb-3 mb-3 sm:mb-4 border-b border-slate-200/80">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    </div>
                  </div>

                  {/* Live Metrics Header */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-3 mb-3.5 sm:mb-5">
                    {activeTab.metrics.map((m, idx) => (
                      <div key={idx} className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border border-slate-200/80 text-center sm:text-left">
                        <span className="text-[10px] text-slate-400 font-medium block truncate">
                          {m.label}
                        </span>
                        <span
                          className="text-xs xs:text-sm sm:text-lg font-extrabold block truncate mt-0.5"
                          style={{ color: '#1E293B' }}
                        >
                          {m.val}
                        </span>
                        <span className="text-[9.5px] text-slate-500 font-medium block truncate mt-0.5">
                          {m.sub}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Simulated Operational Table */}
                  <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200/80 p-2.5 sm:p-4 mb-3 sm:mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-slate-800">
                        {activeTab.preview.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {activeTab.preview.status || 'Live Status'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {activeTab.preview.rows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-slate-50/80 border border-slate-100 text-[10.5px] sm:text-xs"
                        >
                          <div className="min-w-0">
                            <span className="font-bold text-slate-800 block truncate">
                              {row.desc}
                            </span>
                            <span className="text-[10.5px] text-slate-500 block truncate">
                              {row.acc}
                            </span>
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                            <span className="font-mono font-semibold text-slate-700">
                              {row.amt}
                            </span>
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                              style={{
                                backgroundColor: `${activeTab.accent}15`,
                                color: activeTab.accent
                              }}
                            >
                              {row.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sub-note */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
                    <span>{activeTab.preview?.footerLeft || 'Instant sync across sales, purchase & inventory'}</span>
                    <span className="font-semibold text-slate-700">{activeTab.preview?.footerRight || 'Automated GST & Ledger Engine'}</span>
                  </div>

                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
