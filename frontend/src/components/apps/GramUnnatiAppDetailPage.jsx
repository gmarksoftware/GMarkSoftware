import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Sprout,
  ShoppingBag,
  Store,
  ShieldCheck,
  Truck,
  Users,
  HelpCircle,
  Sparkles,
  Package,
  Percent,
  Smartphone,
  LayoutDashboard,
  Check,
  ChevronRight,
  Search,
  CreditCard,
  BarChart3,
  Mic,
  QrCode,
  Wallet
} from 'lucide-react';

import { APPLICATIONS } from '../ApplicationsGridSection';
import { getAssetUrl } from '@/utils/asset';

// Realistic Smartphone Device Mockup Component
function MobileDeviceMockup({ imageSrc, alt, caption, badge, badgeColor = '#15803D', badgeBg = '#DCFCE7' }) {
  return (
    <div className="flex flex-col items-center justify-center w-full my-2">
      {badge && (
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: '700',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '3px 10px',
            borderRadius: '9999px',
            backgroundColor: badgeBg,
            color: badgeColor,
            marginBottom: '10px',
            display: 'inline-block'
          }}
        >
          {badge}
        </span>
      )}
      <div
        style={{
          width: '100%',
          maxWidth: '280px',
          backgroundColor: '#0F172A',
          borderRadius: '36px',
          padding: '10px 10px 12px',
          boxShadow: '0 20px 45px -10px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
          position: 'relative',
          margin: '0 auto'
        }}
      >
        {/* Dynamic Island / Speaker Notch */}
        <div
          style={{
            width: '76px',
            height: '14px',
            backgroundColor: '#0F172A',
            borderRadius: '0 0 10px 10px',
            margin: '-10px auto 6px',
            position: 'relative',
            zIndex: 10
          }}
        />
        {/* Inner Screen Container */}
        <div
          style={{
            borderRadius: '24px',
            overflow: 'hidden',
            backgroundColor: '#FFFFFF',
            position: 'relative',
            border: '1px solid #334155'
          }}
        >
          <img
            src={imageSrc}
            alt={alt}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              objectFit: 'contain'
            }}
            loading="lazy"
          />
        </div>
        {/* Bottom Home Indicator Bar */}
        <div
          style={{
            width: '84px',
            height: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
            borderRadius: '9999px',
            margin: '8px auto 2px'
          }}
        />
      </div>
      {caption && (
        <p style={{ fontSize: '0.76rem', color: '#64748B', marginTop: '10px', textAlign: 'center', fontWeight: '500', maxWidth: '280px' }}>
          {caption}
        </p>
      )}
    </div>
  );
}

