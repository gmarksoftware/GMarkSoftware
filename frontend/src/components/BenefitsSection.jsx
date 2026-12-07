import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Wrench, ShieldCheck, Activity } from 'lucide-react';

const SMOOTH_SLOW_EASING = [0.16, 1, 0.3, 1];

const BENEFITS = [
  {
    id: 'zero-duplicate-entry',
    title: 'Zero Duplicate Entry',
    description: 'Enter data once. Purchase, inventory, billing, and accounting update automatically across every branch.',
    icon: Layers,
    iconColor: '#2563EB',
    iconBg: '#EFF6FF',
    metric: '1x Data Entry',
    metricBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
    topStrip: 'border-t-2 border-t-blue-500',
    accentBorder: 'hover:border-blue-300',
    hoverGlow: 'hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.18)]',
    hoverWash: 'hover:bg-blue-50/40'
  },
  {
    id: 'less-machine-downtime',
    title: 'Less Machine Downtime',
    description: 'Schedule preventive maintenance on time and spot shop-floor bottlenecks before production stalls.',
    icon: Wrench,
    iconColor: '#059669',
    iconBg: '#ECFDF5',
    metric: '-40% Downtime',
    metricBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    topStrip: 'border-t-2 border-t-emerald-500',
    accentBorder: 'hover:border-emerald-300',
    hoverGlow: 'hover:shadow-[0_16px_36px_-10px_rgba(5,150,105,0.18)]',
    hoverWash: 'hover:bg-emerald-50/40'
  },
  {
    id: 'gst-audit-ready',
    title: '100% GST & Audit Ready',
    description: 'Generate compliant E-Way bills, tax entries, and consolidated financial reports with zero manual reconciliation.',
    icon: ShieldCheck,
    iconColor: '#D97706',
    iconBg: '#FFFBEB',
    metric: 'Zero Errors',
    metricBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
    topStrip: 'border-t-2 border-t-amber-500',
    accentBorder: 'hover:border-amber-300',
    hoverGlow: 'hover:shadow-[0_16px_36px_-10px_rgba(217,119,6,0.18)]',
    hoverWash: 'hover:bg-amber-50/40'
  },
  {
    id: 'live-multi-site-visibility',
    title: 'Live Multi-Site Visibility',
    description: 'Monitor factory floors, field teams, and fleet movement in real time from desktop or mobile.',
    icon: Activity,
    iconColor: '#2563EB',
    iconBg: '#EFF6FF',
    metric: 'Real-Time Sync',
    metricBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
    topStrip: 'border-t-2 border-t-blue-500',
    accentBorder: 'hover:border-blue-300',
    hoverGlow: 'hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.18)]',
    hoverWash: 'hover:bg-blue-50/40'
  }
];

export default function BenefitsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="w-full bg-white py-16 lg:py-20 relative overflow-hidden">
      {/* Subtle warm ambient backdrop gradient */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(ellipse 70% 40% at 50% 20%, rgba(254, 243, 199, 0.25) 0%, rgba(255, 255, 255, 0) 70%)'
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Editorial Heading with Odoo-Style Hand-Drawn Underline */}
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: SMOOTH_SLOW_EASING }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#059669] bg-emerald-50 border border-emerald-200/80 px-3.5 py-1 rounded-full inline-block mb-3">
            Why Businesses Choose G-Mark
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Built to Save Time, <span className="text-[#DC2626] relative inline-block">
              Cut Downtime
              {/* Hand-drawn crimson underline stroke */}
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#DC2626]/80 pointer-events-none select-none overflow-visible"
                viewBox="0 0 160 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M 2 8 C 35 2.5, 80 10, 115 4 C 135 1, 150 5, 158 3"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-svg-draw"
                />
              </svg>
            </span> &amp; Scale Fast
          </h2>

          <p className="text-xs sm:text-base text-slate-600 mt-3 font-normal max-w-2xl mx-auto leading-relaxed">
            Real operational improvements from day one—before you even dive into individual modules.
          </p>
        </motion.div>

        {/* 4 Outcome Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b, index) => {
            const IconComponent = b.icon;

            return (
              <motion.div
                key={b.id}
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: SMOOTH_SLOW_EASING
                }}
                className={`group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.06)] ${b.hoverGlow} ${b.accentBorder} ${b.hoverWash} hover:-translate-y-1.5 transition-all duration-300 flex flex-col relative overflow-hidden`}
              >
                {/* Subtle top gradient accent strip */}
                <div className={`absolute top-0 left-0 right-0 h-1 w-full ${b.topStrip} opacity-80 group-hover:opacity-100 transition-opacity`} />

                <div>
                  {/* Top Row: Icon Badge & Impact Metric Pill */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 shadow-xs"
                      style={{ backgroundColor: b.iconBg }}
                    >
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" style={{ color: b.iconColor }} />
                    </div>
                    <span className="bg-slate-100 text-slate-600 border border-slate-200/80 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                      {b.metric}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight mb-2.5 group-hover:text-slate-900 transition-colors">
                    {b.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13.5px] text-slate-600 font-normal leading-relaxed">
                    {b.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
