import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ShoppingCart,
  FileText,
  Truck,
  Receipt,
  Wallet,
  Building2,
  PackageCheck,
  CheckCheck,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  FileSpreadsheet
} from 'lucide-react';

export default function SalesPurchaseOrdersPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const [activeStepSales, setActiveStepSales] = useState(0);
  const [activeStepProcure, setActiveStepProcure] = useState(0);

  const metricPills = [
    {
      label: 'Complete Order Flow',
      sub: 'Sales & purchase cycle in one place',
      icon: ShoppingCart,
      color: '#E11D48',
      bg: 'bg-rose-50',
      border: 'border-rose-200/80'
    },
    {
      label: 'Locked Order Pricing',
      sub: 'Guaranteed rates from quote to bill',
      icon: ShieldCheck,
      color: '#2563EB',
      bg: 'bg-blue-50',
      border: 'border-blue-200/80'
    },
    {
      label: 'Live Stock Receiving',
      sub: 'Instant inventory updates on delivery',
      icon: PackageCheck,
      color: '#059669',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80'
    },
    {
      label: 'Bulk Excel Upload',
      sub: 'Import large order lists in seconds',
      icon: FileSpreadsheet,
      color: '#D97706',
      bg: 'bg-amber-50',
      border: 'border-amber-200/80'
    }
  ];

  const salesSteps = [
    {
      num: '1',
      title: 'Customer Account & Credit Master Setup',
      tag: 'Account Master',
      desc: 'Create and verify customer profile with state code, GSTIN, billing/shipping addresses, and credit terms in Account Master.',
      desc2: 'Master record populates customer search indexes and establishes state identification for automated GST calculation.',
      icon: Building2
    },
    {
      num: '2',
      title: 'Sales Order Creation & Rate Lock',
      tag: 'Demand Booking',
      desc: 'Record buyer requirements including product SKUs, ordered quantities, unit rates, item-level discounts, and delivery deadlines.',
      desc2: 'System reserves stock allocation in warehouse bins, locks contract prices, and triggers internal dispatch work-order queues.',
      icon: ShoppingCart
    },
    {
      num: '3',
      title: 'Sales Delivery Challan & Dispatch',
      tag: 'Fulfillment & Logistics',
      desc: 'Generate delivery challan linked directly to the approved Sales Order, verifying dispatch lot quantities and package numbers.',
      desc2: 'Deducts live inventory from warehouse bins and generates transport proof documentation for carrier handover.',
      icon: Truck
    },
    {
      num: '4',
      title: 'Sales Invoice (SI) & Auto-GST Calculation',
      tag: 'Billing Engine',
      desc: 'Convert dispatched challan into a compliant Sales Invoice. Engine splits taxes into CGST+SGST (intra-state) or IGST (inter-state).',
      desc2: 'Locks immutable financial values, posts receivable debits, and generates print-ready tax invoices with HSN summaries.',
      icon: Receipt
    },
    {
      num: '5',
      title: 'Customer Payment & Bill Settlement',
      tag: 'Accounts Receivable',
      desc: 'Record customer payment via Bank Transfer, Cash, or Cheque with receipt voucher generation.',
      desc2: 'Settlement engine reconciles payment against outstanding invoice bills and posts credit to customer ledger.',
      icon: Wallet
    }
  ];

  const procurementSteps = [
    {
      num: '1',
      title: 'Supplier Setup & GST Verification',
      tag: 'Vendor Master',
      desc: 'Onboard vendor with PAN, MSME certification, GSTIN, payment terms, and mapped supply categories in Master records.',
      desc2: 'Associates vendor state with tax calculation rules and binds valid banking details for automated payout verification.',
      icon: Building2
    },
    {
      num: '2',
      title: 'Purchase Order Creation & Approval',
      tag: 'Procurement Order',
      desc: 'Draft formal Purchase Order specifying raw material / product quantities, agreed purchase rates, and delivery schedules.',
      desc2: 'Supports multi-tier managerial approval and structured Excel bulk import for large procurement schedules.',
      icon: FileText
    },
    {
      num: '3',
      title: 'Goods Receipt (GRN) & Quality Check',
      tag: 'Gate Inward & Inspection',
      desc: 'Warehouse gate officer records physical material inward against PO line-items with gross/tare weights and QC inspection.',
      desc2: 'Tracks partial receipts with remaining quantity balances (e.g. PO: 10 units, GRN: 5 units, Remaining: 5 units).',
      icon: PackageCheck
    },
    {
      num: '4',
      title: 'Supplier Bill & Landed Cost Entry',
      tag: 'Accounts Payable',
      desc: 'Record vendor tax invoice against accepted GRN items, capturing input tax credit (ITC) eligibility and freight expenses.',
      desc2: 'Matches PO rates against vendor bill with tolerance verification and posts liability credit to supplier ledger.',
      icon: Receipt
    },
    {
      num: '5',
      title: 'Supplier Payment & Balance Settlement',
      tag: 'Disbursement & Ledger',
      desc: 'Execute payment voucher debiting supplier payable account and crediting bank/cash contra account.',
      desc2: 'Clears vendor aging liabilities and updates real-time financial balance sheets and audit trail reports.',
      icon: CheckCheck
    }
  ];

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
              <span>Sales &amp; </span>
              <span className="relative inline-block text-[#E11D48]">
                Purchase Orders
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
              <span> Lifecycle</span>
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
              Manage your entire sales and purchasing cycle in one place—from customer quotes, delivery challans, and GST invoices to supplier purchase orders, bulk Excel uploads, and stock receiving.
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
                <span>Request Sales &amp; Purchase Demo</span>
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
      {/* 2. PHASE 1: SALES & DISTRIBUTION CYCLE (Clean 2-Column Side-by-Side Grid) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="py-12 sm:py-16 lg:py-20 border-b border-slate-200/80 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left Column: Heading & 5 Bullet Summary (col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-50 border border-rose-200 text-[#E11D48]">
                <Sparkles size={13} className="text-[#E11D48]" />
                <span>PHASE 1: SALES CYCLE</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Customer Orders, Challans &amp; Invoices
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Connect every customer touchpoint into one continuous workflow—ensuring zero rate errors, real-time inventory deductions, and instant payment settlement.
              </p>

              <div className="flex flex-col gap-2.5 mt-2 bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-200/70">
                {[
                  'Creates customer profiles & sets credit limits and payment terms',
                  'Books Sales Orders with locked item pricing & discounts',
                  'Dispatches goods with Delivery Challans & updates live stock',
                  'Auto-generates GST Tax Invoices & updates customer balances',
                  'Records customer payments & settles pending bills'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-slate-700 text-xs sm:text-sm leading-snug">
                    <div className="w-4 h-4 rounded-full bg-rose-100 text-[#E11D48] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: 5-Step Interactive Timeline (col-span-7) */}
            <div className="lg:col-span-7 relative">
              {/* Vertical connector line */}
              <div className="absolute left-[18px] sm:left-[22px] top-6 bottom-6 w-[2px] bg-slate-200 pointer-events-none" />

              <div className="flex flex-col gap-3.5 sm:gap-4">
                {salesSteps.map((step, index) => {
                  const isActive = activeStepSales === index;
                  const IconComp = step.icon;

                  return (
                    <div
                      key={step.num}
                      className="relative flex items-start gap-3 sm:gap-4 cursor-pointer select-none"
                      onClick={() => setActiveStepSales(prev => prev === index ? -1 : index)}
                    >
                      {/* Step Number Badge */}
                      <div
                        className={`w-9 h-9 sm:w-11 sm:h-11 text-xs sm:text-sm font-bold rounded-full border-2 flex items-center justify-center shrink-0 relative z-10 transition-all duration-200 ${isActive
                          ? 'bg-[#E11D48] border-[#E11D48] text-white shadow-md shadow-rose-600/25 scale-105'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-rose-300'
                          }`}
                      >
                        <span>{step.num}</span>
                      </div>

                      {/* Step Accordion Card */}
                      <div
                        className={`flex-1 min-w-0 p-4 sm:p-5 rounded-2xl transition-all duration-200 border ${isActive
                          ? 'bg-white border-[#E11D48] shadow-lg shadow-rose-600/10 ring-1 ring-rose-500/10'
                          : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isActive ? 'bg-rose-50 text-[#E11D48]' : 'bg-slate-100 text-slate-500'
                                }`}
                            >
                              <IconComp size={16} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] sm:text-[11px] font-bold text-[#E11D48] uppercase tracking-wider block">
                                {step.tag}
                              </span>
                              <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug truncate">
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className={`w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 transition-transform duration-200 shrink-0 ${isActive ? 'rotate-180 text-[#E11D48] border-rose-200' : ''
                              }`}
                          >
                            <ChevronDown size={14} />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3.5 mt-3.5 border-t border-slate-100 flex flex-col gap-2">
                                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                  {step.desc}
                                </p>
                                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                                  {step.desc2}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. PHASE 2: PROCUREMENT & RECEIVING (Clean 2-Column Reversed Grid)        */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="py-12 sm:py-16 lg:py-20 border-b border-slate-200/80 bg-slate-50/60"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left Column: 5-Step Interactive Timeline (col-span-7) */}
            <div className="lg:col-span-7 relative order-2 lg:order-1">
              {/* Vertical connector line */}
              <div className="absolute left-[18px] sm:left-[22px] top-6 bottom-6 w-[2px] bg-slate-200 pointer-events-none" />

              <div className="flex flex-col gap-3.5 sm:gap-4">
                {procurementSteps.map((step, index) => {
                  const isActive = activeStepProcure === index;
                  const IconComp = step.icon;

                  return (
                    <div
                      key={step.num}
                      className="relative flex items-start gap-3 sm:gap-4 cursor-pointer select-none"
                      onClick={() => setActiveStepProcure(prev => prev === index ? -1 : index)}
                    >
                      {/* Step Number Badge: Emerald/Teal Theme */}
                      <div
                        className={`w-9 h-9 sm:w-11 sm:h-11 text-xs sm:text-sm font-bold rounded-full border-2 flex items-center justify-center shrink-0 relative z-10 transition-all duration-200 ${isActive
                          ? 'bg-[#10B981] border-[#10B981] text-white shadow-md shadow-emerald-600/25 scale-105'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-emerald-300'
                          }`}
                      >
                        <span>{step.num}</span>
                      </div>

                      {/* Step Accordion Card */}
                      <div
                        className={`flex-1 min-w-0 p-4 sm:p-5 rounded-2xl transition-all duration-200 border ${isActive
                          ? 'bg-white border-[#10B981] shadow-lg shadow-emerald-600/10 ring-1 ring-emerald-500/10'
                          : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isActive ? 'bg-emerald-50 text-[#10B981]' : 'bg-slate-100 text-slate-500'
                                }`}
                            >
                              <IconComp size={16} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 uppercase tracking-wider block">
                                {step.tag}
                              </span>
                              <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug truncate">
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className={`w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 transition-transform duration-200 shrink-0 ${isActive ? 'rotate-180 text-emerald-600 border-emerald-200' : ''
                              }`}
                          >
                            <ChevronDown size={14} />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3.5 mt-3.5 border-t border-slate-100 flex flex-col gap-2">
                                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                  {step.desc}
                                </p>
                                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                                  {step.desc2}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Heading & 5 Bullet Summary (col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-28 order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 text-emerald-700">
                <Sparkles size={13} className="text-emerald-600" />
                <span>PHASE 2: PROCUREMENT &amp; RECEIVING</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Purchase Orders, Goods Receipts &amp; Stock Inward
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Streamline supplier purchases, gate-inward quality inspections, and landed-cost calculations without manual spreadsheets or invoice discrepancies.
              </p>

              <div className="flex flex-col gap-2.5 mt-2 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs">
                {[
                  'Registers verified suppliers with GST details & payment terms',
                  'Creates Purchase Orders manually or via bulk Excel upload',
                  'Records Goods Received (GRN) with quantity & quality checks',
                  'Matches supplier bills & adds transport or landed costs',
                  'Logs supplier payments & clears pending vendor balances'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-slate-700 text-xs sm:text-sm leading-snug">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. BOTTOM CTA BANNER                                                      */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center"
      >
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Streamline Your Sales &amp; Purchasing Operations
          </h3>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Connect customer orders, stock deliveries, and supplier purchases in one easy workflow.
          </p>
          <div className="flex justify-center">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
