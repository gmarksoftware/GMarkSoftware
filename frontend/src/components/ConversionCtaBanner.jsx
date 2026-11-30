import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SMOOTH_SLOW_EASING = [0.16, 1, 0.3, 1];

export default function ConversionCtaBanner({ onOpenExpertModal, onExploreApps }) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="w-full bg-gradient-to-b from-slate-50/50 to-white pt-2 sm:pt-4 pb-16 sm:pb-20 lg:pb-24">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, ease: SMOOTH_SLOW_EASING }}
          className="rounded-3xl p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-[0_24px_50px_-12px_rgba(244,93,93,0.35)] bg-gradient-to-r from-[#F45D5D] via-[#E11D48] to-[#BE123C]"
        >
          {/* Subtle decorative radial glow accents */}
          <div
            className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none opacity-25"
            style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full pointer-events-none opacity-25"
            style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h3 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-tight leading-tight mb-4">
              Unleash your enterprise growth.
            </h3>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed font-normal mb-8 max-w-xl">
              Join growing businesses running on G Mark&apos;s all-in-one software suite—connecting your accounting, factory floor, and field teams effortlessly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto">
              <button
                type="button"
                onClick={onOpenExpertModal}
                className="w-full sm:w-auto whitespace-nowrap rounded-full px-8 py-3.5 bg-white text-[#F45D5D] hover:bg-rose-50 font-semibold text-sm sm:text-base shadow-md transition-all duration-200 cursor-pointer"
              >
                Request Free Consultation
              </button>
              <button
                type="button"
                onClick={onExploreApps}
                className="w-full sm:w-auto whitespace-nowrap rounded-full px-8 py-3.5 bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-sm font-semibold text-sm sm:text-base transition-all duration-200 cursor-pointer"
              >
                Explore All Modules
              </button>
            </div>

            <p className="text-xs text-white/80 mt-6 font-medium">
              Free workflow consultation • Tailored modules • Cloud or on-premise setup
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
