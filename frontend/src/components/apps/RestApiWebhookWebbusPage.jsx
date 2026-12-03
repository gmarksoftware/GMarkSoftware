import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeftRight,
  Webhook,
  ShieldCheck,
  RotateCcw,
  Link2,
  Zap,
  KeyRound,
  CheckCircle2,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

const TACTILE_SHADOW =
  'border border-slate-200/80 shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]';

export default function RestApiWebhookWebbusPage({ onOpenExpertModal }) {
  const metricCards = [
    {
      val: '99.95%',
      label: 'Reliable API gateway uptime for live sync',
      accentColor: 'text-emerald-600',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '99.99%',
      label: 'Guaranteed webhook delivery with auto-retry',
      accentColor: 'text-blue-600',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '< 40ms',
      label: 'Fast event dispatch the moment records save',
      accentColor: 'text-amber-600',
      borderTop: 'border-t-amber-500'
    },
    {
      val: 'SHA-256',
      label: 'Cryptographic signature on every webhook',
      accentColor: 'text-[#E11D48]',
      borderTop: 'border-t-[#E11D48]'
    }
  ];

  const capabilities = [
    {
      title: 'Clean, Predictable RESTful JSON APIs',
      desc: 'Standard REST endpoints with clear HTTP status codes, pagination, and JSON payloads—making it straightforward to pull or push invoices, stock, and customer records.',
      badge: 'REST JSON',
      topBorder: 'border-t-blue-500',
      icon: ArrowLeftRight,
      iconBg: `bg-blue-50 text-blue-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      title: 'Instant Event Webhooks (No Polling Delays)',
      desc: 'Pushes real-time JSON updates to SAP, Tally, or custom apps the exact second an invoice is generated, payment clears, or machine alarm fires.',
      badge: 'Async Webhooks',
      topBorder: 'border-t-emerald-500',
      icon: Webhook,
      iconBg: `bg-emerald-50 text-emerald-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      title: 'Tamper-Proof HMAC-SHA256 Signatures',
      desc: 'Signs every outgoing webhook with a secret HMAC-SHA256 header so your receiving server can verify the message came directly from G-Mark.',
      badge: 'HMAC Signing',
      topBorder: 'border-t-rose-500',
      icon: ShieldCheck,
      iconBg: `bg-rose-50 text-rose-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    },
    {
      title: '24-Hour Smart Retry Queue (Up to 8 Attempts)',
      desc: 'If a partner server is down for maintenance, G-Mark queues the webhook and retries automatically with exponential backoff for up to 24 hours.',
      badge: 'Auto Retry',
      topBorder: 'border-t-amber-500',
      icon: RotateCcw,
      iconBg: `bg-amber-50 text-amber-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Register Partner URL & Event Triggers',
      desc: 'Configures the destination HTTPS webhook URL, chooses exact events (Invoice Paid, Order Created), and generates a shared signing secret.',
      icon: Link2,
      topBorder: 'border-t-blue-500',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      step: '02',
      title: 'Capture Live ERP or Sensor Event',
      desc: 'Queues a clean, structured JSON payload in under 40ms whenever a matching business record or machine status updates.',
      icon: Zap,
      topBorder: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    },
    {
      step: '03',
      title: 'Sign Payload with HMAC-SHA256',
      desc: 'Computes a unique cryptographic signature from the payload and secret key and attaches it to the request header.',
      icon: KeyRound,
      topBorder: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    },
    {
      step: '04',
      title: 'Deliver & Confirm HTTP 200 Receipt',
      desc: 'Posts the signed event to your server, logs the HTTP 200 confirmation, or schedules automatic retries if delivery times out.',
      icon: CheckCircle2,
      topBorder: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    }
  ];

  const specs = [
    {
      label: 'API Server Engine',
      value: 'NestJS with High-Speed Fastify HTTP Adapter & OpenAPI / Swagger Docs'
    },
    {
      label: 'Persistent Retry Queue',
      value: 'BullMQ & Redis Job Queue with Up to 8 Exponential Backoff Retries over 24 Hours'
    },
    {
      label: 'Webhook Security',
      value: 'HMAC-SHA256 Payload Signatures + Mandatory HTTPS / TLS 1.3 Encryption'
    },
    {
      label: 'Traffic & Rate Protection',
      value: 'Token-Bucket Rate Limiter per API Key with Instant Burst Headers'
    }
  ];

  return (
    <div
      className="min-h-screen overflow-x-clip"
      style={{
        backgroundColor: '#F8FAFC',
        minHeight: '100vh',
        overflowX: 'clip',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* ========================================================================= */}
      {/* 1. HERO HEADER */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          textAlign: 'center',
          paddingTop: 'clamp(2rem, 3.5vw, 3rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 4rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          borderRadius: '0 0 1.5rem 1.5rem',
          boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Lightweight GPU top radial gradient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[860px] h-[360px] rounded-full pointer-events-none z-0"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(225, 29, 72, 0.08) 0%, rgba(254, 226, 226, 0.25) 38%, transparent 72%)'
          }}
          aria-hidden="true"
        />

        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse" />
            <span>Business Logic &amp; Governance</span>
          </div>

          {/* Heading with curved underline beneath "Webhook Webbus" */}
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(2.1rem, 4.2vw, 3.87rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              marginBottom: '1.25rem'
            }}
          >
            <span>RESTful APIs &amp; </span>
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">Webhook Webbus</span>
              <svg
                className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-3 sm:h-3.5 pointer-events-none z-0 overflow-visible"
                viewBox="0 0 100 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M 2,7 Q 50,1 98,6 Q 50,11 2,8"
                  fill="#E11D48"
                  className="animate-svg-draw"
                />
              </svg>
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.98rem, 1.7vw, 1.15rem)',
              color: '#4B5563',
              maxWidth: '840px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.65,
              fontWeight: 400
            }}
          >
            Two-way integration bridge connecting G-Mark with SAP, Oracle, Tally, Salesforce, and custom corporate tools. Uses clean JSON REST APIs and signed webhook events with automatic retries so invoice, order, and payment updates stay in sync across every system.
          </p>

          {/* Primary CTA button */}
          <div className="flex justify-center gap-3.5 flex-wrap mb-10">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Book a Technical Walkthrough</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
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
      {/* 2. BUILT FOR RELIABLE TWO-WAY SYNC WITH YOUR EXISTING SOFTWARE (2x2 GRID) */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
            ERP, TALLY &amp; THIRD-PARTY INTEGRATION BUS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
            Built for Reliable Two-Way Sync with Your Existing Software
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Practical API and webhook safeguards that connect your accounting, CRM, and ERP tools cleanly—verifying every message and retrying automatically if a partner server goes offline.
          </p>
        </motion.div>

        {/* 2x2 Balanced Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {capabilities.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`bg-white border border-slate-200/90 ${item.topBorder} border-t-2 rounded-2xl p-6 sm:p-7 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                      <IconComponent className="w-5 h-5" strokeWidth={2.2} />
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${item.badgeBg}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. HOW BUSINESS EVENTS ARE SIGNED, SENT & CONFIRMED (CHAIN) */}
      {/* ========================================================================= */}
      <section className="bg-slate-50/70 border-y border-slate-200/70 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
          >
            <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
              HOW IT WORKS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
              How Business Events Are Signed, Sent &amp; Confirmed
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From registering your partner callback URL and capturing live events to signing payloads and confirming HTTP 200 delivery.
            </p>
          </motion.div>

          {/* Connected Flow Chain */}
          <div className="relative">
            {/* Continuous horizontal gradient track on desktop */}
            <div
              className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-blue-200 via-rose-200 to-emerald-200 rounded-full z-0 animate-pulse pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {workflowSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div key={idx} className="relative flex flex-col">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      className={`bg-white border border-slate-200 ${step.topBorder} border-t-4 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex-1 flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className={`w-10 h-10 rounded-full border flex items-center justify-center ${step.iconBg}`}>
                            <StepIcon className="w-5 h-5" strokeWidth={2.2} />
                          </div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${step.badgeBg}`}>
                            STEP {step.step}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                          {step.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>

                    {/* Desktop connector arrow badge between cards */}
                    {idx < workflowSteps.length - 1 && (
                      <div
                        className="hidden lg:flex absolute -right-3 top-10 w-8 h-8 rounded-full bg-white border-2 border-slate-200 shadow-sm items-center justify-center text-[#E11D48] z-20 pointer-events-none"
                        aria-hidden="true"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    )}

                    {/* Mobile downward connector */}
                    {idx < workflowSteps.length - 1 && (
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

      {/* ========================================================================= */}
      {/* 4. API ENGINE, QUEUE DURABILITY & SECURITY CONTROLS */}
      {/* ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
            INTEGRATION &amp; SECURITY STANDARDS
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 tracking-tight">
            API Engine, Queue Durability &amp; Security Controls
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            High-speed Fastify HTTP engine, Redis-backed retry queues, SHA-256 webhook signing, and smart rate protection.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/90 text-slate-700 text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-5 sm:px-6 w-1/3">Layer</th>
                  <th className="py-3.5 px-5 sm:px-6">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {specs.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-5 sm:px-6 font-semibold text-slate-900 bg-slate-50/40">
                      {item.label}
                    </td>
                    <td className="py-4 px-5 sm:px-6 text-slate-700 font-medium">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 5. BOTTOM DARK CTA BANNER */}
      {/* ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="bg-[#0F172A] rounded-3xl p-8 md:p-12 text-center text-white shadow-xl"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Connect G-Mark Smoothly with SAP, Tally, Salesforce &amp; Custom Apps
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Talk with our integration specialists about REST API keys, signed event webhooks, and custom ERP connectors.
          </p>

          <div className="flex justify-center">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm shadow-lg shadow-rose-600/30 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Consult a Specialist</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
