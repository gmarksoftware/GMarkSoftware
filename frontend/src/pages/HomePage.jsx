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
        onSecondaryCtaClick={onOpenExpertModal || scrollToSolutions}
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

