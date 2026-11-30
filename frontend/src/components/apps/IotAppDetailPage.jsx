import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Globe,
  Activity,
  Zap,
  Server,
  RefreshCw,
  Clock,
  Code2,
  Users,
  MapPin,
  Check,
  ArrowRight,
  Database,
  ChevronDown,
  Sparkles,
  Cpu,
  SlidersHorizontal,
  Building2,
  Radio,
  Bell,
  Gauge,
  Flame,
  Droplets,
  Wind,
  Binary,
  Lock,
  FileCheck,
  AlertTriangle,
  FileSpreadsheet,
  CheckCheck,
  Power,
  ChevronRight,
  Wrench
} from 'lucide-react';
import { APPLICATIONS } from '../ApplicationsGridSection';
import { getAssetUrl } from '@/utils/asset';

export default function IotAppDetailPage({ onBack, onOpenExpertModal, onSelectApp }) {
  const [activeGNovaTab, setActiveGNovaTab] = useState(0);
  const [digitalTwinState, setDigitalTwinState] = useState('running'); // 'running' | 'standby' | 'alarm'

  const metricCards = [
    {
      val: '99.98%',
      label: 'Guaranteed system reliability',
      accentColor: 'text-emerald-600',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      borderTop: 'border-t-emerald-500'
    },
    {
      val: '< 150ms',
      label: 'Instant live machine data speed',
      accentColor: 'text-[#E11D48]',
      icon: Zap,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      borderTop: 'border-t-rose-500'
    },
    {
      val: '24/7',
      label: 'Round-the-clock sensor monitoring',
      accentColor: 'text-blue-600',
      icon: Activity,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      borderTop: 'border-t-blue-500'
    },
    {
      val: '100%',
      label: 'Complete digital audit history',
      accentColor: 'text-amber-600',
      icon: FileCheck,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      borderTop: 'border-t-amber-500'
    }
  ];

  const architecturalPillars = [
    {
      title: 'Universal Machine Connectors',
      desc: 'Connects directly to factory PLCs and sensors',
      icon: Radio,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      borderTop: 'border-t-blue-500',
      badge: 'Connectivity'
    },
    {
      title: 'Live Sensor Data Engine',
      desc: 'Stores high-speed temperature, power & runtime logs',
      icon: Database,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      borderTop: 'border-t-emerald-500',
      badge: 'Live Data'
    },
    {
      title: 'Automatic Repair Dispatch',
      desc: 'Turns machine threshold alerts into instant repair jobs',
      icon: Bell,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      borderTop: 'border-t-amber-500',
      badge: 'Automation'
    },
    {
      title: 'ERP & Inventory Sync',
      desc: 'Connects machine costs and spare parts to G-Mark ERP',
      icon: Layers,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      borderTop: 'border-t-rose-500',
      badge: 'Enterprise'
    }
  ];

  const fourMFramework = [
    {
      key: 'man',
      badge: 'MAN',
      title: 'Workforce & Shift Roles',
      color: '#FC787D',
      bgColor: '#F1F5F9',
      icon: Users,
      desc: 'Simple management of factory operators, technicians, and supervisors across all shifts and facilities.',
      bullets: [
        'Clear role permissions from Plant Admin to Operator',
        'Assign technicians to specific machines & lines',
        'Digital shift logs & technician sign-offs',
        'Manager overrides & complete activity history'
      ]
    },
    {
      key: 'machine',
      badge: 'MACHINE',
      title: 'Machine Health & Sensors',
      color: '#16A34A',
      bgColor: '#DCFCE7',
      icon: Cpu,
      desc: 'Continuous live machine sensors and early breakdown warnings for every critical piece of equipment.',
      bullets: [
        'Complete machine profiles & equipment specifications',
        'Direct sensor connection to factory PLCs & motors',
        'Live machine sensors (pressure, power, vibration, speed)',
        'Motor run-hour tracking & early breakdown warnings'
      ]
    },
    {
      key: 'material',
      badge: 'MATERIAL',
      title: 'Spare Parts & Stock',
      color: '#D97706',
      bgColor: '#FEF3C7',
      icon: Layers,
      desc: 'Automatic stock & accounting updates for spare parts, replacement filters, and maintenance supplies.',
      bullets: [
        'Maps critical spare parts to each machine',
        'Instant alerts when replacement parts run low',
        'Automatic stock & accounting updates via G-Mark ERP',
        'Logs parts usage history & supplier warranty data'
      ]
    },
    {
      key: 'method',
      badge: 'METHOD',
      title: 'Standard Checklists & Service',
      color: '#9333EA',
      bgColor: '#F3E8FF',
      icon: FileCheck,
      desc: 'Step-by-step digital checklists, scheduled servicing, and instant emergency escalation rules.',
      bullets: [
        'Automatic service reminders & warranty renewals',
        'Scheduled preventive maintenance routines',
        'Digital document vault for user manuals & wiring diagrams',
        'Instant supervisor alerts if emergency trip occurs'
      ]
    }
  ];

  const telemetryMatrix = [
    {
      module: 'Booster Pumps',
      parameters: 'Suction Pressure, Discharge Header Pressure, Motor Current (R/Y/B Amps), Voltage, VFD Speed',
      interlocks: 'Dry Run Cutoff, Phase Failure, Overcurrent, High Pressure Burst',
      control: 'Auto / Manual / Remote Start-Stop / Setpoint Adjust'
    },
    {
      module: 'Fire Safety System',
      parameters: 'Main Hydrant Pressure, Jockey Pressure, Diesel Battery Volts, Fuel Level %, Engine Oil Temp',
      interlocks: 'Low Pressure Alarm, Engine Fail-to-Start, Charger Fail',
      control: 'Emergency Alarm Silence, Test Mode, Manual Override'
    },
    {
      module: 'STP & Drainage',
      parameters: 'Sump High Level, Equalization Tank Level, Aeration Blower Run, Discharge Turbidity / TDS',
      interlocks: 'Basement Flood Interlock, Thermal Overload Trip',
      control: 'Blower Timer Schedule, Auto Sludge Pump Cycle'
    },
    {
      module: 'Landscape Irrigation',
      parameters: 'Zone Solenoid Status, Line Flow Rate (LPM), Soil Moisture %, Weather Interlock',
      interlocks: 'Pipe Burst Shutdown, No-Water Flow Lockout',
      control: 'Zone Scheduling, Remote Rain-Delay Mode'
    }
  ];

  const multiPlantCards = [
    {
      title: 'Multi-Site Plant Structure',
      desc: 'Organize assets cleanly from Company → Plant → Production Line → Machine → Sub-Part.',
      icon: Building2,
      borderTop: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badge: 'Hierarchy'
    },
    {
      title: 'Smart Alert Escalations',
      desc: 'Send instant SMS, WhatsApp, or email alerts to engineers and managers when machines cross safe limits.',
      icon: Bell,
      borderTop: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badge: 'Escalations'
    },
    {
      title: 'Custom Shift & Machine Rules',
      desc: 'Set unique alert thresholds for different shifts, product runs, or machine models.',
      icon: SlidersHorizontal,
      borderTop: 'border-t-blue-500',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badge: 'Flexibility'
    },
    {
      title: '24/7 Live Equipment Monitoring',
      desc: 'Monitor critical chillers, compressors, boilers, and production lines continuously.',
      icon: Activity,
      borderTop: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badge: 'Uptime'
    },
    {
      title: 'Automatic Repair Ticket Creation',
      desc: 'Convert sensor warnings into assigned technician work orders with full context.',
      icon: FileCheck,
      borderTop: 'border-t-purple-500',
      iconBg: 'bg-purple-50 text-purple-600 border-purple-200/80',
      badge: 'Work Orders'
    },
    {
      title: 'Separate Data for Every Plant',
      desc: "Keep each factory's data private and secure while giving head office unified reports.",
      icon: ShieldCheck,
      borderTop: 'border-t-cyan-500',
      iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-200/80',
      badge: 'Security'
    }
  ];

  const userRoles = [
    {
      role: 'Plant Admin',
      scope: 'Global Multi-Facility Control',
      desc: 'Full visibility across all plant sites, safety thresholds, user logins, and organization settings.',
      borderTop: 'border-t-rose-500',
      caps: ['Global plant-wide dashboard', 'Master alarm threshold policies', 'User provisioning & permissions', 'Raw sensor data exports']
    },
    {
      role: 'Maintenance Head',
      scope: 'Facility & Line Management',
      desc: 'Supervises production lines, technician shift assignments, work orders, and equipment schedules.',
      borderTop: 'border-t-blue-500',
      caps: ['Plant asset hierarchy control', 'Technician shift scheduling', 'Work order review & sign-off', 'Local threshold overrides']
    },
    {
      role: 'Floor Technician',
      scope: 'Equipment Health & Repairs',
      desc: 'Manages equipment health, spare parts usage, routine servicing, and responds to machine alerts.',
      borderTop: 'border-t-amber-500',
      caps: ['Machine calibration & specs', 'Spare parts checkout', 'Fault snapshot diagnostics', 'Service & warranty logs']
    },
    {
      role: 'Quality Auditor',
      scope: 'Audit & Compliance Review',
      desc: 'Dedicated read-only inspection access to verify safety standards, runtime logs, and audit trails.',
      borderTop: 'border-t-emerald-500',
      caps: ['Digital compliance reports', 'Audit trail verification', 'Machine runtime logs', 'Zero tamper certification']
    }
  ];

  const techSpecs = [
    { layer: 'Machine Connectivity', spec: 'Connects directly to factory machines, PLCs & sensors (MQTT, OPC-UA, Modbus)' },
    { layer: 'Data Collection Speed', spec: '100ms to 1-second live sensor updates with offline local buffer' },
    { layer: 'Live Sensor Storage', spec: 'High-speed history database storing 5+ years of searchable machine logs' },
    { layer: 'ERP & Cloud Integration', spec: 'Automatic stock & accounting updates via G-Mark ERP, REST APIs & webhooks' },
    { layer: 'Security & Encryption', spec: 'End-to-end encrypted data transfer (TLS 1.3) & role-based team permissions' },
    { layer: 'Deployment Options', spec: 'Cloud-hosted, on-premise factory server, or hybrid setup' }
  ];

  const archHighlights = [
    {
      title: 'Local Offline Backup',
      desc: 'Buffers sensor data locally during internet drops with zero data loss.',
      icon: Radio,
      borderTop: 'border-t-blue-500',
      iconBg: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Encrypted Data Transfer',
      desc: 'Bank-grade TLS 1.3 encryption keeps sensor streams completely private.',
      icon: Lock,
      borderTop: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600'
    },
    {
      title: 'High-Speed Live Charts',
      desc: 'Instant sub-second visual updates across all operator screens.',
      icon: Gauge,
      borderTop: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600'
    },
    {
      title: 'Instant Alert Delivery',
      desc: 'Dispatches SMS, WhatsApp, and email alerts the second limits drift.',
      icon: Bell,
      borderTop: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600'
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
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          textAlign: 'center',
          paddingTop: 'clamp(1.5rem, 3vw, 2.25rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 3.75rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #F1F5F9'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-96 z-0"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(225, 29, 72, 0.08) 0%, rgba(255, 255, 255, 0) 70%)'
          }}
          aria-hidden="true"
        />

        {/* Subtle Background Grid Pattern */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}
          aria-hidden="true"
        />

        <div style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          {/* Headline with curved G-Mark crimson underline and floating logo card */}
          <div className="relative inline-block">
            <h1
              className="text-balance text-slate-900 font-extrabold tracking-tight"
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.75rem, 4.5vw, 3.87rem)',
                lineHeight: '1.15',
                letterSpacing: '-0.025em',
                paddingTop: '0.25rem',
                paddingBottom: '0.75rem',
                display: 'inline-block',
                position: 'relative',
                zIndex: 1
              }}
            >
              <span>Intelligent Facility </span>
              <br className="hidden sm:inline" />
              <span>Automation &amp; </span>
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 font-extrabold text-[#E11D48]">
                  Industrial IoT
                </span>
                {/* Hand-drawn curved SVG brush underline */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-2.5 sm:h-3 text-[#E11D48] pointer-events-none select-none overflow-visible z-0"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 3 8.5 C 45 2.5, 95 10.5, 145 4.5 C 165 2, 185 6, 197 3.5"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-svg-draw opacity-90"
                  />
                </svg>
              </span>
            </h1>

            {/* Floating App Logo Square Card with Hand-drawn Curved Arrow */}
            <div className="hidden sm:flex absolute -right-28 md:-right-36 lg:-right-44 bottom-1 md:bottom-2 items-end z-20 pointer-events-none">
              <svg
                className="w-14 h-10 md:w-16 md:h-12 lg:w-20 lg:h-14 pointer-events-none overflow-visible -mr-1 mb-2"
                viewBox="0 0 80 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M 76 38 C 55 46, 24 38, 8 14"
                  stroke="#E11D48"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 6 24 L 8 12 L 20 16"
                  stroke="#E11D48"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>

              <div
                style={{
                  width: '92px',
                  height: '92px',
                  borderRadius: '22px',
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #CBD5E1',
                  padding: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 12px 30px -4px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.04)',
                  flexShrink: 0,
                  overflow: 'hidden'
                }}
              >
                <img
                  src={getAssetUrl('/g-nova-clean.png')}
                  alt="G-Nova IoT Logo"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', transform: 'scale(1.4)' }}
                />
              </div>
            </div>
          </div>

          {/* Plain-English Subtitle */}
          <p
            className="text-balance text-slate-600 font-normal"
            style={{
              fontSize: 'clamp(0.95rem, 1.55vw, 1.1rem)',
              lineHeight: '1.68',
              maxWidth: '820px',
              margin: '1.25rem auto 2.25rem',
              position: 'relative',
              zIndex: 1
            }}
          >
            Connect factory machines, live sensors, and maintenance teams in one real-time command center—so you spot issues early and automate repair tasks before production stops.
          </p>

          {/* Primary Action Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem', position: 'relative', zIndex: 1 }}>
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
            >
              <span>Schedule IoT Architecture Demo</span>
              <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* 4 Hero Metric Cards with hover lift and Odoo-inspired top accents */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {metricCards.map((m, idx) => {
              const IconComp = m.icon;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-5 border border-slate-200/80 border-t-2 ${m.borderTop} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 text-center flex flex-col justify-between`}
                >
                  <div className="flex justify-center mb-2">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${m.iconBg}`}>
                      <IconComp size={18} />
                    </div>
                  </div>
                  <div>
                    <div className={`text-2xl sm:text-3xl font-extrabold ${m.accentColor} tracking-tight mb-1`}>
                      {m.val}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                      {m.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. HOW IT CONNECTS: SHOP-FLOOR MACHINES TO DAILY OPERATIONS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '3.5rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
              HOW IT CONNECTS
            </span>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                display: 'block',
                marginTop: '4px'
              }}
            >
              Connecting Shop-Floor Machines to Daily Operations
              <span
                style={{
                  display: 'block',
                  height: '4px',
                  backgroundColor: '#E11D48',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }}
              />
            </h2>
          </div>
        </div>

        {/* Wide summary card container */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '3rem'
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 'min(100%, calc(50vw + 560px))',
              marginLeft: 'auto',
              marginRight: 0,
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid #CBD5E1',
              borderBottom: '1px solid #CBD5E1',
              borderLeft: '1px solid #CBD5E1',
              borderRight: 'none',
              borderTopLeftRadius: '28px',
              borderBottomLeftRadius: '28px',
              borderTopRightRadius: 0,
              borderBottomRightRadius: 0,
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.05)',
              paddingTop: '2.25rem',
              paddingBottom: '2.25rem',
              paddingLeft: '1.5rem',
              paddingRight: 'max(1.5rem, calc((100vw - 1120px) / 2 + 1.5rem))',
              boxSizing: 'border-box'
            }}
          >
            <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: '1.7', margin: 0, fontWeight: '400', maxWidth: '1072px' }}>
              G-Mark Industrial IoT connects directly to your shop-floor machines, PLCs, and sensors—turning live temperature, vibration, and energy readings into clear dashboards and automatic maintenance alerts. Instead of relying on manual logbooks, supervisors and technicians get real-time machine health updates and instant repair tickets in one system.
            </p>
          </div>
        </div>

        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          {/* 4 Architectural Pillars row */}
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0F172A', marginBottom: '1.25rem' }}>
              4 Core Foundation Pillars
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {architecturalPillars.map((p, idx) => {
                const PillarIcon = p.icon;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-2xl p-5 border border-slate-200/80 border-t-2 ${p.borderTop} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${p.iconBg}`}>
                          <PillarIcon size={20} />
                        </div>
                        <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          {p.badge}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 mb-1.5 leading-snug">
                        {p.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. THE CORE 4M OPERATIONAL FRAMEWORK */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '3.5rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
              PROVEN INDUSTRIAL METHODOLOGY
            </span>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                display: 'block',
                marginTop: '4px'
              }}
            >
              The Core 4M Operational Framework
              <span
                style={{
                  display: 'block',
                  height: '4px',
                  backgroundColor: '#D97706',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }}
              />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              The platform is engineered around the proven Japanese 4M methodology to guarantee holistic plant and facility management:
            </p>
          </div>

          {/* 4M Grid - 4 Columns in 1 Row on Desktop with hover lift */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4.5">
            {fourMFramework.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    borderRadius: '16px',
                    padding: '1.35rem 1.15rem',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)'
                  }}
                  className="hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: item.bgColor, color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconComponent size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        color: item.color,
                        backgroundColor: item.bgColor,
                        padding: '3px 8px',
                        borderRadius: '100px',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: '600', color: '#0F172A', margin: 0, marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748B', margin: 0, marginBottom: '1rem', lineHeight: '1.45' }}>
                    {item.desc}
                  </p>

                  <div style={{ marginTop: 'auto', borderTop: '1px solid #F1F5F9', paddingTop: '0.85rem' }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {item.bullets.map((b, bIdx) => (
                        <li key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.78rem', color: '#334155', lineHeight: '1.35' }}>
                          <Check size={14} style={{ color: item.color, flexShrink: 0, marginTop: '2px' }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. VISUAL ODOO-STYLE SHOWCASE 1: "LEVEL UP YOUR QUALITY OF WORK" (iot2.jpeg) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          {/* Odoo Style Heading with Floating Sticky Note */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem', position: 'relative' }}>
            <div className="inline-block relative">
              {/* Floating Executive Quote Sticky Note */}
              <div className="hidden sm:flex absolute -top-12 sm:-top-14 -right-4 md:-right-24 z-20 items-start">
                <div className="relative">
                  <div className="absolute -top-4 left-6 z-30">
                    <div className="w-6 h-6 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center text-xs">
                      💬
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#F59E0B',
                      borderRadius: '16px',
                      padding: '4px',
                      boxShadow: '0 10px 25px rgba(245, 158, 11, 0.28)',
                      transform: 'rotate(2.5deg)'
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '12px',
                        padding: '8px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                      }}
                    >
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#FC787D', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '11px', flexShrink: 0 }}>
                        <span style={{ fontSize: '13px' }}>⚡</span>
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <p style={{ fontSize: '0.78rem', fontWeight: '600', color: '#1E293B', margin: 0, lineHeight: 1.3, fontStyle: 'italic' }}>
                          "If you simplify everything, you can do anything!"
                        </p>
                        <span style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: '500' }}>
                          — Bill McDermott, former CEO of SAP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Headline */}
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  fontSize: 'clamp(1.4rem, 3.5vw, 2.82rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                  margin: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.35em'
                }}
              >
                <span className="relative inline-block px-3 py-0.5 my-1">
                  <span
                    className="absolute inset-0 rounded-md"
                    style={{
                      backgroundColor: '#E11D48',
                      transform: 'skewX(-4deg) rotate(-1.5deg)',
                      opacity: 0.95
                    }}
                  />
                  <span className="relative z-10 text-white font-bold">
                    Level up
                  </span>
                </span>

                <span>your quality of</span>

                <span className="relative inline-block">
                  <span className="relative z-10" style={{ color: '#0F172A' }}>
                    work
                  </span>
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none z-0 overflow-visible"
                    viewBox="0 0 100 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2,7 Q 50,1 98,6 Q 50,11 2,8"
                      fill="#00D2B4"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: '640px', margin: '1.25rem auto 0', fontWeight: 400 }}>
              Sub-second G-Nova visualization, pressure telemetry, and automated dual-pump duty cycling.
            </p>
          </div>

          {/* Elevated Showcase Frame with Elevated Window */}
          <div className="relative w-full max-w-5xl mx-auto">
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid #CBD5E1',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.12), 0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden'
              }}
            >
              {/* Browser Header Bar */}
              <div
                style={{
                  backgroundColor: '#F8FAFC',
                  borderBottom: '1px solid #E2E8F0',
                  padding: '0.85rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>

                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: '600',
                    color: '#475569',
                    backgroundColor: '#FFFFFF',
                    padding: '4px 14px',
                    borderRadius: '100px',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                  Dashboard / Flushing Terrace Booster System
                </div>

                <div style={{ fontSize: '0.75rem', color: '#16A34A', fontWeight: '700', letterSpacing: '0.04em' }}>
                  ● LIVE EDGE MQTT TELEMETRY
                </div>
              </div>

              {/* Real Booster System Dashboard Screenshot */}
              <div style={{ padding: '0.85rem', backgroundColor: '#F1F5F9' }}>
                <img
                  src={getAssetUrl('/iot2.jpeg')}
                  alt="Flushing Terrace Booster System G-Nova Dashboard"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 5. VISUAL ODOO-STYLE SHOWCASE 2: "NO MANUAL INSPECTIONS! JUST ZERO-FAULT AUTOMATION!" (iot1.jpeg) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#FEE7E8',
                  border: '2px solid #EF4444',
                  color: '#DC2626',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: '900',
                  flexShrink: 0
                }}
              >
                ✕
              </span>
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  fontSize: 'clamp(1.25rem, 3.34vw, 2.55rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.1,
                  margin: 0
                }}
              >
                No manual inspections!
              </h2>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-4px', marginBottom: '4px' }}>
              <svg className="w-56 h-3 text-[#E11D48]" viewBox="0 0 200 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                <path d="M 4,6 Q 28,1 54,6 T 104,6 T 154,6 T 196,6" />
              </svg>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  fontSize: 'clamp(1.25rem, 3.34vw, 2.55rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.1,
                  margin: 0
                }}
              >
                Just zero-fault automation
              </h2>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#DCFCE7',
                  border: '2px solid #16A34A',
                  color: '#16A34A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: '900',
                  flexShrink: 0
                }}
              >
                ✓
              </span>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: '620px', margin: '1rem auto 0' }}>
              Experience zero false alarms. Our NFPA &amp; NBC compliant edge telemetry continuously monitors hydrant &amp; sprinkler pressure rings with instant incident escalation.
            </p>
          </div>

          {/* Overlapping Dual-Card Layout */}
          <div className="relative w-full max-w-5xl mx-auto mt-8">
            <div className="hidden lg:block absolute top-6 right-64 z-30 pointer-events-none">
              <svg
                width="90"
                height="80"
                viewBox="0 0 90 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M 75,5 C 25,10 15,55 35,70"
                  stroke="#E11D48"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 23,60 L 35,70 L 40,55"
                  stroke="#E11D48"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>

            <div
              className="hidden sm:block absolute -top-8 -right-4 lg:-right-6 z-20"
              style={{
                width: '270px',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                borderRadius: '18px',
                padding: '1.25rem',
                border: '2px solid #334155',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
                transform: 'rotate(2deg)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: '#DC2626', backgroundColor: '#FEE7E8', padding: '2px 8px', borderRadius: '100px' }}>
                  LIFE SAFETY G-NOVA
                </span>
                <span style={{ fontSize: '0.7rem', color: '#16A34A', fontWeight: '700' }}>
                  0 FAULTS
                </span>
              </div>

              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FFFFFF', margin: '0 0 6px' }}>
                Hydrant &amp; Sprinkler Zone
              </h4>

              <p style={{ fontSize: '0.75rem', color: '#94A3B8', margin: '0 0 10px' }}>
                Upper Zone: <strong style={{ color: '#38BDF8' }}>8.6 bar (NORMAL)</strong>
              </p>

              <div style={{ width: '100%', height: '6px', backgroundColor: '#334155', borderRadius: '100px', overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '100%', backgroundColor: '#10B981', borderRadius: '100px' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#10B981', fontWeight: '600', marginTop: '4px' }}>
                <span>Jockey Pump Ready</span>
                <span>Armed (100%)</span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid #CBD5E1',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.12), 0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  backgroundColor: '#F8FAFC',
                  borderBottom: '1px solid #E2E8F0',
                  padding: '0.85rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>

                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: '600',
                    color: '#475569',
                    backgroundColor: '#FFFFFF',
                    padding: '4px 14px',
                    borderRadius: '100px',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#DC2626' }} />
                  Dashboard / Fire Panel System 3004202546
                </div>

                <div style={{ fontSize: '0.75rem', color: '#16A34A', fontWeight: '700', letterSpacing: '0.04em' }}>
                  FAULTS: 0 (ALL SYSTEMS NORMAL)
                </div>
              </div>

              <div style={{ padding: '0.85rem', backgroundColor: '#F1F5F9' }}>
                <img
                  src={getAssetUrl('/iot1.jpeg')}
                  alt="Fire Panel System G-Nova Dashboard"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 6. LIVE SENSOR & MACHINE ALERT MATRIX (CENTER-ALIGNED COLUMNS) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #CBD5E1',
          padding: '3.5rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
              INSTRUMENTATION MATRIX
            </span>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                display: 'block',
                marginTop: '4px'
              }}
            >
              Live Sensor &amp; Machine Alert Matrix
              <span
                style={{
                  display: 'block',
                  height: '4px',
                  backgroundColor: '#D97706',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }}
              />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              Live sensor limits that automatically create repair tickets the moment a machine shows signs of wear or overload.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #CBD5E1',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)'
            }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #CBD5E1' }}>
                    <th className="text-left font-bold text-slate-900" style={{ padding: '1.1rem 1.5rem', width: '22%' }}>
                      MONITORED EQUIPMENT
                    </th>
                    <th className="text-left font-bold text-slate-900" style={{ padding: '1.1rem 1.5rem', width: '34%' }}>
                      PARAMETER
                    </th>
                    <th className="text-center font-bold text-slate-900" style={{ padding: '1.1rem 1.5rem', width: '24%' }}>
                      ALERT TRIGGER
                    </th>
                    <th className="text-center font-bold text-slate-900" style={{ padding: '1.1rem 1.5rem', width: '20%' }}>
                      AUTO ACTION
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {telemetryMatrix.map((row, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: idx < telemetryMatrix.length - 1 ? '1px solid #E2E8F0' : 'none',
                        backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FBFDFF'
                      }}
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      <td className="text-left font-semibold text-slate-900" style={{ padding: '1.1rem 1.5rem' }}>
                        {row.module}
                      </td>
                      <td className="text-left text-slate-600 leading-relaxed" style={{ padding: '1.1rem 1.5rem' }}>
                        {row.parameters}
                      </td>
                      <td className="text-center text-rose-600 font-semibold" style={{ padding: '1.1rem 1.5rem' }}>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 border border-rose-200/80 text-rose-700">
                          {row.interlocks}
                        </span>
                      </td>
                      <td className="text-center text-emerald-600 font-semibold" style={{ padding: '1.1rem 1.5rem' }}>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 border border-emerald-200/80 text-emerald-700">
                          {row.control}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 7. PLANT STRUCTURE, SMART ALERTS & MULTI-SITE CONTROL (BALANCED 3x2 GRID) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #CBD5E1',
          padding: '3.5rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
              MULTI-PLANT SCALABILITY
            </span>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                display: 'block',
                marginTop: '4px'
              }}
            >
              Plant Structure, Smart Alerts &amp; Multi-Site Control
              <span
                style={{
                  display: 'block',
                  height: '4px',
                  backgroundColor: '#D97706',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }}
              />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              Organize enterprise assets, automate alert escalations, and maintain multi-site governance across all facilities.
            </p>
          </div>

          {/* Balanced 3x2 Grid (6 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {multiPlantCards.map((c, idx) => {
              const IconComp = c.icon;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-6 border border-slate-200/80 border-t-2 ${c.borderTop} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.iconBg}`}>
                        <IconComp size={20} />
                      </div>
                      <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                        {c.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                      {c.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 8. TEAM ROLES & ACCESS PERMISSIONS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #CBD5E1',
          padding: '3.5rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
              TEAM PERMISSIONS
            </span>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                display: 'block',
                marginTop: '4px'
              }}
            >
              Team Roles &amp; Access Permissions
              <span
                style={{
                  display: 'block',
                  height: '4px',
                  backgroundColor: '#D97706',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }}
              />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              Security is enforced at every layer. Users only see and control the facilities and machines explicitly delegated to their profile:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {userRoles.map((r, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-6 border border-slate-200/80 border-t-2 ${r.borderTop} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {r.scope}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {r.role}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                    {r.desc}
                  </p>
                </div>

                <div className="mt-auto border-t border-slate-100 pt-3.5">
                  <ul className="space-y-2">
                    {r.caps.map((c, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
                        <Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 9. SYSTEM CAPABILITIES & TECHNICAL STANDARDS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #CBD5E1',
          padding: '3.5rem 0 4.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
              SYSTEM ARCHITECTURE
            </span>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                display: 'block',
                marginTop: '4px'
              }}
            >
              System Capabilities &amp; Technical Standards
              <span
                style={{
                  display: 'block',
                  height: '4px',
                  backgroundColor: '#D97706',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }}
              />
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.5rem' }}>
              Built for high reliability, fast sensor updates, and seamless integration with existing plant PLCs and ERP software.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #CBD5E1',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
              marginBottom: '2.5rem'
            }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #CBD5E1' }}>
                    <th style={{ padding: '1.1rem 1.5rem', fontWeight: '700', color: '#0F172A', width: '28%' }}>
                      CAPABILITY
                    </th>
                    <th style={{ padding: '1.1rem 1.5rem', fontWeight: '700', color: '#0F172A', width: '72%' }}>
                      WHAT YOU GET
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {techSpecs.map((row, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: idx < techSpecs.length - 1 ? '1px solid #E2E8F0' : 'none',
                        backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FBFDFF'
                      }}
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      <td style={{ padding: '1.1rem 1.5rem', fontWeight: '700', color: '#0F172A' }}>
                        {row.layer}
                      </td>
                      <td style={{ padding: '1.1rem 1.5rem', color: '#334155', lineHeight: '1.5' }}>
                        {row.spec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4 Architecture Highlights row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {archHighlights.map((item, idx) => {
              const IconC = item.icon;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-5 border border-slate-200/80 border-t-2 ${item.borderTop} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${item.iconBg}`}>
                    <IconC size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Connected Ecosystem Applications */}
          <div style={{ marginTop: '3.5rem', paddingTop: '3rem', borderTop: '1px solid #CBD5E1' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-1 block">
                INTEGRATED PLATFORM ARCHITECTURE
              </span>
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  fontSize: 'clamp(1.35rem, 2.64vw, 1.98rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.025em',
                  marginTop: '4px'
                }}
              >
                Seamlessly Connected to the G-Mark Ecosystem
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { id: 'erp', name: 'ERP', tag: 'Core Enterprise ERP', image: getAssetUrl('/ERP Logo.png') },
                { id: 'g-track', name: 'G Track', tag: 'Field Force & GPS Telemetry', image: getAssetUrl('/G Track logo.png') },
                { id: 'gram-unnati', name: 'GramUnnati', tag: 'Agri-Commerce Platform', image: getAssetUrl('/gramunnati-clean.png') },
                { id: 'task-management', name: 'SynkroBoard', tag: 'Task Management & Collaboration', image: getAssetUrl('/SynkroBoard.png') }
              ].map((appItem, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    if (onSelectApp) {
                      const found = APPLICATIONS.find(a => a.id === appItem.id) || { id: appItem.id };
                      onSelectApp(found);
                    } else {
                      window.history.pushState({ page: 'app-detail', appId: appItem.id }, '', `/app/${appItem.id}`);
                      window.dispatchEvent(new PopStateEvent('popstate'));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '1.15rem 1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.9rem',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                    minHeight: '88px'
                  }}
                  className="hover:border-slate-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
                >
                  <div
                    style={{
                      width: '56px',
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <img
                      src={appItem.image}
                      alt={appItem.name}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        width: 'auto',
                        height: 'auto',
                        objectFit: 'contain',
                        display: 'block'
                      }}
                    />
                  </div>
                  <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h4
                      style={{
                        fontSize: '0.98rem',
                        fontWeight: '700',
                        color: '#0F172A',
                        margin: '0 0 3px',
                        letterSpacing: '-0.01em',
                        lineHeight: '1.25'
                      }}
                    >
                      {appItem.name}
                    </h4>
                    <p
                      style={{
                        fontSize: '0.76rem',
                        color: '#C2410C',
                        fontWeight: '600',
                        margin: 0,
                        lineHeight: '1.35',
                        letterSpacing: '0.01em'
                      }}
                    >
                      {appItem.tag}
                    </p>
                  </div>
                  <ChevronRight
                    size={18}
                    className="text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 10. BOTTOM CTA BANNER (CLEAN SINGLE G-MARK CRIMSON BUTTON) */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid #CBD5E1',
          padding: '5rem 0'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
          <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-2 inline-block">
            ENTERPRISE DEPLOYMENT
          </span>

          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(1.5rem, 3.17vw, 2.24rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              margin: '0 0 1rem'
            }}
          >
            Ready to Transform Your Facility Operations?
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#64748B',
              maxWidth: '680px',
              margin: '0 auto 2rem',
              lineHeight: '1.6'
            }}
          >
            Schedule a live proof-of-concept demonstration or connect with our IoT solution architects.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
            >
              <span>Schedule IoT Architecture Demo</span>
              <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
