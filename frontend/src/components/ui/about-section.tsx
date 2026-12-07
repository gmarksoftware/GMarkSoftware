"use client";

import React, { useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { ArrowRight } from "lucide-react";
import { getAssetUrl } from "@/utils/asset";
import logoBlack from "@/assets/G Mark-black.png";

export function AboutSection3({ onCollaborateClick }: { onCollaborateClick?: () => void }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // 60fps 3D Parallax Hover motion values
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawTranslateX = useMotionValue(0);
  const rawTranslateY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.5 };
  const tiltRotateX = useSpring(rawRotateX, springConfig);
  const tiltRotateY = useSpring(rawRotateY, springConfig);
  const tiltTranslateX = useSpring(rawTranslateX, springConfig);
  const tiltTranslateY = useSpring(rawTranslateY, springConfig);

  const handlePhotoMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-yPct * 5); // +/- 2.5deg
    rawRotateY.set(xPct * 5);  // +/- 2.5deg
    rawTranslateX.set(xPct * 6);
    rawTranslateY.set(yPct * 6);
  };

  const handlePhotoMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawTranslateX.set(0);
    rawTranslateY.set(0);
  };
  const revealVariants: Variants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: Math.min(i * 0.03, 0.25),
        duration: 0.35,
        ease: "easeOut",
      },
    }),
    hidden: {
      filter: "blur(4px)",
      y: -8,
      opacity: 0,
    },
  };
  const scaleVariants: Variants = {
    visible: () => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: 0.05,
        duration: 0.35,
        ease: "easeOut",
      },
    }),
    hidden: {
      filter: "blur(4px)",
      opacity: 0,
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="relative w-full pt-2 sm:pt-4 pb-12 sm:pb-16 px-3 sm:px-6 md:px-10 overflow-hidden bg-white"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 241, 242, 0.4) 0%, #FFFFFF 45%, rgba(248, 250, 252, 0.6) 100%)',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
      ref={heroRef}
    >
      {/* ========================================================================= */}
      {/* 1. MODERN TECHNOLOGY BACKGROUND: GRADIENT BLOBS, DOT MATRIX & ABSTRACT WAVES */}
      {/* ========================================================================= */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
        aria-hidden="true"
      >
        {/* Subtle Technology Dot Matrix Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(252, 120, 125, 0.13) 1.25px, transparent 1.25px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 85% 70% at 50% 42%, black 28%, transparent 88%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 50% 42%, black 28%, transparent 88%)',
            opacity: 0.65
          }}
        />

        {/* Floating Gradient Orb 1: Top-Left (Lavender / Light Purple) */}
        <div
          className="about-floating-orb absolute -top-28 -left-20 w-[440px] sm:w-[560px] h-[440px] sm:h-[560px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(192, 132, 252, 0.16) 0%, rgba(233, 213, 255, 0.08) 45%, transparent 70%)',
            filter: 'blur(65px)',
            animation: 'aboutOrbFloat1 16s ease-in-out infinite alternate',
            willChange: 'transform'
          }}
        />

        {/* Floating Gradient Orb 2: Top-Right (Pale Blue / Sky Cyan) */}
        <div
          className="about-floating-orb absolute -top-24 -right-24 w-[460px] sm:w-[580px] h-[460px] sm:h-[580px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(186, 230, 253, 0.08) 50%, transparent 70%)',
            filter: 'blur(70px)',
            animation: 'aboutOrbFloat2 19s ease-in-out infinite alternate',
            willChange: 'transform'
          }}
        />

        {/* Floating Gradient Orb 3: Mid-Left (Soft Odoo Plum & Lavender) */}
        <div
          className="about-floating-orb absolute top-1/2 -left-32 w-[380px] sm:w-[500px] h-[380px] sm:h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(252, 120, 125, 0.11) 0%, rgba(244, 114, 182, 0.06) 50%, transparent 70%)',
            filter: 'blur(70px)',
            animation: 'aboutOrbFloat3 17s ease-in-out infinite alternate',
            willChange: 'transform'
          }}
        />

        {/* Floating Gradient Orb 4: Bottom-Right (Soft Violet / Indigo) */}
        <div
          className="about-floating-orb absolute -bottom-20 right-10 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(129, 140, 248, 0.12) 0%, rgba(196, 181, 253, 0.07) 50%, transparent 70%)',
            filter: 'blur(65px)',
            animation: 'aboutOrbFloat4 21s ease-in-out infinite alternate',
            willChange: 'transform'
          }}
        />

        {/* Diffuse Center Backlight directly behind Hero Photo */}
        <div
          className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[80%] max-w-[1100px] h-[380px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(224, 231, 255, 0.45) 0%, rgba(243, 232, 255, 0.3) 45%, transparent 75%)',
            filter: 'blur(50px)'
          }}
        />

        {/* Subtle Decorative Geometric Circles (Modern Tech accents) */}
        <div
          className="about-floating-wave absolute top-12 right-[8%] w-32 h-32 rounded-full border border-red-200/40 pointer-events-none hidden md:block"
          style={{ animation: 'aboutWaveMotion1 14s ease-in-out infinite' }}
        />
        <div
          className="about-floating-wave absolute top-16 right-[9.5%] w-24 h-24 rounded-full border border-sky-200/35 pointer-events-none hidden md:block"
          style={{ animation: 'aboutWaveMotion2 16s ease-in-out infinite' }}
        />

        {/* Elegant Animated Vector Waves (Upper & Lower Flank Ribbons) */}
        <svg
          viewBox="0 0 1440 600"
          className="about-floating-wave absolute top-0 left-0 w-full h-[400px] sm:h-[500px] object-cover pointer-events-none opacity-45 sm:opacity-60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ animation: 'aboutWaveMotion1 16s ease-in-out infinite alternate' }}
        >
          <defs>
            <linearGradient id="about-wave-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FC787D" stopOpacity="0.4" />
              <stop offset="35%" stopColor="#A855F7" stopOpacity="0.32" />
              <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="about-wave-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#C084FC" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FC787D" stopOpacity="0.38" />
            </linearGradient>
          </defs>

          {/* Flowing Wave Curve 1 */}
          <path
            d="M -100 120 C 260 40, 520 220, 880 110 C 1180 20, 1380 180, 1540 130"
            stroke="url(#about-wave-grad-1)"
            strokeWidth="1.75"
          />

          {/* Flowing Wave Curve 2 (Dashed Tech Line) */}
          <path
            d="M -80 150 C 300 70, 560 250, 920 140 C 1220 50, 1420 200, 1560 160"
            stroke="url(#about-wave-grad-1)"
            strokeWidth="1.25"
            strokeDasharray="5 7"
            opacity="0.65"
          />

          {/* Lower Gentle Swell Curve */}
          <path
            d="M -50 380 C 340 440, 680 320, 1020 400 C 1260 450, 1420 370, 1520 390"
            stroke="url(#about-wave-grad-2)"
            strokeWidth="1.5"
            opacity="0.55"
          />
        </svg>

        {/* Ambient Top Light Beam Accent */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(251,191,36,0.16),rgba(225,29,72,0.06)_55%,transparent_80%)]" />
          {/* Subtle Geometric Node-and-Line Tech Mesh on Margins */}
          <svg
            className="absolute left-0 top-12 w-64 h-64 opacity-[0.18] text-slate-400 hidden lg:block"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="30" cy="40" r="2.5" fill="currentColor" />
            <circle cx="95" cy="28" r="2" fill="currentColor" />
            <circle cx="60" cy="105" r="2.5" fill="currentColor" />
            <circle cx="130" cy="90" r="2" fill="currentColor" />
            <circle cx="40" cy="165" r="2" fill="currentColor" />
            <path d="M30 40L95 28L130 90L60 105L30 40ZM60 105L40 165" stroke="currentColor" strokeWidth="1" />
          </svg>
          <svg
            className="absolute right-0 top-12 w-64 h-64 opacity-[0.18] text-slate-400 hidden lg:block"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="170" cy="40" r="2.5" fill="currentColor" />
            <circle cx="105" cy="28" r="2" fill="currentColor" />
            <circle cx="140" cy="105" r="2.5" fill="currentColor" />
            <circle cx="70" cy="90" r="2" fill="currentColor" />
            <circle cx="160" cy="165" r="2" fill="currentColor" />
            <path d="M170 40L105 28L70 90L140 105L170 40ZM140 105L160 165" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1536px] mx-auto">
        <div className="relative max-w-5xl xl:max-w-[1040px] mx-auto">

          {/* ========================================================================= */}
          {/* 2. LAYERED GLASS FRAME STACK, CORNER RIPPLES & ROUTE-KEYED APERTURE REVEAL */}
          {/* ========================================================================= */}
          <div
            key={location.pathname}
            style={{ perspective: "1200px" }}
            className="relative max-w-5xl mx-auto w-full"
          >
            {/* Top-Left Concentric Crimson/Rose Ripple Arcs */}
            <motion.div
              animate={{ scale: [0.95, 1.04, 0.95], opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-8 -left-8 w-44 h-44 z-0"
              aria-hidden="true"
            >
              <div className="absolute inset-4 rounded-full bg-[#E11D48]/15 blur-2xl" />
              <div className="absolute inset-0 rounded-full border border-[#E11D48]/10" />
              <div className="absolute inset-4 rounded-full border border-[#E11D48]/20" />
              <div className="absolute inset-8 rounded-full border border-[#E11D48]/35" />
            </motion.div>

            {/* Bottom-Right Concentric Crimson/Rose Ripple Arcs */}
            <motion.div
              animate={{ scale: [0.95, 1.04, 0.95], opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="pointer-events-none absolute -bottom-8 -right-8 w-44 h-44 z-0"
              aria-hidden="true"
            >
              <div className="absolute inset-4 rounded-full bg-[#E11D48]/15 blur-2xl" />
              <div className="absolute inset-0 rounded-full border border-[#E11D48]/10" />
              <div className="absolute inset-4 rounded-full border border-[#E11D48]/20" />
              <div className="absolute inset-8 rounded-full border border-[#E11D48]/35" />
            </motion.div>

            {/* Outer Stepped Translucent Glass Backing Layer */}
            <motion.div
              initial={{ scaleX: 0.9, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none hidden sm:block absolute -inset-x-6 inset-y-6 rounded-[32px] border border-slate-300/60 bg-white/35 backdrop-blur-sm shadow-sm z-0"
              aria-hidden="true"
            />

            {/* Inner Stepped Translucent Glass Backing Layer */}
            <motion.div
              initial={{ scaleX: 0.94, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none hidden sm:block absolute -inset-x-3 inset-y-3 rounded-[30px] border border-slate-200/80 bg-white/55 backdrop-blur-md shadow-md z-0"
              aria-hidden="true"
            />

            <motion.figure
              initial={{ opacity: 0, scale: 0.92, y: -14, clipPath: "inset(8% 6% 8% 6% round 28px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handlePhotoMouseMove}
              onMouseLeave={handlePhotoMouseLeave}
              className="relative z-10 w-full group"
            >
              {/* Crisp Frame Border with 3D Parallax Tilt */}
              <motion.div
                style={{
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  x: tiltTranslateX,
                  y: tiltTranslateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative z-10 rounded-[28px] overflow-hidden border-[3px] border-white/90 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] bg-slate-900/5"
              >
                {/* Original team photograph with subtle zoom-settle */}
                <motion.img
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  src={getAssetUrl("/group.jpeg")}
                  alt="G-Mark Team"
                  className="w-full h-[190px] xs:h-[230px] sm:h-[280px] md:h-[320px] lg:h-[350px] object-cover object-[center_42%]"
                  loading="eager"
                />

                {/* Diagonal Light-Sheen Sweep */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 1.6, ease: "easeOut", delay: 0.75 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none -skew-x-12"
                  aria-hidden="true"
                />
              </motion.div>
            </motion.figure>
          </div>

          {/* Top 4 Proof Stats Strip: Staggered Entrance */}
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            className="w-full mt-4 sm:mt-5 mb-8 sm:mb-10 pb-5 border-b border-slate-200/70"
          >
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80 items-center justify-between"
            >
              {/* Stat 1 */}
              <div className="group/stat flex items-center justify-center lg:justify-start gap-2 px-3 py-1.5 rounded-xl transition-all duration-200 hover:bg-rose-50/60 cursor-default">
                <span className="font-extrabold text-base sm:text-lg text-[#E11D48] tabular-nums transition-transform duration-200 group-hover/stat:scale-105">
                  99.98%
                </span>
                <span className="text-slate-600 font-medium text-xs sm:text-sm whitespace-nowrap">
                  System Uptime
                </span>
              </div>

              {/* Stat 2 */}
              <div className="group/stat flex items-center justify-center lg:justify-start gap-2 px-3 lg:pl-6 py-1.5 rounded-xl transition-all duration-200 hover:bg-rose-50/60 cursor-default">
                <span className="font-extrabold text-base sm:text-lg text-[#E11D48] tabular-nums transition-transform duration-200 group-hover/stat:scale-105">
                  50Hz
                </span>
                <span className="text-slate-600 font-medium text-xs sm:text-sm whitespace-nowrap">
                  Live Sensor Speed
                </span>
              </div>

              {/* Stat 3 */}
              <div className="group/stat flex items-center justify-center lg:justify-start gap-2 px-3 lg:pl-6 py-1.5 rounded-xl transition-all duration-200 hover:bg-rose-50/60 cursor-default">
                <span className="font-extrabold text-base sm:text-lg text-[#E11D48] tabular-nums transition-transform duration-200 group-hover/stat:scale-105">
                  100+
                </span>
                <span className="text-slate-600 font-medium text-xs sm:text-sm whitespace-nowrap">
                  Active Installations
                </span>
              </div>

              {/* Stat 4 */}
              <div className="group/stat flex items-center justify-center lg:justify-start gap-2 px-3 lg:pl-6 py-1.5 rounded-xl transition-all duration-200 hover:bg-rose-50/60 cursor-default">
                <span className="font-extrabold text-base sm:text-lg text-[#E11D48] tabular-nums transition-transform duration-200 group-hover/stat:scale-105">
                  42%
                </span>
                <span className="text-slate-600 font-medium text-xs sm:text-sm whitespace-nowrap">
                  Less Machine Downtime
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Content: 12-Column Balanced Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-5xl xl:max-w-[1040px] mx-auto">
          {/* Left Content Column (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <h1
              className="text-slate-900 font-bold tracking-tight text-3xl sm:text-4xl lg:text-[42px] leading-[1.15]"
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: '#1E293B'
              }}
            >
              <span className="block text-slate-900">
                <VerticalCutReveal
                  splitBy="words"
                  staggerDuration={0.04}
                  staggerFrom="first"
                  reverse={true}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 24,
                    delay: 0.05,
                  }}
                >
                  Smart Software Built
                </VerticalCutReveal>
              </span>
              <span className="block text-[#E11D48] mt-1 sm:mt-1.5">
                <VerticalCutReveal
                  splitBy="words"
                  staggerDuration={0.04}
                  staggerFrom="first"
                  reverse={true}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 24,
                    delay: 0.18,
                  }}
                >
                  for Real-World Operations.
                </VerticalCutReveal>
              </span>
            </h1>

            {/* Balanced Equal-Height Two-Column Cards */}
            <TimelineContent
              as="div"
              animationNum={9}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch mt-6 text-slate-600 text-sm sm:text-[15px] leading-relaxed"
            >
              <div className="h-full rounded-2xl bg-white/80 border border-slate-200/70 p-7 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#DC2626] mb-2.5">
                    What We Build
                  </span>
                  <p className="text-pretty leading-relaxed text-slate-600">
                    <strong className="text-slate-900 font-semibold">G Mark Software Private Limited</strong> builds practical business and industrial software—covering enterprise ERP, preventive maintenance, rural agri-commerce, and live sensor monitoring.
                  </p>
                </div>
              </div>
              <div className="h-full rounded-2xl bg-white/80 border border-slate-200/70 p-7 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#DC2626] mb-2.5">
                    How We Deliver
                  </span>
                  <p className="text-pretty leading-relaxed text-slate-600">
                    <strong className="text-slate-900 font-semibold">Rapid, Turnkey Deployment</strong> with reliable, easy-to-use platforms that launch quickly—giving your teams real-time visibility across factories, farms, warehouses, and field operations.
                  </p>
                </div>
              </div>
            </TimelineContent>
          </div>

          {/* Right Brand & CTA Card (lg:col-span-5) */}
          <div className="lg:col-span-5 w-full">
            <TimelineContent
              as="div"
              animationNum={12}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="bg-white/95 backdrop-blur-sm border border-rose-100/90 rounded-2xl p-6 sm:p-7 shadow-lg shadow-rose-950/5 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:border-rose-200"
            >
              {/* Top: Logo & Subtitle */}
              <div className="flex flex-col items-center text-center">
                <img
                  src={logoBlack}
                  alt="G Mark Software Pvt. Ltd"
                  className="h-6 sm:h-7.5 w-auto object-contain mx-auto"
                  style={{ maxHeight: '28px' }}
                />
                <span className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
                  Enterprise ERP &amp; Smart IoT Software
                </span>
              </div>

              {/* Subtle Horizontal Divider */}
              <div className="w-full border-t border-slate-100 my-5" />

              {/* Bottom: Prompt & Full-width Pill CTA */}
              <div className="w-full flex flex-col items-center">
                <p className="text-slate-900 font-bold text-base sm:text-lg leading-snug mb-4 max-w-[280px]">
                  Ready to streamline your business operations?
                </p>

                <button
                  type="button"
                  onClick={onCollaborateClick}
                  className="group inline-flex items-center justify-center gap-2 text-white font-semibold text-sm sm:text-base px-7 py-3 rounded-full shadow-md shadow-rose-600/20 hover:shadow-lg hover:shadow-rose-600/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer bg-[#E11D48] hover:bg-[#BE123C] w-full sm:w-auto min-w-[220px]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif"
                  }}
                >
                  <span>LET'S COLLABORATE</span>
                  <ArrowRight className="w-4 h-4 ml-0.5 inline-block transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </TimelineContent>
          </div>
        </div>
      </div>

      {/* Component Styles & GPU-accelerated Keyframe Animations */}
      <style>{`
        /* Asymmetric Organic Rounded Corners */
        .about-image-wrapper {
          border-radius: 24px 12px 30px 16px;
        }
        @media (min-width: 640px) {
          .about-image-wrapper {
            border-radius: 30px 14px 38px 18px;
          }
        }
        @media (min-width: 1024px) {
          .about-image-wrapper {
            border-radius: 38px 16px 46px 20px;
          }
        }

        .about-image-inner {
          border-radius: 22px 10px 28px 14px;
        }
        @media (min-width: 640px) {
          .about-image-inner {
            border-radius: 28px 12px 36px 16px;
          }
        }
        @media (min-width: 1024px) {
          .about-image-inner {
            border-radius: 36px 14px 44px 18px;
          }
        }

        @keyframes aboutGradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes aboutBorderShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes aboutOrbFloat1 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(32px, -24px, 0) scale(1.08); }
          100% { transform: translate3d(0, 0, 0) scale(1); }
        }

        @keyframes aboutOrbFloat2 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-34px, 26px, 0) scale(1.06); }
          100% { transform: translate3d(0, 0, 0) scale(1); }
        }

        @keyframes aboutOrbFloat3 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(26px, 22px, 0) scale(0.96); }
          100% { transform: translate3d(0, 0, 0) scale(1); }
        }

        @keyframes aboutOrbFloat4 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-24px, -20px, 0) scale(1.05); }
          100% { transform: translate3d(0, 0, 0) scale(1); }
        }

        @keyframes aboutWaveMotion1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(0.6deg); }
        }

        @keyframes aboutWaveMotion2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(8px) rotate(-0.5deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-floating-orb,
          .about-floating-wave,
          .about-image-wrapper {
            animation: none !important;
          }
        }
      `}</style>
    </motion.section>
  );
}

export default AboutSection3;
