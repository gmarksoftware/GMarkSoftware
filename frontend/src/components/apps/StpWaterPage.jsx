import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Droplets,
  Wind,
  Layers,
  RefreshCw,
  FileCheck,
  ShieldCheck,
  Activity,
  Sparkles,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export default function StpWaterPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const metricCards = [
    {
      val: '35%',
      label: 'Lower aeration blower power bills',
      accentColor: 'text-emerald-600',
      badgeBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '24/7',
      label: 'Live tank level & water quality checks',
      accentColor: 'text-blue-600',
      badgeBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '100%',
      label: 'CPCB & Pollution Board audit ready',
      accentColor: 'text-[#E11D48]',
      badgeBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      borderTop: 'border-t-rose-500'
    },
    {
      val: 'Zero',
      label: 'Tank overflows or dry-pump faults',
      accentColor: 'text-amber-600',
      badgeBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      borderTop: 'border-t-amber-500'
    }
  ];

  const coreTools = [
    {
      title: 'Smart Oxygen & Blower Energy Control',
      desc: 'Maintains ideal 2.0–3.0 mg/L dissolved oxygen in aeration tanks by automatically adjusting air blower speeds to save electricity.',
      badge: 'Blower Energy',
      topBorder: 'border-t-emerald-500',
      icon: Wind,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      title: 'Multi-Tank Level & Overflow Protection',
      desc: 'Tracks live water levels across raw sewage, equalization, aeration, and treated water tanks to prevent overflows and dry-pump runs.',
      badge: 'Level & Overflow',
      topBorder: 'border-t-blue-500',
      icon: Layers,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      title: 'Automatic Filter Backwash Cleaning',
      desc: 'Cleans sand and carbon filtration beds automatically based on running hours or pressure buildup without manual valve operation.',
      badge: 'Filter Cleaning',
      topBorder: 'border-t-amber-500',
      icon: RefreshCw,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    },
    {
      title: 'Pollution Board Compliance Reports',
      desc: 'Logs pH, TSS, COD, BOD, and daily flow rates automatically so your plant is always ready for Pollution Control Board inspections.',
      badge: 'Pollution Board',
      topBorder: 'border-t-rose-500',
      icon: FileCheck,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    }
  ];

  const stepColorStyles = [
    {
      borderTop: 'border-t-blue-500',
      badge: 'bg-blue-50 text-blue-600 border-blue-200 ring-4 ring-blue-50/60',
      eyebrow: 'text-blue-600',
      label: 'STEP 01'
    },
    {
      borderTop: 'border-t-emerald-500',
      badge: 'bg-emerald-50 text-emerald-600 border-emerald-200 ring-4 ring-emerald-50/60',
      eyebrow: 'text-emerald-600',
      label: 'STEP 02'
    },
    {
      borderTop: 'border-t-amber-500',
      badge: 'bg-amber-50 text-amber-600 border-amber-200 ring-4 ring-amber-50/60',
      eyebrow: 'text-amber-600',
      label: 'STEP 03'
    },
    {
      borderTop: 'border-t-rose-500',
      badge: 'bg-rose-50 text-[#E11D48] border-rose-200 ring-4 ring-rose-50/60',
      eyebrow: 'text-[#E11D48]',
      label: 'STEP 04'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Live Tank & Quality Sensing',
      desc: 'Sensors continuously check tank water levels, pH balance, oxygen levels, and flow rates.',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      step: '02',
      title: 'Automatic Pump & Blower Control',
      desc: 'Starts or stops transfer pumps, air blowers, and dosing units automatically based on live tank needs.',
      badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      step: '03',
      title: 'Self-Cleaning Filter Cycles',
      desc: 'Triggers automatic filter backwashing and chemical dosing on schedule with zero manual effort.',
      badgeColor: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      step: '04',
      title: 'Daily Audit & Compliance Logs',
      desc: 'Generates tamper-proof daily water quality reports and sends instant mobile alerts if any reading drifts.',
      badgeColor: 'bg-rose-50 text-[#E11D48] border-rose-200'
    }
  ];

  const equipmentStandards = [
    {
      parameter: 'Water Quality Sensors',
      standard: 'Dissolved Oxygen (DO), pH Level, Flow Meters & Ultrasonic Tank Level Sensors'
    },
    {
      parameter: 'Pumps & Valve Controls',
      standard: '3-Phase Air Blowers, Transfer Pumps, Dosing Pumps & Motorized Valves'
    },
    {
      parameter: 'Compliance Standards',
      standard: 'Central & State Pollution Control Board (CPCB / SPCB) Continuous Monitoring Norms'
    },
    {
      parameter: 'Audit Data Retention',
      standard: '1-Minute Water Quality Logs Stored Securely for 5+ Years'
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
              <span>STP &amp; </span>
              <span className="relative inline-block text-[#E11D48]">
                Water Automation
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
              Automated sewage and effluent water treatment control for factories, commercial complexes, and townships. Balances aeration blowers automatically, monitors tank levels and water quality 24/7, and maintains ready-to-audit Pollution Control Board logs.
            </p>

            {/* Hero CTA Button */}
            <div className="flex justify-center mb-10">
              <button
                onClick={onOpenExpertModal}
                className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
              >
                <span>Schedule Architecture Review</span>
                <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* 4 Hero Metric Cards */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metricCards.map((m, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-5 border border-slate-200/80 border-t-2 ${m.borderTop} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 text-center flex flex-col justify-between`}
              >
                <div>
                  <div className={`text-2xl sm:text-3xl font-extrabold ${m.accentColor} tracking-tight mb-1.5`}>
                    {m.val}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                    {m.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CORE WATER TREATMENT & STP CAPABILITIES (BALANCED 2x2 GRID) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto my-16 px-4 sm:px-6"
      >
        <div className="mb-10 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-2 block">
            SMART WATER TREATMENT CONTROL
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Core Water Treatment &amp; STP Capabilities
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Everything your facility team needs to run sewage and water treatment plants automatically, cut electricity costs, and stay 100% compliant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreTools.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className={`rounded-2xl p-6 bg-white border border-slate-200/80 border-t-2 ${item.topBorder} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center`}>
                      <IconComp size={20} />
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${item.badgeBg}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. 4-STEP AUTOMATED WATER TREATMENT FLOW */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="mb-10 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-2 block">
            HOW IT WORKS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            4-Step Automated Water Treatment Flow
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            How G-Mark monitors water quality, runs pumps and blowers automatically, and records daily compliance logs.
          </p>
        </div>

        <div className="relative">
          {/* Continuous Horizontal Chain Track behind cards on Desktop */}
          <div
            className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-blue-200 via-emerald-200 to-rose-200 rounded-full z-0 animate-pulse pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {workflowSteps.map((stepItem, idx) => {
              const color = stepColorStyles[idx] || stepColorStyles[0];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.14, ease: 'easeOut' }}
                  className={`group bg-white rounded-2xl p-6 border border-slate-200/80 border-t-4 ${color.borderTop} shadow-xs hover:shadow-lg hover:-translate-y-1.5 hover:border-slate-300 transition-all duration-200 flex flex-col justify-between relative`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-flex items-center justify-center font-extrabold text-base px-3 py-1 rounded-xl border ${color.badge} group-hover:scale-110 transition-transform duration-200`}>
                        {stepItem.step}
                      </span>
                      <span className={`text-[11px] font-bold tracking-wider uppercase ${color.eyebrow}`}>
                        {color.label}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base mb-2 leading-snug group-hover:text-slate-950 transition-colors duration-200">
                      {stepItem.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {stepItem.desc}
                    </p>
                  </div>

                  {/* Desktop Floating Chain Connector Badge between cards */}
                  {idx < 3 && (
                    <div
                      className="hidden lg:flex w-8 h-8 rounded-full bg-white border-2 border-slate-200 shadow-sm items-center justify-center text-[#E11D48] z-20 absolute top-12 -translate-y-1/2 -right-4 group-hover:scale-110 group-hover:border-rose-400 group-hover:bg-rose-50 transition-all duration-200 pointer-events-none"
                      aria-hidden="true"
                    >
                      <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  )}

                  {/* Mobile/Tablet Downward Step Connector */}
                  {idx < 3 && (
                    <div
                      className="lg:hidden absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white border-2 border-slate-200 shadow-xs flex items-center justify-center text-[#E11D48] z-20 pointer-events-none"
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. PLANT EQUIPMENT & COMPLIANCE STANDARDS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Plant Equipment &amp; Compliance Standards
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Supported water quality sensors, automated valves and motors, Pollution Board standards, and data history.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200/90">
            <table className="w-full border-collapse text-sm text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider">
                  <th className="p-4 w-1/3 min-w-[200px]">Optimization Parameter</th>
                  <th className="p-4">Standard &amp; Implementation Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {equipmentStandards.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4 font-bold text-slate-900 bg-slate-50/50">
                      {item.parameter}
                    </td>
                    <td className="p-4 text-slate-700 leading-relaxed font-medium">
                      {item.standard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
        className="max-w-6xl mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl shadow-slate-900/20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 tracking-tight">
            Run Your STP &amp; Water Treatment Plant on Autopilot
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Connect with our specialists to set up automated blower control, tank level protection, and Pollution Board compliance logs.
          </p>
          <div className="flex justify-center">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
            >
              <span>Consult a Specialist</span>
              <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
