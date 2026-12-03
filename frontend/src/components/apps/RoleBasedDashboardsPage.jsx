import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  SlidersHorizontal,
  CheckSquare,
  Eye,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export default function RoleBasedDashboardsPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const metricCards = [
    {
      val: '4 Role Views',
      label: 'Tailored screens for Leaders, Managers, Staff & Clients',
      accentColor: 'text-blue-600',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '< 100ms',
      label: 'Live charts & task counters update instantly',
      accentColor: 'text-emerald-600',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: 'Instant',
      label: 'One-click PDF & Excel status reports',
      accentColor: 'text-amber-600',
      borderTop: 'border-t-amber-500'
    },
    {
      val: '+35%',
      label: 'Faster daily focus with zero screen clutter',
      accentColor: 'text-[#E11D48]',
      borderTop: 'border-t-rose-500'
    }
  ];

  const roleViews = [
    {
      title: 'Executive Portfolio Summary',
      desc: 'Shows company-wide project health, budget spend, department progress, and major milestone risks in one clean view.',
      badge: 'Executive View',
      topBorder: 'border-t-blue-500',
      icon: Briefcase,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      title: 'Team Lead Operations View',
      desc: 'Tracks sprint pace, overloaded team members, overdue tasks, and pending approvals needing a quick sign-off.',
      badge: 'Manager View',
      topBorder: 'border-t-rose-500',
      icon: SlidersHorizontal,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    },
    {
      title: 'Personal Daily Focus List',
      desc: "Gives each team member a clean list of today's priorities, upcoming deadlines, and active review requests.",
      badge: 'Daily Focus',
      topBorder: 'border-t-emerald-500',
      icon: CheckSquare,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      title: 'Client & Partner Progress Portal',
      desc: 'A branded, read-only view where external clients check milestone status and approved deliverables without seeing internal notes.',
      badge: 'Client Portal',
      topBorder: 'border-t-amber-500',
      icon: Eye,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Check User Role & Access Rules',
      desc: 'Loads the matching dashboard layout and hides restricted financial or private department data automatically.',
      color: '#2563EB',
      topBorder: 'border-t-blue-500',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      step: '02',
      title: 'Pull Live Task & Budget Metrics',
      desc: 'Fetches up-to-the-second completion rates, overdue counts, and budget totals across active projects.',
      color: '#10B981',
      topBorder: 'border-t-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      step: '03',
      title: 'Drag & Resize Custom Widgets',
      desc: 'Users rearrange, pin, or hide summary cards to match how they review work each morning.',
      color: '#D97706',
      topBorder: 'border-t-amber-500',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    },
    {
      step: '04',
      title: 'Send Scheduled Weekly Email Digests',
      desc: 'Delivers clean PDF and Excel progress snapshots to leadership and clients every Monday morning automatically.',
      color: '#E11D48',
      topBorder: 'border-t-rose-500',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    }
  ];

  const options = [
    {
      label: 'Custom Card Layouts',
      value: 'Drag-and-drop widget grid with resizable charts, counters & task lists'
    },
    {
      label: 'Data Privacy & Access',
      value: 'Strict role permissions so users only see projects and budgets cleared for their role'
    },
    {
      label: 'Report Downloads',
      value: 'One-click export to print-ready PDF, PNG charts, and Excel CSV summaries'
    },
    {
      label: 'Display Modes',
      value: 'Full desktop, tablet & mobile support with clean Light and Dark viewing modes'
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
            <span>Executive Visibility</span>
          </div>

          {/* Heading with curved underline beneath "Dashboards" */}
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
            <span>Role-Based </span>
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">Dashboards</span>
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
            Give every role a focused screen instead of cluttered menus. Leadership tracks budgets and major milestones, team leads watch sprint pace and workload bottlenecks, and individual team members see only today&apos;s tasks and upcoming deadlines.
          </p>

          {/* Primary CTA button */}
          <div className="flex justify-center gap-3.5 flex-wrap mb-10">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Book a Walkthrough</span>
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
      {/* 2. FOUR VIEWS BUILT AROUND HOW EACH ROLE WORKS (BALANCED 2x2 GRID) */}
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
            TAILORED ROLE SCREENS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
            Four Views Built Around How Each Role Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Everyone logs into the exact metrics, tasks, and reports relevant to their job—while sensitive budgets stay private.
          </p>
        </motion.div>

        {/* 2x2 Balanced Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {roleViews.map((view, idx) => {
            const IconComponent = view.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`bg-white border border-slate-200/90 ${view.topBorder} border-t-2 rounded-2xl p-6 sm:p-7 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${view.badgeBg}`}>
                      {view.badge}
                    </span>
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${view.iconBg}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {view.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {view.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. HOW PERSONALIZED DASHBOARDS LOAD & UPDATE (CONNECTED ANIMATED CHAIN) */}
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
              How Personalized Dashboards Load &amp; Update
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From role-based login permissions to live chart updates, custom widget layouts, and scheduled weekly email summaries.
            </p>
          </motion.div>

          {/* Connected Flow Chain */}
          <div className="relative">
            {/* Continuous horizontal gradient track on desktop */}
            <div
              className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-blue-200 via-emerald-200 to-rose-200 rounded-full z-0 animate-pulse pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {workflowSteps.map((step, idx) => (
                <div key={idx} className="relative flex flex-col">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.14 }}
                    className={`bg-white border border-slate-200/90 ${step.topBorder} border-t-4 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex-1 flex flex-col justify-between`}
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

                  {/* Desktop connector arrow badge between cards */}
                  {idx < workflowSteps.length - 1 && (
                    <div
                      className="hidden lg:flex absolute -right-3 top-10 w-8 h-8 rounded-full bg-white border-2 border-slate-200 shadow-sm items-center justify-center text-[#E11D48] z-20 pointer-events-none"
                      aria-hidden="true"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}

                  {/* Mobile downward connector */}
                  {idx < workflowSteps.length - 1 && (
                    <div className="flex lg:hidden justify-center my-2 text-slate-400">
                      <ChevronDown className="w-5 h-5 text-slate-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. DASHBOARD CUSTOMIZATION, PRIVACY & EXPORT OPTIONS */}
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
            LAYOUTS, PRIVACY &amp; EXPORTS
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 tracking-tight">
            Dashboard Customization, Privacy &amp; Export Options
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Flexible card layouts, strict row-level data privacy, downloadable reports, and light/dark viewing modes.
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
                  <th className="py-3.5 px-5 sm:px-6 w-1/3">Option</th>
                  <th className="py-3.5 px-5 sm:px-6">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {options.map((item, idx) => (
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bg-[#0F172A] rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight relative z-10">
            Give Every Leader, Manager, and Team Member the Right View
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed relative z-10">
            Talk with our product team to see how role-based dashboards cut noise and keep everyone focused.
          </p>

          <div className="flex justify-center relative z-10">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/30 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
