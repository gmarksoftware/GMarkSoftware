import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Warehouse,
  Boxes,
  RefreshCw,
  ShieldCheck,
  Clock,
  Sparkles,
  Building,
  PackageCheck,
  CheckCircle2,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export default function MultiWarehouseInventoryPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const [selectedWarehouse, setSelectedWarehouse] = useState('pune-hub');

  const metricPills = [
    {
      label: 'Zero Overselling',
      sub: 'Prevents negative stock automatically',
      icon: ShieldCheck,
      color: '#059669',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80'
    },
    {
      label: '3-Stage Stock View',
      sub: 'In-Hand, Reserved & Ready to Sell',
      icon: Boxes,
      color: '#E11D48',
      bg: 'bg-rose-50',
      border: 'border-rose-200/80'
    },
    {
      label: 'Live Transfer Tracking',
      sub: 'Real-time visibility of stock in transit',
      icon: RefreshCw,
      color: '#D97706',
      bg: 'bg-amber-50',
      border: 'border-amber-200/80'
    },
    {
      label: 'Batch & Expiry Control',
      sub: 'First-in, first-out & expiry alerts',
      icon: Clock,
      color: '#2563EB',
      bg: 'bg-blue-50',
      border: 'border-blue-200/80'
    }
  ];

  const warehouses = [
    {
      id: 'pune-hub',
      name: 'Pune Central Mother Hub',
      type: 'Primary Storage & Mother Depot',
      capacity: '45,000 MT',
      utilization: '78%',
      activeSKUs: 420,
      status: 'Optimal',
      location: 'Chakan Industrial Zone, Pune'
    },
    {
      id: 'nashik-rdc',
      name: 'Nashik Regional Depot',
      type: 'Regional Distribution Center (RDC)',
      capacity: '18,500 MT',
      utilization: '86%',
      activeSKUs: 215,
      status: 'High Demand',
      location: 'Ambad MIDC, Nashik'
    },
    {
      id: 'nagpur-node',
      name: 'Nagpur Transit Facility',
      type: 'Cross-Dock & In-Transit Depot',
      capacity: '12,000 MT',
      utilization: '54%',
      activeSKUs: 140,
      status: 'Optimal',
      location: 'MIHAN SEZ, Nagpur'
    },
    {
      id: 'aurangabad-hub',
      name: 'Chhatrapati Sambhajinagar Node',
      type: 'Field Collection & Aggregation Node',
      capacity: '8,500 MT',
      utilization: '91%',
      activeSKUs: 88,
      status: 'Near Reorder',
      location: 'Waluj MIDC, CSN'
    }
  ];

  const warehouseInventoryData = {
    'pune-hub': [
      { sku: 'AGR-FPO-001', name: 'Premium Soyabean Seed (Lot A-4)', category: 'Certified Seed', onHand: 1240, reserved: 380, atp: 860, uom: 'Bags (50kg)', minBuffer: 250, status: 'Healthy' },
      { sku: 'FRT-ORG-108', name: 'Bio-Organic NPK Granules', category: 'Fertilizer', onHand: 890, reserved: 210, atp: 680, uom: 'Bags (40kg)', minBuffer: 150, status: 'Healthy' },
      { sku: 'IRR-DRP-302', name: 'Pressure Compensated Dripline 16mm', category: 'Irrigation', onHand: 420, reserved: 190, atp: 230, uom: 'Coils (400m)', minBuffer: 80, status: 'Healthy' },
      { sku: 'EQP-TRC-701', name: 'Rotavator Heavy Tine Spares', category: 'Machinery Spares', onHand: 165, reserved: 45, atp: 120, uom: 'Sets', minBuffer: 50, status: 'Healthy' }
    ],
    'nashik-rdc': [
      { sku: 'AGR-FPO-001', name: 'Premium Soyabean Seed (Lot A-4)', category: 'Certified Seed', onHand: 310, reserved: 280, atp: 30, uom: 'Bags (50kg)', minBuffer: 100, status: 'Reorder Alert' },
      { sku: 'FRT-ORG-108', name: 'Bio-Organic NPK Granules', category: 'Fertilizer', onHand: 450, reserved: 120, atp: 330, uom: 'Bags (40kg)', minBuffer: 80, status: 'Healthy' },
      { sku: 'PST-BIO-204', name: 'Neem-Based Bio-Pesticide (10,000 PPM)', category: 'Crop Protection', onHand: 620, reserved: 90, atp: 530, uom: 'Litres (1L Can)', minBuffer: 100, status: 'Healthy' }
    ],
    'nagpur-node': [
      { sku: 'AGR-FPO-004', name: 'Hybrid Cotton Seed BG-II', category: 'Certified Seed', onHand: 950, reserved: 150, atp: 800, uom: 'Packets (450g)', minBuffer: 200, status: 'Healthy' },
      { sku: 'IRR-DRP-302', name: 'Pressure Compensated Dripline 16mm', category: 'Irrigation', onHand: 85, reserved: 60, atp: 25, uom: 'Coils (400m)', minBuffer: 50, status: 'Reorder Alert' },
      { sku: 'EQP-TRC-701', name: 'Rotavator Heavy Tine Spares', category: 'Machinery Spares', onHand: 78, reserved: 18, atp: 60, uom: 'Sets', minBuffer: 25, status: 'Healthy' }
    ],
    'aurangabad-hub': [
      { sku: 'AGR-FPO-001', name: 'Premium Soyabean Seed (Lot A-4)', category: 'Certified Seed', onHand: 140, reserved: 120, atp: 20, uom: 'Bags (50kg)', minBuffer: 80, status: 'Critical Stock' },
      { sku: 'FRT-ORG-108', name: 'Bio-Organic NPK Granules', category: 'Fertilizer', onHand: 180, reserved: 70, atp: 110, uom: 'Bags (40kg)', minBuffer: 60, status: 'Healthy' },
      { sku: 'PST-BIO-204', name: 'Neem-Based Bio-Pesticide (10,000 PPM)', category: 'Crop Protection', onHand: 95, reserved: 85, atp: 10, uom: 'Litres (1L Can)', minBuffer: 50, status: 'Critical Stock' }
    ]
  };

  const inventoryPillars = [
    {
      title: 'Real-Time Stock Allocation',
      desc: 'Separates total physical stock from reserved orders so your sales team always sees the exact quantity ready to sell.',
      icon: Boxes,
      badge: 'Stock Integrity',
      color: '#2563EB',
      topBorder: 'border-t-2 border-t-blue-500',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      title: 'Zero Overselling Protection',
      desc: 'Automatically blocks order dispatches if available stock reaches zero, eliminating backorder mistakes and manual errors.',
      icon: ShieldCheck,
      badge: 'Zero Discrepancy',
      color: '#059669',
      topBorder: 'border-t-2 border-t-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      title: 'Warehouse-to-Warehouse Transfers',
      desc: 'Move stock smoothly between hubs with request approvals, transit tracking, and automatic stock updates on arrival.',
      icon: RefreshCw,
      badge: 'Hub-and-Spoke',
      color: '#D97706',
      topBorder: 'border-t-2 border-t-amber-500',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      title: 'Batch & Expiry Tracking (FIFO)',
      desc: 'Tracks lot numbers, manufacturing dates, and expiry alerts so older stock is always dispatched first with zero wastage.',
      icon: Clock,
      badge: 'Expiry Compliance',
      color: '#E11D48',
      topBorder: 'border-t-2 border-t-rose-500',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200'
    }
  ];

  const stepColorStyles = [
    {
      borderTop: 'border-t-blue-500',
      badge: 'bg-blue-50 text-blue-600 border-blue-200 ring-4 ring-blue-50/60',
      eyebrow: 'text-blue-600',
      label: 'STEP 01'
    },
    {
      borderTop: 'border-t-emerald-500',
      badge: 'bg-emerald-50 text-emerald-600 border-emerald-200 ring-4 ring-emerald-50/60',
      eyebrow: 'text-emerald-600',
      label: 'STEP 02'
    },
    {
      borderTop: 'border-t-amber-500',
      badge: 'bg-amber-50 text-amber-600 border-amber-200 ring-4 ring-amber-50/60',
      eyebrow: 'text-amber-600',
      label: 'STEP 03'
    },
    {
      borderTop: 'border-t-rose-500',
      badge: 'bg-rose-50 text-[#E11D48] border-rose-200 ring-4 ring-rose-50/60',
      eyebrow: 'text-[#E11D48]',
      label: 'STEP 04'
    }
  ];

  const transferSteps = [
    {
      step: '01',
      title: 'Stock Request',
      desc: 'Branch team raises a stock request when inventory runs low or reorder alerts trigger.',
      badgeBg: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      step: '02',
      title: 'Pick & Dispatch Challan',
      desc: 'Main warehouse packs the items and generates a transfer challan with batch details.',
      badgeBg: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      step: '03',
      title: 'In-Transit Tracking',
      desc: 'Goods move into a live In-Transit state so both branches see exact stock on the road.',
      badgeBg: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      step: '04',
      title: 'Destination Stock Receipt',
      desc: 'Receiving branch verifies quantities and adds the stock directly into available inventory.',
      badgeBg: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    }
  ];

  const currentWH = warehouses.find(w => w.id === selectedWarehouse) || warehouses[0];
  const currentItems = warehouseInventoryData[selectedWarehouse] || [];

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
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #F1F5F9'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[380px] bg-gradient-to-b from-rose-100/35 via-amber-50/15 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="max-w-[920px] mx-auto">
            <h1
              className="text-balance text-slate-900 font-extrabold tracking-tight"
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(2.1rem, 4.6vw, 3.85rem)',
                lineHeight: '1.14',
                letterSpacing: '-0.025em',
                paddingTop: '0.25rem',
                paddingBottom: '0.75rem'
              }}
            >
              <span>Multi-Warehouse </span>
              <span className="relative inline-block text-[#E11D48]">
                Inventory
                {/* Hand-drawn curved SVG brush underline */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-2.5 sm:h-3 text-[#E11D48] pointer-events-none select-none overflow-visible"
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

            <p
              className="text-balance text-slate-600 font-normal"
              style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                lineHeight: '1.68',
                maxWidth: '820px',
                margin: '1.25rem auto 2.25rem'
              }}
            >
              Track live stock across main warehouses, regional depots, and local hubs in real time. Prevent stockouts with smart order reservations, batch expiry tracking, and automatic reorder alerts.
            </p>

            {/* Action Button: G-Mark Crimson with Arrow Glide */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', marginBottom: '3.25rem', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenExpertModal}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-[15px] font-bold text-white rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] select-none"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                <span>Request Inventory Module Demo</span>
                <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* 4 Hero Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-2">
            {metricPills.map((pill, idx) => {
              const IconC = pill.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-default group"
                >
                  <div
                    className={`w-10 h-10 rounded-full ${pill.bg} ${pill.border} border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                  >
                    <IconC size={18} style={{ color: pill.color }} />
                  </div>
                  <div className="text-left min-w-0 flex-1">
                    <div className="text-[15px] font-bold text-slate-900 leading-snug">
                      {pill.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 leading-snug">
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
      {/* 2. INTERACTIVE LIVE WAREHOUSE SIMULATOR */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] -mt-6 sm:-mt-10 mb-10 sm:mb-16 mx-auto px-4 sm:px-6 relative z-10"
      >
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-10 shadow-xl shadow-slate-900/5 border border-slate-200/90">

          {/* Section Header */}
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E11D48] bg-rose-50 border border-rose-200 px-3 py-1 rounded-full mb-2 w-fit">
              <Warehouse size={14} className="text-[#E11D48]" />
              <span>Live Multi-Node Stock Explorer</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-tight mb-1 tracking-tight">
              Live Multi-Warehouse Stock Dashboard
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-2xl">
              Select a facility below to inspect live stock levels, active reservations, and low-stock alerts.
            </p>
          </div>

          {/* Warehouse Selector: Mobile Swipeable Carousel (<sm) */}
          <div className="block sm:hidden mb-5">
            <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2 px-1 font-medium">
              <span>Swipe facilities ({warehouses.findIndex(w => w.id === selectedWarehouse) + 1}/4)</span>
              <div className="flex items-center gap-1.5">
                {warehouses.map((wh) => (
                  <span
                    key={wh.id}
                    className={`h-1.5 rounded-full transition-all duration-200 ${selectedWarehouse === wh.id ? 'w-4 bg-[#E11D48]' : 'w-1.5 bg-slate-200'
                      }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 pt-1 px-1 -mx-1">
              {warehouses.map((wh) => {
                const isSelected = selectedWarehouse === wh.id;
                return (
                  <button
                    key={wh.id}
                    type="button"
                    onClick={() => setSelectedWarehouse(wh.id)}
                    className={`w-[260px] shrink-0 snap-center rounded-2xl p-4 text-left transition-all duration-200 cursor-pointer select-none ${isSelected
                      ? 'bg-gradient-to-br from-rose-50/75 via-white to-white border-2 border-[#E11D48] border-t-4 shadow-lg shadow-rose-600/10 -translate-y-0.5'
                      : 'bg-white text-slate-800 border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/20 hover:shadow-xs'
                      }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border ${isSelected
                        ? 'bg-rose-100/90 text-[#E11D48] border-rose-200 font-semibold'
                        : 'bg-slate-100 text-slate-700 border-slate-200/80'
                        }`}>
                        {wh.status}
                      </span>
                      <Building size={16} className={isSelected ? 'text-[#E11D48]' : 'text-slate-400'} />
                    </div>

                    <div className={`font-bold text-sm leading-tight mb-1 ${isSelected ? 'text-slate-950 font-bold' : 'text-slate-900'}`}>
                      {wh.name}
                    </div>

                    <div className="text-xs mb-3 text-slate-500">
                      {wh.location}
                    </div>

                    <div className={`flex justify-between items-center text-xs pt-2.5 border-t ${isSelected ? 'border-rose-100 text-slate-600' : 'border-slate-200/80 text-slate-600'
                      }`}>
                      <span>Capacity: <b className="text-slate-900">{wh.capacity}</b></span>
                      <span>Util: <b className={isSelected ? 'text-[#E11D48] font-bold' : 'text-slate-900'}>{wh.utilization}</b></span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Warehouse Selector: Desktop & Tablet Grid (>=sm) */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {warehouses.map((wh) => {
              const isSelected = selectedWarehouse === wh.id;
              return (
                <button
                  key={wh.id}
                  type="button"
                  onClick={() => setSelectedWarehouse(wh.id)}
                  className={`rounded-2xl p-4 sm:p-5 text-left cursor-pointer transition-all duration-200 select-none ${isSelected
                    ? 'bg-gradient-to-br from-rose-50/75 via-white to-white border-2 border-[#E11D48] border-t-4 shadow-lg shadow-rose-600/10 -translate-y-0.5'
                    : 'bg-white text-slate-800 border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/20 hover:-translate-y-0.5 hover:shadow-md'
                    }`}
                >
                  <div className="flex justify-between items-center mb-2.5">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border ${isSelected
                      ? 'bg-rose-100/90 text-[#E11D48] border-rose-200 font-semibold'
                      : 'bg-slate-100 text-slate-700 border-slate-200/80'
                      }`}>
                      {wh.status}
                    </span>
                    <Building size={16} className={isSelected ? 'text-[#E11D48]' : 'text-slate-400'} />
                  </div>
                  <div className={`font-bold text-sm sm:text-base leading-snug mb-1 ${isSelected ? 'text-slate-950 font-bold' : 'text-slate-900'}`}>
                    {wh.name}
                  </div>
                  <div className="text-xs mb-3 text-slate-500">
                    {wh.location}
                  </div>
                  <div className={`flex justify-between items-center text-xs pt-2.5 border-t ${isSelected ? 'border-rose-100 text-slate-600' : 'border-slate-200/80 text-slate-600'
                    }`}>
                    <span>Capacity: <b className="text-slate-900">{wh.capacity}</b></span>
                    <span>Util: <b className={isSelected ? 'text-[#E11D48] font-bold' : 'text-slate-900'}>{wh.utilization}</b></span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Current Facility Details Header */}
          <div className="rounded-2xl p-4 sm:p-5 mb-5 sm:mb-6 border-l-4 border-l-[#E11D48] bg-rose-50/30 border border-rose-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <div className="text-[10.5px] sm:text-xs font-bold text-[#E11D48] uppercase tracking-wider">
                  Selected Location
                </div>
                <div className="text-sm sm:text-lg font-bold text-slate-900 leading-snug">
                  {currentWH.name} — <span className="font-normal text-slate-600 text-xs sm:text-base">{currentWH.type}</span>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-5 text-xs sm:text-sm pt-2 sm:pt-0 border-t sm:border-t-0 border-rose-200/60">
                <div className="bg-white/90 sm:bg-transparent p-2 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-rose-100 text-center sm:text-left">
                  <span className="text-slate-500 block text-[10px] sm:text-xs sm:inline">Active SKUs: </span>
                  <strong className="text-slate-900 font-bold">{currentWH.activeSKUs}</strong>
                </div>
                <div className="bg-white/90 sm:bg-transparent p-2 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-rose-100 text-center sm:text-left">
                  <span className="text-slate-500 block text-[10px] sm:text-xs sm:inline">Capacity: </span>
                  <strong className="text-slate-900 font-bold">{currentWH.capacity}</strong>
                </div>
                <div className="bg-white/90 sm:bg-transparent p-2 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-rose-100 text-center sm:text-left">
                  <span className="text-slate-500 block text-[10px] sm:text-xs sm:inline">Utilization: </span>
                  <strong className="text-[#E11D48] font-bold">{currentWH.utilization}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* SKU Inventory Table: Desktop & Tablet View (>=md) */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 text-left">SKU Code &amp; Description</th>
                  <th className="py-3 px-4 text-center">Category</th>
                  <th className="py-3 px-4 text-center">TOTAL IN STOCK</th>
                  <th className="py-3 px-4 text-center">RESERVED FOR ORDERS</th>
                  <th className="py-3 px-4 text-center text-emerald-700">READY TO SELL</th>
                  <th className="py-3 px-4 text-center">UOM</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentItems.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 text-left font-semibold text-slate-900">
                      <div>{item.name}</div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">{item.sku}</div>
                    </td>
                    <td className="py-3.5 px-4 text-center text-slate-600">{item.category}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-slate-900">
                      {item.onHand.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-center text-amber-600 font-semibold">
                      -{item.reserved.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-emerald-600 text-[15px]">
                      {item.atp.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-center text-slate-500 text-xs">{item.uom}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${item.status === 'Healthy'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : item.status === 'Reorder Alert'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SKU Inventory Cards: Mobile-Optimized Stackable View (<md) */}
          <div className="block md:hidden space-y-3">
            {currentItems.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl p-4 bg-white border border-slate-200/90 shadow-2xs hover:shadow-xs transition-shadow"
              >
                {/* Top: SKU Title, SKU Code, Status */}
                <div className="flex items-start justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {item.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-mono text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">
                        {item.sku}
                      </span>
                      <span className="text-[10.5px] text-slate-500 font-medium">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shrink-0 ${item.status === 'Healthy'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : item.status === 'Reorder Alert'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}>
                    {item.status}
                  </span>
                </div>

                {/* 3 Metrics: TOTAL IN STOCK | RESERVED FOR ORDERS | READY TO SELL */}
                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-50/90 border border-slate-100 text-center mb-2.5">
                  <div>
                    <span className="text-[9.5px] uppercase tracking-wider text-slate-400 font-bold block mb-0.5">
                      TOTAL IN STOCK
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {item.onHand.toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <span className="text-[9.5px] uppercase tracking-wider text-slate-400 font-bold block mb-0.5">
                      RESERVED
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-amber-600">
                      -{item.reserved.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-white rounded-lg p-1 border border-emerald-100 shadow-2xs">
                    <span className="text-[9.5px] uppercase tracking-wider text-emerald-700 font-bold block mb-0.5">
                      READY TO SELL
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-emerald-600">
                      {item.atp.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Footer info: UOM & Safety Buffer */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5">
                  <span>UOM: <strong className="text-slate-700 font-semibold">{item.uom}</strong></span>
                  <span>Safety Buffer: <strong className="text-slate-700 font-semibold">{item.minBuffer}</strong></span>
                </div>
              </div>
            ))}
          </div>

          {/* User-Friendly Real-Time Order Protection Callout */}
          <div className="mt-5 p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-xs sm:text-sm text-emerald-950 flex items-start sm:items-center gap-3">
            <CheckCircle2 size={20} className="shrink-0 text-emerald-600 mt-0.5 sm:mt-0" />
            <div className="leading-relaxed font-medium">
              <strong className="text-emerald-900 font-bold">Real-Time Order Protection:</strong> Whenever a sales order is booked, stock is instantly reserved so two teams can never accidentally sell the same batch twice.
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. FOUR CORE INVENTORY PILLARS */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-2.5 tracking-tight">
            Built for Fast, Accurate Warehouse Operations
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Smart multi-warehouse controls designed to stop stock losses, prevent overselling, and speed up order dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {inventoryPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between ${pillar.topBorder}`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${pillar.iconBg}`}>
                      <Icon size={20} />
                    </div>
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${pillar.badgeBg}`}>
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. 4-STEP INTER-WAREHOUSE STOCK TRANSFER */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase text-[#E11D48] tracking-wider block mb-1">
              SIMPLE INTER-WAREHOUSE FLOW
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              4-Step Inter-Warehouse Stock Transfer
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Transfer stock safely between main warehouses and regional hubs with live tracking at every step.
            </p>
          </div>

          <div className="relative">
            {/* Continuous Horizontal Chain Track behind cards on Desktop */}
            <div
              className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-blue-200 via-emerald-200 to-rose-200 rounded-full z-0 animate-pulse pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {transferSteps.map((step, idx) => {
                const color = stepColorStyles[idx] || stepColorStyles[0];
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.14, ease: 'easeOut' }}
                    className={`group bg-white rounded-2xl p-6 border border-slate-200/80 border-t-4 ${color.borderTop} shadow-xs hover:shadow-lg hover:-translate-y-1.5 hover:border-slate-300 transition-all duration-200 flex flex-col justify-between relative`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className={`inline-flex items-center justify-center font-extrabold text-base px-3 py-1 rounded-xl border ${color.badge} group-hover:scale-110 transition-transform duration-200`}>
                          {step.step}
                        </span>
                        <span className={`text-[11px] font-bold tracking-wider uppercase ${color.eyebrow}`}>
                          {color.label}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base mb-2 leading-snug group-hover:text-slate-950 transition-colors duration-200">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Desktop Floating Chain Connector Badge between cards */}
                    {idx < 3 && (
                      <div
                        className="hidden lg:flex w-8 h-8 rounded-full bg-white border-2 border-slate-200 shadow-sm items-center justify-center text-[#E11D48] z-20 absolute top-12 -translate-y-1/2 -right-4 group-hover:scale-110 group-hover:border-rose-400 group-hover:bg-rose-50 transition-all duration-200 pointer-events-none"
                        aria-hidden="true"
                      >
                        <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </div>
                    )}

                    {/* Mobile/Tablet Downward Step Connector */}
                    {idx < 3 && (
                      <div
                        className="lg:hidden absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white border-2 border-slate-200 shadow-xs flex items-center justify-center text-[#E11D48] z-20 pointer-events-none"
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 5. BOTTOM DARK CTA BANNER */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1240px] mx-auto mb-16 px-4 sm:px-6"
      >
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl shadow-slate-900/20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 tracking-tight">
            Upgrade Your Warehouse &amp; Stock Control
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Our supply chain team can help integrate live stock tracking, barcode scanning, and multi-hub transfers into G-Mark ERP.
          </p>
          <div className="flex justify-center">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white rounded-xl shadow-lg shadow-rose-600/25 bg-[#E11D48] hover:bg-[#BE123C] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
            >
              <span>Contact Our ERP Architect</span>
              <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
