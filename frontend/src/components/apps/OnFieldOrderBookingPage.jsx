import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Tag,
  Gift,
  Boxes,
  MessageSquareText,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export default function OnFieldOrderBookingPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const metricCards = [
    {
      val: '< 60 Sec',
      label: 'Fast order entry straight to warehouse',
      accentColor: 'text-blue-600',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '0.0%',
      label: 'Zero pricing or calculation mistakes',
      accentColor: 'text-[#E11D48]',
      borderTop: 'border-t-rose-500'
    },
    {
      val: '+45%',
      label: 'Higher sales from auto-applied offers',
      accentColor: 'text-emerald-600',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '100% Offline',
      label: 'Full product catalog works without signal',
      accentColor: 'text-amber-600',
      borderTop: 'border-t-amber-500'
    }
  ];

  const coreCapabilities = [
    {
      title: 'Custom Dealer & Retailer Price Lists',
      desc: "Automatically loads each shop's assigned wholesale price tier, credit limit, and GST tax rates with zero manual guesswork.",
      badge: 'Custom Pricing',
      topBorder: 'border-t-blue-500',
      icon: Tag,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      title: 'Automatic Trade Schemes & Free-Item Offers',
      desc: 'Applies volume discounts, combo deals, and free goods (e.g., Buy 10 Boxes, Get 1 Free) automatically at checkout.',
      badge: 'Auto Offers',
      topBorder: 'border-t-amber-500',
      icon: Gift,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    },
    {
      title: 'Live Warehouse Stock Availability',
      desc: 'Shows real-time available stock before the rep confirms an order—preventing promises on out-of-stock items.',
      badge: 'Live Stock Check',
      topBorder: 'border-t-emerald-500',
      icon: Boxes,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      title: 'Instant WhatsApp & PDF Order Receipt',
      desc: "Sends a clean, itemized order summary directly to the shopkeeper's WhatsApp the moment the order is booked.",
      badge: 'WhatsApp Summary',
      topBorder: 'border-t-rose-500',
      icon: MessageSquareText,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Select Shop & View Credit Balance',
      desc: 'Sales rep selects the retail store to see their custom price list, pending dues, and past order history.',
      color: '#2563EB',
      topBorder: 'border-t-blue-500',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      step: '02',
      title: 'Browse Catalog & Add Quantities',
      desc: 'Search by brand, category, or barcode scan—and enter box or piece quantities in seconds.',
      color: '#10B981',
      topBorder: 'border-t-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      step: '03',
      title: 'Auto-Apply Schemes & GST Total',
      desc: 'App automatically calculates free-item offers, dealer discounts, and exact GST invoice totals.',
      color: '#D97706',
      topBorder: 'border-t-amber-500',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    },
    {
      step: '04',
      title: 'Send Direct to Warehouse & Billing',
      desc: 'Submits the confirmed order straight to warehouse packing and sends an instant WhatsApp summary to the buyer.',
      color: '#E11D48',
      topBorder: 'border-t-rose-500',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    }
  ];

  const specs = [
    {
      label: 'Offline Product Catalog',
      value: 'Fast Offline Product Database Holding 50,000+ Items & Images'
    },
    {
      label: 'Offers & Scheme Rules',
      value: 'Volume Discounts, Slab Offers, Free Goods & Combo Trade Promos'
    },
    {
      label: 'Receipt & Invoice Printing',
      value: 'Mobile Bluetooth Thermal Printer Support + Instant WhatsApp PDF'
    },
    {
      label: 'Billing & Stock Sync',
      value: 'Direct Sync with G-Mark Sales Orders, Warehouse Stock & GST Billing'
    }
  ];

  return (
    <div
      className="min-h-screen overflow-x-clip"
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
          borderRadius: '0 0 1.5rem 1.5rem',
          boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Ambient top radial gradient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[380px] bg-gradient-to-b from-red-100/40 via-rose-50/20 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
          aria-hidden="true"
        />

        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse" />
            <span>Mobile B2B Orders &amp; Trade Schemes</span>
          </div>

          {/* Heading with curved underline beneath "Order Booking" */}
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(2.1rem, 4.2vw, 3.87rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              marginBottom: '1.25rem'
            }}
          >
            <span>On-Field Digital </span>
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10 text-[#E11D48]">Order Booking</span>
              <svg
                className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-3 sm:h-3.5 pointer-events-none z-0 overflow-visible"
                viewBox="0 0 100 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M 2,7 Q 50,1 98,6 Q 50,11 2,8"
                  fill="#E11D48"
                  className="animate-svg-draw"
                />
              </svg>
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.98rem, 1.7vw, 1.15rem)',
              color: '#4B5563',
              maxWidth: '840px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.65,
              fontWeight: 400
            }}
          >
            Let field sales reps take retail and wholesale orders right inside the customer&apos;s shop. Browse full offline product catalogs, check live warehouse stock, apply dealer discounts and free-item schemes automatically, and send orders straight to billing.
          </p>

          {/* Primary CTA button */}
          <div className="flex justify-center gap-3.5 flex-wrap mb-10">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 4 Hero Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {metricCards.map((m, idx) => (
              <div
                key={idx}
                className={`bg-white border border-slate-200/90 ${m.borderTop} border-t-2 rounded-2xl p-5 text-left shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
              >
                <div className={`text-2xl sm:text-3xl font-extrabold ${m.accentColor} tracking-tight mb-1`}>
                  {m.val}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CORE FIELD SALES & ORDER BOOKING TOOLS (BALANCED 2x2 GRID) */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
            SMART MOBILE ORDER &amp; SCHEME BOOKING
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
            Core Field Sales &amp; Order Booking Tools
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Everything sales reps and distributors need to book error-free orders on the spot, apply dealer pricing, and send instant WhatsApp summaries.
          </p>
        </motion.div>

        {/* 2x2 Balanced Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {coreCapabilities.map((tool, idx) => {
            const IconComponent = tool.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35 }}
                className={`bg-white border border-slate-200/90 ${tool.topBorder} border-t-2 rounded-2xl p-6 sm:p-7 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${tool.badgeBg}`}>
                      {tool.badge}
                    </span>
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${tool.iconBg}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. 4-STEP SHOP-TO-WAREHOUSE ORDER CHAIN (CONNECTED ANIMATED FLOW) */}
      {/* ========================================================================= */}
      <section className="bg-slate-50/70 border-y border-slate-200/70 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
          >
            <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
              HOW IT WORKS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
              4-Step Shop-to-Warehouse Order Chain
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              How reps select a retailer, pick items with automatic discounts, and push confirmed orders straight to warehouse dispatch.
            </p>
          </motion.div>

          {/* Connected Flow Chain */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {workflowSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35 }}
                className={`bg-white border border-slate-200/90 ${step.topBorder} border-t-4 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-2xl font-black tracking-tight"
                      style={{ color: step.color }}
                    >
                      {step.step}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${step.badgeBg}`}>
                      STEP {step.step}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. MOBILE ORDER BOOKING & BILLING STANDARDS (SPECIFICATIONS TABLE) */}
      {/* ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
            CATALOG &amp; BILLING CAPABILITIES
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 tracking-tight">
            Mobile Order Booking &amp; Billing Standards
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Offline catalog capacity, supported discount rules, receipt printing, and direct billing sync.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/90 text-slate-700 text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-5 sm:px-6 w-1/3">Ordering Feature</th>
                  <th className="py-3.5 px-5 sm:px-6">Real-World Operational Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {specs.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-5 sm:px-6 font-semibold text-slate-900 bg-slate-50/40">
                      {item.label}
                    </td>
                    <td className="py-4 px-5 sm:px-6 text-slate-700 font-medium">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 5. BOTTOM DARK CTA BANNER */}
      {/* ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35 }}
          className="bg-[#0F172A] rounded-3xl p-8 md:p-12 text-center text-white shadow-xl"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Book Wholesale &amp; Retail Orders Faster with Zero Pricing Errors
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Connect with our specialists to set up offline mobile order catalogs, automated trade schemes, and instant warehouse dispatch sync.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
