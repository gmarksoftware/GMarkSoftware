import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Lock,
  Languages,
  SlidersHorizontal,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
  Sparkles,
  Smartphone,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export default function DigitalSopsChecklistsPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const metricCards = [
    {
      val: '80%',
      label: 'Fewer human errors on the floor',
      accentColor: 'text-[#E11D48]',
      badgeBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      borderTop: 'border-t-rose-500'
    },
    {
      val: '100%',
      label: 'Mandatory photo proof on jobs',
      accentColor: 'text-emerald-600',
      badgeBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '< 10s',
      label: 'Instant audit record lookup',
      accentColor: 'text-blue-600',
      badgeBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '3 Langs',
      label: 'English, Hindi & regional support',
      accentColor: 'text-amber-600',
      badgeBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      borderTop: 'border-t-amber-500'
    }
  ];

  const coreTools = [
    {
      title: 'Safe-Range Value Checks',
      desc: 'Checks technician meter readings against safe min/max limits and flags any unsafe values immediately.',
      badge: 'Value Guard',
      topBorder: 'border-t-rose-500',
      icon: SlidersHorizontal,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    },
    {
      title: 'Mandatory Photo Proof',
      desc: 'Requires technicians to capture live photos of completed repairs, panel settings, and safety gauges before closing a job.',
      badge: 'Photo Proof',
      topBorder: 'border-t-blue-500',
      icon: Camera,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      title: 'Digital Lockout-Tagout (LOTO) Safety',
      desc: 'Enforces mandatory power-isolation and safety verification checklists before high-risk electrical or machine repairs begin.',
      badge: 'LOTO Safety',
      topBorder: 'border-t-emerald-500',
      icon: Lock,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      title: 'Regional Language & Voice Guidance',
      desc: 'Lets technicians read instructions or listen to voice-guided checklist steps in English, Hindi, or local regional languages.',
      badge: 'Vernacular Floor',
      topBorder: 'border-t-amber-500',
      icon: Languages,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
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
      title: 'Create Digital Checklist',
      desc: 'Build reusable step-by-step checklists with diagrams, safe-value limits, and safety warnings.',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      step: '02',
      title: 'Attach to Maintenance Jobs',
      desc: 'Link checklists automatically to scheduled maintenance or breakdown repair tickets.',
      badgeColor: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      step: '03',
      title: 'Guided Mobile Walkthrough',
      desc: 'Technicians follow steps one by one on mobile, entering readings and taking photos.',
      badgeColor: 'bg-rose-50 text-[#E11D48] border-rose-200'
    },
    {
      step: '04',
      title: 'Supervisor Review & Sign-Off',
      desc: 'Supervisors verify completed steps and sign off digitally with a permanent audit log.',
      badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    }
  ];

  const plantStandards = [
    {
      parameter: 'Checklist Inputs',
      standard: 'Yes / No Toggles, Number Readings, Text Notes, Photos & Digital Signatures'
    },
    {
      parameter: 'Photo Evidence Storage',
      standard: 'Secure cloud storage with automatic date, time & location stamps'
    },
    {
      parameter: 'Version & Change History',
      standard: 'Full revision history with engineering manager approval workflows'
    },
    {
      parameter: 'Offline Mobile Mode',
      standard: 'Works smoothly without internet and auto-syncs once back online'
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
              <span>Digital SOPs &amp; </span>
              <span className="relative inline-block text-[#E11D48]">
                Checklists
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
              Turn paper instruction binders into easy, step-by-step mobile checklists. Enforce exact order of steps, automatic safe-range checks on meter readings, and mandatory photo proof before any job is signed off.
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
      {/* 2. CORE DIGITAL CHECKLIST TOOLS (BALANCED 2x2 GRID) */}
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
            SMART SHOP-FLOOR GUIDANCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Core Digital Checklist Tools
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Everything your team needs to follow exact safety steps, capture photo evidence, and work in their preferred language.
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
      {/* 3. 4-STEP DIGITAL CHECKLIST WORKFLOW */}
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
            4-Step Digital Checklist Workflow
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            From creating standard operating checklists to mobile execution and supervisor sign-off.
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
      {/* 4. CHECKLIST FEATURES & PLANT STANDARDS */}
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
              Checklist Features &amp; Plant Standards
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Flexible input options, tamper-proof photo records, version history, and full offline mobile support.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200/90">
            <table className="w-full border-collapse text-sm text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider">
                  <th className="p-4 w-1/3 min-w-[200px]">Checklist Feature</th>
                  <th className="p-4">Standard &amp; Capability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {plantStandards.map((item, idx) => (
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
            Standardize Every Repair &amp; Safety Check on Mobile
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Connect with our specialists to turn your paper checklists and safety procedures into interactive mobile workflows.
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
