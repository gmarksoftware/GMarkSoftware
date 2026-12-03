import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ProductIconBadge from './ui/ProductIconBadge';
import {
  ShieldCheck,
  BarChart3,
  Layers,
  Headphones,
  CheckCircle2,
  Lock,
  Activity,
  ArrowUpRight
} from 'lucide-react';

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const VISION_FEATURES = [
  {
    id: 'data-privacy',
    title: 'Complete Data Safety',
    category: 'Data Security',
    tag: 'DATA SECURITY',
    icon: ShieldCheck,
    badgeVariant: 'emerald',
    topBorder: 'border-t-2 border-t-[#059669]',
    iconColor: '#10b981',
    iconBg: '#ecfdf5',
    iconBorder: '#a7f3d0',
    description:
      'Your business records stay protected with bank-grade encryption, role-based staff permissions, and regular safety checks.',
    mockup: {
      badge: 'Complete Data Protection',
      headline: 'Bank-Grade Privacy Active',
      metricLabel: 'Security Level',
      metricValue: 'Fully Secured',
      points: [
        'End-to-end encryption for all business records',
        'Strict role-based access for every team member',
        'Complete history of every user action'
      ]
    }
  },
  {
    id: 'detailed-insights',
    title: 'Real-Time Business Insights',
    category: 'Live Reports',
    tag: 'LIVE REPORTS',
    icon: BarChart3,
    badgeVariant: 'blue',
    topBorder: 'border-t-2 border-t-[#2563EB]',
    iconColor: '#0284c7',
    iconBg: '#f0f9ff',
    iconBorder: '#bae6fd',
    description:
      'Track live machine performance and daily numbers on one screen—helping you spot issues early and make faster decisions.',
    mockup: {
      badge: 'Live Analytics Engine',
      headline: 'Automated Issue Detection',
      metricLabel: 'Operational Efficiency',
      metricValue: '+28.4% Faster',
      points: [
        'Instant alerts on abnormal machine metrics',
        'Continuous live shop-floor data streaming',
        'Automated executive reports & KPI summaries'
      ]
    }
  },
  {
    id: 'versatility',
    title: 'Works With Your Existing Tools',
    category: 'Easy Integration',
    tag: 'EASY INTEGRATION',
    icon: Layers,
    badgeVariant: 'amber',
    topBorder: 'border-t-2 border-t-[#D97706]',
    iconColor: '#f97316',
    iconBg: '#fff7ed',
    iconBorder: '#fed7aa',
    description:
      'Connect smoothly with the software and machines you already use—cutting manual work and keeping every department in sync.',
    mockup: {
      badge: 'Seamless Tool Integration',
      headline: 'Connected Business Tools',
      metricLabel: 'System Compatibility',
      metricValue: '100% Plug & Play',
      points: [
        'Smooth connection to existing accounting & ERP tools',
        'Standard sensor and industrial device support',
        'Custom automated workflows across departments'
      ]
    }
  },
  {
    id: 'customer-experience',
    title: 'Dedicated Onboarding & Support',
    category: '24/7 Support',
    tag: '24/7 SUPPORT',
    icon: Headphones,
    badgeVariant: 'crimson',
    topBorder: 'border-t-2 border-t-[#E11D48]',
    iconColor: '#e11d48',
    iconBg: '#fff1f2',
    iconBorder: '#fecdd3',
    description:
      "Our support team responds quickly to keep your operations running smoothly—guiding you through setup, training, and every future upgrade.",
    mockup: {
      badge: 'Dedicated Customer Support',
      headline: '24/7 Expert Assistance',
      metricLabel: 'Average Response Time',
      metricValue: '< 45 Seconds',
      points: [
        'Dedicated account manager for your business',
        'Hands-on onboarding, staff training & support',
        '99.8% Verified customer satisfaction rating'
      ]
    }
  }
];

