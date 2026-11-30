import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const SMOOTH_SLOW_EASING = [0.16, 1, 0.3, 1];

export default function OdooComparisonSection() {
  const prefersReduced = useReducedMotion();

  const PAIN_POINTS = [
    { title: 'Multiple Costly Subscriptions', desc: 'Managing 5 to 8 separate software vendors with independent monthly license fees, user tiers, and confusing renewal dates.' },
    { title: 'Time-Consuming Manual Data Entry', desc: 'Teams spend hours downloading Excel files from one tool to upload into another, creating discrepancies and delays.' },
    { title: 'Delayed Business Visibility', desc: 'Key financial and inventory numbers lag days or weeks behind actual factory production and customer shipments.' },
    { title: 'Broken Tool Connections', desc: 'Custom links break whenever an external app updates, causing workflow delays and downtime.' }
  ];

  const GMARK_ADVANTAGES = [
    { title: 'One Connected Workspace', desc: 'Run all your operations in one connected system—with zero manual re-entry across departments.' },
    { title: 'Real-Time Data Sync', desc: 'Factory machine activity instantly updates maintenance work orders, inventory stock, and accounting ledgers.' },
    { title: '100% GST & Billing Ready', desc: 'Automatic GST calculations, HSN codes, and print-ready E-Way bills built straight into daily billing.' },
    { title: 'Lower Long-Term Operating Costs', desc: 'Replace multiple costly tools with one flexible platform built to grow with your business.' }
  ];

  return (
    <section
      className="w-full bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200/60"
      style={{
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">

        {/* Section Heading: Authentic Odoo Style with Smooth Slow Slide Up */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: SMOOTH_SLOW_EASING }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200/80 px-3.5 py-1 rounded-full inline-block mb-3.5">
            Clear Business Advantage
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-900 tracking-tight leading-tight"
            style={{ color: '#1E293B' }}
          >
            No more{' '}
            <span className="text-[#F45D5D] relative inline-block">
              integration headaches.
              {/* Hand-drawn coral underline stroke */}
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#F45D5D]/70 pointer-events-none select-none overflow-visible"
                viewBox="0 0 240 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M 3 8 C 45 2.5, 110 10, 160 4 C 190 0.5, 220 5.5, 237 3.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-svg-draw"
                />
              </svg>
            </span>
          </h2>
          <p
            className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto"
            style={{ color: '#4B5563' }}
          >
            If you use separate software for accounting, maintenance, and field tracking, you&apos;re paying too much and slowing down your daily operations.
          </p>
        </motion.div>

        {/* Side-by-Side Comparison Grid (Smooth Slow Slide Up from Bottom) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left Column: Traditional Fragmented Software */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: SMOOTH_SLOW_EASING }}
            className="p-6 sm:p-9 rounded-3xl bg-slate-50/90 border border-slate-200/90 shadow-2xs"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-7 h-7 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                <X className="w-4 h-4" />
              </span>
              <h3 className="text-xl font-bold text-slate-800">
                Separate, Disconnected Tools
              </h3>
            </div>

            <div className="space-y-5">
              {PAIN_POINTS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-rose-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: G Mark All-in-One Platform */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.1, ease: SMOOTH_SLOW_EASING }}
            className="p-6 sm:p-9 rounded-3xl bg-white border-2 border-[#F45D5D] shadow-[0_16px_40px_-10px_rgba(244,93,93,0.18)] relative overflow-hidden"
          >
            {/* Soft coral-tinted header glow */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-r from-rose-50/80 to-white -z-0 pointer-events-none" />

            <div
              className="absolute top-0 right-0 px-4 py-1 text-[11px] font-bold text-white rounded-bl-xl uppercase tracking-wider shadow-xs bg-[#F45D5D]"
            >
              All-in-One Choice
            </div>

            <div className="relative z-10 flex items-center gap-2.5 mb-6">
              <span className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <Check className="w-4 h-4" />
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                G Mark All-in-One Platform
              </h3>
            </div>

            <div className="relative z-10 space-y-5">
              {GMARK_ADVANTAGES.map((item, idx) => (
                <div key={idx} className="group/item flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover/item:scale-110">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover/item:text-emerald-700 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
