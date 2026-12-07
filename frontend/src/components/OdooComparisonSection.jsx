import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, CircleX, AlertTriangle } from 'lucide-react';
import ProductIconBadge from '@/components/ui/ProductIconBadge';

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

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
      className="w-full bg-white py-16 sm:py-20 border-y border-slate-200/80"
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
          transition={{ duration: 0.42, ease: SMOOTH_EASE }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200/80 px-3.5 py-1 rounded-full inline-block mb-3.5">
            Clear Business Advantage
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            No more{' '}
            <span className="text-[#DC2626] relative inline-block">
              integration headaches.
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#DC2626]/80 pointer-events-none select-none overflow-visible"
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
          <p className="mt-4 text-base sm:text-lg text-[#475569] font-normal leading-relaxed max-w-2xl mx-auto">
            If you use separate software for accounting, maintenance, and field tracking, you&apos;re paying too much and slowing down your daily operations.
          </p>
        </motion.div>

        {/* Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left Column: Traditional Fragmented Software */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="p-6 sm:p-9 rounded-3xl bg-slate-50/80 border border-slate-200/90 border-t-2 border-t-[#D97706] shadow-sm hover:-translate-y-1 hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.12)] transition-all duration-200 ease-out"
          >
            <div className="flex items-center gap-3 mb-6">
              <ProductIconBadge icon={AlertTriangle} variant="amber" size="md" />
              <h3 className="text-xl font-bold text-[#0F172A]">
                Separate, Disconnected Tools
              </h3>
            </div>

            <div className="space-y-5">
              {PAIN_POINTS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CircleX className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" strokeWidth={2.2} />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: G Mark All-in-One Platform */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
            className="p-6 sm:p-9 rounded-3xl bg-white border border-slate-200/90 border-t-2 border-t-[#059669] shadow-[0_16px_40px_-10px_rgba(225,29,72,0.14)] hover:-translate-y-1 hover:shadow-[0_18px_42px_-10px_rgba(15,23,42,0.14)] transition-all duration-200 ease-out relative overflow-hidden"
          >
            {/* Subtle top accent band */}
            <div
              className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(236, 253, 245, 0.7) 0%, rgba(255, 255, 255, 0) 75%)'
              }}
              aria-hidden="true"
            />

            <div className="absolute top-0 right-0 px-4 py-1 text-[11px] font-bold text-white rounded-bl-xl uppercase tracking-wider shadow-xs bg-[#E11D48]">
              All-in-One Choice
            </div>

            <div className="relative z-10 flex items-center gap-3 mb-6">
              <ProductIconBadge icon={CheckCircle2} variant="emerald" size="md" />
              <h3 className="text-xl font-bold text-[#0F172A]">
                G Mark All-in-One Platform
              </h3>
            </div>

            <div className="relative z-10 space-y-5">
              {GMARK_ADVANTAGES.map((item, idx) => (
                <div key={idx} className="group/item flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5 transition-transform duration-200 group-hover/item:scale-110" strokeWidth={2.2} />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A] group-hover/item:text-[#059669] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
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