// Subcomponent: Live Operational Telemetry Stream Card
function TelemetryDashboardCard({ isMobile = false }) {
  return (
    <div className={`w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-lg sm:shadow-2xl ring-1 ring-slate-900/5 ${isMobile ? 'p-3.5 sm:p-5' : 'p-3.5 sm:p-5 lg:p-6'} relative transition-all duration-300`}>

      {/* Window Bar with Browser Controls */}
      <div className="flex items-center justify-between pb-3 sm:pb-3.5 mb-3.5 sm:mb-4 border-b border-slate-100">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span className="ml-2 text-[10.5px] sm:text-[11px] font-semibold text-slate-500 hidden xs:inline-block sm:inline-block">
            Live Operations Dashboard
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[9.5px] sm:text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-md uppercase tracking-wider">
            Live Updates
          </span>
        </div>
      </div>

      {/* Dashboard Metrics Header */}
      <div className="mb-3.5 sm:mb-4">
        <div className="flex items-center justify-between mb-2.5 sm:mb-3">
          <div>
            <h4 className="text-[11px] sm:text-xs font-bold text-slate-800 uppercase tracking-wider">
              Live Operations Overview
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500">Connected Machines &amp; Business Data</p>
          </div>
          <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded-md shrink-0">
            Real-Time Sync
          </span>
        </div>

        {/* 3 Metric Cards - Fluid Mobile Grid & Centered Alignment */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50/90 border border-slate-100 text-center sm:text-left flex flex-col justify-center">
            <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium block mb-0.5 truncate">Live Data Speed</span>
            <span className="text-[12px] sm:text-sm font-extrabold text-slate-800 truncate">Instant</span>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50/90 border border-slate-100 text-center sm:text-left flex flex-col justify-center">
            <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium block mb-0.5 truncate">System Uptime</span>
            <span className="text-[12px] sm:text-sm font-extrabold text-emerald-600 truncate">99.98%</span>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50/90 border border-slate-100 text-center sm:text-left flex flex-col justify-center">
            <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium block mb-0.5 truncate">Security</span>
            <span className="text-[12px] sm:text-sm font-extrabold text-slate-800 truncate">Bank-Grade</span>
          </div>
        </div>
      </div>

      {/* Visual Area Telemetry Curve Graph */}
      <div className="mb-3 sm:mb-4 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-slate-50/80 border border-slate-100">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10.5px] sm:text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-blue-600" />
            Efficiency Growth
          </span>
          <span className="text-[10px] sm:text-[10.5px] font-bold text-emerald-600">+18.4% Efficiency</span>
        </div>

        <div className="w-full h-16 sm:h-20 overflow-hidden">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 300 70" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id={isMobile ? "areaGradientMobile" : "areaGradientOdoo"} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 55 Q 35 48, 70 35 T 140 38 T 210 20 T 280 12 L 300 15 L 300 70 L 0 70 Z"
              fill={`url(#${isMobile ? "areaGradientMobile" : "areaGradientOdoo"})`}
            />
            <path
              d="M 0 55 Q 35 48, 70 35 T 140 38 T 210 20 T 280 12 L 300 15"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="210" cy="20" r="3.5" fill="#2563EB" />
            <circle cx="280" cy="12" r="4.5" fill="#ffffff" stroke="#2563EB" strokeWidth="2.5" />
          </svg>
        </div>
      </div>

      {/* Operational Pipeline Stream Rows */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between p-2 rounded-lg sm:rounded-xl bg-white border border-slate-100 text-[10.5px] sm:text-[11px]">
          <div className="flex items-center gap-2 truncate mr-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
            <span className="font-semibold text-slate-800 truncate">Preventive Maintenance</span>
          </div>
          <span className="text-[9.5px] sm:text-[10px] font-bold text-emerald-600 shrink-0">Optimal (0 Latency)</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg sm:rounded-xl bg-white border border-slate-100 text-[10.5px] sm:text-[11px]">
          <div className="flex items-center gap-2 truncate mr-2">
            <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0"></span>
            <span className="font-semibold text-slate-800 truncate">Live Machine Monitoring</span>
          </div>
          <span className="text-[9.5px] sm:text-[10px] font-bold text-sky-600 shrink-0">Active &amp; Telemetric</span>
        </div>
      </div>

    </div>
  );
}

// Subcomponent: Zero-Trust Security / Active Feature Mockup Card
function SecurityFeatureCard({ activeFeature, isMobile = false }) {
  return (
    <div
      className={`w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/5 ${isMobile ? 'p-4 sm:p-5' : 'p-3.5 sm:p-5'} transition-all duration-200`}
    >
      {/* Floating Card Header */}
      <div className="flex items-center justify-between pb-2 sm:pb-2.5 mb-2.5 sm:mb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <ProductIconBadge
            icon={activeFeature.icon}
            variant={activeFeature.badgeVariant || 'emerald'}
            size="sm"
          />
          <span className="text-[11px] font-bold text-[#0F172A] truncate">
            {activeFeature.mockup.badge}
          </span>
        </div>
      </div>

      {/* Headline & Metric */}
      <div className="mb-2.5 sm:mb-3">
        <span className="text-[9.5px] sm:text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
          {activeFeature.mockup.metricLabel}
        </span>
        <div className="flex items-baseline justify-between mt-0.5">
          <span className="text-sm sm:text-base lg:text-lg font-bold text-slate-900">
            {activeFeature.mockup.headline}
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-[#FC787D]">
            {activeFeature.mockup.metricValue}
          </span>
        </div>
      </div>

      {/* Verified Checklist Points */}
      <div className="space-y-1.5 sm:space-y-2">
        {activeFeature.mockup.points.map((pt, idx) => (
          <div key={idx} className="flex items-start gap-2 text-[10.5px] sm:text-[11px] text-slate-600 leading-tight">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
            <span>{pt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DataVisionSection() {
  const [activeFeatureId, setActiveFeatureId] = useState('data-privacy');
  const previewTopRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const activeFeature = VISION_FEATURES.find((f) => f.id === activeFeatureId) || VISION_FEATURES[0];

  const handleCardSelect = (featureId) => {
    setActiveFeatureId(featureId);
    requestAnimationFrame(() => {
      previewTopRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <section
      id="data-vision-section"
      className="relative w-full bg-white py-16 lg:py-20 overflow-x-clip"
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* Lightweight GPU Radial Ambient Glow (Zero filter blur) */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(ellipse 50% 45% at 88% 30%, rgba(225, 29, 72, 0.04) 0%, transparent 75%), radial-gradient(ellipse 45% 40% at 12% 85%, rgba(5, 150, 105, 0.03) 0%, transparent 75%)'
        }}
        aria-hidden="true"
      />

      {/* Main Section Content Wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">

        {/* ========================================================================= */}
        {/* PART 1: THE ASYMMETRIC TWO-COLUMN SPLIT SHOWCASE                          */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 xl:gap-20 items-center">

          {/* LEFT COLUMN */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="lg:col-span-5 xl:col-span-6 flex flex-col justify-center text-left"
          >



            {/* Authentic Enterprise Official Headline */}
            <h2
              className="text-slate-900 tracking-tight text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-extrabold leading-[1.2] sm:leading-[1.18]"
              style={{
                color: '#0F172A',
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
              }}
            >
              Let Your Data Take Your Business to{' '}
              <span className="text-[#F45D5D] relative inline-block">
                Higher Grounds.
                {/* Hand-drawn coral underline stroke */}
                <svg
                  className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#F45D5D]/70 pointer-events-none select-none overflow-visible"
                  viewBox="0 0 220 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 3 8 C 45 2.5, 100 10, 150 4 C 180 1, 205 5, 217 3.5"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-svg-draw"
                  />
                </svg>
              </span>
            </h2>

            {/* Subtitle / Paragraphs (100% Exact Content Preserved) */}
            <div className="text-slate-600 font-normal text-[14px] sm:text-[15.5px] leading-relaxed mt-4 sm:mt-6 mb-6 sm:mb-8 space-y-2.5 sm:space-y-3.5 max-w-xl">
              <p className="leading-relaxed">
                We build easy-to-use digital platforms that help factories and businesses move smoothly from manual processes to smart, connected operations.
              </p>
              <p className="text-slate-500 leading-relaxed text-[13.5px] sm:text-[14.5px]">
                Our practical software solutions make this shift effortless—simplifying daily workflows, boosting efficiency, and driving steady growth.
              </p>
            </div>

            {/* Quick Authority & Trust Metric Bar - Mobile Touch-Friendly Badge Formatting */}
            <div className="pt-4 sm:pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-2 sm:gap-x-8 text-slate-700 text-xs sm:text-[13px] font-semibold mb-6 sm:mb-8 lg:mb-0">
              <div className="flex items-center gap-1.5 px-2.5 py-1 sm:p-0 rounded-lg bg-slate-100/70 sm:bg-transparent border border-slate-200/60 sm:border-0 shadow-2xs sm:shadow-none">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                <span>99.98% Live Uptime</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 sm:p-0 rounded-lg bg-slate-100/70 sm:bg-transparent border border-slate-200/60 sm:border-0 shadow-2xs sm:shadow-none">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                <span>100% Data Protection</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 sm:p-0 rounded-lg bg-slate-100/70 sm:bg-transparent border border-slate-200/60 sm:border-0 shadow-2xs sm:shadow-none">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                <span>Dedicated Support</span>
              </div>
            </div>

          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            ref={previewTopRef}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
            className="lg:col-span-7 xl:col-span-6 relative w-full pt-1 sm:pt-4 lg:pt-0 scroll-mt-24"
          >
            {/* =================================================================== */}
            {/* A. MOBILE / TABLET OPTIMIZED INTERACTIVE SHOWCASE VIEW (<lg)        */}
            {/* =================================================================== */}
            <div className="block lg:hidden w-full max-w-lg mx-auto">

              {/* 1. Mobile Header & Feature Navigation */}
              <div className="w-full flex flex-col items-center mb-3.5">

                {/* Zero-Trust Security Element (Centered, balanced & prominently visible) */}
                <div className="inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white border border-slate-200/90 shadow-xs text-xs font-bold text-slate-900 select-none">
                  <Lock className="w-3.5 h-3.5 text-[#FC787D]" />
                  <span>Zero-Trust Security</span>
                </div>

                {/* Touch-friendly Pillar Filter Chips (Quick feature preview on mobile) */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full py-2.5 px-1 mt-1">
                  {VISION_FEATURES.map((feat) => {
                    const isSelected = activeFeatureId === feat.id;
                    const IconComp = feat.icon;
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => setActiveFeatureId(feat.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-all border ${isSelected
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs scale-[1.02]'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                          }`}
                      >
                        <IconComp className="w-3 h-3" style={{ color: isSelected ? '#ffffff' : feat.iconColor }} />
                        <span>{feat.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Interactive Active Card Container: Zero Trust Security Showcase */}
              <div className="w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`mobile-security-${activeFeature.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="w-full"
                  >
                    <SecurityFeatureCard activeFeature={activeFeature} isMobile={true} />
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* =================================================================== */}
            {/* B. DESKTOP MULTI-LAYERED FLOATING UI MOCKUP (PRESERVED 100%) (>=lg)  */}
            {/* =================================================================== */}
            <div className="hidden lg:block relative w-full">
              <div className="relative w-full flex flex-col items-center justify-center">

                {/* LAYER 1: BASE MAIN DASHBOARD CARD */}
                <div className="w-full max-w-[520px]">
                  <TelemetryDashboardCard isMobile={false} />
                </div>

                {/* LAYER 2: OVERLAPPING FLOATING CARD */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, y: 15, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="w-full lg:max-w-[350px] xl:max-w-[380px] z-20 lg:absolute lg:-bottom-8 lg:-right-3 xl:-bottom-10 xl:-right-6"
                  >
                    <SecurityFeatureCard activeFeature={activeFeature} isMobile={false} />
                  </motion.div>
                </AnimatePresence>

              </div>
            </div>

          </motion.div>

        </div>

        {/* ========================================================================= */}
        {/* PART 2: THE 4 CORE FEATURES STRUCTURED MICRO-GRID SHOWCASE                 */}
        {/* ========================================================================= */}
        <div className="hidden md:block mt-6 sm:mt-8 lg:mt-10">

          {/* Section Divider Bar */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="flex items-center gap-3 sm:gap-4 mb-3.5 sm:mb-4"
          >
            <span className="text-[10px] sm:text-[11px] font-bold text-[#475569] uppercase tracking-widest">
              Why Businesses Trust Our Platform
            </span>
            <div className="h-px flex-1 bg-slate-200/80" />
          </motion.div>

          {/* 4 Feature Cards Grid: 4 Columns on Desktop, 2 on Tablet, 1 on Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full">
            {VISION_FEATURES.map((item, index) => {
              const isActive = activeFeatureId === item.id;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => handleCardSelect(item.id)}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.06,
                    ease: SMOOTH_EASE
                  }}
                  className={`group relative rounded-2xl p-4 sm:p-5 border ${item.topBorder} transition-all duration-200 ease-out cursor-pointer flex flex-col justify-between select-none ${isActive
                    ? 'bg-white border-blue-500/40 ring-2 ring-blue-500/15 shadow-[0_12px_28px_-8px_rgba(37,99,235,0.16)] -translate-y-1'
                    : 'bg-white border-slate-200/90 shadow-xs hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.12)] hover:-translate-y-1 hover:border-slate-300/90'
                    }`}
                >
                  <div>
                    {/* Top Row: ProductIconBadge & Category Tag Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <ProductIconBadge
                        icon={item.icon}
                        variant={item.badgeVariant}
                        size="sm"
                        className="transition-transform duration-200 group-hover:scale-105"
                      />
                      <span
                        className="inline-block text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-2xs"
                        style={{
                          backgroundColor: item.iconBg,
                          color: item.iconColor,
                          borderColor: item.iconBorder
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>

                    {/* Feature Title */}
                    <h3 className="text-[#0F172A] font-bold text-[14.5px] sm:text-[15.5px] tracking-tight leading-snug mb-1.5 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>

                    {/* Feature Description */}
                    <p className="text-[#475569] text-[11.5px] sm:text-[12px] leading-relaxed mb-3 sm:mb-3.5">
                      {item.description}
                    </p>
                  </div>

                  {/* Interactive Status Indicator at Bottom of Card */}
                  <div className="pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-[10.5px] sm:text-[11px] font-semibold">
                    <span className={`flex items-center gap-1.5 transition-colors ${isActive ? 'text-blue-600 font-bold' : 'text-slate-400 group-hover:text-slate-700'
                      }`}>
                      {isActive ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                          <span>Currently Viewing</span>
                        </>
                      ) : (
                        <span>View Preview</span>
                      )}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${isActive
                        ? 'text-white shadow-xs'
                        : 'bg-slate-100 text-slate-400 group-hover:bg-blue-600 group-hover:text-white'
                        }`}
                      style={isActive ? { backgroundColor: '#2563EB' } : undefined}
                    >
                      <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isActive ? 'translate-x-0.5 -translate-y-0.5' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        }`} />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
