import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cable,
  ShieldCheck,
  Layers,
  ArrowLeftRight,
  Settings2,
  Send,
  CheckCircle2,
  Gauge,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

const TACTILE_SHADOW =
  'border border-slate-200/80 shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]';

export default function ModbusFieldBusPage({ onOpenExpertModal }) {
  const metricCards = [
    {
      val: '115,200 bps',
      label: 'Standard RS-485 serial speeds up to 1,200m',
      accentColor: 'text-blue-600',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '< 25ms',
      label: 'Fast multi-register reads per machine scan',
      accentColor: 'text-emerald-600',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '100% Guard',
      label: 'CRC-16 check rejects electrical noise errors',
      accentColor: 'text-[#E11D48]',
      borderTop: 'border-t-[#E11D48]'
    },
    {
      val: 'Universal',
      label: 'Works with Siemens, Schneider, ABB & Delta',
      accentColor: 'text-amber-600',
      borderTop: 'border-t-amber-500'
    }
  ];

  const capabilities = [
    {
      title: 'Noise-Resistant RS-485 Wiring (Up to 1,200m)',
      desc: 'Uses shielded two-wire differential signaling to link up to 32 daisy-chained meters or PLCs across noisy factory floors without signal loss.',
      badge: 'RS-485 Noise Shield',
      topBorder: 'border-t-blue-500',
      icon: Cable,
      iconBg: `bg-blue-50 text-blue-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      title: 'Automatic CRC-16 Error Verification',
      desc: 'Verifies every incoming packet with a CRC-16 checksum and discards corrupted frames immediately so electrical interference never triggers false alarms.',
      badge: 'CRC-16 Check',
      topBorder: 'border-t-rose-500',
      icon: ShieldCheck,
      iconBg: `bg-rose-50 text-rose-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    },
    {
      title: 'Fast Multi-Register Block Reads',
      desc: 'Reads voltage, current, kWh, RPM, and fault registers in contiguous blocks—cutting bus wait times and doubling polling speed.',
      badge: 'Block Polling',
      topBorder: 'border-t-emerald-500',
      icon: Layers,
      iconBg: `bg-emerald-50 text-emerald-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    },
    {
      title: 'Unified Modbus TCP & Serial RTU Bridge',
      desc: 'Connects modern Ethernet Modbus TCP controllers and legacy RS-485 serial devices through one unified gateway.',
      badge: 'TCP/RTU Bridge',
      topBorder: 'border-t-amber-500',
      icon: ArrowLeftRight,
      iconBg: `bg-amber-50 text-amber-600 ${TACTILE_SHADOW}`,
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Configure Port Speed & Device IDs',
      desc: 'Sets RS-485 baud rate, parity, and unique slave addresses for each connected PLC, energy meter, or VFD.',
      icon: Settings2,
      topBorder: 'border-t-blue-500',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80'
    },
    {
      step: '02',
      title: 'Request Holding & Input Registers',
      desc: 'Sends clean Modbus read commands (FC03 / FC04) to fetch status coils and contiguous sensor register blocks.',
      icon: Send,
      topBorder: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80'
    },
    {
      step: '03',
      title: 'Verify Checksum & Reject Noise',
      desc: 'Validates the device’s response with CRC-16 verification—retrying automatically if motor interference corrupts a frame.',
      icon: CheckCircle2,
      topBorder: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80'
    },
    {
      step: '04',
      title: 'Convert Raw Values to Real Units',
      desc: 'Scales raw 16-bit and 32-bit integers into readable engineering units like °C, Bar, kWh, and Amps.',
      icon: Gauge,
      topBorder: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    }
  ];

  const specs = [
    {
      label: 'Supported Protocols',
      value: 'Modbus RTU (RS-485 / RS-232), Modbus ASCII & Modbus TCP/IP (Ethernet)'
    },
    {
      label: 'Read & Write Commands',
      value: 'FC01 (Coils), FC02 (Discrete Inputs), FC03 (Holding Registers), FC04, FC05, FC06 & FC16'
    },
    {
      label: 'Industrial Port Isolation',
      value: 'Optically Isolated RS-485 Transceivers with 2.5kV Surge & ESD Protection'
    },
    {
      label: 'Device Bus Capacity',
      value: 'Up to 32 Daisy-Chained Devices per RS-485 Port (247 with Repeaters)'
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
            <span>Edge Telemetry &amp; Protocols</span>
          </div>

          {/* Heading with curved underline beneath "Field Bus" */}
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
            <span>Modbus RTU / TCP </span>
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">Field Bus</span>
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
            The standard industrial protocol linking G-Mark gateways directly to your existing shop-floor machinery. Reads and writes live data across Schneider, Siemens, ABB, and Delta PLCs, digital energy meters, and variable frequency drives (VFDs) without replacing existing hardware.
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
      {/* 2. BUILT TO CONNECT LEGACY & MODERN SHOP-FLOOR EQUIPMENT (2x2 GRID) */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
            DIRECT PLC, ENERGY METER &amp; VFD CONNECTIVITY
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
            Built to Connect Legacy &amp; Modern Shop-Floor Equipment
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Practical industrial bus engineering that runs reliably near heavy motors, reads dozens of machine values in a single poll, and bridges serial and Ethernet devices.
          </p>
        </motion.div>

        {/* 2x2 Balanced Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {capabilities.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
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
      {/* 3. HOW MACHINE REGISTERS ARE POLLED, CHECKED & SCALED (CHAIN) */}
      {/* ========================================================================= */}
      <section className="bg-slate-50/70 border-y border-slate-200/70 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
          >
            <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
              HOW IT WORKS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3 tracking-tight">
              How Machine Registers Are Polled, Checked &amp; Scaled
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From configuring serial port speeds and sending register read requests to verifying checksums and converting raw numbers into real units.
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
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: idx * 0.14 }}
                      className={`bg-white border border-slate-200/90 ${step.topBorder} border-t-4 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex-1 flex flex-col justify-between`}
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
      {/* 4. SUPPORTED MODBUS PROTOCOLS, FUNCTION CODES & WIRING */}
      {/* ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-bold tracking-widest text-[#E11D48] uppercase">
            FIELDBUS &amp; PROTOCOL STANDARDS
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 tracking-tight">
            Supported Modbus Protocols, Function Codes &amp; Wiring
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Serial RTU, ASCII, and Ethernet TCP support, standard read/write function codes, and optically isolated ports.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bg-[#0F172A] rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden"
        >
          {/* Subtle lightweight radial background glow */}
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[360px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle at top, rgba(225, 29, 72, 0.16) 0%, transparent 70%)'
            }}
            aria-hidden="true"
          />

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight relative z-10">
            Connect Your Existing PLCs, Energy Meters &amp; Drives in Hours—Not Weeks
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed relative z-10">
            Talk with our industrial automation engineers about RS-485 wiring, register mapping, and live shop-floor monitoring.
          </p>

          <div className="flex justify-center relative z-10">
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
