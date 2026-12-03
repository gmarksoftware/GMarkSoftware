import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Users,
  LayoutGrid,
  Sparkles,
  CheckSquare2,
  ChevronRight,
  Link2
} from 'lucide-react';

import { APPLICATIONS } from '../ApplicationsGridSection';
import { getAssetUrl } from '@/utils/asset';

export default function SynkroBoardAppDetailPage({ onBack, onOpenExpertModal, onSelectApp }) {
  const [activeVisualizationTab, setActiveVisualizationTab] = useState(0);

  // 4 Hero Metric Cards
  const metricCards = [
    {
      val: '+42%',
      label: 'Faster project & task completion',
      accentColor: 'text-emerald-600',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '-65%',
      label: 'Fewer status follow-up meetings',
      accentColor: 'text-[#E11D48]',
      borderTop: 'border-t-rose-500'
    },
    {
      val: '5 Views',
      label: 'Kanban, Timeline, List, Calendar & Workload',
      accentColor: 'text-blue-600',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '100%',
      label: 'Clear task ownership & deadline visibility',
      accentColor: 'text-amber-600',
      borderTop: 'border-t-amber-500'
    }
  ];

  // 5 Dynamic Project Views
  const visualizationViews = [
    {
      id: 'kanban',
      title: 'Kanban Board',
      badge: 'VISUAL WORKFLOW',
      color: '#E11D48',
      bgColor: '#FFF1F2',
      desc: 'Drag-and-drop visual workflow stages with custom columns, active-card limits, color labels, subtasks, and clear member ownership.',
      highlights: ['Customizable team stage columns', 'Active-task limits to stop bottlenecks', 'Subtask checklist counters', 'Instant card search & priority labels']
    },
    {
      id: 'gantt',
      title: 'Timeline & Gantt',
      badge: 'SCHEDULE PLANNING',
      color: '#2563EB',
      bgColor: '#EFF6FF',
      desc: 'Clear project schedule bars showing milestones, task durations, and which jobs must finish before the next stage begins.',
      highlights: ['Drag timeline bars to update dates', 'Clear task dependency links', 'Milestone completion markers', 'Multi-project schedule overview']
    },
    {
      id: 'list',
      title: 'Task List',
      badge: 'STRUCTURED EXECUTION',
      color: '#10B981',
      bgColor: '#ECFDF5',
      desc: 'Clean spreadsheet-free list view showing assignees, priority tags, due dates, role ownership, and instant bulk updates.',
      highlights: ['Sort & filter by assignee or due date', 'Role ownership clarity (Responsible & Approver)', 'Quick priority & status updates', 'One-click export to Excel or PDF']
    },
    {
      id: 'calendar',
      title: 'Team Calendar',
      badge: 'DEADLINES & LEAVES',
      color: '#D97706',
      bgColor: '#FFFBEB',
      desc: 'Personalized daily focus schedule synced with project due dates, public holidays, and approved staff leave requests.',
      highlights: ['Personal "My Day" focus agenda', 'Leave-aware deadline alerts', 'Google & Outlook calendar sync', 'Clear weekly milestone view']
    },
    {
      id: 'workload',
      title: 'Workload View',
      badge: 'CAPACITY BALANCE',
      color: '#7C3AED',
      bgColor: '#F5F3FF',
      desc: 'See how many tasks and hours each person carries this week—making it easy to balance work fairly across your entire team.',
      highlights: ['Spot overloaded team members early', 'Reassign tasks in one click', 'Factors in approved leave days', 'Balanced sprint & project pacing']
    }
  ];

  // 13 Core Functional Modules Matrix (Plain-English Descriptions)
  const systemModules = [
    { area: 'Workspace Management', purpose: 'Create dedicated department or client workspaces with clear team roles and access boundaries.', availability: 'Core' },
    { area: 'Project Management', purpose: 'Organize projects with categories, budgets, team rosters, and live completion progress.', availability: 'Core' },
    { area: 'Kanban Task Boards', purpose: 'Move tasks visually across custom workflow columns with stage limits and color labels.', availability: 'Included' },
    { area: 'Task Lists & Subtasks', purpose: 'Track tasks with priorities, due dates, time estimates, subtask checklists, and file uploads.', availability: 'Included' },
    { area: 'Role Ownership Matrix (RACI)', purpose: 'Shows clearly who executes, who approves, and who stays informed on every deliverable.', availability: 'Enterprise' },
    { area: 'Project Timelines & Task Dependencies', purpose: 'Interactive project timelines, milestone tracking, and task dependency links.', availability: 'Included' },
    { area: 'Priority Focus Matrix', purpose: '4-quadrant Urgent vs. Important view so teams tackle high-impact work first.', availability: 'Included' },
    { area: 'Team Calendar & Day Planner', purpose: 'Shared calendar combining project deadlines, daily to-do lists, and company holidays.', availability: 'Included' },
    { area: 'Leave & Availability Sync', purpose: 'Approve staff leaves and automatically adjust affected task deadlines right away.', availability: 'Core' },
    { area: 'Live Team Chat & Threads', purpose: 'Keep project discussions directly inside task cards and team channels without losing context.', availability: 'Included' },
    { area: 'Smart Due-Date & Mention Alerts', purpose: 'Instant desktop and mobile alerts for new task assignments, @mentions, and upcoming deadlines.', availability: 'Included' },
    { area: 'Manager & Executive Dashboards', purpose: 'Role-specific views showing company-wide project health, team progress, and daily focus.', availability: 'Enterprise' },
    { area: 'Role-Based Permissions & Single Sign-On', purpose: 'Quick team onboarding, granular user access controls, and secure company login.', availability: 'Enterprise' }
  ];

  // Stakeholder Cards (Executive Leadership, Project & Team Managers, Individual Contributors)
  const stakeholderRoles = [
    {
      title: 'Executive Leadership',
      badge: 'LEADERSHIP',
      color: '#E11D48',
      topBorder: 'border-t-rose-500',
      bgColor: '#FFF1F2',
      icon: ShieldCheck,
      summary: 'Complete company-wide visibility across projects, department progress, and milestone delivery health.',
      points: [
        'Executive productivity dashboards tracking cross-department project status at a glance.',
        'Strict workspace isolation and role-based access controls protecting sensitive data.',
        'Quick team onboarding and centralized department permissions from one portal.',
        'Builds a transparent, accountable execution culture across every branch.'
      ]
    },
    {
      title: 'Project & Team Managers',
      badge: 'MANAGEMENT',
      color: '#2563EB',
      topBorder: 'border-t-blue-500',
      bgColor: '#EFF6FF',
      icon: Users,
      summary: 'Keep total control over timelines, spot bottlenecks early, and balance workloads fairly.',
      points: [
        'Real-time visibility over project schedules, blockers, and team delivery speed.',
        'Clear task ownership with built-in approval matrices and milestone tracking.',
        'Automatically adjusts task timelines when a team member is on approved leave.',
        'Accelerates delivery using visual Kanban boards with custom columns and work limits.'
      ]
    },
    {
      title: 'Individual Contributors',
      badge: 'DAILY FOCUS',
      color: '#10B981',
      topBorder: 'border-t-emerald-500',
      bgColor: '#ECFDF5',
      icon: CheckSquare2,
      summary: 'Distraction-free daily focus with clear priorities, checklists, and fast in-task team messaging.',
      points: [
        'Clean "Today\'s Focus" list showing your exact tasks and priorities for the day.',
        'Clear checklists, notes, file attachments, and activity updates inside every card.',
        'Built-in team chat and instant notifications without bouncing between separate apps.',
        'Simple one-click leave applications and transparent team holiday calendars.'
      ]
    }
  ];

  // 8 Core Team Productivity Pillars (Symmetrical 4x2 Grid with Odoo Top Borders)
  const productivityPillars = [
    {
      title: '1. Clear Ownership',
      desc: 'Know exactly who owns, reviews, and approves every deliverable with structured accountability.',
      topBorder: 'border-t-rose-500'
    },
    {
      title: '2. Live Team Updates',
      desc: 'Task moves, comments, and progress updates appear instantly for everyone without refreshing.',
      topBorder: 'border-t-blue-500'
    },
    {
      title: '3. Leave-Aware Scheduling',
      desc: 'Connects approved employee leaves directly to timelines so deadlines never catch you off guard.',
      topBorder: 'border-t-emerald-500'
    },
    {
      title: '4. Private & Role-Safe Access',
      desc: 'Keep each department and client workspace strictly separated with role-based permissions.',
      topBorder: 'border-t-amber-500'
    },
    {
      title: '5. Zero-Clutter Simplicity',
      desc: 'Clean, everyday screens that new team members pick up in minutes without heavy training.',
      topBorder: 'border-t-indigo-500'
    },
    {
      title: '6. Flexible Work Views',
      desc: 'Switch effortlessly between Kanban, Timeline, List, Calendar, and Workload views anytime.',
      topBorder: 'border-t-teal-500'
    },
    {
      title: '7. Conversations In Context',
      desc: 'Keep comments, files, and approvals right inside the task card instead of buried in email threads.',
      topBorder: 'border-t-violet-500'
    },
    {
      title: '8. Team Workload & Capacity Balance',
      desc: 'Spot overloaded team members early and rebalance tasks across your team in one click.',
      topBorder: 'border-t-emerald-500'
    }
  ];

  // Connected Ecosystem Applications
  const CONNECTED_APPS = [
    { id: 'erp', name: 'ERP', tag: 'Core Enterprise ERP', desc: 'Double-entry accounting, invoice reconciliation & resource planning', image: getAssetUrl('/ERP Logo.png') },
    { id: 'g-nova-iot', name: 'G-Nova IoT', tag: 'G-Nova Telemetry & 4M ERP', desc: 'Facility telemetry, machine monitoring & preventive work orders', image: getAssetUrl('/g-nova-clean.png') },
    { id: 'g-track', name: 'G Track', tag: 'Field Force & GPS Telemetry', desc: 'Real-time on-field workforce tracking & client visit automation', image: getAssetUrl('/G Track logo.png') },
    { id: 'gram-unnati', name: 'GramUnnati', tag: 'Agri-Commerce Platform', desc: 'Digital marketplace for farmers & rural self-help enterprises', image: getAssetUrl('/gramunnati-clean.png') }
  ];

  const handleAppClick = (targetId) => {
    if (onSelectApp) {
      const found = APPLICATIONS.find(a => a.id === targetId) || { id: targetId };
      onSelectApp(found);
    } else {
      window.history.pushState({ page: 'app-detail', appId: targetId }, '', `/app/${targetId}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', overflowX: 'clip', fontFamily: 'var(--font-sans)' }}>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION WITH Plus Jakarta Sans HEADING & FLOATING SYNKROBOARD LOGO BADGE */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(252, 120, 125, 0.08) 0%, rgba(255, 255, 255, 0) 70%)',
          borderBottom: '1px solid #E2E8F0',
          paddingTop: 'clamp(1.25rem, 2.5vw, 2.25rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 3.5rem)'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto 3rem' }}>

            {/* Headline with Plus Jakarta Sans and floating logo card with hand-drawn arrow */}
            <div className="relative inline-block w-full">

              {/* Floating SynkroBoard Logo Square Card with Curved Arrow */}
              <div
                className="hidden md:flex items-center gap-2 absolute -top-10 right-2 lg:-right-6 z-20 pointer-events-none select-none"
              >
                {/* Hand-drawn Curved Arrow pointing to the headline */}
                <svg
                  className="w-16 h-12 text-[#FC787D] transform -rotate-12"
                  viewBox="0 0 100 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 85,15 C 65,45 35,50 15,35"
                    stroke="#FC787D"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 12,27 L 15,35 L 25,32"
                    stroke="#FC787D"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>

                {/* SynkroBoard Logo Square Card */}
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1.5px solid #CBD5E1',
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 12px 30px -4px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.04)',
                    flexShrink: 0,
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src={getAssetUrl("/SynkroBoard.png")}
                    alt="SynkroBoard Logo"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      borderRadius: '10px'
                    }}
                  />
                </div>
              </div>

              {/* Main Headline */}
              <h1
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.025em',
                  lineHeight: '1.15',
                  margin: '0 0 1rem'
                }}
              >
                All-in-One Enterprise{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10 font-extrabold" style={{ color: '#E11D48' }}>
                    Task Management
                  </span>
                  <svg
                    className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-2.5 sm:h-3.5 pointer-events-none z-0 overflow-visible"
                    viewBox="0 0 260 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 4,14 Q 130,5 256,12 Q 130,20 6,17"
                      fill="#E11D48"
                      fillOpacity="0.25"
                    />
                  </svg>
                </span>
                {' '}&amp; Workspace Ecosystem
              </h1>
            </div>

            <p style={{ fontSize: 'clamp(0.95rem, 1.58vw, 1.1rem)', color: '#475569', lineHeight: '1.65', margin: '0 auto 2rem', maxWidth: '800px' }}>
              Plan projects, assign team tasks, track deadlines, and monitor daily progress in one unified workspace—replacing scattered spreadsheets, missed follow-ups, and endless status meetings.
            </p>

            {/* Hero CTA Button */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenExpertModal}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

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
      {/* 3. PROBLEM & SOLUTION STATEMENT */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #CBD5E1',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              EXECUTIVE CONTEXT
            </span>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              Unifying Strategy with Daily Operational Execution
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.5rem' }}>

            {/* Problem Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-slate-200/90 border-t-2 border-t-rose-500 rounded-2xl p-8 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#DC2626', backgroundColor: '#FEE7E8', padding: '3px 10px', borderRadius: '100px', letterSpacing: '0.04em' }}>
                  THE SILOED REALITY
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.75rem' }}>
                Fragmented Tools &amp; Scattered Task Accountability
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', margin: 0 }}>
                Growing teams often juggle spreadsheets, chat threads, and disconnected trackers. High-level milestones get separated from daily to-dos and staff leave calendars—causing missed deadlines, unclear ownership, overloaded team members, and constant status meetings.
              </p>
            </motion.div>

            {/* Solution Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="bg-white border border-slate-200/90 border-t-2 border-t-emerald-500 rounded-2xl p-8 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#16A34A', backgroundColor: '#DCFCE7', padding: '3px 10px', borderRadius: '100px', letterSpacing: '0.04em' }}>
                  THE SYNKROBOARD ADVANTAGE
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.75rem' }}>
                All-in-One Enterprise Task &amp; Workspace Ecosystem
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', margin: 0 }}>
                SynkroBoard connects project planning with daily execution across desktop web and iOS/Android mobile apps. Teams get instant live task updates, built-in team messaging, clear user permissions, leave-aware deadlines, and complete activity tracking.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. VISUAL ODOO-STYLE SHOWCASE 1: "LEVEL UP YOUR QUALITY OF WORK" (syn1.jpeg) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Odoo Style Heading with Floating Sticky Note */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem', position: 'relative' }}>
            <div className="inline-block relative">

              {/* Floating Executive Quote Sticky Note (Top-Right matching reference) */}
              <div className="hidden sm:flex absolute -top-12 sm:-top-14 -right-4 md:-right-24 z-20 items-start">
                <div className="relative">
                  {/* Speech Bubble Icon on Top */}
                  <div className="absolute -top-4 left-6 z-30">
                    <div className="w-6 h-6 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center text-xs">
                      💬
                    </div>
                  </div>

                  {/* Yellow folded note backing */}
                  <div
                    style={{
                      backgroundColor: '#F59E0B',
                      borderRadius: '16px',
                      padding: '4px',
                      boxShadow: '0 10px 25px rgba(245, 158, 11, 0.28)',
                      transform: 'rotate(2.5deg)'
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '12px',
                        padding: '8px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                      }}
                    >
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#FC787D', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '11px', flexShrink: 0 }}>
                        <span style={{ fontSize: '13px' }}>⚡</span>
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <p style={{ fontSize: '0.78rem', fontWeight: '600', color: '#1E293B', margin: 0, lineHeight: 1.3, fontStyle: 'italic' }}>
                          "When you synchronize everything, you can achieve anything!"
                        </p>
                        <span style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: '500' }}>
                          — SynkroBoard Enterprise Oversight
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Headline */}
              <h2 style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.5rem, 3.5vw, 2.82rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
                margin: 0,
                display: 'inline-flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.35em'
              }}>
                {/* "Level up" with coral/salmon highlighter brush background */}
                <span className="relative inline-block px-3 py-0.5 my-1">
                  <span
                    className="absolute inset-0 rounded-md"
                    style={{
                      backgroundColor: '#FC787D',
                      transform: 'skewX(-4deg) rotate(-1.5deg)',
                      opacity: 0.95
                    }}
                  />
                  <span className="relative z-10 text-white font-bold">
                    Level up
                  </span>
                </span>

                <span>your quality of</span>

                {/* "work" with cyan/teal brush underline */}
                <span className="relative inline-block">
                  <span className="relative z-10" style={{ color: '#0F172A' }}>
                    work
                  </span>
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none z-0 overflow-visible"
                    viewBox="0 0 100 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 2,7 Q 50,1 98,6 Q 50,11 2,8"
                      fill="#00D2B4"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: '640px', margin: '1.25rem auto 0', fontWeight: 400 }}>
              Centralized real-time analytics across all workspaces, active projects, and team members.
            </p>
          </div>

          {/* Elevated Showcase Frame with Elevated Window and Playback Scrubber */}
          <div className="relative w-full max-w-5xl mx-auto">

            {/* Main Application Window Card */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid #CBD5E1',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.12), 0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden'
              }}
            >
              {/* Browser Header Bar */}
              <div style={{
                backgroundColor: '#F8FAFC',
                borderBottom: '1px solid #E2E8F0',
                padding: '0.85rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>

                <div style={{
                  fontSize: '0.78rem',
                  fontWeight: '600',
                  color: '#475569',
                  backgroundColor: '#FFFFFF',
                  padding: '4px 14px',
                  borderRadius: '100px',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                  Dashboard / System Overview
                </div>

                <div style={{ fontSize: '0.75rem', color: '#16A34A', fontWeight: '700', letterSpacing: '0.04em' }}>
                  ● LIVE WEBSOCKET SYNC
                </div>
              </div>

              {/* Real Dashboard Image */}
              <div style={{ padding: '0.85rem', backgroundColor: '#F1F5F9' }}>
                <img
                  src={getAssetUrl("/syn1.jpeg")}
                  alt="SynkroBoard System Overview Dashboard"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0'
                  }}
                />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. VISUAL ODOO-STYLE SHOWCASE 2: "NO SCATTERED TASKS! JUST AUTOMATION" WITH OVERLAPPING CARD & CURVED ARROW (syn2.jpeg) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Odoo Style Handwritten Dual-Line Heading with Cross and Check Badges (Exact Reference 2) */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>

            {/* Line 1: No scattered spreadsheets! */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#FEE7E8',
                  border: '2px solid #EF4444',
                  color: '#DC2626',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: '900',
                  flexShrink: 0
                }}
              >
                ✕
              </span>
              <h2 style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.25rem, 3.34vw, 2.55rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                lineHeight: 1.1,
                margin: 0
              }}>
                No scattered spreadsheets!
              </h2>
            </div>

            {/* Wavy plum brush stroke */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-4px', marginBottom: '4px' }}>
              <svg className="w-56 h-3 text-[#FC787D]" viewBox="0 0 200 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M 4,6 Q 28,1 54,6 T 104,6 T 154,6 T 196,6" />
              </svg>
            </div>

            {/* Line 2: Just live automation & boards */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <h2 style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.25rem, 3.34vw, 2.55rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                lineHeight: 1.1,
                margin: 0
              }}>
                Just synchronized automation
              </h2>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#DCFCE7',
                  border: '2px solid #16A34A',
                  color: '#16A34A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: '900',
                  flexShrink: 0
                }}
              >
                ✓
              </span>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: '620px', margin: '1rem auto 0' }}>
              Experience zero manual tracking. Our intelligent project boards automatically recalculate task deadlines and progress across multi-tenant teams. All you have to do is execute.
            </p>

          </div>

          {/* Overlapping Dual-Card Layout with Hand-Drawn Curved Arrow (Exact Odoo Reference 2) */}
          <div className="relative w-full max-w-5xl mx-auto mt-8">

            {/* Prominent Curved Hand-Drawn Arrow in Berry Plum (#FC787D) pointing from floating card to main board */}
            <div className="hidden lg:block absolute top-6 right-64 z-30 pointer-events-none">
              <svg
                width="90"
                height="80"
                viewBox="0 0 90 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 75,5 C 25,10 15,55 35,70"
                  stroke="#FC787D"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 23,60 L 35,70 L 40,55"
                  stroke="#FC787D"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>

            {/* Floating Overlapping Task Inspector Card (Top-Right) */}
            <div
              className="hidden sm:block absolute -top-8 -right-4 lg:-right-6 z-20"
              style={{
                width: '270px',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                borderRadius: '18px',
                padding: '1.25rem',
                border: '2px solid #334155',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
                transform: 'rotate(2deg)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: '#F97316', backgroundColor: '#FFF7ED', padding: '2px 8px', borderRadius: '100px' }}>
                  ACTIVE SPRINT #12
                </span>
                <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                  Task #104
                </span>
              </div>

              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FFFFFF', margin: '0 0 6px' }}>
                Synkro Board Architecture
              </h4>

              <p style={{ fontSize: '0.75rem', color: '#94A3B8', margin: '0 0 10px' }}>
                Assigned: <strong style={{ color: '#E2E8F0' }}>Super Admin</strong> • 1 Member
              </p>

              {/* Mini Progress Bar */}
              <div style={{ width: '100%', height: '6px', backgroundColor: '#334155', borderRadius: '100px', overflow: 'hidden' }}>
                <div style={{ width: '75%', height: '100%', backgroundColor: '#10B981', borderRadius: '100px' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#10B981', fontWeight: '600', marginTop: '4px' }}>
                <span>In Progress</span>
                <span>75% On-Track</span>
              </div>
            </div>

            {/* Main Application Window Card displaying syn2.jpeg */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid #CBD5E1',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.12), 0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden'
              }}
            >
              {/* Browser Header Bar */}
              <div style={{
                backgroundColor: '#F8FAFC',
                borderBottom: '1px solid #E2E8F0',
                padding: '0.85rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>

                <div style={{
                  fontSize: '0.78rem',
                  fontWeight: '600',
                  color: '#475569',
                  backgroundColor: '#FFFFFF',
                  padding: '4px 14px',
                  borderRadius: '100px',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#0284C7' }} />
                  Workspace / Project Boards
                </div>

                <div style={{ fontSize: '0.75rem', color: '#F97316', fontWeight: '700', letterSpacing: '0.04em' }}>
                  + CREATE PROJECT BOARD
                </div>
              </div>

              {/* Real Project Boards Screenshot */}
              <div style={{ padding: '0.85rem', backgroundColor: '#F1F5F9' }}>
                <img
                  src={getAssetUrl("/syn2.jpeg")}
                  alt="SynkroBoard Project Boards System"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0'
                  }}
                />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. MULTI-VIEW VISUALIZATION ENGINE (INTERACTIVE TABS) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #CBD5E1',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              VERSATILE PROJECT VIEWS
            </span>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              5 Dynamic Project Views Tailored to Every Workflow
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              Switch effortlessly between visual boards, project timelines, structured task lists, team calendars, and workload views:
            </p>
          </motion.div>

          {/* View Tabs */}
          <div className="flex flex-wrap gap-2 pb-2 mb-6">
            {visualizationViews.map((v, idx) => (
              <button
                key={idx}
                onClick={() => setActiveVisualizationTab(idx)}
                className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer border ${activeVisualizationTab === idx
                    ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-md shadow-rose-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-rose-200 hover:bg-rose-50/40'
                  }`}
              >
                {v.title}
              </button>
            ))}
          </div>

          {/* Active View Card */}
          {(() => {
            const currentView = visualizationViews[activeVisualizationTab];
            return (
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  borderRadius: '20px',
                  padding: '2.25rem',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      color: currentView.color,
                      backgroundColor: currentView.bgColor,
                      padding: '4px 12px',
                      borderRadius: '100px',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {currentView.badge}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '500' }}>
                    One-Click Switching • Instant Live Updates
                  </span>
                </div>

                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0F172A', margin: '0 0 0.75rem' }}>
                  {currentView.title}
                </h3>
                <p style={{ fontSize: '1rem', color: '#475569', lineHeight: '1.65', marginBottom: '2rem' }}>
                  {currentView.desc}
                </p>

                <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: '#E11D48', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
                    Key Workspace Highlights
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.85rem' }}>
                    {currentView.highlights.map((h, hIdx) => (
                      <div key={hIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#334155', fontWeight: '500' }}>
                        <CheckCircle2 size={18} style={{ color: currentView.color, flexShrink: 0 }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })()}

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. COMPLETE 13 CORE FUNCTIONAL MODULES MATRIX (CENTERED AVAILABILITY BADGES) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              WORKSPACE CAPABILITIES
            </span>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              13 Core Functional Modules Matrix
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              Every workspace tool built into SynkroBoard to keep teams aligned, on schedule, and stress-free:
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/90 text-slate-800 text-xs font-bold uppercase tracking-wider">
                    <th className="py-4 px-5 sm:px-6 text-left w-[28%]">Module</th>
                    <th className="py-4 px-5 sm:px-6 text-left w-[54%]">Capability &amp; Business Impact</th>
                    <th className="py-4 px-5 sm:px-6 text-center w-[18%]">Availability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {systemModules.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? 'bg-white hover:bg-slate-50/70 transition-colors' : 'bg-slate-50/50 hover:bg-slate-100/40 transition-colors'}
                    >
                      <td className="py-4 px-5 sm:px-6 font-semibold text-slate-900 text-left">
                        {row.area}
                      </td>
                      <td className="py-4 px-5 sm:px-6 text-slate-600 leading-relaxed text-left">
                        {row.purpose}
                      </td>
                      <td className="py-4 px-5 sm:px-6 text-center">
                        <span
                          className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${row.availability === 'Included'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                              : row.availability === 'Core'
                                ? 'bg-blue-50 text-blue-700 border-blue-200/80'
                                : 'bg-rose-50 text-[#E11D48] border-rose-200/80'
                            }`}
                        >
                          {row.availability}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. STAKEHOLDER PERSONAS & ORGANIZATIONAL GOALS */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              ORGANIZATIONAL GOALS &amp; ROLES
            </span>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              Tailored Value for Every Stakeholder
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.5rem' }}>
            {stakeholderRoles.map((role, idx) => {
              const RoleIcon = role.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`bg-white border border-slate-200/90 ${role.topBorder} border-t-2 rounded-2xl p-8 flex flex-col shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: role.bgColor, color: role.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <RoleIcon size={22} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        color: role.color,
                        backgroundColor: role.bgColor,
                        padding: '4px 10px',
                        borderRadius: '100px',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {role.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0F172A', margin: '0 0 0.5rem' }}>
                    {role.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0 0 1.25rem', lineHeight: '1.5' }}>
                    {role.summary}
                  </p>

                  <div style={{ marginTop: 'auto', borderTop: '1px solid #F1F5F9', paddingTop: '1rem' }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {role.points.map((p, pIdx) => (
                        <li key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.82rem', color: '#334155', lineHeight: '1.4' }}>
                          <Check size={15} style={{ color: role.color, flexShrink: 0, marginTop: '2px' }} />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. ENTERPRISE-GRADE PLATFORM ECOSYSTEM */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              ENTERPRISE RELIABILITY
            </span>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              Enterprise-Grade Platform Ecosystem
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-slate-200/90 border-t-2 border-t-blue-500 rounded-2xl p-8 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Enterprise Data Security
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed m-0">
                Keep every department and client workspace private with encrypted backups, strict role permissions, and secure company login.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="bg-white border border-slate-200/90 border-t-2 border-t-emerald-500 rounded-2xl p-8 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Zap size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                99.99% Uptime Reliability
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed m-0">
                Always-on desktop web and iOS/Android mobile apps keep project boards, comments, and approvals synced across teams in real time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="bg-white border border-slate-200/90 border-t-2 border-t-rose-500 rounded-2xl p-8 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-rose-50 text-[#E11D48] flex items-center justify-center mb-4">
                <Link2 size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Seamless ERP &amp; Email Sync
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed m-0">
                Connect tasks straight to your G-Mark ERP work orders, Google/Outlook calendars, and daily email digests without manual copy-paste.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. BUILT FOR EVERYDAY TEAM PRODUCTIVITY (BALANCED 4x2 GRID) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              OUR VALUES &amp; TEAM FOCUS
            </span>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              Built for Everyday Team Productivity
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {productivityPillars.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`bg-white border border-slate-200/90 ${val.topBorder} border-t-2 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={15} className="text-[#E11D48] shrink-0" />
                  <h3 className="text-base font-bold text-slate-900 m-0">
                    {val.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 11. CONNECTED G MARK ECOSYSTEM */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '4rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              INTEGRATED PLATFORM ARCHITECTURE
            </span>
            <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.5rem, 2.64vw, 2.25rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              Seamlessly Connected to the G Mark Ecosystem
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONNECTED_APPS.map((app, idx) => (
              <div
                key={idx}
                onClick={() => handleAppClick(app.id)}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '1.15rem 1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                  transition: 'all 0.2s ease',
                  minHeight: '88px'
                }}
                className="hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div
                  style={{
                    width: '56px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <img
                    src={app.image}
                    alt={app.name}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      width: 'auto',
                      height: 'auto',
                      objectFit: 'contain',
                      display: 'block'
                    }}
                  />
                </div>
                <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h4 style={{
                    fontSize: '0.98rem',
                    fontWeight: '700',
                    color: '#0F172A',
                    margin: '0 0 3px',
                    letterSpacing: '-0.01em',
                    lineHeight: '1.25'
                  }}>
                    {app.name}
                  </h4>
                  <p style={{
                    fontSize: '0.76rem',
                    color: '#C2410C',
                    fontWeight: '600',
                    margin: 0,
                    lineHeight: '1.35',
                    letterSpacing: '0.01em'
                  }}>
                    {app.tag}
                  </p>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 12. BOTTOM CTA BANNER */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid #CBD5E1',
          padding: '5rem 0'
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}
        >

          <span
            style={{
              fontSize: '0.78rem',
              color: '#E11D48',
              fontWeight: '700',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '0.5rem'
            }}
          >
            TRANSFORM TEAM PRODUCTIVITY
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.75rem, 3.17vw, 2.5rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              margin: '0 0 1rem'
            }}
          >
            Ready to Empower Your Teams with SynkroBoard?
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#64748B',
              maxWidth: '680px',
              margin: '0 auto 2rem',
              lineHeight: '1.6'
            }}
          >
            Experience smooth team collaboration, clear task ownership, and live deadline tracking across your entire organization.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Request Live Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </motion.div>
      </section>

    </div>
  );
}
