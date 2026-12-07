"use client"

import React, { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ENTERPRISE_EASING } from "@/components/ui/scroll-reveal"
import { ArrowRight, Settings, Package, Wifi, BarChart3, Users } from "lucide-react"
import { getAssetUrl } from "@/utils/asset"
import { MarqueeDemo } from "@/components/ui/demo"

// Silky smooth, slow deceleration curve for luxurious enterprise feel
const SMOOTH_SLOW_EASING = [0.16, 1, 0.3, 1] as const;

// Floating Feature Badges on Left and Right orbital paths
const FLOATING_CARDS_LEFT = [
  {
    id: 'erp',
    title: 'ERP & Finance',
    subtitle: 'Accounting, Billing & Inventory',
    top: '12%',
    left: 'clamp(0.25rem, 1.5vw, 3rem)',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-[#F45D5D]',
    badgeRing: 'ring-rose-200/80',
    hoverBorder: 'hover:border-rose-300',
    iconColor: '#F45D5D',
    iconType: 'chart',
    animationClass: 'animate-float-slow',
    floatDelay: 0,
    floatDuration: 5.2,
    rotate: 0,
  },
  {
    id: 'cmms',
    title: 'Industrial Maintenance',
    subtitle: 'Preventive Equipment Care',
    top: '41%',
    left: 'clamp(0.1rem, 0.6vw, 1.8rem)',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-600',
    badgeRing: 'ring-amber-200/80',
    hoverBorder: 'hover:border-amber-300',
    iconColor: '#D97706',
    iconType: 'gear',
    animationClass: 'animate-float-medium',
    floatDelay: 0.6,
    floatDuration: 5.8,
    rotate: 0,
  },
  {
    id: 'logistics',
    title: 'Field Logistics',
    subtitle: 'Live Fleet & Route Tracking',
    top: '70%',
    left: 'clamp(0.4rem, 1.8vw, 3.5rem)',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-600',
    badgeRing: 'ring-indigo-200/80',
    hoverBorder: 'hover:border-indigo-300',
    iconColor: '#4F46E5',
    iconType: 'box',
    animationClass: 'animate-float-delayed',
    floatDelay: 1.2,
    floatDuration: 5.0,
    rotate: 0,
  },
];

const FLOATING_CARDS_RIGHT = [
  {
    id: 'telemetry',
    title: 'Smart IoT Monitoring',
    subtitle: 'Real-Time Sensor Insights',
    top: '12%',
    right: 'clamp(0.25rem, 1.5vw, 3rem)',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-600',
    badgeRing: 'ring-emerald-200/80',
    hoverBorder: 'hover:border-emerald-300',
    iconColor: '#059669',
    iconType: 'wifi',
    animationClass: 'animate-float-slow',
    floatDelay: 0.3,
    floatDuration: 5.4,
    rotate: 0,
  },
  {
    id: 'analytics',
    title: 'Analytics',
    subtitle: 'Live KPIs & Custom Reports',
    top: '41%',
    right: 'clamp(0.1rem, 0.6vw, 1.8rem)',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-600',
    badgeRing: 'ring-sky-200/80',
    hoverBorder: 'hover:border-sky-300',
    iconColor: '#0284C7',
    iconType: 'analytics',
    animationClass: 'animate-float-medium',
    floatDelay: 0.9,
    floatDuration: 6.0,
    rotate: 0,
  },
  {
    id: 'operations',
    title: 'Operations',
    subtitle: 'End-to-End Workflow Control',
    top: '70%',
    right: 'clamp(0.4rem, 1.8vw, 3.5rem)',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-600',
    badgeRing: 'ring-teal-200/80',
    hoverBorder: 'hover:border-teal-300',
    iconColor: '#0D9488',
    iconType: 'users',
    animationClass: 'animate-float-delayed',
    floatDelay: 1.5,
    floatDuration: 5.5,
    rotate: 0,
  },
];

// Odoo-style proprietary apps showcase - BIG LOGO & SOFTWARE NAME ONLY
const HERO_APPS = [
  {
    id: 'erp',
    name: 'Opstream ERP',
    image: getAssetUrl('/ERP Logo.png'),
    brandColor: '#0F766E',
    glowColor: 'rgba(15, 118, 110, 0.12)'
  },
  {
    id: 'cmms',
    name: '4M Smart CMMS',
    image: getAssetUrl('/4m-clean.png'),
    brandColor: '#059669',
    glowColor: 'rgba(5, 150, 105, 0.12)'
  },
  {
    id: 'g-nova-iot',
    name: 'G-Nova IoT',
    image: getAssetUrl('/g-nova-clean.png'),
    brandColor: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.12)'
  },
  {
    id: 'g-track',
    name: 'G Track',
    image: getAssetUrl('/G Track logo.png'),
    brandColor: '#16A34A',
    glowColor: 'rgba(22, 163, 74, 0.12)'
  },
  {
    id: 'gram-unnati',
    name: 'GramUnnati',
    image: getAssetUrl('/gramunnati-clean.png'),
    brandColor: '#15803D',
    glowColor: 'rgba(21, 128, 61, 0.12)'
  },
  {
    id: 'task-management',
    name: 'SynkroBoard',
    image: getAssetUrl('/SynkroBoard.png'),
    brandColor: '#EA580C',
    glowColor: 'rgba(234, 88, 12, 0.12)'
  },
  {
    id: 'transporter-app',
    name: 'GShip Fleet',
    image: getAssetUrl('/transporter-clean.png'),
    brandColor: '#0284C7',
    glowColor: 'rgba(2, 132, 199, 0.12)'
  },
  {
    id: 'shg-app',
    name: 'GKart SHG',
    image: getAssetUrl('/shg-clean.png'),
    brandColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.12)'
  }
];

