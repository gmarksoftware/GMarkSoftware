import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Scale,
  Receipt,
  ShieldCheck,
  Zap,
  FileSpreadsheet,
  ArrowDownLeft,
  ArrowUpRight,
  BookOpenCheck,
  ArrowLeftRight,
  Landmark,
  TrendingUp
} from 'lucide-react';

const TACTILE_SHADOW =
  'border border-slate-200/80 shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]';

export default function DoubleEntryAccountingPage({ onOpenExpertModal }) {
  const metricPills = [
    {
      label: 'Instant Entry Speed',
      sub: 'Real-time ledger updates under 15ms',
      icon: Zap,
      color: '#2563EB',
      bg: 'bg-blue-50',
      border: 'border-blue-200/80'
    },
    {
      label: '100% Balanced Books',
      sub: 'Automatic debit & credit accuracy',
      icon: Scale,
      color: '#059669',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80'
    },
    {
      label: '4 Core Vouchers',
      sub: 'Receipt, Payment, Journal & Contra',
      icon: FileSpreadsheet,
      color: '#D97706',
      bg: 'bg-amber-50',
      border: 'border-amber-200/80'
    },
    {
      label: 'Tamper-Proof Audit',
      sub: 'Complete history of every entry',
      icon: ShieldCheck,
      color: '#7C3AED',
      bg: 'bg-violet-50',
      border: 'border-violet-200/80'
    }
  ];

  const vouchers = [
    {
      id: 'receipt',
      title: 'Receipt Voucher',
      badge: 'Money Received',
      icon: ArrowDownLeft,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
      themeColor: '#10B981',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      topStrip: 'border-t-2 border-t-emerald-500',
      hoverBorder: 'hover:border-emerald-300',
      hoverGlow: 'hover:shadow-[0_12px_28px_-6px_rgba(16,185,129,0.18)]',
      desc: 'Records incoming payments from customers, advance deposits, and other business income.',
      accountImpact: 'Adds money to Cash or Bank • Reduces Customer Pending Balance',
      impactBg: 'bg-emerald-50/80 border-emerald-200/70 text-emerald-900',
      impactLabelColor: 'text-emerald-700',
      checkColor: '#10B981',
      capabilities: [
        'Automatic bill-by-bill invoice matching & settlement',
        'Customer advance tracking with automatic bill adjustment',
        'Multi-mode tracking (UPI, NEFT/RTGS, Cheque clearance, Cash)',
        'Auto-numbered receipt vouchers per branch'
      ]
    },
    {
      id: 'payment',
      title: 'Payment Voucher',
      badge: 'Money Paid Out',
      icon: ArrowUpRight,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/70',
      themeColor: '#E11D48',
      badgeBg: 'bg-rose-50 text-[#E11D48] border-rose-200',
      topStrip: 'border-t-2 border-t-[#E11D48]',
      hoverBorder: 'hover:border-rose-300',
      hoverGlow: 'hover:shadow-[0_12px_28px_-6px_rgba(225,29,72,0.18)]',
      desc: 'Records outgoing payments to suppliers, vendor bills, daily expenses, and staff payroll.',
      accountImpact: 'Records Supplier or Expense Cost • Deducts from Bank or Cash',
      impactBg: 'bg-rose-50/80 border-rose-200/70 text-rose-900',
      impactLabelColor: 'text-[#E11D48]',
      checkColor: '#E11D48',
      capabilities: [
        'Three-way check against verified Goods Receipt Notes (GRN)',
        'Automatic TDS tax deduction & challan tracking',
        'Multi-level manager approval for high-value payouts',
        'Direct bank reconciliation export with UTR reference'
      ]
    },
    {
      id: 'journal',
      title: 'Journal Voucher',
      badge: 'Adjustments & Accruals',
      icon: BookOpenCheck,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/70',
      themeColor: '#3B82F6',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      topStrip: 'border-t-2 border-t-blue-500',
      hoverBorder: 'hover:border-blue-300',
      hoverGlow: 'hover:shadow-[0_12px_28px_-6px_rgba(59,130,246,0.18)]',
      desc: 'Handles non-cash adjustments, asset depreciation, provisions, and internal account transfers.',
      accountImpact: 'Debits Expense or Asset Account • Credits Provision or Party Account',
      impactBg: 'bg-blue-50/80 border-blue-200/70 text-blue-900',
      impactLabelColor: 'text-blue-700',
      checkColor: '#3B82F6',
      capabilities: [
        'Strict double-entry check: Total Debits always equal Total Credits',
        'Month-end and year-end closing & accrued expense entries',
        'Bad-debt write-offs and non-cash asset depreciation',
        'Tax credit reversal and GST Input Tax Credit (ITC) adjustments'
      ]
    },
    {
      id: 'contra',
      title: 'Contra Voucher',
      badge: 'Internal Bank & Cash',
      icon: ArrowLeftRight,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/70',
      themeColor: '#F59E0B',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      topStrip: 'border-t-2 border-t-amber-500',
      hoverBorder: 'hover:border-amber-300',
      hoverGlow: 'hover:shadow-[0_12px_28px_-6px_rgba(245,158,11,0.18)]',
      desc: 'Records internal money transfers between company bank accounts, branch cash, and petty cash.',
      accountImpact: 'Debits Receiving Bank or Cash • Credits Sending Bank or Cash',
      impactBg: 'bg-amber-50/80 border-amber-200/70 text-amber-900',
      impactLabelColor: 'text-amber-700',
      checkColor: '#F59E0B',
      capabilities: [
        'Zero tax impact — purely internal fund movement',
        'Bank-to-cash ATM withdrawals and daily cash deposits',
        'Petty cash replenishment against verified expense bills',
        'Automatic matching across participating branch accounts'
      ]
    }
  ];

  const ledgerHierarchy = [
    {
      type: 'Assets Master',
      icon: Landmark,
      iconBg: `bg-emerald-50 text-emerald-600 ${TACTILE_SHADOW}`,
      dotColor: '#2563EB',
      borderLeft: 'border-l-4 border-l-blue-500',
      topStrip: 'border-t-2 border-t-blue-500',
      hoverBorder: 'hover:border-blue-300',
      groups: ['Current Assets (Cash, Bank, Debtors)', 'Fixed Assets (Machinery, Vehicles)', 'Inventories & Warehouse Bins']
    },
    {
      type: 'Liabilities Master',
      icon: Scale,
      iconBg: `bg-amber-50 text-amber-600 ${TACTILE_SHADOW}`,
      dotColor: '#D97706',
      borderLeft: 'border-l-4 border-l-amber-500',
      topStrip: 'border-t-2 border-t-amber-500',
      hoverBorder: 'hover:border-amber-300',
      groups: ['Current Liabilities (Creditors, Payables)', 'Statutory Tax Dues (GST, TDS)', 'Capital & Long-Term Loans']
    },
    {
      type: 'Income Master',
      icon: TrendingUp,
      iconBg: `bg-blue-50 text-blue-600 ${TACTILE_SHADOW}`,
      dotColor: '#059669',
      borderLeft: 'border-l-4 border-l-emerald-500',
      topStrip: 'border-t-2 border-t-emerald-500',
      hoverBorder: 'hover:border-emerald-300',
      groups: ['Direct Sales & Commercial Revenue', 'Consulting & Professional Services', 'Miscellaneous Non-Operating Gains']
    },
    {
      type: 'Expense Master',
      icon: Receipt,
      iconBg: `bg-rose-50 text-rose-600 ${TACTILE_SHADOW}`,
      dotColor: '#E11D48',
      borderLeft: 'border-l-4 border-l-rose-500',
      topStrip: 'border-t-2 border-t-rose-500',
      hoverBorder: 'hover:border-rose-300',
      groups: ['Cost of Goods Sold (Procurement)', 'Factory Direct Wages & Power', 'Administrative & Fleet Logistics']
    }
  ];

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', overflowX: 'clip', fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* ========================================================================= */}
      {/* 1. HERO HEADER */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          textAlign: 'center',
          paddingTop: 'clamp(2rem, 3.5vw, 3rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 4rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #F1F5F9'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[380px] bg-gradient-to-b from-rose-100/35 via-amber-50/15 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="max-w-[920px] mx-auto">
            <h1
              className="text-balance text-slate-900 font-extrabold tracking-tight"
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(2.1rem, 4.6vw, 3.85rem)',
                lineHeight: '1.14',
                letterSpacing: '-0.025em',
                paddingTop: '0.25rem',
                paddingBottom: '0.75rem'
              }}
            >
              <span>Double-Entry </span>
              <span className="relative inline-block text-[#E11D48]">
                Accounting
                {/* Hand-drawn curved SVG brush underline */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-2.5 sm:h-3 text-[#E11D48] pointer-events-none select-none overflow-visible"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 3 8.5 C 45 2.5, 95 10.5, 145 4.5 C 165 2, 185 6, 197 3.5"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-svg-draw opacity-90"
                  />
                </svg>
              </span>
              <br className="hidden sm:inline" />
              <span> &amp; Financial Ledgers</span>
            </h1>

            <p
              className="text-balance text-slate-600 font-normal"
              style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                lineHeight: '1.68',
                maxWidth: '780px',
                margin: '1.25rem auto 2.25rem'
              }}
            >
              Complete business accounting with receipt, payment, journal, and contra vouchers. Automatic debit-credit balancing, bill-by-bill payment tracking, live Chart of Accounts, and tamper-proof audit trails.
            </p>
          </div>

          {/* 4 Hero Metric Cards */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-2"
          >
            {metricPills.map((pill, idx) => {
              const IconC = pill.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-default group"
                >
                  <div
                    className={`w-9 h-9 rounded-xl ${pill.bg} ${TACTILE_SHADOW} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                  >
                    <IconC size={17} strokeWidth={2.2} style={{ color: pill.color }} />
                  </div>
                  <div className="text-left min-w-0 flex-1">
                    <div className="text-[15px] font-bold text-slate-900 leading-snug">
                      {pill.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 leading-snug">
                      {pill.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. THE 4 ESSENTIAL ACCOUNTING VOUCHERS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.42 }}
        className="py-12 md:py-16 border-b border-slate-200"
        style={{ backgroundColor: '#F8FAFC' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E11D48] bg-rose-50 border border-rose-200/80 px-3.5 py-1 rounded-full inline-block mb-3 shadow-2xs">
              EVERYDAY VOUCHER MANAGEMENT
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-1">
              4 Essential Accounting Vouchers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-2.5 leading-relaxed font-normal">
              Every financial transaction is recorded through a structured voucher that automatically keeps your debits and credits balanced.
            </p>
          </div>

          {/* 4 Voucher Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {vouchers.map((v) => {
              const VoucherIcon = v.icon;
              return (
                <div
                  key={v.id}
                  className={`bg-white rounded-2xl border border-slate-200/90 ${v.topStrip} ${v.hoverBorder} ${v.hoverGlow} p-5 flex flex-col justify-between shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
                >
                  <div>
                    {/* Card Header & Badge */}
                    <div className="mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl ${v.iconBg} ${TACTILE_SHADOW} flex items-center justify-center shrink-0`}>
                          <VoucherIcon className="w-4 h-4" strokeWidth={2.2} />
                        </div>
                        <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-tight">
                          {v.title}
                        </h3>
                      </div>
                      <span className={`mt-1.5 inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${v.badgeBg}`}>
                        {v.badge}
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                      {v.desc}
                    </p>

                    {/* HOW IT UPDATES ACCOUNTS Box */}
                    <div className={`rounded-xl border p-3 mb-4 text-xs font-medium leading-relaxed ${v.impactBg}`}>
                      <span className={`block text-[10.5px] uppercase tracking-wider font-extrabold mb-1 ${v.impactLabelColor}`}>
                        HOW IT UPDATES ACCOUNTS
                      </span>
                      <span>{v.accountImpact}</span>
                    </div>
                  </div>

                  {/* 4 Checklist Items */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {v.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
                        <Check size={14} style={{ color: v.checkColor }} className="shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. CHART OF ACCOUNTS & ACCOUNT GROUPS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.42 }}
        className="py-12 md:py-16"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#059669] bg-emerald-50 border border-emerald-200/80 px-3.5 py-1 rounded-full inline-block mb-3 shadow-2xs">
              ORGANIZED ACCOUNT STRUCTURE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-1">
              Chart of Accounts &amp; Account Groups
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-2.5 leading-relaxed font-normal">
              Organized account categories for clean trial balances, fast CA audits, and ready-to-file tax reports.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ledgerHierarchy.map((lh, idx) => {
              const MasterIcon = lh.icon;
              return (
                <div
                  key={idx}
                  className={`bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs ${lh.topStrip} ${lh.borderLeft} ${lh.hoverBorder} hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
                >
                  <h4 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                    <span className={`w-9 h-9 rounded-xl ${lh.iconBg} flex items-center justify-center shrink-0`}>
                      <MasterIcon className="w-4 h-4" strokeWidth={2.2} />
                    </span>
                    <span>{lh.type}</span>
                  </h4>
                  <div className="space-y-2.5">
                    {lh.groups.map((grp, gIdx) => (
                      <div key={gIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-snug">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                          style={{ backgroundColor: lh.dotColor }}
                        />
                        <span>{grp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. BOTTOM DARK CTA */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.42 }}
        style={{ maxWidth: '1240px', margin: '0 auto 4rem', padding: '0 1.5rem' }}
      >
        <div
          className="bg-[#0F172A] rounded-3xl p-8 md:p-12 text-center text-white shadow-xl"
        >
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
              Bring Automated Accuracy to Your Business Accounting
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-8 max-w-xl">
              Enjoy error-free vouchers, fast bank reconciliation, and instant trial balance reports.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto">
              <button
                onClick={onOpenExpertModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white bg-[#E11D48] hover:bg-[#BE123C] hover:shadow-lg shadow-rose-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <span>Schedule Accounting Consultation</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
