import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  TrendingUp,
  Building2,
  Wallet,
  FileSpreadsheet,
  Scale,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Layers,
  RefreshCw,
  MousePointerClick
} from 'lucide-react';
import { getAssetUrl } from '../../utils/asset';

export default function BranchLedgerCashflowPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const [selectedBranch, setSelectedBranch] = useState('all');

  const branches = [
    { id: 'all', name: 'Consolidated Group (All 5 Branches)', code: 'GRP-HQ', cashBalance: '₹ 84,25,000', receivables: '₹ 1,42,80,000', payables: '₹ 96,40,000', netOperating: '+ ₹ 46,40,000' },
    { id: 'pune', name: 'Pune Corporate Head Office', code: 'BR-PUN-01', cashBalance: '₹ 42,10,000', receivables: '₹ 68,50,000', payables: '₹ 41,20,000', netOperating: '+ ₹ 27,30,000' },
    { id: 'nashik', name: 'Nashik Regional Branch', code: 'BR-NSK-02', cashBalance: '₹ 18,75,000', receivables: '₹ 34,90,000', payables: '₹ 25,10,000', netOperating: '+ ₹ 9,80,000' },
    { id: 'nagpur', name: 'Nagpur Distribution Depot', code: 'BR-NGP-03', cashBalance: '₹ 14,30,000', receivables: '₹ 26,40,000', payables: '₹ 19,80,000', netOperating: '+ ₹ 6,60,000' },
    { id: 'aurangabad', name: 'Chhatrapati Sambhajinagar Node', code: 'BR-CSN-04', cashBalance: '₹ 9,10,000', receivables: '₹ 13,00,000', payables: '₹ 10,30,000', netOperating: '+ ₹ 2,70,000' }
  ];

  const metricPills = [
    {
      label: 'Instant Roll-Up',
      sub: 'Live multi-branch consolidation',
      icon: Layers,
      color: '#059669',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80'
    },
    {
      label: 'Auto Branch Sync',
      sub: 'Automatic inter-branch transfers',
      icon: Building2,
      color: '#E11D48',
      bg: 'bg-rose-50',
      border: 'border-rose-200/80'
    },
    {
      label: 'Daily Bank Match',
      sub: 'Fast bank statement reconciliation',
      icon: Wallet,
      color: '#D97706',
      bg: 'bg-amber-50',
      border: 'border-amber-200/80'
    },
    {
      label: 'Live Profit & Loss',
      sub: 'Instant profit, loss & balance reports',
      icon: PieChart,
      color: '#2563EB',
      bg: 'bg-blue-50',
      border: 'border-blue-200/80'
    }
  ];

  const agingBuckets = [
    { period: '0 - 30 Days (Current)', receivables: '₹ 82,40,000', payables: '₹ 58,10,000', risk: 'Healthy' },
    { period: '31 - 60 Days', receivables: '₹ 38,10,000', payables: '₹ 24,90,000', risk: 'Standard Follow-up' },
    { period: '61 - 90 Days', receivables: '₹ 14,80,000', payables: '₹ 9,80,000', risk: 'Escalation Notice' },
    { period: '90+ Days (Overdue)', receivables: '₹ 7,50,000', payables: '₹ 3,60,000', risk: 'Recovery Action' }
  ];

  const ledgerFeatures = [
    {
      title: 'Automatic Branch Consolidation',
      desc: 'Combines accounts from all branches automatically to generate unified Balance Sheets and Profit & Loss reports.',
      icon: Scale,
      tag: 'Statutory Roll-up',
      color: '#2563EB',
      topBorder: 'border-t-2 border-t-blue-500',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      title: 'Smart Bank Reconciliation',
      desc: 'Matches uploaded bank statements against your recorded vouchers and flags pending entries automatically.',
      icon: Wallet,
      tag: 'Zero Discrepancy',
      color: '#059669',
      topBorder: 'border-t-2 border-t-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      title: 'Payment Due & Aging Alerts',
      desc: 'Tracks overdue customer collections and upcoming supplier payments across 30, 60, and 90-day windows.',
      icon: Clock,
      tag: 'Working Capital',
      color: '#D97706',
      topBorder: 'border-t-2 border-t-amber-500',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      title: '90-Day Cashflow Forecast',
      desc: 'Projects upcoming cash inflows and outflows by combining expected collections, bills due, and payroll.',
      icon: TrendingUp,
      tag: 'Cash Runway',
      color: '#E11D48',
      topBorder: 'border-t-2 border-t-rose-500',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200'
    }
  ];

  const currentBranchData = branches.find(b => b.id === selectedBranch) || branches[0];

  return (
    <div
      style={{
        backgroundColor: '#F8FAFC',
        minHeight: '100vh',
        overflowX: 'clip',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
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
              <span>Branch Ledger &amp; </span>
              <span className="relative inline-block text-[#E11D48]">
                Cashflow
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
            </h1>

            <p
              className="text-balance text-slate-600 font-normal"
              style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                lineHeight: '1.68',
                maxWidth: '820px',
                margin: '1.25rem auto 2.25rem'
              }}
            >
              Track branch-by-branch accounts, combine company-wide financial reports automatically, match daily bank statements, and view live Profit &amp; Loss across every location.
            </p>

            {/* Action Button: G-Mark Crimson with Arrow Glide */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', marginBottom: '3.25rem', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenExpertModal}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-[15px] font-bold text-white rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] select-none"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                <span>Request Finance &amp; Cashflow Demo</span>
                <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* 4 Hero Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-2">
            {metricPills.map((pill, idx) => {
              const IconC = pill.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-default group"
                >
                  <div
                    className={`w-10 h-10 rounded-full ${pill.bg} ${pill.border} border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                  >
                    <IconC size={18} style={{ color: pill.color }} />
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
      {/* 2. LIVE PROFIT & LOSS STATEMENT OVERVIEW (SCREENSHOT EMBED) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] -mt-6 sm:-mt-10 mb-10 sm:mb-16 mx-auto px-4 sm:px-6 relative z-10"
      >
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-10 shadow-xl shadow-slate-900/5 border border-slate-200/90">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E11D48] bg-rose-50 border border-rose-200 px-3 py-1 rounded-full mb-2 w-fit">
              <FileSpreadsheet size={14} className="text-[#E11D48]" />
              <span>Live Financial Intelligence</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-tight mb-1 tracking-tight">
              Live Profit &amp; Loss Statement Overview
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-2xl">
              Automatic calculation of trading income, gross profit margins, operating expenses, and net profit in real time.
            </p>
          </div>

          {/* Screenshot Display Container */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200/90 p-2 sm:p-3 mb-6 shadow-inner">
            <img
              src={getAssetUrl('/Screenshot 2026-10-13 105644.png')}
              alt="G Mark ERP Profit & Loss Statement and Trading Account"
              className="w-full h-auto block rounded-xl border border-slate-200 shadow-xs"
              loading="lazy"
            />
          </div>

          {/* 3 Annotation Cards with Color-Coded Top Borders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl p-6 bg-white border border-slate-200/80 border-t-2 border-t-emerald-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center mb-3.5">
                  <TrendingUp size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-normal mb-2 leading-snug">
                  Gross Profit Tracking
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Automatically calculates direct sales, purchase costs, and profit margins for every branch.
                </p>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-white border border-slate-200/80 border-t-2 border-t-blue-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200/80 flex items-center justify-center mb-3.5">
                  <PieChart size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-normal mb-2 leading-snug">
                  Expense &amp; Overhead Tracking
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Separates rent, utilities, payroll, and admin costs to show true net operating profit.
                </p>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-white border border-slate-200/80 border-t-2 border-t-amber-500 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/80 flex items-center justify-center mb-3.5">
                  <MousePointerClick size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-normal mb-2 leading-snug">
                  Click-to-Voucher Drill-Down
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Click any financial figure to inspect the exact underlying bills, receipts, and vouchers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. MULTI-BRANCH LEDGER SELECTOR & CASHFLOW COCKPIT */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm">
          <div className="max-w-2xl mb-6 sm:mb-8">
            <span className="text-xs font-bold uppercase text-[#E11D48] tracking-wider block mb-1">
              Corporate Balance Sheet &amp; Ledger Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Branch Financial Breakdown &amp; Working Capital
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Select a branch below to inspect autonomous cash balance, outstanding debtors (AR), supplier liabilities (AP), and operational surplus.
            </p>
          </div>

          {/* Branch Pill Selector */}
          <div className="flex flex-wrap gap-2.5 pb-6 mb-8 border-b border-slate-200/80">
            {branches.map(branch => {
              const isSelected = selectedBranch === branch.id;
              return (
                <button
                  key={branch.id}
                  onClick={() => setSelectedBranch(branch.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none ${isSelected
                    ? 'bg-gradient-to-br from-rose-50/75 via-white to-white border-2 border-[#E11D48] text-[#E11D48] shadow-md shadow-rose-600/10 -translate-y-0.5'
                    : 'bg-slate-50 text-slate-700 border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/30'
                    }`}
                >
                  {branch.name}
                </button>
              );
            })}
          </div>

          {/* Selected Branch Financial Snapshot (4 KPI Cards with Hover Lift) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">CASH &amp; BANK BALANCE</span>
                <Wallet size={18} className="text-[#E11D48]" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 leading-snug">{currentBranchData.cashBalance}</div>
              <div className="text-xs text-emerald-600 font-semibold mt-1">Reconciled to Date</div>
            </div>

            <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">ACCOUNTS RECEIVABLE</span>
                <ArrowDownRight size={18} className="text-[#059669]" />
              </div>
              <div className="text-2xl font-extrabold text-[#059669] leading-snug">{currentBranchData.receivables}</div>
              <div className="text-xs text-slate-500 mt-1">Customer Invoices Pending</div>
            </div>

            <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">ACCOUNTS PAYABLE</span>
                <ArrowUpRight size={18} className="text-[#DC2626]" />
              </div>
              <div className="text-2xl font-extrabold text-[#DC2626] leading-snug">{currentBranchData.payables}</div>
              <div className="text-xs text-slate-500 mt-1">Vendor Invoices Due</div>
            </div>

            <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">NET WORKING CAPITAL</span>
                <TrendingUp size={18} className="text-[#D97706]" />
              </div>
              <div className="text-2xl font-extrabold text-[#D97706] leading-snug">{currentBranchData.netOperating}</div>
              <div className="text-xs text-slate-500 mt-1">Positive Operating Cushion</div>
            </div>
          </div>

          {/* Receivables & Payables Aging Table (Centered Data Cells & Headers) */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Receivables &amp; Payables Aging Schedule
              </h3>
              <span className="text-xs text-slate-500 font-semibold">Statutory Credit Monitoring</span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider">
                    <th className="py-3 px-4 text-left">Aging Bucket</th>
                    <th className="py-3 px-4 text-center">Customer Receivables</th>
                    <th className="py-3 px-4 text-center">Supplier Payables</th>
                    <th className="py-3 px-4 text-center">Payment Health</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {agingBuckets.map((bucket, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4 text-left font-semibold text-slate-900">
                        {bucket.period}
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-emerald-600">
                        {bucket.receivables}
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-rose-600">
                        {bucket.payables}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-flex items-center justify-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${idx === 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          idx === 1 ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            idx === 2 ? 'bg-amber-50 text-amber-700 border-amber-200' :
                              'bg-rose-50 text-rose-700 border-rose-200'
                          }`}>
                          {bucket.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. FOUR PILLARS OF BRANCH FINANCIAL CONTROL */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-2.5 tracking-tight">
            Complete Multi-Branch Financial Control
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Let local branches manage daily billing independently while giving management instant company-wide visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ledgerFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between ${feat.topBorder}`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${feat.iconBg}`}>
                      <Icon size={20} />
                    </div>
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${feat.badgeBg}`}>
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {feat.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 5. BOTTOM DARK CTA BANNER */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl shadow-slate-900/20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 tracking-tight">
            Gain Complete Visibility Over Every Branch's Cashflow
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Connect with our finance team to set up multi-branch accounts, automated bank matching, and live Profit &amp; Loss dashboards.
          </p>
          <div className="flex justify-center">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
            >
              <span>Contact Our ERP Architect</span>
              <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
