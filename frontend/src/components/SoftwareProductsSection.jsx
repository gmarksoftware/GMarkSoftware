import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getAssetUrl } from '@/utils/asset';

const SMOOTH_SLOW_EASING = [0.16, 1, 0.3, 1];

export const HERO_APPS = [
  {
    id: 'erp',
    name: 'Opstream ERP',
    subtitle: 'Enterprise resource planning & finance core.',
    image: getAssetUrl('/ERP Logo.png'),
    brandColor: '#0F766E',
    waveLight: 'rgba(15, 118, 110, 0.08)',
    waveDark: 'rgba(15, 118, 110, 0.16)'
  },
  {
    id: 'cmms',
    name: '4M Smart CMMS',
    subtitle: 'Industrial maintenance & asset operations.',
    image: getAssetUrl('/4m-clean.png'),
    brandColor: '#059669',
    waveLight: 'rgba(5, 150, 105, 0.08)',
    waveDark: 'rgba(5, 150, 105, 0.16)'
  },
  {
    id: 'g-nova-iot',
    name: 'G-Nova IoT',
    subtitle: 'Edge telemetry & smart sensor cockpit.',
    image: getAssetUrl('/g-nova-clean.png'),
    brandColor: '#3B82F6',
    waveLight: 'rgba(59, 130, 246, 0.08)',
    waveDark: 'rgba(59, 130, 246, 0.16)'
  },
  {
    id: 'g-track',
    name: 'G Track',
    subtitle: 'Real-time GPS tracking & field workforce.',
    image: getAssetUrl('/G Track logo.png'),
    brandColor: '#16A34A',
    waveLight: 'rgba(22, 163, 74, 0.08)',
    waveDark: 'rgba(22, 163, 74, 0.16)'
  },
  {
    id: 'gram-unnati',
    name: 'GramUnnati',
    subtitle: 'Agricultural e-commerce & rural empowerment.',
    image: getAssetUrl('/gramunnati-clean.png'),
    brandColor: '#15803D',
    waveLight: 'rgba(21, 128, 61, 0.08)',
    waveDark: 'rgba(21, 128, 61, 0.16)'
  },
  {
    id: 'task-management',
    name: 'SynkroBoard',
    subtitle: 'Task management & agile team collaboration.',
    image: getAssetUrl('/SynkroBoard.png'),
    brandColor: '#F59E0B',
    waveLight: 'rgba(245, 158, 11, 0.05)',
    waveDark: 'rgba(245, 158, 11, 0.10)'
  },
  {
    id: 'transporter-app',
    name: 'GShip Fleet',
    subtitle: 'Transport & fleet management platform.',
    image: getAssetUrl('/transporter-clean.png'),
    brandColor: '#0284C7',
    waveLight: 'rgba(2, 132, 199, 0.08)',
    waveDark: 'rgba(2, 132, 199, 0.16)'
  },
  {
    id: 'shg-app',
    name: 'GKart SHG',
    subtitle: 'Rural self-help group delivery network.',
    image: getAssetUrl('/shg-clean.png'),
    brandColor: '#10B981',
    waveLight: 'rgba(16, 185, 129, 0.08)',
    waveDark: 'rgba(16, 185, 129, 0.16)'
  }
];