export function Hero({
  title = "All your enterprise",
  highlightText = "software on one platform.",
  subtitle = "Custom ERP, IoT, and operations software built to automate and scale your business workflows.",
  ctaLabel = "Explore Solutions",
  ctaHref = "#value-proposition-section",
  onCtaClick,
  secondaryCtaLabel = "Schedule a Demo",
  secondaryCtaHref = "#value-proposition-section",
  onSecondaryCtaClick,
  onSelectApp,
  showMarquee = true,
}: {
  title?: React.ReactNode
  highlightText?: React.ReactNode
  subtitle?: string
  ctaLabel?: string
  ctaHref?: string
  onCtaClick?: (e?: any) => void
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  onSecondaryCtaClick?: (e?: any) => void
  onSelectApp?: (app: any) => void
  showMarquee?: boolean
}) {
  const prefersReduced = useReducedMotion();
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);

  const handleAppClick = (app: any) => {
    if (onSelectApp) {
      onSelectApp(app);
    } else if (onCtaClick) {
      onCtaClick();
    }
  };

  const renderCardIcon = (type: string, color: string) => {
    switch (type) {
      case 'chart':
        return (
          <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color }} viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="12" width="4" height="9" rx="1.5" />
            <rect x="10" y="7" width="4" height="14" rx="1.5" />
            <rect x="17" y="3" width="4" height="18" rx="1.5" />
          </svg>
        );
      case 'gear':
        return <Settings className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color }} />;
      case 'box':
        return <Package className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color }} />;
      case 'wifi':
        return <Wifi className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color }} />;
      case 'analytics':
        return <BarChart3 className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color }} />;
      case 'users':
        return <Users className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color }} />;
      default:
        return null;
    }
  };

  const renderActionButtons = (isMobile: boolean = false) => (
    <div className={`flex ${isMobile ? 'flex-col gap-2.5 xs:gap-3 w-full max-w-[310px] xs:max-w-[325px]' : 'flex-row gap-3 sm:gap-3.5 w-full max-w-none'} items-center justify-center mx-auto`}>
      {/* Primary Button: G-Mark Reddish/Coral with Right-Arrow Glide */}
      {ctaLabel && (
        <a
          href={ctaHref}
          onClick={onCtaClick}
          className="group inline-flex items-center justify-center gap-2 px-6 py-3 xs:py-3.5 sm:px-7 sm:py-3 text-[14.5px] xs:text-[15px] font-bold text-white rounded-xl transition-all duration-200 cursor-pointer shadow-[0_10px_25px_-5px_rgba(220,38,38,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(220,38,38,0.55)] bg-[#DC2626] hover:bg-[#B91C1C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] select-none text-center w-full sm:w-auto"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      )}

      {/* Secondary Button: Crisp white pill with rose/coral hover */}
      {secondaryCtaLabel && (
        <button
          type="button"
          onClick={onSecondaryCtaClick || onCtaClick}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 xs:py-3.5 sm:px-7 sm:py-3 text-[14.5px] xs:text-[15px] font-semibold rounded-xl transition-all duration-200 cursor-pointer bg-white border border-slate-200 text-slate-700 hover:text-[#F45D5D] hover:border-rose-300 hover:bg-rose-50/40 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] select-none text-center w-full sm:w-auto shadow-2xs"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          <span>{secondaryCtaLabel}</span>
        </button>
      )}
    </div>
  );

  return (
    <section
      id="hero"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
        e.currentTarget.style.setProperty('--px', `${(x / rect.width - 0.5) * 2}`);
        e.currentTarget.style.setProperty('--py', `${(y / rect.height - 0.5) * 2}`);
      }}
      className="relative w-full bg-white text-center"
      style={{
        backgroundColor: '#ffffff',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* ========================================================================= */}
      {/* 1. HERO BANNER: EXACT 1:1 REPLICA OF THE REFERENCE SCREENSHOT              */}
      {/* ========================================================================= */}
      {/* Scoped CSS animations for hero background layers */}
      <style>{`
        /* Layer 1: Ambient Drifting Lavender Gradient */
        .hero-bg-gradient-layer {
          will-change: transform, opacity;
          animation: heroBgGradientDrift 30s ease-in-out infinite alternate;
        }
        @keyframes heroBgGradientDrift {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
            opacity: 0.92;
          }
          50% {
            transform: scale(1.03) translate3d(8px, -6px, 0);
            opacity: 1;
          }
          100% {
            transform: scale(0.98) translate3d(-6px, 5px, 0);
            opacity: 0.94;
          }
        }

        /* Layer 2: Concentric Circular Waves */
        .hero-waves-left {
          transform-box: view-box;
          transform-origin: 0px 0px;
          will-change: transform;
          animation: heroWavesLeftDrift 32s ease-in-out infinite alternate;
        }
        @keyframes heroWavesLeftDrift {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(8px, -10px, 0) scale(1.025);
          }
          100% {
            transform: translate3d(-6px, 6px, 0) scale(0.985);
          }
        }

        .hero-waves-right {
          transform-box: view-box;
          transform-origin: 340px 0px;
          will-change: transform;
          animation: heroWavesRightDrift 36s ease-in-out infinite alternate;
        }
        @keyframes heroWavesRightDrift {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-10px, 8px, 0) scale(1.025);
          }
          100% {
            transform: translate3d(6px, -6px, 0) scale(0.985);
          }
        }

        /* Layer 3: Orbital Curves */
        .hero-orbital-l1 {
          transform-box: view-box;
          transform-origin: 0px 240px;
          will-change: transform;
          animation: heroOrbitalL1 26s ease-in-out infinite alternate;
        }
        @keyframes heroOrbitalL1 {
          0% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(1.6deg) translate3d(5px, -3px, 0);
          }
          100% {
            transform: rotate(-1.4deg) translate3d(-4px, 4px, 0);
          }
        }

        .hero-orbital-l2 {
          transform-box: view-box;
          transform-origin: 0px 240px;
          will-change: transform;
          animation: heroOrbitalL2 34s ease-in-out infinite alternate;
        }
        @keyframes heroOrbitalL2 {
          0% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(-1.8deg) translate3d(-5px, 6px, 0);
          }
          100% {
            transform: rotate(1.2deg) translate3d(4px, -5px, 0);
          }
        }

        .hero-orbital-l3 {
          transform-box: view-box;
          transform-origin: 0px 240px;
          will-change: transform;
          animation: heroOrbitalL3 22s ease-in-out infinite alternate;
        }
        @keyframes heroOrbitalL3 {
          0% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(1.2deg) translate3d(4px, -4px, 0);
          }
          100% {
            transform: rotate(-0.8deg) translate3d(-3px, 3px, 0);
          }
        }

        .hero-orbital-r1 {
          transform-box: view-box;
          transform-origin: 340px 240px;
          will-change: transform;
          animation: heroOrbitalR1 28s ease-in-out infinite alternate;
        }
        @keyframes heroOrbitalR1 {
          0% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(-1.6deg) translate3d(-5px, -4px, 0);
          }
          100% {
            transform: rotate(1.4deg) translate3d(4px, 5px, 0);
          }
        }

        .hero-orbital-r2 {
          transform-box: view-box;
          transform-origin: 340px 240px;
          will-change: transform;
          animation: heroOrbitalR2 38s ease-in-out infinite alternate;
        }
        @keyframes heroOrbitalR2 {
          0% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(1.7deg) translate3d(5px, 6px, 0);
          }
          100% {
            transform: rotate(-1.3deg) translate3d(-4px, -5px, 0);
          }
        }

        .hero-orbital-r3 {
          transform-box: view-box;
          transform-origin: 340px 240px;
          will-change: transform;
          animation: heroOrbitalR3 24s ease-in-out infinite alternate;
        }
        @keyframes heroOrbitalR3 {
          0% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(-1.1deg) translate3d(-4px, -5px, 0);
          }
          100% {
            transform: rotate(0.9deg) translate3d(3px, 4px, 0);
          }
        }

        /* Dynamic Mobile Web Background Motion (< lg / max-width: 1023px) */
        @media (max-width: 1023px) {
          .hero-bg-gradient-layer {
            animation: heroMobileGradientFlow 12s ease-in-out infinite alternate !important;
          }
          .hero-waves-left {
            transform-origin: 0px 0px;
            animation: heroMobileWavesLeft 9s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate !important;
          }
          .hero-waves-right {
            transform-origin: 340px 0px;
            animation: heroMobileWavesRight 10s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate !important;
          }
          .hero-orbital-l1 {
            transform-origin: 40px 200px;
            animation: heroMobileOrbitalL1 7.5s ease-in-out infinite alternate !important;
          }
          .hero-orbital-r1 {
            transform-origin: 300px 200px;
            animation: heroMobileOrbitalR1 8s ease-in-out infinite alternate !important;
          }
          .hero-orbital-l2 {
            transform-origin: 0px 240px;
            animation: heroMobileOrbitalL2 11s ease-in-out infinite alternate !important;
          }
          .hero-orbital-r2 {
            transform-origin: 340px 240px;
            animation: heroMobileOrbitalR2 11.5s ease-in-out infinite alternate !important;
          }
          .hero-orbital-l3 {
            transform-origin: 0px 240px;
            animation: heroMobileOrbitalL3 13s ease-in-out infinite alternate !important;
          }
          .hero-orbital-r3 {
            transform-origin: 340px 240px;
            animation: heroMobileOrbitalR3 13.5s ease-in-out infinite alternate !important;
          }
        }

        @keyframes heroMobileGradientFlow {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.08) translate3d(6px, 12px, 0);
            opacity: 1;
          }
          100% {
            transform: scale(0.96) translate3d(-6px, -8px, 0);
            opacity: 0.88;
          }
        }

        @keyframes heroMobileWavesLeft {
          0% {
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }
          50% {
            transform: translate3d(12px, -15px, 0) scale(1.05) rotate(1.5deg);
          }
          100% {
            transform: translate3d(-8px, 10px, 0) scale(0.96) rotate(-1.2deg);
          }
        }

        @keyframes heroMobileWavesRight {
          0% {
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }
          50% {
            transform: translate3d(-14px, 12px, 0) scale(1.06) rotate(-1.6deg);
          }
          100% {
            transform: translate3d(10px, -12px, 0) scale(0.97) rotate(1.2deg);
          }
        }

        @keyframes heroMobileOrbitalL1 {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(5px, -8px, 0) rotate(1deg);
          }
          100% {
            transform: translate3d(-3px, 4px, 0) rotate(-0.8deg);
          }
        }

        @keyframes heroMobileOrbitalR1 {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(-5px, 8px, 0) rotate(-1deg);
          }
          100% {
            transform: translate3d(3px, -4px, 0) rotate(0.8deg);
          }
        }

        @keyframes heroMobileOrbitalL2 {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(8px, -12px, 0) rotate(1.8deg);
          }
          100% {
            transform: translate3d(-8px, 10px, 0) rotate(-1.6deg);
          }
        }

        @keyframes heroMobileOrbitalR2 {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(-10px, 10px, 0) rotate(-2deg);
          }
          100% {
            transform: translate3d(8px, -8px, 0) rotate(1.5deg);
          }
        }

        @keyframes heroMobileOrbitalL3 {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(6px, -8px, 0) rotate(1.2deg);
          }
          100% {
            transform: translate3d(-6px, 8px, 0) rotate(-1deg);
          }
        }

        @keyframes heroMobileOrbitalR3 {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(-8px, 8px, 0) rotate(-1.4deg);
          }
          100% {
            transform: translate3d(6px, -6px, 0) rotate(1.1deg);
          }
        }

        /* Accessibility: prefers-reduced-motion */
        @media (prefers-reduced-motion: reduce) {
          .hero-bg-gradient-layer,
          .hero-waves-left,
          .hero-waves-right,
          .hero-orbital-l1,
          .hero-orbital-l2,
          .hero-orbital-l3,
          .hero-orbital-r1,
          .hero-orbital-r2,
          .hero-orbital-r3 {
            animation: none !important;
            transform: none !important;
            filter: none !important;
          }
        }
      `}</style>

      <div
        className="relative w-full overflow-x-clip text-center min-h-[calc(100dvh-72px)] flex flex-col justify-between"
        style={{
          background: '#ffffff'
        }}
      >
        {/* LAYER 1: AMBIENT G-MARK REDDISH/CORAL & WARM AMBER MESH GLOWS */}
        <div
          className="hero-bg-gradient-layer absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          style={{
            background: 'radial-gradient(ellipse 65% 50% at 15% 5%, rgba(244, 93, 93, 0.08) 0%, transparent 65%), radial-gradient(ellipse 55% 45% at 85% 75%, rgba(245, 158, 11, 0.06) 0%, transparent 65%)',
            maskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 95%)',
          }}
          aria-hidden="true"
        >
          {/* Luminous subtle ambient radial glows */}
          <div className="absolute top-2 left-1/6 w-[28rem] h-[28rem] rounded-full bg-[#F45D5D]/8 blur-3xl pointer-events-none -translate-x-1/2" />
          <div className="absolute bottom-10 right-1/8 w-[30rem] h-[28rem] rounded-full bg-[#F59E0B]/6 blur-3xl pointer-events-none translate-x-1/4" />
        </div>

        {/* Interactive Cursor Spotlight */}
        <div
          className="hidden lg:block pointer-events-none absolute inset-0 z-[2] transition-opacity duration-300"
          style={{
            background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 40%), rgba(225, 29, 72, 0.06), transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* LEFT WING: TOP-LEFT ABSTRACT WAVES, ORBITAL RINGS & MULTI-COLOR ACCENT DOTS */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[30vw] xs:w-[32vw] sm:w-[35vw] lg:w-[30vw] max-w-[380px] pointer-events-none select-none overflow-hidden z-[1] opacity-70 sm:opacity-90 lg:opacity-100 transition-opacity"
          style={{
            maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 90%)',
          }}
          aria-hidden="true"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 340 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMinYMin meet"
          >
            {/* Layer 2: Concentric Circular Waves */}
            <g className="hero-waves-left">
              <circle
                cx="0"
                cy="0"
                r="380"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.1"
              />
              <circle
                cx="0"
                cy="0"
                r="250"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.15"
              />
              <circle
                cx="0"
                cy="0"
                r="135"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.2"
              />
            </g>

            {/* Layer 3: Orbital Paths and Curve-Aligned Center Dots (Left) */}
            <g className="hero-orbital-l1">
              <path
                d="M 60 -10 C 145 100, 205 180, 205 240 C 205 300, 150 380, 80 490"
                stroke="#E2E8F0"
                strokeWidth="1.2"
              />
              {/* Solid center dots in matching Reddish/Coral, Amber, Emerald tones */}
              <circle cx="135.0" cy="90.0" r="3.4" fill="#F45D5D" className="animate-pulse" style={{ animationDuration: '3s' }} />
              <circle cx="184.3" cy="168.8" r="3.2" fill="#F59E0B" className="animate-pulse" style={{ animationDuration: '4s' }} />
              <circle cx="205.0" cy="240.0" r="3.4" fill="#F45D5D" className="animate-pulse" style={{ animationDuration: '3.5s' }} />
              <circle cx="186.9" cy="310.0" r="3.2" fill="#10B981" className="animate-pulse" style={{ animationDuration: '4.5s' }} />
              <circle cx="146.4" cy="385.0" r="3.2" fill="#F45D5D" className="animate-pulse" style={{ animationDuration: '3.2s' }} />
              <circle cx="102.4" cy="455.0" r="2.8" fill="#F59E0B" opacity="0.75" />
            </g>
            <path
              className="hero-orbital-l2"
              d="M 10 -10 C 75 90, 125 180, 125 240 C 125 300, 85 390, 15 490"
              stroke="#E2E8F0"
              strokeWidth="1.0"
            />
            <path
              className="hero-orbital-l3"
              d="M -30 20 C 25 110, 65 190, 65 250 C 65 310, 35 390, -30 470"
              stroke="#E2E8F0"
              strokeWidth="0.9"
            />
          </svg>
        </div>

        {/* RIGHT WING: TOP-RIGHT ABSTRACT WAVES, ORBITAL RINGS & MULTI-COLOR ACCENT DOTS */}
        <div
          className="absolute right-0 top-0 bottom-0 w-[30vw] xs:w-[32vw] sm:w-[35vw] lg:w-[30vw] max-w-[380px] pointer-events-none select-none overflow-hidden z-[1] opacity-70 sm:opacity-90 lg:opacity-100 transition-opacity"
          style={{
            maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 90%)',
          }}
          aria-hidden="true"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 340 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMaxYMin meet"
          >
            {/* Layer 2: Concentric Circular Waves */}
            <g className="hero-waves-right">
              <circle
                cx="340"
                cy="0"
                r="380"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.1"
              />
              <circle
                cx="340"
                cy="0"
                r="250"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.15"
              />
              <circle
                cx="340"
                cy="0"
                r="135"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.2"
              />
            </g>

            {/* Layer 3: Orbital Paths and Curve-Aligned Center Dots (Right) */}
            <g className="hero-orbital-r1">
              <path
                d="M 280 -10 C 195 100, 135 180, 135 240 C 135 300, 190 380, 260 490"
                stroke="#E2E8F0"
                strokeWidth="1.2"
              />
              {/* Solid center dots in matching Reddish/Coral, Amber, Emerald tones */}
              <circle cx="205.0" cy="90.0" r="3.4" fill="#10B981" className="animate-pulse" style={{ animationDuration: '3.2s' }} />
              <circle cx="155.7" cy="168.8" r="3.2" fill="#F45D5D" className="animate-pulse" style={{ animationDuration: '4.2s' }} />
              <circle cx="135.0" cy="240.0" r="3.4" fill="#F59E0B" className="animate-pulse" style={{ animationDuration: '3s' }} />
              <circle cx="153.1" cy="310.0" r="3.2" fill="#F45D5D" className="animate-pulse" style={{ animationDuration: '3.8s' }} />
              <circle cx="193.6" cy="385.0" r="3.2" fill="#10B981" className="animate-pulse" style={{ animationDuration: '4.5s' }} />
              <circle cx="237.6" cy="455.0" r="2.8" fill="#F45D5D" opacity="0.75" />
            </g>
            <path
              className="hero-orbital-r2"
              d="M 330 -10 C 265 90, 215 180, 215 240 C 215 300, 255 390, 325 490"
              stroke="#E2E8F0"
              strokeWidth="1.0"
            />
            <path
              className="hero-orbital-r3"
              d="M 370 20 C 315 110, 275 190, 275 250 C 275 310, 305 390, 370 470"
              stroke="#E2E8F0"
              strokeWidth="0.9"
            />
          </svg>
        </div>

        {/* HERO STAGE WITH FLOATING FEATURE CARDS ON LEFT & RIGHT */}
        <div className="relative w-full max-w-[1600px] mx-auto flex-1 flex flex-col items-center justify-center px-6 lg:px-12">

          {/* LEFT FLOATING CARDS */}
          {FLOATING_CARDS_LEFT.map((card, idx) => {
            const routes = {
              erp: 'solutions/core-erp-finance',
              cmms: 'solutions/4m-smart-maintenance',
              logistics: 'solutions/field-fleet-tracking',
            };
            return (
              <motion.div
                key={card.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -48, rotate: -2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.55, delay: 0.48 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  window.history.pushState({}, '', `/${routes[card.id] || 'solutions/core-erp-finance'}`);
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hidden lg:inline-flex w-fit absolute z-20 scale-[0.66] lg:scale-[0.70] xl:scale-[0.85] 2xl:scale-[0.96]"
                style={{
                  top: card.top,
                  left: card.left,
                  transformOrigin: 'left center',
                  transform: 'translate3d(calc(var(--px, 0) * -6px), calc(var(--py, 0) * -6px), 0)',
                }}
              >
                <motion.div
                  animate={prefersReduced ? {} : { x: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className={`group inline-flex w-fit items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg shadow-slate-900/5 border border-slate-100 ${card.hoverBorder} hover:bg-white hover:translate-x-1.5 hover:shadow-md hover:border-slate-300 transition-all duration-200 pointer-events-auto cursor-pointer select-none`}
                >
                  <div
                    className={`w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full flex items-center justify-center shrink-0 shadow-2xs ring-1 ${card.badgeRing} ${card.badgeBg} ${card.badgeText} transition-transform duration-300 group-hover:scale-105`}
                  >
                    {renderCardIcon(card.iconType, card.iconColor)}
                  </div>
                  <div className="text-left select-none whitespace-nowrap">
                    <div className="text-[12px] sm:text-[12.5px] font-bold text-slate-900 tracking-tight leading-tight whitespace-nowrap flex items-center gap-1.5">
                      <span>{card.title}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </div>
                    <div className="text-[9.5px] sm:text-[10px] font-medium text-slate-400 leading-tight whitespace-nowrap mt-0.5">
                      {card.subtitle}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* RIGHT FLOATING CARDS */}
          {FLOATING_CARDS_RIGHT.map((card, idx) => {
            const routes = {
              telemetry: 'solutions/g-nova-smart-iot',
              analytics: 'solutions/core-erp-finance',
              operations: 'solutions/task-project-suite',
            };
            return (
              <motion.div
                key={card.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 48, rotate: 2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.55, delay: 0.52 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  window.history.pushState({}, '', `/${routes[card.id] || 'solutions/g-nova-smart-iot'}`);
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hidden lg:inline-flex w-fit absolute z-20 scale-[0.66] lg:scale-[0.70] xl:scale-[0.85] 2xl:scale-[0.96]"
                style={{
                  top: card.top,
                  right: card.right,
                  transformOrigin: 'right center',
                  transform: 'translate3d(calc(var(--px, 0) * -6px), calc(var(--py, 0) * -6px), 0)',
                }}
              >
                <motion.div
                  animate={prefersReduced ? {} : { x: [0, -5, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className={`group inline-flex w-fit items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg shadow-slate-900/5 border border-slate-100 ${card.hoverBorder} hover:bg-white hover:-translate-x-1.5 hover:shadow-md hover:border-slate-300 transition-all duration-200 pointer-events-auto cursor-pointer select-none`}
                >
                  <div
                    className={`relative w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full flex items-center justify-center shrink-0 shadow-2xs ring-1 ${card.badgeRing} ${card.badgeBg} ${card.badgeText} transition-transform duration-300 group-hover:scale-105`}
                  >
                    {renderCardIcon(card.iconType, card.iconColor)}
                  </div>
                  <div className="text-left select-none whitespace-nowrap">
                    <div className="text-[12px] sm:text-[12.5px] font-bold text-slate-900 tracking-tight leading-tight whitespace-nowrap flex items-center gap-1.5">
                      <span>{card.title}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </div>
                    <div className="text-[9.5px] sm:text-[10px] font-medium text-slate-400 leading-tight whitespace-nowrap mt-0.5">
                      {card.subtitle}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* CENTERED HERO HEADLINE, SUBTITLE & ACTION BUTTONS */}
          <div className="relative z-10 w-full max-w-2xl lg:max-w-[760px] xl:max-w-[860px] 2xl:max-w-[940px] mx-auto px-3 sm:px-4 flex flex-col items-center justify-center my-auto py-[clamp(1.5rem,4vh,3.5rem)]">

            {/* Headline with Masked Word-by-Word Reveal & Animated SVG Underline */}
            <h1
              className="text-center font-extrabold tracking-tight select-none w-full max-w-[340px] xs:max-w-[360px] sm:max-w-none mx-auto"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="block text-slate-900 text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.12] overflow-hidden">
                {(title || "All your enterprise").split(" ").map((word, wIdx) => (
                  <span key={wIdx} className="inline-block overflow-hidden mr-[0.26em] last:mr-0 align-bottom">
                    <motion.span
                      initial={prefersReduced ? { y: 0 } : { y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.65, delay: wIdx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="relative inline-block mt-1.5 sm:mt-2">
                <span className="block text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.12] font-extrabold text-balance text-[#DC2626] overflow-hidden">
                  {(typeof highlightText === 'string' ? highlightText.trim() : "software on one platform.").split(" ").map((word, wIdx) => (
                    <span key={wIdx} className="inline-block overflow-hidden mr-[0.26em] last:mr-0 align-bottom">
                      <motion.span
                        initial={prefersReduced ? { y: 0 } : { y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.65, delay: 0.14 + wIdx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
                {/* Hand-drawn curved SVG brush underline with signature G-Mark Reddish/Coral stroke */}
                <motion.svg
                  initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4 overflow-visible pointer-events-none"
                  viewBox="0 0 320 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 4 12 C 70 3, 190 2, 316 10 C 240 14, 120 16, 40 15"
                    stroke="#E11D48"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-90"
                  />
                </motion.svg>
              </span>
            </h1>

            {/* Subtitle */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="px-2 mt-3 xs:mt-4 sm:mt-4 mb-0 w-full max-w-[295px] xs:max-w-[310px] sm:max-w-xl lg:max-w-[660px] xl:max-w-[670px] mx-auto text-center"
            >
              <p
                className="text-[clamp(0.95rem,1.15vw,1.15rem)] text-slate-600 leading-relaxed font-normal"
                style={{ color: '#64748B' }}
              >
                {subtitle}
              </p>
            </motion.div>

            {/* ACTION BUTTONS: Desktop (lg+) horizontal, Mobile (<lg) stacked with perfectly managed gaps */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex flex-row items-center justify-center z-20 w-full mt-6 sm:mt-7 mb-0"
            >
              {renderActionButtons(false)}
            </motion.div>
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden flex flex-col items-center justify-center z-20 w-full max-w-[310px] xs:max-w-[325px] sm:max-w-sm mx-auto px-2 mt-5 xs:mt-6 sm:mt-7 mb-2"
            >
              {renderActionButtons(true)}
            </motion.div>

          </div>

        </div>

        {/* MOBILE ACTION BUTTONS: Positioned down at the red line, just over the technologies marquee */}


        {/* ENTERPRISE GRADE TECH LOGOS (FULL SCREEN WIDTH) */}
        {showMarquee && (
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: SMOOTH_SLOW_EASING }}
            className="relative z-20 w-full max-w-full overflow-hidden pt-1 pb-2 xs:pb-3 sm:pb-5 lg:pb-8 px-0 shrink-0"
          >
            <MarqueeDemo title="BUILT WITH MODERN, SCALABLE TECHNOLOGIES" />
          </motion.div>
        )}

        {/* BOTTOM SEAMLESS BLEND: Ultra-soft feathered gradient that seamlessly blends hero banner into the white section below */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 lg:h-24 pointer-events-none z-[3] select-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.4) 35%, rgba(255, 255, 255, 0.85) 70%, #FFFFFF 100%)'
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}

export { HERO_APPS } from '@/components/SoftwareProductsSection';
export default Hero;
