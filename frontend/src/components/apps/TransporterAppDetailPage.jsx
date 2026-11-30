import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Smartphone,
  QrCode,
  Truck,
  ShieldCheck,
  Layers,
  Wallet,
  Server,
  RefreshCw,
  Users,
  ArrowRight,
  ChevronDown,
  Sparkles,
  PackageCheck,
  KeyRound,
  Store,
  Home,
  HeartHandshake,
  TrendingUp,
  Leaf,
  AlertTriangle,
  Maximize2,
  X,
  MapPin,
  FileCheck,
  Check,
  ChevronRight
} from 'lucide-react';
import { APPLICATIONS } from '../ApplicationsGridSection';
import { getAssetUrl } from '@/utils/asset';

export default function TransporterAppDetailPage({ onBack, onOpenExpertModal, onSelectApp }) {
  const [activeStepP1, setActiveStepP1] = useState(0); // active accordion step for Phase 1
  const [activeStepP2, setActiveStepP2] = useState(0); // active accordion step for Phase 2
  const [selectedScreenIndex, setSelectedScreenIndex] = useState(0); // active screen tab
  const [previewImage, setPreviewImage] = useState(null); // zoom modal

  const metricPills = [
    {
      label: 'Live Truck Tracking',
      sub: 'Real-time GPS routes & delay alerts',
      icon: Truck,
      borderColor: '#E11D48',
      iconColor: '#E11D48',
      iconBg: '#FFE4E6'
    },
    {
      label: 'Instant QR Handovers',
      sub: 'Scan bags & crates at every stop',
      icon: QrCode,
      borderColor: '#10B981',
      iconColor: '#059669',
      iconBg: '#DCFCE7'
    },
    {
      label: 'Auto E-Way & Delivery Proof',
      sub: 'Digital signatures & photo PODs',
      icon: FileCheck,
      borderColor: '#2563EB',
      iconColor: '#2563EB',
      iconBg: '#DBEAFE'
    },
    {
      label: 'Offline Rural Mode',
      sub: 'Works without signal & auto-syncs',
      icon: Smartphone,
      borderColor: '#D97706',
      iconColor: '#D97706',
      iconBg: '#FEF3C7'
    }
  ];

  // Real App Screenshots from public folder
  const appScreens = [
    {
      id: 'onboarding',
      title: 'Fleet Partner Onboarding',
      subtitle: 'Streamlined Rural Hauling & Middle-Mile Logistics',
      badge: 'Driver Portal',
      image: getAssetUrl('/trans1.jpeg'),
      description: 'Dedicated transporter onboarding portal empowering fleet drivers and vehicle owners to register, verify licenses, and accept real-time haul assignments across rural village clusters.',
      highlights: [
        'Rapid vehicle & driver KYC credential verification',
        'Direct connection to regional GMU logistics hubs',
        'Multilingual, high-contrast mobile navigation interface'
      ]
    },
    {
      id: 'shipments',
      title: 'Shipment & Batch Manifest',
      subtitle: 'Live Route Tracking & Node Aggregation',
      badge: 'Logistics Control',
      image: getAssetUrl('/trans2.jpeg'),
      description: 'Real-time operational dashboard displaying assigned shipment batches, pickup SHG coordinates, destination warehouse docks, parcel counts, and gross verified payload weight.',
      highlights: [
        'Real-time QR barcode intake and handover validation',
        'Consolidated batch manifests with itemized breakdown',
        'Sub-second telemetry synchronization with centralized GHub core'
      ]
    },
    {
      id: 'closure',
      title: 'Trip Closure & Exception Logs',
      subtitle: 'Damage Reporting & Automated Freight Settlement',
      badge: 'Operations Ledger',
      image: getAssetUrl('/TRANS3.jpeg'),
      description: 'Comprehensive trip reconciliation screen enabling drivers to verify hub custody handoffs, log damage or transit exceptions with photographic proof, and receive instant ledger settlements.',
      highlights: [
        'One-touch exception and damage photo reporting mechanism',
        'Tamper-proof digital custody handover confirmation',
        'Guaranteed trip freight payout credited directly to driver ledger'
      ]
    }
  ];

  // Core Operating Values (Section 6)
  const coreValues = [
    {
      title: 'Transparency',
      desc: 'Clear live updates and pricing with no hidden costs across every trip and route.',
      icon: ShieldCheck,
      borderColor: '#E11D48',
      color: '#E11D48',
      bg: '#FFE4E6'
    },
    {
      title: 'Reliability',
      desc: 'Punctual hub collections and dependable deliveries every trip, on schedule.',
      icon: TrendingUp,
      borderColor: '#10B981',
      color: '#059669',
      bg: '#DCFCE7'
    },
    {
      title: 'Efficiency',
      desc: 'Smarter route grouping that eliminates empty return runs and optimizes fuel use.',
      icon: RefreshCw,
      borderColor: '#2563EB',
      color: '#2563EB',
      bg: '#DBEAFE'
    },
    {
      title: 'Accountability',
      desc: 'Digital proof at every handover for total delivery trust between centers and drivers.',
      icon: PackageCheck,
      borderColor: '#D97706',
      color: '#D97706',
      bg: '#FEF3C7'
    },
    {
      title: 'Adaptability',
      desc: 'Handles sudden route changes and unexpected weather delays with dynamic re-routing.',
      icon: Truck,
      borderColor: '#8B5CF6',
      color: '#7C3AED',
      bg: '#F3E8FF'
    },
    {
      title: 'Innovation',
      desc: 'Modern mobile scanning that makes fieldwork fast, reliable, and completely paperless.',
      icon: Smartphone,
      borderColor: '#0D9488',
      color: '#0D9488',
      bg: '#CCFBF1'
    }
  ];

  // Phase 1 Workflow Steps
  const phase1Steps = [
    {
      num: '1',
      title: 'Trip Assignment & Route Planning',
      tag: 'Driver Alert & Assignment',
      desc: 'Driver receives an instant mobile notification assigning scheduled village collection points and the best travel route.',
      desc2: 'Displays parcel quantities, estimated load weight, and turn-by-turn navigation before setting off.',
      icon: Truck
    },
    {
      num: '2',
      title: 'Barcode Handover at Village Centers',
      tag: 'Item Collection & Custody',
      desc: 'Driver arrives at the village center and scans each parcel or crate barcode to take custody into the vehicle.',
      desc2: 'Verifies item counts instantly on mobile and automatically creates an accurate digital transport manifest.',
      icon: QrCode
    },
    {
      num: '3',
      title: 'Live Route Tracking to Central Hub',
      tag: 'Live Travel Updates',
      desc: 'Truck travels along the route while sending real-time GPS location updates to the main logistics control desk.',
      desc2: 'Keeps receiving warehouse teams informed with accurate arrival estimates so docks are prepared for intake.',
      icon: MapPin
    },
    {
      num: '4',
      title: 'Warehouse Unload & Receipt Verification',
      tag: 'Warehouse Intake',
      desc: 'Vehicle arrives at the central warehouse dock where staff quickly scan incoming parcels to confirm delivery.',
      desc2: 'Transfers custody to the warehouse inventory system and automatically logs verified trip distance.',
      icon: PackageCheck
    }
  ];

  // Phase 2 Workflow Steps
  const phase2Steps = [
    {
      num: '1',
      title: 'Outbound Dispatch Alert',
      tag: 'Order Allocation',
      desc: 'Driver receives an instant mobile alert when sorted parcel batches are packed and ready at the central hub.',
      desc2: 'The app displays all delivery stops, scheduled time windows, and the most efficient driving sequence.',
      icon: RefreshCw
    },
    {
      num: '2',
      title: 'Vehicle Loading & Dock Scan-Out',
      tag: 'Vehicle Loading Verification',
      desc: 'Driver scans each outgoing crate or parcel at the hub loading dock to confirm every item is placed into the vehicle.',
      desc2: 'Creates an auditable digital manifest matching the physical cargo loaded onto the truck.',
      icon: QrCode
    },
    {
      num: '3',
      title: 'On-the-Road Delivery Tracking',
      tag: 'En-Route Monitoring',
      desc: 'Driver drives the delivery route with automatic GPS tracking sharing live progress with destination centers.',
      desc2: 'Receiving distribution centers receive proximity alerts when the delivery vehicle is approaching.',
      icon: Truck
    },
    {
      num: '4',
      title: 'Final Delivery Handover & Sign-Off',
      tag: 'Delivery Confirmation',
      desc: 'Driver arrives at destination centers where receiving staff inspects parcels and scans barcodes to accept delivery.',
      desc2: 'Confirms successful delivery, records digital signatures, and instantly credits driver freight earnings.',
      icon: PackageCheck
    }
  ];

  const supplyChainOps = [
    {
      title: 'Offline Mobile App Sync',
      desc: 'Drivers log pickups and deliveries without mobile signal; data auto-syncs seamlessly when online.',
      badge: 'Offline-Ready',
      icon: Smartphone,
      borderColor: '#F59E0B',
      iconColor: '#D97706',
      iconBg: '#FEF3C7'
    },
    {
      title: 'Live GPS & Route Alerts',
      desc: 'Continuous truck location sharing with smart delay and stoppage alerts to keep operations informed.',
      badge: 'Live GPS',
      icon: MapPin,
      borderColor: '#2563EB',
      iconColor: '#2563EB',
      iconBg: '#DBEAFE'
    },
    {
      title: 'Instant E-Way Bill & Compliance',
      desc: 'Automatic digital paperwork, tax compliance, and toll passes generated on the go without manual filing.',
      badge: 'Compliance',
      icon: ShieldCheck,
      borderColor: '#10B981',
      iconColor: '#059669',
      iconBg: '#D1FAE5'
    },
    {
      title: 'Direct ERP & Stock Sync',
      desc: 'Handover scans instantly update central warehouse inventory without delay or manual data entry.',
      badge: 'Real-Time ERP',
      icon: Server,
      borderColor: '#E11D48',
      iconColor: '#E11D48',
      iconBg: '#FFE4E6'
    }
  ];

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', overflowX: 'clip', fontFamily: 'var(--font-sans)' }}>

      {/* ========================================================================= */}
      {/* 1. HERO HEADER (WHITE WITH SAAS AMBIENT GLOW & CURVATURE ARC) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(252, 120, 125, 0.08) 0%, rgba(255, 255, 255, 0) 70%)',
          textAlign: 'center',
          paddingTop: 'clamp(1.25rem, 2.5vw, 2rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 3.75rem)',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle top subtle grid background */}
        <div
          className="absolute inset-0 opacity-70 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}
        />

        {/* Horizon Curvature Arc in SaaS background */}
        <div
          className="absolute left-1/2 top-[calc(100%-140px)] sm:top-[calc(100%-165px)] md:top-[calc(100%-190px)] lg:top-[calc(100%-210px)] 
          h-[480px] w-[700px] md:h-[550px] md:w-[1100px] lg:h-[750px] lg:w-[140%] 
          -translate-x-1/2 rounded-[100%] border-t border-slate-200/80 bg-[#F8FAFC] 
          shadow-[0_-20px_50px_rgba(0,0,0,0.03)] pointer-events-none z-0"
          style={{
            backgroundColor: '#F8FAFC'
          }}
        />

        <div style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', zIndex: 10 }}>

          {/* Headline matching Plus Jakarta Sans font style and #FC787D brush underline */}
          <div className="relative inline-block">
            <h1
              className="text-balance text-slate-900"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                lineHeight: '1.15',
                letterSpacing: '-0.025em',
                paddingTop: '0.25rem',
                paddingBottom: '0.75rem',
                display: 'inline-block',
                position: 'relative',
                zIndex: 1,
                fontWeight: 800
              }}
            >
              <span>Middle-Mile & Hub Fleet </span>
              <br className="hidden sm:inline" />
              <span>Logistics of </span>
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 font-extrabold" style={{ color: '#FC787D' }}>
                  Transporter
                </span>
                {/* Hand-drawn marker brush stroke highlight */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4.5 pointer-events-none z-0 overflow-visible"
                  viewBox="0 0 260 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 4,14 Q 130,5 256,12 Q 130,20 6,17"
                    fill="#FC787D"
                    fillOpacity="0.25"
                  />
                </svg>
              </span>
              <span className="text-slate-900 font-extrabold"> Network</span>
            </h1>

            {/* Floating App Logo Square Card with Hand-drawn Curved Arrow */}
            <div className="hidden sm:flex absolute -right-24 sm:-right-28 md:-right-36 lg:-right-44 top-[26%] sm:top-[28%] md:top-[30%] items-center z-20 pointer-events-none">
              <svg
                className="w-14 h-10 md:w-16 md:h-12 lg:w-20 lg:h-14 pointer-events-none overflow-visible -mr-1"
                viewBox="0 0 80 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 76 26 C 52 40, 24 34, 8 16"
                  stroke="#FC787D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 20 10 L 8 16 L 16 28"
                  stroke="#FC787D"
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
                  src={getAssetUrl("/transporter-clean.png")}
                  alt="Transporter App Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    transform: 'scale(1.22)',
                    borderRadius: '14px'
                  }}
                />
              </div>
            </div>
          </div>

          <p
            className="text-balance text-gray-700 font-normal"
            style={{
              fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)',
              lineHeight: '1.65',
              maxWidth: '780px',
              margin: '1.25rem auto 2.25rem',
              position: 'relative',
              zIndex: 1,
              fontWeight: 400
            }}
          >
            Manage your entire transport and delivery network in one place—track trucks live with GPS, verify hub pickups and drop-offs with QR scans, and collect digital delivery proofs even in low-network rural areas.
          </p>

          {/* Action Button */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3.75rem', position: 'relative', zIndex: 1 }}>
            <button
              onClick={onOpenExpertModal}
              style={{
                padding: '0.85rem 2.25rem',
                borderRadius: '8px',
                fontSize: '0.95rem',
                fontWeight: '600',
                backgroundColor: '#E11D48',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(225, 29, 72, 0.35)'
              }}
              className="hover:bg-[#BE123C] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Schedule Fleet Demo</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* 4 Metric Cards Ribbon */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto pt-2 relative z-10"
          >
            {metricPills.map((pill, idx) => {
              const IconC = pill.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    borderTop: `3px solid ${pill.borderColor}`,
                    borderRadius: '16px',
                    padding: '1.15rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.2s ease'
                  }}
                  className="hover:-translate-y-1 hover:shadow-md transition-all duration-200"
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: pill.iconBg, color: pill.iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IconC size={20} />
                  </div>
                  <div style={{ textAlign: 'left', minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '0.92rem', fontWeight: '700', color: '#0F172A', lineHeight: 1.25 }}>
                      {pill.label}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#64748B', fontWeight: '400', marginTop: '3px', lineHeight: 1.35 }}>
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
      {/* 2. VISUAL ODOO-STYLE SHOWCASE 1: "HAUL WITH PRECISION & REAL-TIME VISIBILITY" */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #CBD5E1',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Odoo Style Heading with Floating Sticky Note */}
          <div style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative' }}>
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
                      backgroundColor: '#0284C7',
                      borderRadius: '16px',
                      padding: '4px',
                      boxShadow: '0 10px 25px rgba(2, 132, 199, 0.28)',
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
                        <span style={{ fontSize: '13px' }}>🚛</span>
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <p style={{ fontSize: '0.78rem', fontWeight: '600', color: '#1E293B', margin: 0, lineHeight: 1.3, fontStyle: 'italic' }}>
                          "Zero paper manifests. Instant QR batch custody handover at every hub!"
                        </p>
                        <span style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: '500' }}>
                          — Regional Fleet Operations Lead
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Headline */}
              <h2 style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(2rem, 3.7vw, 2.82rem)',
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
              }}>
                <span>Haul with</span>

                {/* "precision" with blue highlighter brush background */}
                <span className="relative inline-block px-3 py-0.5 my-1">
                  <span
                    className="absolute inset-0 rounded-md"
                    style={{
                      backgroundColor: '#0284C7',
                      transform: 'skewX(-4deg) rotate(-1.5deg)',
                      opacity: 0.95
                    }}
                  />
                  <span className="relative z-10 text-white font-bold">
                    precision
                  </span>
                </span>

                <span>& real-time</span>

                {/* "visibility" with cyan brush underline */}
                <span className="relative inline-block">
                  <span className="relative z-10" style={{ color: '#0F172A' }}>
                    visibility
                  </span>
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none z-0 overflow-visible"
                    viewBox="0 0 100 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 2,7 Q 50,1 98,6 Q 50,11 2,8"
                      fill="#00D2B4"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: '660px', margin: '1.25rem auto 0', fontWeight: 400 }}>
              Explore the core transporter mobile screens powering driver registration, batch manifests, regional transit, and trip exception reporting.
            </p>
          </div>

          {/* Interactive Screen Tab Switcher */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
            {appScreens.map((screen, idx) => {
              const isSelected = selectedScreenIndex === idx;
              return (
                <button
                  key={screen.id}
                  onClick={() => setSelectedScreenIndex(idx)}
                  style={{
                    padding: '9px 20px',
                    borderRadius: '100px',
                    fontSize: '0.86rem',
                    fontWeight: isSelected ? '600' : '500',
                    backgroundColor: isSelected ? '#0F172A' : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : '#475569',
                    border: `1px solid ${isSelected ? '#0F172A' : '#CBD5E1'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 4px 14px rgba(15, 23, 42, 0.25)' : '0 2px 6px rgba(0,0,0,0.03)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  className="hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: isSelected ? '#FFFFFF' : '#94A3B8'
                  }} />
                  <span>{screen.title}</span>
                </button>
              );
            })}
          </div>

          {/* Main Elevated Application Window Frame */}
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
              <div style={{
                backgroundColor: '#F8FAFC',
                borderBottom: '1px solid #E2E8F0',
                padding: '0.85rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>

                <div style={{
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
                }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#0284C7' }} />
                  <span>Gship Fleet Client / {appScreens[selectedScreenIndex].title}</span>
                </div>

                <div style={{ fontSize: '0.75rem', color: '#0284C7', fontWeight: '700', letterSpacing: '0.04em' }}>
                  ● LIVE GHUB FLEET SYNC
                </div>
              </div>

              {/* Main Showcase Split Body */}
              <div style={{ padding: '2rem', backgroundColor: '#F8FAFC' }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                  {/* Left Column: Feature Content & Highlights */}
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        color: '#0284C7',
                        backgroundColor: '#E0F2FE',
                        padding: '4px 12px',
                        borderRadius: '100px',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase'
                      }}>
                        {appScreens[selectedScreenIndex].badge}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: '500' }}>
                        Screen {selectedScreenIndex + 1} of {appScreens.length}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.65rem', fontWeight: '700', color: '#0F172A', lineHeight: '1.25', margin: '0 0 4px' }}>
                      {appScreens[selectedScreenIndex].title}
                    </h3>

                    <p style={{ fontSize: '0.92rem', color: '#0284C7', fontWeight: '600', margin: '0 0 1rem' }}>
                      {appScreens[selectedScreenIndex].subtitle}
                    </p>

                    <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', margin: '0 0 1.5rem' }}>
                      {appScreens[selectedScreenIndex].description}
                    </p>

                    {/* Bullet Highlights */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
                      {appScreens[selectedScreenIndex].highlights.map((h, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#E0F2FE', color: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                            <CheckCircle2 size={14} />
                          </div>
                          <span style={{ fontSize: '0.88rem', color: '#334155', lineHeight: '1.5', fontWeight: '500' }}>
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Quick Screen Pill Selectors */}
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid #E2E8F0' }}>
                      {appScreens.map((sc, i) => (
                        <button
                          key={sc.id}
                          onClick={() => setSelectedScreenIndex(i)}
                          style={{
                            padding: '4px 12px',
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            backgroundColor: selectedScreenIndex === i ? '#0F172A' : '#FFFFFF',
                            color: selectedScreenIndex === i ? '#FFFFFF' : '#64748B',
                            border: '1px solid #CBD5E1',
                            cursor: 'pointer'
                          }}
                        >
                          {i + 1}. {sc.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: High-Res Elevated Phone Mockup */}
                  <div className="lg:col-span-6 flex justify-center items-center">
                    <div
                      className="relative group cursor-pointer"
                      onClick={() => setPreviewImage(appScreens[selectedScreenIndex])}
                      style={{
                        width: '100%',
                        maxWidth: '340px',
                        backgroundColor: '#FFFFFF',
                        borderRadius: '36px',
                        padding: '12px',
                        border: '8px solid #0F172A',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255,255,255,0.1) inset',
                        position: 'relative'
                      }}
                    >
                      {/* Phone Speaker / Camera Notch */}
                      <div
                        style={{
                          width: '90px',
                          height: '18px',
                          backgroundColor: '#0F172A',
                          borderRadius: '0 0 12px 12px',
                          margin: '-12px auto 8px',
                          position: 'relative',
                          zIndex: 20
                        }}
                      />

                      {/* Screen Image Container */}
                      <div
                        style={{
                          width: '100%',
                          height: '520px',
                          borderRadius: '24px',
                          overflow: 'hidden',
                          backgroundColor: '#F1F5F9',
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <img
                          src={appScreens[selectedScreenIndex].image}
                          alt={appScreens[selectedScreenIndex].title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            display: 'block'
                          }}
                        />

                        {/* Hover Zoom Prompt Overlay */}
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-sm rounded-2xl">
                          <Maximize2 size={18} />
                          <span>Click to Zoom</span>
                        </div>
                      </div>

                      {/* Phone Bottom Home Bar Indicator */}
                      <div
                        style={{
                          width: '110px',
                          height: '4px',
                          backgroundColor: '#CBD5E1',
                          borderRadius: '4px',
                          margin: '10px auto 2px'
                        }}
                      />
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* Zoom Modal */}
          <AnimatePresence>
            {previewImage && (
              <div
                onClick={() => setPreviewImage(null)}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl relative flex flex-col items-center"
                >
                  <button
                    onClick={() => setPreviewImage(null)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                  >
                    <X size={18} />
                  </button>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0F172A', marginBottom: '4px' }}>
                    {previewImage.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#0284C7', fontWeight: '600', marginBottom: '1rem' }}>
                    {previewImage.subtitle}
                  </p>
                  <div style={{ maxHeight: '75vh', overflowY: 'auto', borderRadius: '16px', border: '1px solid #CBD5E1' }}>
                    <img src={previewImage.image} alt={previewImage.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2.5 VISUAL ODOO-STYLE SHOWCASE 2: "NO UNTRACKED DELIVERIES! JUST INSTANT HUB SCANS" */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5.5rem'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Odoo Style Handwritten Dual-Line Heading with Cross and Check Badges */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>

            {/* Line 1: No paper logs or delayed manifests */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#FEE7E8',
                  border: '2px solid #EF4444',
                  color: '#EF4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}
              >
                ✕
              </span>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.5rem, 2.82vw, 2.07rem)',
                fontWeight: 800,
                color: '#EF4444',
                letterSpacing: '-0.025em',
                lineHeight: 1.2
              }}>
                No manual paper manifests or untracked delays!
              </span>
            </div>

            {/* Line 2: Just instant QR batch scans & automated hub intake */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginTop: '0.25rem' }}>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#DCFCE7',
                  border: '2px solid #16A34A',
                  color: '#16A34A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}
              >
                ✓
              </span>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.58rem, 2.99vw, 2.2rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                lineHeight: 1.2
              }}>
                Just sub-second QR scans, live GPS telemetry & damage logs!
              </span>
            </div>

            <p style={{ fontSize: '1rem', color: '#64748B', maxWidth: '640px', margin: '0.75rem auto 0', fontWeight: 400 }}>
              Connecting drivers, central warehouse hubs, and village distribution points into one seamless, trackable logistics circuit.
            </p>
          </div>

          {/* Centerpiece Showcase with Overlapping Highlight Card & Curved Arrow */}
          <div className="relative w-full max-w-4xl mx-auto">

            {/* Overlapping Highlight Card (Top-Left) */}
            <div className="hidden md:flex absolute -top-6 -left-6 z-30 items-center">
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '12px 18px',
                  border: '1.5px solid #CBD5E1',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#E0F2FE', color: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Truck size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: '600', textTransform: 'uppercase' }}>
                    Middle-Mile Telemetry
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A' }}>
                    100% In-Transit <span style={{ fontSize: '0.75rem', color: '#0284C7', fontWeight: '600' }}>Visibility</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Highlight Card (Bottom-Right) with Hand-Drawn Arrow */}
            <div className="hidden md:flex absolute -bottom-6 -right-6 z-30 items-center gap-3">
              <svg
                className="w-16 h-12 text-slate-700 pointer-events-none overflow-visible"
                viewBox="0 0 70 45"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 6 36 C 25 44, 45 32, 58 10"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 48 8 L 60 8 L 62 20"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
              <div
                style={{
                  backgroundColor: '#0F172A',
                  color: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '12px 18px',
                  boxShadow: '0 12px 30px rgba(15,23,42,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <ShieldCheck size={20} style={{ color: '#38BDF8' }} />
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: '600' }}>
                    Audit-Ready Custody
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: '700', color: '#FFFFFF' }}>
                    Digital Handover Verification
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Showcase Feature Banner Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {[
                {
                  icon: QrCode,
                  title: 'Instant Barcode Intake',
                  desc: 'High-speed camera scanner validates batch parcels and transfers custody at warehouse docks.',
                  color: '#0284C7',
                  bg: '#E0F2FE'
                },
                {
                  icon: AlertTriangle,
                  title: 'Damage & Exception Logging',
                  desc: 'Capture photographic evidence of transit exceptions or packaging damage directly into GHub logs.',
                  color: '#EA580C',
                  bg: '#FFEDD5'
                },
                {
                  icon: Wallet,
                  title: 'Automated Trip Settlement',
                  desc: 'Completed middle-mile routes calculate mileage and credit freight earnings directly to transporter wallets.',
                  color: '#16A34A',
                  bg: '#DCFCE7'
                }
              ].map((feat, idx) => {
                const IconC = feat.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #CBD5E1',
                      borderRadius: '20px',
                      padding: '1.75rem',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem'
                    }}
                    className="hover:-translate-y-1 hover:shadow-md transition-all duration-200"
                  >
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: feat.bg, color: feat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconC size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', margin: 0 }}>
                      {feat.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: '1.55', margin: 0 }}>
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. PROBLEM & SOLUTION STATEMENT (PDF SECTIONS 1, 2, 3, 4, 5) */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '5.5rem 0', borderTop: '1px solid #CBD5E1', borderBottom: '1px solid #CBD5E1' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 mb-20 lg:mb-24">
            {/* Problem Statement Card */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '20px', padding: '2.25rem', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: '100px', backgroundColor: '#FEE7E8', color: '#DC2626', fontSize: '0.78rem', fontWeight: '700', marginBottom: '1rem' }}>
                <span>1. PROBLEM STATEMENT</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.75rem' }}>
                Fragmented Middle-Mile Hauling Workflows
              </h3>
              <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: '1.7' }}>
                Transporters need a structured digital system to receive logistics assignments, manage pickup and delivery activities, update shipment progress, and report operational exceptions across the GramUnnati logistics network.
              </p>
            </div>

            {/* Our Solution Card */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '20px', padding: '2.25rem', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: '100px', backgroundColor: '#DCFCE7', color: '#16A34A', fontSize: '0.78rem', fontWeight: '700', marginBottom: '1rem' }}>
                <span>2. OUR SOLUTION</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.75rem' }}>
                The Gship Transporter Mobile Platform
              </h3>
              <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: '1.7' }}>
                Gship provides transporters with a mobile application to manage assigned shipments, accept logistics tasks, perform pickup and delivery operations, update order statuses, report damage or exceptions, and coordinate seamlessly with GHub.
              </p>
            </div>
          </div>

          {/* Dual Goals Grid */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '24px', padding: '2.75rem 2.5rem', boxShadow: '0 6px 20px rgba(0,0,0,0.04)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0F172A', marginTop: '0' }}>
                Aligned for Operational Autonomy & Hub Velocity
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {/* For Transporters */}
              <div style={{ padding: '1.75rem 2rem', borderRadius: '16px', backgroundColor: '#F0F9FF', border: '1px solid #BAE6FD' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0369A1', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Truck size={20} />
                  <span>Goals for Fleet Transporters</span>
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    'Receive and manage assigned shipment tasks on mobile.',
                    'Accept and execute pickup, hub-transfer, and delivery activities.',
                    'Update shipment status throughout the transportation workflow.',
                    'Report damage, exceptions, and return-related activities when required.'
                  ].map((goal, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: '#334155', lineHeight: '1.5' }}>
                      <CheckCircle2 size={16} style={{ color: '#0284C7', marginTop: '3px', flexShrink: 0 }} />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* For GramUnnati Logistics */}
              <div style={{ padding: '1.75rem 2rem', borderRadius: '16px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1E40AF', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Server size={20} />
                  <span>Goals for GramUnnati Logistics</span>
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    'Connect transporters with the centralized GHub order management system.',
                    'Provide end-to-end visibility into shipment movement and transporter activity.',
                    'Coordinate transportation between SHGs, the central hub, and delivery destinations.',
                    'Enforce audit-ready digital manifests and automated exception resolution.'
                  ].map((goal, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: '#334155', lineHeight: '1.5' }}>
                      <CheckCircle2 size={16} style={{ color: '#2563EB', marginTop: '3px', flexShrink: 0 }} />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CORE VALUES (PDF SECTION 6) */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '5rem 0' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#0284C7', fontWeight: '600', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              SECTION 6 • GUIDING PRINCIPLES
            </span>
            <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.8rem, 3.17vw, 2.42rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              Our Core Operating Values
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '650px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Built to empower rural fleet drivers while creating a synchronized, dependable transportation backbone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => {
              const IconC = val.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    borderTop: `3px solid ${val.borderColor}`,
                    borderRadius: '20px',
                    padding: '1.75rem',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem'
                  }}
                  className="hover:-translate-y-1 hover:shadow-md transition-all duration-200"
                >
                  <div style={{ width: '46px', height: '46px', borderRadius: '12px', backgroundColor: val.bg, color: val.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconC size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', margin: 0 }}>
                    {val.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. WORKFLOW A: COLLECTION CENTER PICKUP & STOCK RECEIPT */}
      {/* ========================================================================= */}
      <section
        id="collection-pickup-section"
        style={{
          backgroundColor: '#F8FAFC',
          padding: '4.5rem 0 5rem',
          position: 'relative',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* LEFT: Section A Info (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div>
                <span style={{ fontSize: '0.78rem', color: '#0284C7', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  STEP 01 • INBOUND COLLECTION
                </span>
                <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', lineHeight: '1.2', marginTop: '6px', marginBottom: '1rem' }}>
                  Collection Center Pickup & Stock Receipt
                </h2>
                <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: '1.65', marginBottom: '1.5rem' }}>
                  Coordinate local pickups from village collection points to central warehouse hubs with complete digital custody verification.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    'Instant driver assignment sent directly to the mobile app',
                    'Quick QR scan at collection centers to confirm loaded items',
                    'Live GPS updates sent automatically as trucks travel to the hub',
                    'Fast unloading and warehouse intake verification upon arrival'
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#E0F2FE', color: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <CheckCircle2 size={14} />
                      </div>
                      <span style={{ fontSize: '0.88rem', color: '#334155', lineHeight: '1.5', fontWeight: '500' }}>
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Section A Process Steps (lg:col-span-7) */}
            <div className="lg:col-span-7 relative min-w-0">
              <div
                className="absolute left-[16px] sm:left-[20px] top-[24px] bottom-[24px] w-[2px] bg-slate-300 pointer-events-none"
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {phase1Steps.map((step, index) => {
                  const isActive = activeStepP1 === index;
                  const IconComp = step.icon;

                  return (
                    <motion.div
                      key={step.num}
                      style={{ position: 'relative', display: 'flex', cursor: 'pointer', alignItems: 'flex-start' }}
                      className="gap-2.5 sm:gap-4"
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      onClick={() => setActiveStepP1(prev => prev === index ? -1 : index)}
                    >
                      <div
                        className="w-[34px] h-[34px] sm:w-[42px] sm:h-[42px] text-xs sm:text-sm font-semibold"
                        style={{
                          position: 'relative',
                          zIndex: 10,
                          borderRadius: '50%',
                          border: '2px solid',
                          borderColor: isActive ? '#0284C7' : '#CBD5E1',
                          backgroundColor: isActive ? '#0284C7' : '#FFFFFF',
                          color: isActive ? '#FFFFFF' : '#475569',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'all 0.25s ease',
                          boxShadow: isActive ? '0 4px 12px rgba(2, 132, 199, 0.25)' : '0 2px 6px rgba(0,0,0,0.04)'
                        }}
                      >
                        <span>{step.num}</span>
                      </div>

                      <div
                        className="flex-1 min-w-0 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-200"
                        style={{
                          border: `1.5px solid ${isActive ? '#0284C7' : '#CBD5E1'}`,
                          backgroundColor: '#FFFFFF',
                          boxShadow: isActive ? '0 8px 24px -4px rgba(2, 132, 199, 0.12)' : '0 2px 8px rgba(0, 0, 0, 0.03)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flex: 1 }}>
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg" style={{ backgroundColor: isActive ? '#0284C7' : '#E0F2FE', color: isActive ? '#FFFFFF' : '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <IconComp size={15} />
                            </div>
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <span style={{ fontSize: '0.65rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: '600', display: 'block' }}>
                                {step.tag}
                              </span>
                              <h3 style={{ fontSize: 'clamp(0.88rem, 2vw, 1.02rem)', fontWeight: 600, color: '#0F172A', margin: 0, lineHeight: '1.3' }}>
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className="w-6 h-6 sm:w-[26px] sm:h-[26px]"
                            style={{
                              borderRadius: '50%',
                              backgroundColor: '#F8FAFC',
                              border: '1px solid #E2E8F0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#64748B',
                              transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.25s ease',
                              flexShrink: 0
                            }}
                          >
                            <ChevronDown size={13} />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div style={{ paddingTop: '0.75rem', marginTop: '0.7rem', borderTop: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                                <p style={{ fontSize: '0.85rem', color: '#334155', lineHeight: '1.6', margin: 0 }}>
                                  {step.desc}
                                </p>
                                <p style={{ fontSize: '0.80rem', color: '#64748B', lineHeight: '1.55', margin: 0 }}>
                                  {step.desc2}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. WORKFLOW B: HUB DISPATCH & FINAL CUSTOMER DELIVERY */}
      {/* ========================================================================= */}
      <section
        id="hub-dispatch-section"
        style={{
          backgroundColor: '#FFFFFF',
          padding: '4.5rem 0 5rem',
          position: 'relative'
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* LEFT: Section B Process Steps (lg:col-span-7) with Emerald / Teal accent */}
            <div className="lg:col-span-7 relative min-w-0 order-2 lg:order-1">
              <div
                className="absolute left-[16px] sm:left-[20px] top-[24px] bottom-[24px] w-[2px] bg-emerald-200 pointer-events-none"
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {phase2Steps.map((step, index) => {
                  const isActive = activeStepP2 === index;
                  const IconComp = step.icon;

                  return (
                    <motion.div
                      key={step.num}
                      style={{ position: 'relative', display: 'flex', cursor: 'pointer', alignItems: 'flex-start' }}
                      className="gap-2.5 sm:gap-4"
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      onClick={() => setActiveStepP2(prev => prev === index ? -1 : index)}
                    >
                      <div
                        className="w-[34px] h-[34px] sm:w-[42px] sm:h-[42px] text-xs sm:text-sm font-semibold"
                        style={{
                          position: 'relative',
                          zIndex: 10,
                          borderRadius: '50%',
                          border: '2px solid',
                          borderColor: isActive ? '#059669' : '#CBD5E1',
                          backgroundColor: isActive ? '#059669' : '#FFFFFF',
                          color: isActive ? '#FFFFFF' : '#475569',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'all 0.25s ease',
                          boxShadow: isActive ? '0 4px 12px rgba(5, 150, 105, 0.25)' : '0 2px 6px rgba(0,0,0,0.04)'
                        }}
                      >
                        <span>{step.num}</span>
                      </div>

                      <div
                        className="flex-1 min-w-0 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-200"
                        style={{
                          border: `1.5px solid ${isActive ? '#059669' : '#CBD5E1'}`,
                          backgroundColor: '#F8FAFC',
                          boxShadow: isActive ? '0 8px 24px -4px rgba(5, 150, 105, 0.12)' : '0 2px 8px rgba(0, 0, 0, 0.03)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flex: 1 }}>
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg" style={{ backgroundColor: isActive ? '#059669' : '#DCFCE7', color: isActive ? '#FFFFFF' : '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <IconComp size={15} />
                            </div>
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <span style={{ fontSize: '0.65rem', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: '600', display: 'block' }}>
                                {step.tag}
                              </span>
                              <h3 style={{ fontSize: 'clamp(0.88rem, 2vw, 1.02rem)', fontWeight: 600, color: '#0F172A', margin: 0, lineHeight: '1.3' }}>
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className="w-6 h-6 sm:w-[26px] sm:h-[26px]"
                            style={{
                              borderRadius: '50%',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid #E2E8F0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#64748B',
                              transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.25s ease',
                              flexShrink: 0
                            }}
                          >
                            <ChevronDown size={13} />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div style={{ paddingTop: '0.75rem', marginTop: '0.7rem', borderTop: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                                <p style={{ fontSize: '0.85rem', color: '#334155', lineHeight: '1.6', margin: 0 }}>
                                  {step.desc}
                                </p>
                                <p style={{ fontSize: '0.80rem', color: '#64748B', lineHeight: '1.55', margin: 0 }}>
                                  {step.desc2}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Section B Info (lg:col-span-5) order-1 lg:order-2 */}
            <div className="lg:col-span-5 flex flex-col gap-4 order-1 lg:order-2">
              <div>
                <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  STEP 02 • OUTBOUND DISTRIBUTION
                </span>
                <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', lineHeight: '1.2', marginTop: '6px', marginBottom: '1rem' }}>
                  Hub Dispatch & Final Customer Delivery
                </h2>
                <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: '1.65', marginBottom: '1.5rem' }}>
                  Manage outbound sorting, truck scan-outs, and multi-drop delivery routes with automatic arrival alerts and digital sign-offs.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    'Notification sent when packed crates are ready at the central hub',
                    'Fast dock barcode scan confirms every parcel is securely loaded',
                    'Real-time GPS guides the truck through village distribution stops',
                    'Final delivery centers scan parcels to accept delivery and release driver payout'
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#DCFCE7', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <CheckCircle2 size={14} />
                      </div>
                      <span style={{ fontSize: '0.88rem', color: '#334155', lineHeight: '1.5', fontWeight: '500' }}>
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. BUILT FOR SMOOTH SUPPLY CHAIN OPERATIONS */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '5rem 0', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              OPERATIONS ARCHITECTURE
            </span>
            <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.8rem, 3.17vw, 2.42rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '6px' }}>
              Built for Smooth Supply Chain Operations
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.98rem', maxWidth: '650px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Four specialized capabilities connecting field transporters, central warehouse hubs, and village distribution points.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {supplyChainOps.map((item, idx) => {
              const IconC = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    borderTop: `3px solid ${item.borderColor}`,
                    borderRadius: '20px',
                    padding: '1.75rem 1.5rem',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem'
                  }}
                  className="hover:-translate-y-1 hover:shadow-md transition-all duration-200"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: item.iconBg, color: item.iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconC size={20} />
                    </div>
                    <span style={{ fontSize: '0.68rem', fontWeight: '700', padding: '3px 10px', borderRadius: '100px', backgroundColor: '#F1F5F9', color: '#475569' }}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: '700', color: '#0F172A', margin: '0.25rem 0 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. CONNECTED SUPPLY CHAIN APPS GRID */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '4.5rem 0 5rem', borderTop: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ marginBottom: '1.75rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              INTEGRATED ECOSYSTEM
            </span>
            <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.35rem, 3.5vw, 1.98rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px', lineHeight: '1.25' }}>
              Connected Logistics Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { id: 'shg-app', name: 'SHG App', tag: 'Village Collection & Doorstep', image: getAssetUrl('/shg-clean.png') },
              { id: 'gram-unnati', name: 'GramUnnati', tag: 'Agri-Commerce Platform', image: getAssetUrl('/gramunnati-clean.png') },
              { id: 'g-track', name: 'G Track', tag: 'Field Force & GPS Telemetry', image: getAssetUrl('/G Track logo.png') },
              { id: 'erp', name: 'ERP', tag: 'Core Enterprise ERP', image: getAssetUrl('/ERP Logo.png') }
            ].map((app, idx) => (
              <div
                key={idx}
                onClick={() => {
                  if (onSelectApp) {
                    const found = APPLICATIONS.find(a => a.id === app.id) || { id: app.id };
                    onSelectApp(found);
                  } else {
                    window.history.pushState({ page: 'app-detail', appId: app.id }, '', `/app/${app.id}`);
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
                  transition: 'all 0.2s ease',
                  minHeight: '88px'
                }}
                className="hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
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
                    src={app.image}
                    alt={app.name}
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
                  <h4 style={{
                    fontSize: '0.98rem',
                    fontWeight: '700',
                    color: '#0F172A',
                    margin: '0 0 3px',
                    letterSpacing: '-0.01em',
                    lineHeight: '1.25'
                  }}>
                    {app.name}
                  </h4>
                  <p style={{
                    fontSize: '0.76rem',
                    color: '#E11D48',
                    fontWeight: '600',
                    margin: 0,
                    lineHeight: '1.35',
                    letterSpacing: '0.01em'
                  }}>
                    {app.tag}
                  </p>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                />
              </div>
            ))}
          </div>

          {/* Bottom Action Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3.5rem' }}>
            <button
              onClick={onOpenExpertModal}
              style={{
                padding: '0.85rem 2.25rem',
                borderRadius: '8px',
                fontSize: '0.95rem',
                fontWeight: '600',
                backgroundColor: '#E11D48',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(225, 29, 72, 0.35)'
              }}
              className="hover:bg-[#BE123C] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Schedule Fleet Consultation</span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
