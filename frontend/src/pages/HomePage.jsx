import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hero } from '@/components/ui/hero-1';
import ImpactStatsStrip from '@/components/ImpactStatsStrip';
import BenefitsSection from '@/components/BenefitsSection';
import OdooComparisonSection from '@/components/OdooComparisonSection';
import SoftwareProductsSection from '@/components/SoftwareProductsSection';
import OdooValuePropositionSection from '@/components/OdooValuePropositionSection';
import DataVisionSection from '@/components/DataVisionSection';
import ConversionCtaBanner from '@/components/ConversionCtaBanner';

export default function HomePage({ onOpenExpertModal, onNavigate, onSelectApp }) {
  const [activeValueTabId, setActiveValueTabId] = useState('erp-finance');

  const scrollToSolutions = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const section = document.getElementById('software-products-section') || document.getElementById('value-proposition-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBenefitClick = (tabId) => {
    setActiveValueTabId(tabId);
    const section = document.getElementById('value-proposition-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="w-full max-w-full flex flex-col bg-white text-slate-900 overflow-x-clip"
      style={{
        backgroundColor: '#ffffff',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* ========================================================================= */}
      {/* UPPER HALF: BUYER BENEFITS, OUTCOMES & VALUE COMPARISONS                 */}
      {/* ========================================================================= */}

      {/* UPPER SECTION 1 — Hero Banner + Tech Strip */}
      <Hero
        title="All your enterprise"
        highlightText="software on one platform."
        subtitle={"Custom ERP, IoT, and operations software built to automate and scale your business workflows."}
        ctaLabel="Explore Solutions"
        ctaHref="#software-products-section"
        onCtaClick={scrollToSolutions}
        secondaryCtaLabel="Schedule a Demo"
        secondaryCtaHref="#software-products-section"
        onSecondaryCtaClick={onOpenExpertModal ? () => onOpenExpertModal({ mode: 'demo', solutionArea: 'Live Product Demo' }) : scrollToSolutions}
        onSelectApp={onSelectApp}
        showMarquee={true}
      />

      {/* UPPER SECTION 2 — Core Business Benefits ("Built to Save Time, Cut Downtime & Scale Fast") */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="benefits-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <BenefitsSection />
      </motion.section>

      {/* UPPER SECTION 3 — Pain vs. Gain Comparison ("No more integration headaches.") */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="comparison-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <OdooComparisonSection />
      </motion.section>

      {/* ========================================================================= */}
      {/* LOWER HALF: DETAILED PRODUCT MODULES, DATA & TECHNICAL INFORMATION       */}
      {/* ========================================================================= */}

      {/* LOWER SECTION 4 — Flagship Product Spotlight ("Meet 4M — Smart Manufacturing & Maintenance") */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="software-products-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <SoftwareProductsSection onSelectApp={onSelectApp} />
      </motion.section>

      {/* LOWER SECTION 5 — Interactive Module & Feature Details ("Everything you need with top-notch user experience.") */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="value-proposition-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <OdooValuePropositionSection
          onOpenExpertModal={onOpenExpertModal}
          onNavigate={onNavigate}
          onSelectApp={onSelectApp}
          activeTabId={activeValueTabId}
          onTabChange={setActiveValueTabId}
        />
      </motion.section>

      {/* LOWER SECTION 6 — Platform Security & Operational Details ("Let Your Data Take Your Business to Higher Grounds.") */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="data-vision-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <DataVisionSection />
      </motion.section>

      {/* LOWER SECTION 7 — Immediate Impact Metrics Strip (10+, Real-Time, 100%, 99.99%) */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="impact-stats-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <ImpactStatsStrip />
      </motion.section>

      {/* LOWER SECTION 7.5 — 3-Step Enterprise Rollout Strip */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="rollout-steps-section"
        className="w-full py-14 sm:py-16 bg-slate-50/70 border-y border-slate-200/70 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E11D48] mb-2">
              ENTERPRISE DEPLOYMENT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              From Audit to Live Operations in Weeks
            </h2>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="hidden lg:block absolute top-7 left-[16%] right-[16%] h-[1px] bg-slate-200 z-0" aria-hidden="true" />
            {[
              {
                num: '01',
                title: 'Operational & Edge Audit',
                desc: 'Map existing ERP workflows, GST touchpoints, and shop-floor PLC/sensor nodes.',
              },
              {
                num: '02',
                title: 'Modular Deployment',
                desc: 'Configure only the suites you need with zero-downtime data migration.',
              },
              {
                num: '03',
                title: 'Role Training & Direct Support',
                desc: 'On-site/remote operator onboarding backed by direct engineering support.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="relative z-10 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col items-start"
              >
                <span className="w-10 h-10 rounded-full bg-rose-50 border border-rose-200/80 text-[#E11D48] font-extrabold text-sm flex items-center justify-center mb-4">
                  {step.num}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* BOTTOM SECTION 8 — Conversion CTA Banner ("Unleash your enterprise growth.") */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        id="conversion-cta-section"
        className="w-full min-h-0 flex flex-col items-center overflow-x-clip"
      >
        <ConversionCtaBanner
          onOpenExpertModal={onOpenExpertModal}
        />
      </motion.section>
    </div>
  );
}