export default function GramUnnatiAppDetailPage({ onBack, onOpenExpertModal, onSelectApp }) {
  const [activeStakeholderTab, setActiveStakeholderTab] = useState('farmers');

  // Stakeholders Data
  const STAKEHOLDERS = {
    farmers: {
      title: 'Farmers (Producers & Buyers)',
      tagline: 'Direct marketplace access, fair daily prices & higher harvest profits',
      accentColor: '#E11D48',
      bgColor: '#F8FAFC',
      borderColor: '#E2E8F0',
      icon: Sprout,
      challenges: [
        'Unfair cuts by local middlemen and hidden mandi commissions',
        'Difficulty finding genuine seeds, fertilizers, and farm inputs nearby',
        'Limited access to city buyers and bulk wholesale markets',
        'Forced low-price harvest sales due to lack of direct buyer demand'
      ],
      solutions: [
        'Direct farm-to-buyer marketplace with transparent daily rates',
        'Sell village produce directly to nearby towns and city buyers',
        'Order genuine seeds, bio-fertilizers, and crop care products from one app',
        'Daily mandi rate alerts, seasonal combo packs, and live delivery tracking'
      ],
      metrics: [
        { label: 'Farmer Income Lift', value: '+35%', sub: 'Zero middleman cuts' },
        { label: 'Input Cost Savings', value: '18%', sub: 'Direct brand & factory rates' },
        { label: 'Direct Bank Payout', value: '< 24 Hrs', sub: 'Fast UPI & bank settlement' }
      ]
    },
    industries: {
      title: 'Rural Micro-Industries & Entrepreneurs',
      tagline: 'Helping village businesses package, brand & sell nationwide',
      accentColor: '#E11D48',
      bgColor: '#F8FAFC',
      borderColor: '#E2E8F0',
      icon: Store,
      challenges: [
        'Sales restricted to small weekly local village haats and fairs',
        'Paperwork hurdles when building trust with distant buyers',
        'Hard to showcase handmade foods and local brands against big chains',
        'Slow customer payments blocking daily working capital'
      ],
      solutions: [
        'Simple mobile KYC onboarding with verified seller trust badges',
        'Digital storefronts highlighting village food packs, spices, and crafts',
        'Sell both single family packs (B2C) and wholesale cartons (B2B)',
        'Automatic order lists, digital GST bills, and doorstep pickup tracking'
      ],
      metrics: [
        { label: 'Market Reach Expansion', value: '10x', sub: 'City & regional buyer access' },
        { label: 'Order Dispatch Speed', value: '< 2 Hrs', sub: 'From order confirmation to pickup' },
        { label: 'Revenue Growth', value: '+42%', sub: 'Within 6 months on platform' }
      ]
    },
    shg: {
      title: 'Women Self-Help Groups (SHGs)',
      tagline: 'Steady local income, women leadership & zero distress city migration',
      accentColor: '#E11D48',
      bgColor: '#F8FAFC',
      borderColor: '#E2E8F0',
      icon: Users,
      challenges: [
        'No steady sales channel for handmade snacks, pickles, spices, and crafts',
        'Unpredictable work due to seasonal-only village buyers',
        'Dependence on informal lenders and delayed cash collections',
        'Families forced to leave villages for temporary city labor'
      ],
      solutions: [
        'Dedicated digital storefronts for SHG foods, spices, honey, and handicrafts',
        'Steady weekly bulk and retail orders to keep group work continuous',
        'Direct bank transfers into women-owned SHG accounts within 24 hours',
        'Sustainable village jobs keeping families together at home'
      ],
      metrics: [
        { label: 'SHG Women Empowered', value: '15,000+', sub: 'Active rural micro-sellers' },
        { label: 'Monthly Income Boost', value: '₹8.5k+', sub: 'Steady recurring earnings' },
        { label: 'Village Retention', value: '98%', sub: 'Steady local livelihoods' }
      ]
    }
  };

  // 9 Core Agricultural Marketplace Modules (Balanced 3x3 Grid with Odoo Multi-Color Top Borders)
  const CORE_MODULES = [
    {
      id: 'shops',
      title: '1. Farmer, FPO & SHG Digital Shops',
      category: 'Seller Storefronts',
      icon: Users,
      badge: 'Verified Shops',
      topBorder: 'border-t-blue-500',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
      summary: 'Dedicated storefronts with simple OTP sign-in and verified KYC badges for farmers, FPOs, and Self-Help Groups.',
      features: [
        'Easy registration via Aadhaar, PAN, GST, or FSSAI certificates',
        'Verified seller trust badge visible on every storefront',
        'Clear view of past orders, active stock, and GST bills',
        'Bank account check for fast direct payouts'
      ]
    },
    {
      id: 'language',
      title: '2. Local Language & Voice-Guided App',
      category: 'Easy Rural Access',
      icon: Mic,
      badge: 'Voice Ready',
      topBorder: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      summary: 'Designed for effortless use in Marathi, Hindi, and English with large visual product buttons and voice search.',
      features: [
        'Speak product names to search crops or farm supplies',
        'Simple visual menus built for first-time smartphone users',
        'Clear local-language SMS and mobile order alerts',
        'Works smoothly even on slow 2G/3G village networks'
      ]
    },
    {
      id: 'mandi',
      title: '3. Live Mandi Rates & Bulk Bidding',
      category: 'Fair Pricing',
      icon: BarChart3,
      badge: 'Live Mandi',
      topBorder: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
      summary: 'Shows daily APMC market prices side-by-side and lets wholesale buyers bid directly on farmer produce lots.',
      features: [
        'Compare live nearby mandi prices before selling',
        'Accept bulk purchase offers directly from processors & traders',
        'Transparent per-kg and per-quintal price display',
        'Zero hidden broker fees or secret deductions'
      ]
    },
    {
      id: 'payouts',
      title: '4. Instant UPI & Split Bank Payouts',
      category: 'Fast Settlements',
      icon: Wallet,
      badge: '< 24 Hr Payout',
      topBorder: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80',
      summary: 'Collects customer payments by UPI or cash-on-delivery and automatically splits payouts straight to farmers and FPOs.',
      features: [
        'Accept UPI QR, debit/credit cards, net banking & Cash-on-Delivery',
        'Automatic payout split between farmer, FPO, and delivery partner',
        'Direct bank settlement within 24 hours of verified delivery',
        'Downloadable digital payout slips for every transaction'
      ]
    },
    {
      id: 'logistics',
      title: '5. Village Pickup Hubs & SHG Delivery',
      category: 'Rural Delivery',
      icon: Truck,
      badge: 'Verified Delivery',
      topBorder: 'border-t-teal-500',
      iconBg: 'bg-teal-50 text-teal-600 border-teal-200/80',
      badgeBg: 'bg-teal-50 text-teal-700 border-teal-200/80',
      summary: 'Connects village collection centers, middle-mile trucks, and local SHG women partners for reliable doorstep delivery.',
      features: [
        '5-stage live tracking from farm packing to doorstep handover',
        'QR parcel scanning at every village pickup hub handover',
        '4-digit customer OTP check prevents fake deliveries',
        'Live SMS and app alerts on truck arrival times'
      ]
    },
    {
      id: 'grading',
      title: '6. Produce Quality Grading & Batch QR',
      category: 'Trust & Quality',
      icon: QrCode,
      badge: 'QR Traceability',
      topBorder: 'border-t-indigo-500',
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
      summary: 'Records produce grade, weight, moisture checks, and batch QR codes so wholesale buyers buy with complete confidence.',
      features: [
        'Multi-pack options (1kg, 5kg, 25kg bags) and organic badges',
        'Scannable QR label shows farm origin and harvest date',
        'Photo-verified issue reporting with fast 24-hour resolution',
        'Clear return and refund handling if goods arrive damaged'
      ]
    },
    {
      id: 'inputs',
      title: '7. Seeds, Fertilizers & Farm Inputs Store',
      category: 'Agri Supplies',
      icon: Package,
      badge: 'Farm Store',
      topBorder: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      summary: 'One-stop store where farmers order genuine seeds, bio-fertilizers, and seasonal farm kits straight to their village.',
      features: [
        'Certified seeds, fertilizers, and crop protection sprays',
        'Curated Kharif & Rabi combo packs to save input costs',
        'Clear crop usage dosage guides in simple local language',
        'One-tap shopping cart with upfront GST calculation'
      ]
    },
    {
      id: 'credit',
      title: '8. FPO Member Credit & Khata Ledger',
      category: 'Financial Records',
      icon: Percent,
      badge: 'Digital Khata',
      topBorder: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
      summary: 'Digital passbook and seasonal credit ledger tracking member inputs bought, crop deliveries, and balance settlements.',
      features: [
        'Tracks seasonal seed credit and harvest payout adjustments',
        'Harvest flash discounts and member loyalty coupons',
        'Live member balance visible on every farmer smartphone',
        'Zero paper-register calculation disputes'
      ]
    },
    {
      id: 'reports',
      title: '9. FPO Analytics & Compliance Reports',
      category: 'Governance & Insights',
      icon: ShieldCheck,
      badge: 'Admin Reports',
      topBorder: 'border-t-sky-500',
      iconBg: 'bg-sky-50 text-sky-600 border-sky-200/80',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200/80',
      summary: 'Central command reports for FPO directors and administrators covering sales trends, GST filings, and member payouts.',
      features: [
        'Track daily sales by crop, village cluster, and SHG group',
        'Ready-to-download GST and member shareholding reports',
        'Region-wise crop advisories and subsidy alert broadcasts',
        'Full audit trail of every order, scan, and payout'
      ]
    }
  ];

  // 8 Pillars of GramUnnati (Balanced 4x2 Grid with Odoo Multi-Color Top Borders)
  const RURAL_PILLARS = [
    {
      title: '1. Empowerment',
      desc: 'Helps rural women and youth launch and run profitable local digital shops.',
      topBorder: 'border-t-rose-500'
    },
    {
      title: '2. Self-Reliance',
      desc: 'Creates steady village income through local production, packing, and delivery.',
      topBorder: 'border-t-blue-500'
    },
    {
      title: '3. Transparency',
      desc: 'Builds lasting trust with open daily rates, honest weights, and direct bank payouts.',
      topBorder: 'border-t-emerald-500'
    },
    {
      title: '4. Sustainability',
      desc: 'Promotes responsible farming and strong, self-sustaining circular village trade.',
      topBorder: 'border-t-amber-500'
    },
    {
      title: '5. Simple Village Tech',
      desc: 'Makes mobile selling effortless in local languages with voice-guided buttons.',
      topBorder: 'border-t-indigo-500'
    },
    {
      title: '6. Community Prosperity',
      desc: 'Ties every marketplace order directly to higher family earnings across the village.',
      topBorder: 'border-t-teal-500'
    },
    {
      title: '7. Local Pride',
      desc: 'Brings authentic local crops, spices, honey, and crafts to regional and city buyers.',
      topBorder: 'border-t-violet-500'
    },
    {
      title: '8. Crop & Market Price Alerts',
      desc: 'Shares daily local mandi rates, weather tips, and seasonal demand updates directly with farmers.',
      topBorder: 'border-t-emerald-500'
    }
  ];

  // Connected Ecosystem Applications
  const CONNECTED_APPS = [
    { id: 'erp', name: 'ERP', tag: 'Core Enterprise ERP', desc: 'Double-entry accounting, GST engine & inventory', image: getAssetUrl('/ERP Logo.png') },
    { id: 'g-nova-iot', name: 'G-Nova IoT', tag: 'G-Nova Telemetry & 4M ERP', desc: 'Industrial telemetry and facility monitoring', image: getAssetUrl('/g-nova-clean.png') },
    { id: 'g-track', name: 'G Track', tag: 'Field Force & GPS Telemetry', desc: 'Real-time vehicle tracking & cold-chain monitoring', image: getAssetUrl('/G Track logo.png') },
    { id: 'task-management', name: 'SynkroBoard', tag: 'Task Management & Collaboration', desc: 'Enterprise sprint, kanban & RACI workflows', image: getAssetUrl('/SynkroBoard.png') }
  ];

  const handleAppClick = (targetId) => {
    if (onSelectApp) {
      const found = APPLICATIONS.find(a => a.id === targetId) || { id: targetId };
      onSelectApp(found);
    } else {
      window.history.pushState({ page: 'app-detail', appId: targetId }, '', `/app/${targetId}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentStakeholder = STAKEHOLDERS[activeStakeholderTab];
  const StakeholderIcon = currentStakeholder.icon;

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', overflowX: 'clip', fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)" }}>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', paddingTop: 'clamp(1.25rem, 2.5vw, 2rem)', paddingBottom: 'clamp(2.5rem, 4vw, 3.5rem)', position: 'relative', overflow: 'hidden' }}>
        {/* Ambient Top Glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-96 z-0"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(252, 120, 125, 0.08) 0%, rgba(255, 255, 255, 0) 70%)'
          }}
        />
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>



          {/* Headline */}
          <div className="relative inline-block">
            <h1
              className="text-balance text-slate-900"
              style={{
                fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)",
                fontSize: 'clamp(1.75rem, 4.5vw, 3.87rem)',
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
              <span>GramUnnati Agricultural </span>
              <br className="hidden sm:inline" />
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 font-extrabold text-[#E11D48]">
                  E-Commerce
                </span>
                {/* Signature Curved Crimson SVG Underline */}
                <svg
                  className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-3 sm:h-4 pointer-events-none z-0 overflow-visible"
                  viewBox="0 0 260 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 4 14 Q 130 4 256 14"
                    stroke="#E11D48"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
              <span className="text-slate-900 font-extrabold"> & Rural Marketplace</span>
            </h1>
          </div>

          <p
            className="text-balance text-gray-600 font-normal"
            style={{
              fontSize: 'clamp(0.92rem, 1.58vw, 1.1rem)',
              lineHeight: '1.65',
              maxWidth: '820px',
              margin: '1.25rem auto 2.25rem',
              position: 'relative',
              zIndex: 1,
              fontWeight: 400
            }}
          >
            Connect farmers, Self-Help Groups (SHGs), FPOs, and rural buyers on one simple digital marketplace. List local farm produce and handmade goods, accept UPI or cash-on-delivery orders, track village deliveries, and settle payments directly to producer bank accounts.
          </p>

          {/* Single Upper Hero CTA Button */}
          <div className="flex justify-center mb-10 relative z-10">
            <button
              onClick={onOpenExpertModal}
              className="group inline-flex items-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold px-7 py-3.5 rounded-full shadow-md opacity-100 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Request GramUnnati Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 4 Color-Coded Hero Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto relative z-10 items-stretch">
            {[
              {
                pill: 'Direct Earnings',
                val: '0% Middlemen',
                label: 'Sell farm produce and SHG goods directly to buyers.',
                icon: Sprout,
                iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
                accentColor: 'text-emerald-600',
                borderTop: 'border-t-emerald-500'
              },
              {
                pill: 'Fast Payouts',
                val: 'T+1 Direct',
                label: 'Automated bank and UPI settlements within 24 hours.',
                icon: Wallet,
                iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
                accentColor: 'text-indigo-600',
                borderTop: 'border-t-indigo-500'
              },
              {
                pill: 'Voice & Local',
                val: '3-Language',
                label: 'Marathi, Hindi, and English menus with voice search.',
                icon: Mic,
                iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
                accentColor: 'text-amber-600',
                borderTop: 'border-t-amber-500'
              },
              {
                pill: 'Trusted Handover',
                val: '100% Verified',
                label: 'Every doorstep delivery confirmed via QR & 4-digit OTP.',
                icon: ShieldCheck,
                iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
                accentColor: 'text-[#E11D48]',
                borderTop: 'border-t-rose-500'
              }
            ].map((stat, i) => {
              const IconComp = stat.icon;
              return (
                <div
                  key={i}
                  className={`group h-full bg-white border border-slate-200/90 ${stat.borderTop} border-t-2 rounded-2xl p-5 text-left shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
                >
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50/90 text-[#E11D48] border border-rose-200/70 mb-3">
                      {stat.pill}
                    </span>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ${stat.iconWrap}`}>
                        <IconComp className="w-5 h-5 stroke-[2.1]" />
                      </div>
                      <div className={`text-xl sm:text-2xl font-extrabold ${stat.accentColor} tracking-tight`}>
                        {stat.val}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Farmer Onboarding App Spotlight: Your Farming Companion */}
          <div
            style={{
              marginTop: '3.5rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid #CBD5E1',
              padding: '2.5rem 2rem',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
              textAlign: 'left'
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Smartphone Mockup */}
              <div className="lg:col-span-5 flex justify-center">
                <MobileDeviceMockup
                  imageSrc={getAssetUrl('/gramunnati-farmer-onboarding.png')}
                  alt="GramUnnati Mobile App - Farmer Welcome and Onboarding Screen"
                  caption="Mobile Onboarding: Your Digital Farming Companion"
                  badge="Mobile Gateway"
                  badgeColor="#15803D"
                  badgeBg="#DCFCE7"
                />
              </div>

              {/* Concise Explanation */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <span style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
                  FARMER ONBOARDING EXPERIENCE
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)",
                    fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.025em',
                    lineHeight: '1.25',
                    marginBottom: '1rem'
                  }}
                >
                  Your Digital Farming Companion: Essential Inputs at Your Doorstep
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                  The GramUnnati mobile application welcomes farmers and rural growers into an intuitive digital agricultural hub. Designed for simplicity, the introductory interface empowers cultivators to discover all essential farming supplies without navigating complicated menus or travel hurdles.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.5rem' }}>
                  {[
                    { title: 'Comprehensive Input Discovery', desc: 'Browse certified seeds, fertilizers, and crop-protection bio-pesticides curated for local regional soil.' },
                    { title: 'Doorstep Delivery Assurance', desc: 'Essential farming products brought directly to village communities, eliminating expensive middleman logistics.' },
                    { title: 'Flexible Getting Started Flow', desc: 'Quick access to Sign In or Sign Up, alongside a convenient "Remind me Later" option to explore the app at any pace.' }
                  ].map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#15803D', flexShrink: 0, marginTop: '2px' }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#0F172A' }}>{feat.title}: </span>
                        <span style={{ fontSize: '0.86rem', color: '#64748B', lineHeight: '1.5' }}>{feat.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', color: '#15803D', fontSize: '0.8rem', fontWeight: '600' }}>
                    <Sprout size={14} />
                    <span>Vernacular Friendly</span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', color: '#475569', fontSize: '0.8rem', fontWeight: '600' }}>
                    <Truck size={14} />
                    <span>Village Doorstep Fulfillment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. EXECUTIVE SUMMARY & RURAL VISION (EXTENDED FULL-BLEED TO RIGHT VIEWPORT) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid #CBD5E1',
          borderBottom: '1px solid #CBD5E1',
          padding: '4.5rem 0 5rem',
          maxWidth: 'min(100%, calc(50vw + 560px))',
          marginRight: 0,
          marginLeft: 'auto',
          borderTopLeftRadius: '28px',
          borderBottomLeftRadius: '28px',
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
          boxShadow: '-8px 12px 32px rgba(0, 0, 0, 0.03)',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            paddingLeft: '1.5rem',
            paddingRight: 'max(1.5rem, calc((100vw - 1120px) / 2 + 1.5rem))'
          }}
        >
          <div style={{ marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              EXECUTIVE OVERVIEW & PROBLEM STATEMENT
            </span>
            <h2 style={{
              fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)",
              fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              display: 'block',
              marginTop: '4px'
            }}>
              Bridging the Rural Economy with Modern Digital Commerce
              <span style={{
                display: 'block',
                height: '4px',
                backgroundColor: '#D97706',
                borderRadius: '2px',
                width: '60px',
                marginTop: '6px'
              }} />
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>

            {/* The Problem Card */}
            <div
              style={{
                backgroundColor: '#FFF7ED',
                border: '1px solid #FFEDD5',
                borderRadius: '20px',
                padding: '1.75rem',
                boxShadow: '0 4px 12px rgba(234, 88, 12, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#FDBA74', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9A3412' }}>
                  <HelpCircle size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#9A3412', margin: 0 }}>The Rural Challenge</h3>
                  <p style={{ fontSize: '0.78rem', color: '#C2410C', margin: 0 }}>Fragmented markets & middleman exploitation</p>
                </div>
              </div>
              <p style={{ fontSize: '0.92rem', color: '#7C2D12', lineHeight: '1.65', marginBottom: '1rem' }}>
                Farmers, rural micro-industries, and Self-Help Groups lack transparent access to fair marketplaces. Geographic isolation forces producers to sell through multiple commission agents, forfeiting up to 40% of their earned margins.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  'Unclear local mandi prices with no live regional price checks',
                  'Hard-to-find genuine seeds and fertilizers leading to poor crop yields',
                  'Families forced to migrate to cities for unstable daily-wage labor'
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: '#9A3412' }}>
                    <span style={{ color: '#EA580C', fontWeight: 'bold' }}>✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The Solution Card */}
            <div
              style={{
                backgroundColor: '#F0FDF4',
                border: '1px solid #DCFCE7',
                borderRadius: '20px',
                padding: '1.75rem',
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#86EFAC', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#14532D' }}>
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#14532D', margin: 0 }}>The GramUnnati Solution</h3>
                  <p style={{ fontSize: '0.78rem', color: '#15803D', margin: 0 }}>Simple connected marketplace for village trade</p>
                </div>
              </div>
              <p style={{ fontSize: '0.92rem', color: '#166534', lineHeight: '1.65', marginBottom: '1rem' }}>
                GramUnnati brings buyers, rural producers, and delivery teams onto one connected digital platform—handling simple online orders, live parcel tracking, and direct next-day bank &amp; UPI settlements.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  'Verified digital shops for farmers, FPOs, and women SHGs',
                  'Central product catalog supporting multiple pack sizes & combo bundles',
                  'Tracked village delivery with direct bank & UPI payouts within 24 hours'
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: '#14532D' }}>
                    <Check size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* The 8 Pillars of GramUnnati (Symmetrical 4x2 Grid with Odoo Top Accent Borders) */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              borderRadius: '22px',
              border: '1px solid #E2E8F0',
              padding: '2.25rem',
              marginBottom: '1rem'
            }}
          >
            <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: '700', color: '#E11D48', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                <Sparkles size={14} color="#D97706" />
                <span>THE 8 PILLARS OF GRAMUNNATI — END-TO-END RURAL COMMERCE</span>
              </div>
              <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#0F172A', lineHeight: '1.6', margin: 0 }}>
                &ldquo;To build a self-reliant, prosperous rural economy where every farming family earns a steady, dignified livelihood right inside their own village.&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {RURAL_PILLARS.map((val, idx) => (
                <div
                  key={idx}
                  className={`bg-white border border-slate-200/90 ${val.topBorder} border-t-2 rounded-2xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
                >
                  <div className="text-sm font-bold text-slate-900 mb-1.5">
                    {val.title}
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed m-0">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. THE 3 CORE STAKEHOLDER TRANSFORMATIONS (TABS & DEEP-DIVE) */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '4.5rem 0 5rem', borderBottom: '1px solid #CBD5E1' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              STAKEHOLDER GOALS &amp; VALUE CREATION
            </span>
            <h2 style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)", fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              Built for Every Role in the Rural Supply Chain
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '680px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Explore how GramUnnati creates higher earnings and reliable market access for farmers, micro-businesses, and women Self-Help Groups.
            </p>
          </motion.div>

          {/* Stakeholder Switcher Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            {[
              { id: 'farmers', label: 'Farmers (Producers & Buyers)', icon: Sprout },
              { id: 'industries', label: 'Rural Micro-Industries', icon: Store },
              { id: 'shg', label: 'Women Self-Help Groups (SHGs)', icon: Users }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isSelected = activeStakeholderTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveStakeholderTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.75rem 1.4rem',
                    borderRadius: '6px',
                    border: isSelected ? '1.5px solid #FC787D' : '1px solid #CBD5E1',
                    backgroundColor: isSelected ? '#FC787D' : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : '#334155',
                    fontSize: '0.88rem',
                    fontWeight: isSelected ? '600' : '500',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 4px 14px rgba(252, 120, 125, 0.2)' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <IconComp size={16} color={isSelected ? '#FFFFFF' : '#64748B'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Stakeholder Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              border: `1.5px solid ${currentStakeholder.borderColor}`,
              padding: '2.5rem',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.04)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '16px',
                  backgroundColor: currentStakeholder.bgColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: currentStakeholder.accentColor,
                  border: `1px solid ${currentStakeholder.borderColor}`
                }}
              >
                <StakeholderIcon size={26} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                  {currentStakeholder.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#64748B', margin: '2px 0 0' }}>
                  {currentStakeholder.tagline}
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem', marginBottom: '2rem' }}>

              {/* Challenges */}
              <div style={{ backgroundColor: '#F8FAFC', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#DC2626', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>Traditional System Pain Points</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {currentStakeholder.challenges.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: '#475569', lineHeight: '1.5' }}>
                      <span style={{ color: '#EF4444', fontWeight: 'bold' }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* GramUnnati Enabled Solutions */}
              <div style={{ backgroundColor: currentStakeholder.bgColor, padding: '1.5rem', borderRadius: '16px', border: `1px solid ${currentStakeholder.borderColor}` }}>
                <div style={{ fontSize: '0.88rem', fontWeight: '700', color: currentStakeholder.accentColor, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} />
                  <span>GramUnnati Enabled Outcomes</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {currentStakeholder.solutions.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: '#1E293B', lineHeight: '1.5' }}>
                      <Check size={16} color={currentStakeholder.accentColor} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Stakeholder Metrics Strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem', borderTop: '1px solid #E2E8F0', paddingTop: '1.5rem' }}>
              {currentStakeholder.metrics.map((m, idx) => (
                <div key={idx} style={{ backgroundColor: '#F8FAFC', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #CBD5E1' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: currentStakeholder.accentColor }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#0F172A', marginTop: '2px' }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748B' }}>
                    {m.sub}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Easy Registration & Account Access Showcase */}
          <div
            style={{
              marginTop: '2.5rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              border: '1.5px solid #CBD5E1',
              padding: '2.5rem 2rem',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Concise Explanation */}
              <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
                <span style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
                  STREAMLINED ACCOUNT ACCESS
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)",
                    fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.025em',
                    lineHeight: '1.25',
                    marginBottom: '1rem'
                  }}
                >
                  Quick OTP Login &amp; Instant Role Onboarding
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                  Getting started on GramUnnati is designed specifically for rural ease. Cultivators register directly with their 10-digit mobile number, agreeing to transparent Terms and Privacy Policies to unlock quick and easy farming solutions.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.5rem' }}>
                  {[
                    { title: 'Standard Mobile Number Login', desc: 'Pre-configured country code (+91) with rapid mobile digit entry without demanding unnecessary personal paperwork upfront.' },
                    { title: 'One-Tap Policy Agreement', desc: 'Integrated Terms & Conditions and Privacy Policy consent checkbox protecting user data and digital platform rights.' },
                    { title: 'Direct OTP Verification', desc: 'Instant "Get OTP" action triggers a one-time passcode for secure, passwordless authentication tailored for rural mobile connectivity.' }
                  ].map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#15803D', flexShrink: 0, marginTop: '2px' }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#0F172A' }}>{feat.title}: </span>
                        <span style={{ fontSize: '0.86rem', color: '#64748B', lineHeight: '1.5' }}>{feat.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', color: '#15803D', fontSize: '0.8rem', fontWeight: '600' }}>
                    <ShieldCheck size={14} />
                    <span>Passwordless OTP Login</span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', color: '#475569', fontSize: '0.8rem', fontWeight: '600' }}>
                    <Users size={14} />
                    <span>Instant Account Creation</span>
                  </div>
                </div>
              </div>

              {/* Smartphone Mockup: OTP Verification & Role Selection UI */}
              <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                <div className="flex flex-col items-center justify-center w-full my-2">
                  <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 mb-2.5 inline-block">
                    OTP &amp; Role Onboarding
                  </span>
                  <div
                    className="w-full max-w-[280px] bg-[#0F172A] rounded-[36px] p-2.5 pb-3 relative mx-auto"
                    style={{
                      boxShadow:
                        '0 20px 45px -10px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08) inset'
                    }}
                  >
                    <div className="w-[76px] h-[14px] bg-[#0F172A] rounded-b-[10px] -mt-2.5 mx-auto mb-1.5 relative z-10" />
                    <div className="rounded-[24px] overflow-hidden bg-white border border-slate-700 p-4 text-left">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-extrabold text-slate-900">GramUnnati</span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          OTP Verified
                        </span>
                      </div>
                      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 mb-3">
                        <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                          Verified Mobile
                        </div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5">+91 98765 43210</div>
                        <div className="flex gap-1.5 mt-2">
                          {['4', '8', '2', '9', '1', '6'].map((d, i) => (
                            <span
                              key={i}
                              className="w-7 h-7 rounded-lg bg-white border border-emerald-300 text-emerald-700 font-extrabold text-xs flex items-center justify-center shadow-2xs"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-[11px] font-bold text-slate-700 mb-2">
                        Select Your Role
                      </div>
                      <div className="space-y-2">
                        {[
                          { title: 'Farmer / Producer', sub: 'List crops & receive direct payouts', active: true },
                          { title: 'Bulk Buyer / Mandi Trader', sub: 'Bid & buy verified lots', active: false },
                          { title: 'FPO / Cooperative Admin', sub: 'Manage member storefronts', active: false }
                        ].map((role, idx) => (
                          <div
                            key={idx}
                            className={`rounded-xl p-2.5 border text-left transition-colors ${role.active
                              ? 'bg-emerald-50/80 border-emerald-400'
                              : 'bg-white border-slate-200'
                              }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900">{role.title}</span>
                              {role.active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{role.sub}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. THE 3-TIER PLATFORM ECOSYSTEM (BUYER APP, SELLER APP, ADMIN DASHBOARD) */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '4.5rem 0 5rem', borderBottom: '1px solid #CBD5E1' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '3.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              END-TO-END MOBILE &amp; WEB SUITE
            </span>
            <h2 style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)", fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              4 Specialized Interfaces, One Connected Platform
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '680px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Purpose-built mobile screens for buyers, SHG &amp; farmer sellers, village delivery teams, and FPO administrators.
            </p>
          </motion.div>

          {/* 1. Buyer Mobile Application Showcase */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              border: '1.5px solid #E2E8F0',
              borderRadius: '24px',
              padding: '2.5rem 2rem',
              marginBottom: '2.5rem',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Smartphone Mockup */}
              <div className="lg:col-span-5 flex justify-center">
                <MobileDeviceMockup
                  imageSrc={getAssetUrl('/gramunnati-buyer-marketplace.png')}
                  alt="GramUnnati Buyer Mobile App - Product Discovery and Marketplace Screen"
                  caption="Buyer Marketplace: Product Discovery, Prices & Cart"
                  badge="Buyer App Interface"
                  badgeColor="#15803D"
                  badgeBg="#DCFCE7"
                />
              </div>

              {/* Description & Features */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#15803D' }}>
                    <Smartphone size={22} />
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#15803D', backgroundColor: '#DCFCE7', padding: '3px 12px', borderRadius: '20px' }}>
                    Buyer Mobile Application
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)",
                    fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.025em',
                    lineHeight: '1.25',
                    marginBottom: '1rem'
                  }}
                >
                  Agricultural Shopping, Instant Search & One-Tap Cart Checkout
                </h3>

                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                  The Buyer Mobile Application offers a smooth, consumer-grade shopping experience designed for farmers, rural families, and bulk institutional buyers. Customers easily search the catalog, view certified product specifications, inspect clear prices, and add items directly to their cart.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.5rem' }}>
                  {[
                    { title: 'Keyword Search & Filtering', desc: 'Fast search bar for agricultural inputs including fertilizers, composts, and seasonal produce.' },
                    { title: 'Transparent Farm Produce Catalog', desc: 'Browse curated product cards (e.g. Goa Mango, Farm Fresh Products) with upfront unit pricing (₹100) and favorite lists.' },
                    { title: 'Instant Add to Cart', desc: 'Direct cart additions enabling fast basket accumulation and consolidated order checkout.' },
                    { title: 'Dedicated Bottom Navigation', desc: 'Intuitive bottom menu providing immediate one-touch switching between Home, Orders, Local Weather/Temp, Cart, and Profile.' }
                  ].map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#15803D', flexShrink: 0, marginTop: '2px' }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#0F172A' }}>{feat.title}: </span>
                        <span style={{ fontSize: '0.86rem', color: '#64748B', lineHeight: '1.5' }}>{feat.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', color: '#15803D', fontSize: '0.8rem', fontWeight: '600' }}>
                    <ShoppingBag size={14} />
                    <span>Instant Cart Checkout</span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', color: '#475569', fontSize: '0.8rem', fontWeight: '600' }}>
                    <Search size={14} />
                    <span>Live Input Search</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Seller Mobile Application Showcase */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              border: '1.5px solid #E2E8F0',
              borderRadius: '24px',
              padding: '2.5rem 2rem',
              marginBottom: '2.5rem',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Description & Features */}
              <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284C7' }}>
                    <Store size={22} />
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#0284C7', backgroundColor: '#E0F2FE', padding: '3px 12px', borderRadius: '20px' }}>
                    Merchant App Interface
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)",
                    fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.025em',
                    lineHeight: '1.25',
                    marginBottom: '1rem'
                  }}
                >
                  Revenue Analytics, Store Overview & Merchant Operations
                </h3>

                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                  The Seller Mobile Application equips village producers, farmer cooperatives, and rural agro-dealers with complete control over their commercial storefront. Merchants review real-time revenue stats, track store catalog status, and fulfill incoming orders with ease.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.5rem' }}>
                  {[
                    { title: 'Live Revenue Analytics', desc: 'Real-time Total Revenue review (with flexible period filters like "Today", Weekly, or All-Time) and visual daily trend tracking.' },
                    { title: 'Store Overview & Catalog Health', desc: 'Instant breakdown of Total Active Products vs. Total Inactive Products with direct "View All Products" inventory management.' },
                    { title: 'Centralized Business Navigation', desc: 'Dedicated bottom bar tabs for rapid access to Home, Products, Orders, Payments, and Merchant Profile.' },
                    { title: 'Order Fulfillment & Payouts', desc: 'Track incoming buyer orders, update packaging status, and monitor digital payment settlements directly to linked bank accounts.' }
                  ].map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284C7', flexShrink: 0, marginTop: '2px' }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#0F172A' }}>{feat.title}: </span>
                        <span style={{ fontSize: '0.86rem', color: '#64748B', lineHeight: '1.5' }}>{feat.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F0F9FF', border: '1px solid #BAE6FD', color: '#0284C7', fontSize: '0.8rem', fontWeight: '600' }}>
                    <BarChart3 size={14} />
                    <span>Live Revenue &amp; Sales Tracking</span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.4rem 0.9rem', borderRadius: '9999px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', color: '#475569', fontSize: '0.8rem', fontWeight: '600' }}>
                    <CreditCard size={14} />
                    <span>Direct Bank Settlements</span>
                  </div>
                </div>
              </div>

              {/* Smartphone Mockup */}
              <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                <MobileDeviceMockup
                  imageSrc={getAssetUrl('/gramunnati-seller-dashboard.png')}
                  alt="GramUnnati Seller Mobile App - Revenue and Store Overview Dashboard Screen"
                  caption="Seller Dashboard: Revenue Analytics & Store Overview"
                  badge="Seller App Interface"
                  badgeColor="#0284C7"
                  badgeBg="#E0F2FE"
                />
              </div>
            </div>
          </div>

          {/* 3. Central Admin Dashboard */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              border: '1.5px solid #E2E8F0',
              borderRadius: '22px',
              padding: '2.25rem 2rem',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)'
            }}
            className="hover:border-red-300 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '14px', backgroundColor: '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9333EA' }}>
                    <LayoutDashboard size={24} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#9333EA', backgroundColor: '#F3E8FF', padding: '3px 10px', borderRadius: '20px' }}>
                      Super Admin Portal
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0F172A', margin: '4px 0 0' }}>
                      Central Admin Dashboard
                    </h3>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
                  Unified cloud control center enabling enterprise administrators to govern users, verify seller compliance, oversee dispute resolution, and broadcast targeted push campaigns.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '10px' }}>
                  {[
                    'Seller KYC verification & storefront approvals',
                    'Central product catalog & combo pack manager',
                    'Local-area crop advisories & seasonal banners',
                    'Instant mobile app & WhatsApp order alerts',
                    'Order issue tracking & 24-hour refund approvals'
                  ].map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#334155', backgroundColor: '#FFFFFF', padding: '10px 14px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                      <Check size={14} color="#9333EA" style={{ flexShrink: 0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. THE 9 CORE AGRICULTURAL MARKETPLACE MODULES (3x3 ODOO-ACCENTED GRID) */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16" style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #CBD5E1' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.38 }}
            style={{ textAlign: 'center', marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              EVERYDAY RURAL COMMERCE FEATURES
            </span>
            <h2 style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)", fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              The 9 Core Agricultural Marketplace Modules
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '680px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Built for fast, dependable rural selling and buying—working smoothly even over low-speed village mobile connections.
            </p>
          </motion.div>

          {/* 9 Modules Balanced 3x3 Grid with Odoo-Inspired Top Accents */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_MODULES.map((mod) => {
              const IconComp = mod.icon;
              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35 }}
                  className={`bg-white border border-slate-200 ${mod.topBorder} border-t-2 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${mod.iconBg}`}>
                        <IconComp className="w-5 h-5" strokeWidth={2.2} />
                      </div>
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${mod.badgeBg}`}>
                        {mod.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 border-t border-slate-100 pt-3.5">
                    {mod.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                        <span className="text-emerald-600 font-bold mt-0.5">•</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. BEFORE VS AFTER COMPARISON MATRIX (CENTERED GRAMUNNATI ADVANTAGE BADGES) */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '4.5rem 0 5rem', borderBottom: '1px solid #CBD5E1' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              TRANSFORMATION BENCHMARKS
            </span>
            <h2 style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)", fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              Traditional Mandi Chains vs. GramUnnati Digital Platform
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '680px', margin: '0.5rem auto 0', lineHeight: '1.6' }}>
              Measurable income and speed gains delivered when villages trade directly on a digital platform.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.38 }}
            className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider">
                    <th className="py-4 px-5 text-left">Dimension</th>
                    <th className="py-4 px-5 text-left text-rose-200">Traditional Middleman Chains</th>
                    <th className="py-4 px-5 text-left text-emerald-200">GramUnnati Digital Platform</th>
                    <th className="py-4 px-5 text-center text-sky-200">GramUnnati Advantage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {[
                    { dim: 'Price Discovery', old: 'Dictated by local commission agents & middlemen', neu: 'Open daily rates based on real regional demand', imp: '+35% Higher Earnings' },
                    { dim: 'Market Reach', old: 'Restricted to nearby 10-15 km weekly village fairs', neu: 'Sell directly to town & city retail and bulk buyers', imp: '10x Market Reach' },
                    { dim: 'Farm Inputs & Seeds', old: 'Unverified seeds & high local retail markups', neu: 'Genuine brand seeds & fertilizers with lab reports', imp: '18% Input Savings' },
                    { dim: 'Payment Cycle', old: 'Delayed 30-60 days with frequent unpaid dues', neu: 'Direct bank & UPI payout within 24 hrs of delivery', imp: '< 24 Hr Payouts' },
                    { dim: 'Women SHG Trade', old: 'Small irregular local sales with zero branding', neu: 'Dedicated verified SHG shops for foods & crafts', imp: '15,000+ SHGs Active' },
                    { dim: 'Issue Resolution', old: 'No formal help for spoiled or damaged parcels', neu: 'Photo-based support tickets resolved in 24 hours', imp: '99.4% Resolved' }
                  ].map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? 'bg-white hover:bg-slate-50/70 transition-colors' : 'bg-slate-50/60 hover:bg-slate-100/50 transition-colors'}
                    >
                      <td className="py-4 px-5 font-bold text-slate-900 text-left">{row.dim}</td>
                      <td className="py-4 px-5 text-rose-800 text-left">✕ {row.old}</td>
                      <td className="py-4 px-5 text-emerald-800 font-semibold text-left">✓ {row.neu}</td>
                      <td className="py-4 px-5 text-center">
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-rose-50 text-[#E11D48] font-bold text-xs border border-rose-200/80 whitespace-nowrap">
                          {row.imp}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. CONNECTED ECOSYSTEM APPLICATIONS */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '4rem 0 4.5rem', borderBottom: '1px solid #CBD5E1' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '2.5rem' }}
          >
            <span style={{ fontSize: '0.78rem', color: '#E11D48', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              INTEGRATED PLATFORM ARCHITECTURE
            </span>
            <h2 style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', sans-serif)", fontSize: 'clamp(1.35rem, 2.64vw, 1.98rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', marginTop: '4px' }}>
              Directly Connected to Your ERP Ecosystem
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONNECTED_APPS.map((app, idx) => (
              <div
                key={idx}
                onClick={() => handleAppClick(app.id)}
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
                    color: '#C2410C',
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

        </div>
      </section>

    </div>
  );
}