export default function SoftwareProductsSection({ onSelectApp }) {
  const prefersReduced = useReducedMotion();
  const [activeAppId, setActiveAppId] = useState(null);

  const handleAppClick = (app) => {
    if (onSelectApp) {
      onSelectApp(app);
      return;
    }
    const section = document.getElementById('value-proposition-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-blue-50/30 via-white to-emerald-50/40 py-16 lg:py-20 relative overflow-hidden border-y border-slate-200/80">
      {/* Lightweight GPU radial ambient glows (zero filter blur) */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(circle 420px at 5% 10%, rgba(37, 99, 235, 0.06) 0%, transparent 70%), radial-gradient(circle 420px at 95% 90%, rgba(16, 185, 129, 0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Decorative framing curves & node dots on left and right sides */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none -z-10 opacity-70"
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Left Side Curved Lines */}
        <path
          d="M -40 50 C 130 90, 160 260, 40 420"
          stroke="rgba(37, 99, 235, 0.20)"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M -10 10 C 200 60, 230 280, 80 460"
          stroke="rgba(37, 99, 235, 0.14)"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="58" cy="170" r="3.5" fill="#2563EB" />
        <circle cx="98" cy="290" r="3.5" fill="#10B981" />

        {/* Right Side Curved Lines */}
        <path
          d="M 1480 50 C 1310 90, 1280 260, 1400 420"
          stroke="rgba(16, 185, 129, 0.20)"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M 1450 10 C 1240 60, 1210 280, 1360 460"
          stroke="rgba(16, 185, 129, 0.14)"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="1378" cy="150" r="3.5" fill="#10B981" />
        <circle cx="1342" cy="300" r="3.5" fill="#2563EB" />
      </svg>

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {(() => {
          const fourMApp = HERO_APPS.find((app) => app.id === 'cmms') || HERO_APPS[1];

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column (Bold Editorial Anchor) */}
              <motion.div
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 flex flex-col items-start text-left"
              >
                {/* Visual Flow Divider Between Upper (Benefits) & Lower (Product Details) */}
                <div className="mb-4">
                  <span className="text-[10.5px] sm:text-xs font-extrabold uppercase tracking-widest text-[#059669] bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full inline-block shadow-2xs">
                    Explore Our Platform in Detail
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] relative">
                  Meet 4M —{' '}
                  <span className="text-[#DC2626] relative inline-block">
                    Smart Manufacturing &amp; Maintenance
                    {/* Hand-drawn crimson underline stroke */}
                    <svg
                      className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#DC2626]/80 pointer-events-none select-none overflow-visible"
                      viewBox="0 0 260 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 3 8.5 C 50 2.5, 120 10.5, 175 4.5 C 210 0.5, 245 5.5, 257 3.5"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-svg-draw"
                      />
                    </svg>
                  </span>
                </h2>

                <p className="text-base sm:text-lg text-[#475569] mt-5 mb-8 font-normal leading-relaxed">
                  Engineered for modern factories to track assets, preventive maintenance, and shop-floor efficiency.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    window.history.pushState({ page: '4m-platform' }, '', `${import.meta.env.BASE_URL || '/'}4m-platform`.replace(/\/+/g, '/'));
                    window.dispatchEvent(new PopStateEvent('popstate'));
                    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                  }}
                  className="group/btn inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#9F1239] active:brightness-95 text-white font-bold text-sm sm:text-base shadow-[0_12px_28px_-5px_rgba(225,29,72,0.35)] hover:shadow-[0_16px_34px_-5px_rgba(225,29,72,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <span>Explore 4M Platform</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
              </motion.div>

              {/* Right Column (Rich Full-Width 4M Interactive Visual Card) */}
              <motion.div
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 group w-full bg-white rounded-3xl border border-slate-200/90 border-t-2 border-t-[#059669] shadow-[0_18px_45px_-15px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_50px_-15px_rgba(5,150,105,0.18)] hover:border-emerald-300/80 hover:-translate-y-1 transition-all duration-200 ease-out overflow-hidden"
              >
                {/* Top Brand Header Strip */}
                <div className="relative bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-white px-7 py-6 border-b border-emerald-100/80 flex items-center">
                  <div className="flex items-center gap-3">
                    <img
                      src={fourMApp.image}
                      alt={fourMApp.name}
                      className="w-auto h-12 sm:h-14 max-w-[200px] object-contain select-none filter drop-shadow-xs transition-transform duration-300 group-hover:scale-102"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Middle Content Body */}
                <div className="p-7 sm:p-8 text-left bg-white">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
                    Unified Shop-Floor &amp; Maintenance Control
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 font-normal leading-relaxed mt-2.5 mb-6">
                    Monitor machine health, schedule preventive maintenance, and track production workflows in real time from a single dashboard.
                  </p>

                  {/* Bottom 4M Visual Pillar Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                    {[
                      { letter: 'M', word: 'Man', desc: 'Shift & Team Tracking', color: '#059669', bg: 'bg-emerald-50/70', border: 'border-emerald-100', hoverBg: 'hover:bg-emerald-50 hover:border-emerald-300' },
                      { letter: 'M', word: 'Machine', desc: 'Preventive Maintenance', color: '#0284C7', bg: 'bg-sky-50/70', border: 'border-sky-100', hoverBg: 'hover:bg-sky-50 hover:border-sky-300' },
                      { letter: 'M', word: 'Method', desc: 'Standard Workflows', color: '#F59E0B', bg: 'bg-amber-50/70', border: 'border-amber-100', hoverBg: 'hover:bg-amber-50 hover:border-amber-300' },
                      { letter: 'M', word: 'Material', desc: 'Spare Parts & Stock', color: '#E11D48', bg: 'bg-rose-50/70', border: 'border-rose-100', hoverBg: 'hover:bg-rose-50 hover:border-rose-300' },
                    ].map((pillar, idx) => (
                      <div
                        key={idx}
                        className={`rounded-2xl p-3.5 sm:p-4 border ${pillar.border} ${pillar.bg} ${pillar.hoverBg} hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between cursor-default shadow-2xs hover:shadow-xs`}
                      >
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span
                            className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-extrabold text-white shadow-2xs shrink-0"
                            style={{ backgroundColor: pillar.color }}
                          >
                            {pillar.letter}
                          </span>
                          <span className="font-extrabold text-slate-900 text-xs sm:text-sm tracking-tight">
                            {pillar.word}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight">
                          {pillar.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
