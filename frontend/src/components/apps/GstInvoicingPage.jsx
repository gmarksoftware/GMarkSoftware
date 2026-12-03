import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Receipt,
  Scale,
  BadgePercent,
  ShieldCheck,
  FileText,
  Truck,
  Building2,
  Sparkles,
  QrCode,
  Lock,
  CheckCircle2,
  MapPin,
  FileCheck,
  IndianRupee,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

const TACTILE_SHADOW =
  'shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]';

export default function GstInvoicingPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const metricPills = [
    {
      label: '100% Tax Accuracy',
      sub: 'CGST, SGST & IGST Engine',
      icon: BadgePercent,
      iconTone: 'bg-gradient-to-b from-emerald-50 to-emerald-100/70 text-emerald-700 border border-emerald-200/80'
    },
    {
      label: 'E-Way Bill Ready',
      sub: 'Automated Transport Ingest',
      icon: Truck,
      iconTone: 'bg-gradient-to-b from-amber-50 to-amber-100/70 text-amber-700 border border-amber-200/80'
    },
    {
      label: 'Pre-Seeded HSN Codes',
      sub: 'Complete Statutory Catalog',
      icon: FileText,
      iconTone: 'bg-gradient-to-b from-indigo-50 to-indigo-100/70 text-indigo-700 border border-indigo-200/80'
    },
    {
      label: 'Immutable Lock',
      sub: 'Audit-Safe Invoicing Records',
      icon: Lock,
      iconTone: 'bg-gradient-to-b from-rose-50 to-rose-100/70 text-[#E11D48] border border-rose-200/80'
    }
  ];

  const hsnTiers = [
    {
      rate: '0% Nil Rate',
      category: 'Exempt Agricultural Essentials',
      examples: 'Fresh unpolished grains, raw agricultural seeds, organic compost, direct farm produce without branding.',
      compliance: 'Statutory Section 11 Exemptions'
    },
    {
      rate: '5% Tier',
      category: 'Essential Supplies & Raw Materials',
      examples: 'Fertilizers, bio-pesticides, branded agricultural flour, pulses, cold storage handling charges.',
      compliance: 'Input Tax Credit (ITC) Eligible'
    },
    {
      rate: '12% Tier',
      category: 'Agricultural & Irrigation Machinery',
      examples: 'Drip irrigation components, submersible water pumps, tractor implements, processed packaging materials.',
      compliance: 'Standard ITC Verification'
    },
    {
      rate: '18% Tier',
      category: 'Industrial Spares & Standard Commercial',
      examples: 'Automotive components, industrial valves, telemetry gateways, commercial maintenance, consulting fees.',
      compliance: 'Standard Enterprise Rate'
    },
    {
      rate: '28% Tier',
      category: 'Specialized Industrial & Heavy Fleet',
      examples: 'Heavy commercial transport vehicles, specialized industrial air compressors, high-voltage switchgear.',
      compliance: 'Statutory Luxury / Cess Rules'
    }
  ];

  const eWaySteps = [
    {
      step: '01',
      title: 'Consignment Threshold Trigger',
      desc: 'Flags dispatches over ₹50,000 that require an E-Way Bill before leaving the gate.',
      icon: IndianRupee,
      topBorder: 'border-t-emerald-500',
      iconBg: 'bg-gradient-to-b from-emerald-50 to-emerald-100/70 text-emerald-700 border border-emerald-200/80',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200/80'
    },
    {
      step: '02',
      title: 'Transporter ID & Vehicle Mapping',
      desc: 'Links the transporter GSTIN, truck number, and odometer reading to the delivery challan.',
      icon: Truck,
      topBorder: 'border-t-amber-500',
      iconBg: 'bg-gradient-to-b from-amber-50 to-amber-100/70 text-amber-700 border border-amber-200/80',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200/80'
    },
    {
      step: '03',
      title: '12-Digit E-Way Bill Generation',
      desc: 'Builds Part-A item details and Part-B vehicle data into a ready-to-file E-Way slip.',
      icon: FileCheck,
      topBorder: 'border-t-indigo-500',
      iconBg: 'bg-gradient-to-b from-indigo-50 to-indigo-100/70 text-indigo-700 border border-indigo-200/80',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200/80'
    },
    {
      step: '04',
      title: 'QR Code & Gate Pass Verification',
      desc: 'Prints a scannable QR code on the tax invoice for quick highway checkpoint checks.',
      icon: QrCode,
      topBorder: 'border-t-[#E11D48]',
      iconBg: 'bg-gradient-to-b from-rose-50 to-rose-100/70 text-[#E11D48] border border-rose-200/80',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200/80'
    }
  ];

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', overflowX: 'clip', fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* ========================================================================= */}
      {/* 1. HERO HEADER */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          textAlign: 'center',
          paddingTop: 'clamp(1.5rem, 3vw, 2.5rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 4rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #F1F5F9'
        }}
      >
        {/* Ambient top radial gradient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[360px] bg-gradient-to-b from-red-100/40 via-rose-50/20 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}
        />

        <div style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <h1
            className="text-balance text-slate-900 font-extrabold tracking-tight"
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(2rem, 4.5vw, 3.87rem)',
              lineHeight: '1.15',
              letterSpacing: '-0.025em',
              paddingTop: '0.25rem',
              paddingBottom: '0.75rem'
            }}
          >
            <span>GST &amp; </span>
            <span className="relative inline-block text-[#E11D48]">
              <span className="relative z-10">E-Way Invoicing</span>
              <svg
                className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-3 sm:h-3.5 pointer-events-none z-0 overflow-visible"
                viewBox="0 0 220 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M 4 12 C 55 3, 140 2, 216 10 C 150 14, 80 16, 25 15"
                  stroke="#E11D48"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-svg-draw opacity-90"
                />
              </svg>
            </span>
            <br className="hidden sm:inline" />
            <span> Engine</span>
          </h1>

          <p
            className="text-balance text-slate-600 font-normal"
            style={{
              fontSize: 'clamp(0.95rem, 1.6vw, 1.125rem)',
              lineHeight: '1.65',
              maxWidth: '760px',
              margin: '1.25rem auto 2.25rem'
            }}
          >
            Automated statutory tax compliance with state-based CGST, SGST, and IGST computation. Comprehensive HSN &amp; SAC directories, digital E-Way Bill generation, and immutable invoice locking for complete audit readiness.
          </p>

          <div className="flex justify-center gap-3.5 mb-12 flex-wrap">
            <button
              type="button"
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold px-7 py-3.5 rounded-full shadow-md shadow-rose-600/20 opacity-100 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Request GST &amp; E-Way Demo</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
              gap: '0.85rem',
              maxWidth: '840px',
              margin: '0 auto',
              paddingTop: '0.5rem'
            }}
          >
            {metricPills.map((pill, idx) => {
              const IconC = pill.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:border-slate-300 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-xl ${pill.iconTone} ${TACTILE_SHADOW} flex items-center justify-center shrink-0`}>
                    <IconC className="w-5 h-5" strokeWidth={2.1} />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-[#0F172A] leading-tight">
                      {pill.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {pill.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTRA-STATE VS INTER-STATE TAX LOGIC CARD */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '3.5rem 0 4.5rem', borderBottom: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#FC787D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              AUTOMATED STATUTORY COMPUTATION
            </span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)', fontWeight: 700, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em' }}>
              State-Based Tax Rule Comparison
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.94rem', maxWidth: '680px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Compares your company's state code with the customer or supplier GSTIN to pick the right tax rule automatically.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>

            {/* Intra-State Card */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '1.75rem',
                borderTop: '5px solid #FC787D',
                boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#FC787D', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  INTRA-STATE TRANSACTION
                </span>
                <span style={{ fontSize: '0.74rem', padding: '3px 9px', borderRadius: '9999px', backgroundColor: '#FFF1F2', color: '#FC787D', fontWeight: '600', border: '1px solid #FED7D9' }}>
                  Same State (e.g. 27-MH)
                </span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0F172A', margin: '0 0 0.5rem' }}>
                CGST 9% + SGST 9% Equal Split
              </h3>
              <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: '1.55', margin: '0 0 1rem' }}>
                When both supplier and buyer reside in the same state, total tax liability splits equally between Central GST and State GST.
              </p>
              <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '0.85rem', fontSize: '0.8rem', color: '#334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Taxable Base Value:</span>
                  <strong>₹1,00,000</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FC787D', marginBottom: '4px', fontWeight: '600' }}>
                  <span>Central GST (9%):</span>
                  <span>+ ₹9,000</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FC787D', marginBottom: '6px', fontWeight: '600' }}>
                  <span>State GST (9%):</span>
                  <span>+ ₹9,000</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E2E8F0', paddingTop: '6px', fontWeight: '700', color: '#0F172A' }}>
                  <span>Total Invoice Amount:</span>
                  <span>₹1,18,000</span>
                </div>
              </div>
            </div>

            {/* Inter-State Card */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '1.75rem',
                borderTop: '5px solid #16A34A',
                boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#16A34A', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  INTER-STATE TRANSACTION
                </span>
                <span style={{ fontSize: '0.74rem', padding: '3px 9px', borderRadius: '9999px', backgroundColor: '#DCFCE7', color: '#15803D', fontWeight: '600' }}>
                  Cross State (e.g. MH to GJ)
                </span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0F172A', margin: '0 0 0.5rem' }}>
                IGST 18% Integrated Statutory Tax
              </h3>
              <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: '1.55', margin: '0 0 1rem' }}>
                Cross-border movement triggers integrated GST without intra-state division, settling interstate commerce tax directly through central clearing.
              </p>
              <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '0.85rem', fontSize: '0.8rem', color: '#334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Taxable Base Value:</span>
                  <strong>₹1,00,000</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A', marginBottom: '6px', fontWeight: '600' }}>
                  <span>Integrated GST (18%):</span>
                  <span>+ ₹18,000</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E2E8F0', paddingTop: '6px', fontWeight: '700', color: '#0F172A' }}>
                  <span>Total Invoice Amount:</span>
                  <span>₹1,18,000</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. E-WAY BILL LIFECYCLE WORKFLOW */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '4rem 0 4.5rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#FC787D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              LOGISTICS COMPLIANCE &amp; GATE PASS
            </span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", fontSize: 'clamp(1.4rem, 3.5vw, 2.1rem)', fontWeight: 700, color: '#0F172A', marginTop: '4px', letterSpacing: '-0.02em' }}>
              Automated E-Way Bill Dispatch Workflow
            </h2>
          </div>

          <div className="relative">
            {/* Horizontal connector line on desktop */}
            <div
              className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-emerald-200 via-amber-200 to-rose-200 rounded-full z-0 pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 items-stretch">
              {eWaySteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div key={step.step} className="relative flex flex-col">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.38, delay: idx * 0.08 }}
                      className={`h-full bg-white border border-slate-200/90 ${step.topBorder} border-t-2 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className={`w-10 h-10 rounded-xl ${step.iconBg} ${TACTILE_SHADOW} flex items-center justify-center shrink-0`}>
                            <StepIcon className="w-5 h-5" strokeWidth={2.1} />
                          </div>
                          <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${step.badgeBg}`}>
                            STEP {step.step}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#0F172A] mb-2 leading-snug">
                          {step.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>

                    {/* Desktop connector arrow badge */}
                    {idx < eWaySteps.length - 1 && (
                      <div
                        className="hidden lg:flex absolute -right-3 top-10 w-8 h-8 rounded-full bg-white border-2 border-slate-200 shadow-sm items-center justify-center text-[#E11D48] z-20 pointer-events-none"
                        aria-hidden="true"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    )}

                    {/* Mobile downward connector */}
                    {idx < eWaySteps.length - 1 && (
                      <div className="flex lg:hidden justify-center my-2 text-slate-400">
                        <ChevronDown className="w-5 h-5 text-slate-300" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
