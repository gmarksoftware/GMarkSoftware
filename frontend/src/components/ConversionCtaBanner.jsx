import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export default function ConversionCtaBanner({ onOpenExpertModal }) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="w-full bg-slate-50/70 pt-2 sm:pt-4 pb-16 sm:pb-20 lg:pb-24">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: SMOOTH_EASE }}
          className="rounded-3xl py-12 md:py-16 px-6 md:px-12 text-center text-white relative overflow-hidden shadow-[0_24px_50px_-12px_rgba(190,18,60,0.35)] bg-gradient-to-r from-[#BE123C] via-[#E11D48] to-[#9F1239]"
        >
          {/* Subtle decorative radial glow accents */}
          <div
            className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none opacity-20"
            style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full pointer-events-none opacity-20"
            style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h3 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-tight leading-tight mb-4">
              Unleash your enterprise growth.
            </h3>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed font-normal mb-8 max-w-xl mx-auto">
              Join growing businesses running on G Mark&apos;s all-in-one software suite—connecting your accounting, factory floor, and field teams effortlessly.
            </p>

            <div className="flex justify-center w-full">
              <button
                type="button"
                onClick={() => onOpenExpertModal?.({ mode: 'consultation' })}
                className="group mx-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#BE123C] font-semibold text-base shadow-[0_10px_25px_-5px_rgba(0,0,0,0.2)] hover:bg-rose-50 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-5px_rgba(0,0,0,0.25)] transition-all duration-200 cursor-pointer"
              >
                <span>Request Free Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            <p className="mt-6 text-xs md:text-sm text-white/85 tracking-wide font-medium">
              Free workflow consultation • Tailored modules • Cloud or on-premise setup
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
