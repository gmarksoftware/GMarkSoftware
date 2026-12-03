import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  Wallet,
  RefreshCw,
  Zap,
  Activity,
  Users,
  UserCheck,
  MapPin,
  Check,
  ArrowRight,
  Database,
  ChevronDown,
  Sparkles,
  PackageCheck,
  Package,
  KeyRound,
  FileText,
  FileCheck,
  Building,
  Building2,
  Warehouse,
  Landmark,
  GitBranch,
  Percent,
  Receipt,
  ReceiptIndianRupee,
  ShoppingCart,
  Truck,
  TrendingUp,
  FileSpreadsheet,
  CheckCheck,
  Scale,
  BarChart3,
  FolderTree,
  LayoutDashboard,
  ServerCog
} from 'lucide-react';
import { APPLICATIONS } from '../ApplicationsGridSection';
import { getAssetUrl } from '@/utils/asset';

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const TACTILE_SHADOW =
  'border shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]';

export default function ErpAppDetailPage({ app, onBack, onOpenExpertModal, onSelectApp }) {
  const prefersReduced = useReducedMotion();
  const [activeStepSales, setActiveStepSales] = useState(0);
  const [activeStepProcure, setActiveStepProcure] = useState(0);

  const metricPills = [
    {
      benefit: 'Instant Live Sync',
      metric: 'Real-Time',
      label: 'Fast Cloud Performance',
      sub: 'Instant search & live ledger updates',
      icon: Activity,
      iconTone: 'bg-gradient-to-b from-indigo-50 to-indigo-100/70 text-indigo-700 border border-indigo-200/80'
    },
    {
      benefit: '100% Filing Accuracy',
      metric: '100%',
      label: 'GST & Tax Ready',
      sub: 'Automated CGST, SGST & IGST calculation',
      icon: CheckCircle2,
      iconTone: 'bg-gradient-to-b from-emerald-50 to-emerald-100/70 text-emerald-700 border border-emerald-200/80'
    },
    {
      benefit: 'Zero Training Delay',
      metric: 'Multi-Branch',
      label: 'Branch & 3-Language UI',
      sub: 'English, Marathi & Hindi operations',
      icon: GitBranch,
      iconTone: 'bg-gradient-to-b from-amber-50 to-amber-100/70 text-amber-700 border border-amber-200/80'
    },
    {
      benefit: 'Tamper-Proof Control',
      metric: 'Zero Leaks',
      label: 'Role-Based Security',
      sub: 'Staff permissions & OTP login protection',
      icon: ShieldCheck,
      iconTone: 'bg-gradient-to-b from-rose-50 to-rose-100/70 text-[#E11D48] border border-rose-200/80'
    }
  ];

  const heroFlowSteps = [
    {
      step: '01',
      title: 'Master Setup',
      sub: 'Accounts & Taxes',
      icon: FileCheck,
      badgeCls: 'bg-blue-50 text-[#2563EB] border-blue-200/80',
      cardCls: 'bg-blue-50/30 border-blue-200/70 hover:border-blue-300',
      pillBg: 'bg-blue-100 text-blue-700'
    },
    {
      step: '02',
      title: 'Order Booking',
      sub: 'Sales & Purchase Orders',
      icon: ShoppingCart,
      badgeCls: 'bg-amber-50 text-[#D97706] border-amber-200/80',
      cardCls: 'bg-amber-50/30 border-amber-200/70 hover:border-amber-300',
      pillBg: 'bg-amber-100 text-amber-700'
    },
    {
      step: '03',
      title: 'Warehouse Dispatch',
      sub: 'Delivery & Stock Entry',
      icon: Warehouse,
      badgeCls: 'bg-emerald-50 text-[#059669] border-emerald-200/80',
      cardCls: 'bg-emerald-50/30 border-emerald-200/70 hover:border-emerald-300',
      pillBg: 'bg-emerald-100 text-emerald-700'
    },
    {
      step: '04',
      title: 'Tax Invoice',
      sub: 'Auto CGST / SGST / IGST',
      icon: ReceiptIndianRupee,
      badgeCls: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
      cardCls: 'bg-indigo-50/30 border-indigo-200/70 hover:border-indigo-300',
      pillBg: 'bg-indigo-100 text-indigo-700'
    },
    {
      step: '05',
      title: 'Settlement',
      sub: 'Receipts & Payments',
      icon: Landmark,
      badgeCls: 'bg-rose-50 text-[#E11D48] border-rose-200/80',
      cardCls: 'bg-rose-50/40 border-rose-200/70 hover:border-rose-300',
      pillBg: 'bg-rose-100 text-rose-700'
    }
  ];

  const salesSteps = [
    {
      num: '1',
      title: 'Customer Account & Credit Master Setup',
      tag: 'Account Master',
      desc: 'Create and verify customer profile with state code, GSTIN, billing/shipping addresses, and credit terms in Account Master.',
      desc2: 'Master record populates customer search indexes and establishes state identification for automated GST calculation.',
      status: 'ACCOUNT_MASTER_ACTIVE',
      icon: Building2
    },
    {
      num: '2',
      title: 'Sales Order (SO) Creation & Price Lock',
      tag: 'Demand Booking',
      desc: 'Record buyer requirements including product SKUs, ordered quantities, unit rates, item-level discounts, and delivery deadlines.',
      desc2: 'System reserves stock allocation, locks contract prices, and triggers internal dispatch work-order queues.',
      status: 'SALES_ORDER_CONFIRMED',
      icon: ShoppingCart
    },
    {
      num: '3',
      title: 'Sales Delivery Challan & Dispatch',
      tag: 'Fulfillment & Logistics',
      desc: 'Generate delivery challan linked directly to the approved Sales Order, verifying dispatch lot quantities and package numbers.',
      desc2: 'Deducts live inventory from warehouse bins and generates transport proof documentation for carrier handover.',
      status: 'CHALLAN_DISPATCHED',
      icon: Truck
    },
    {
      num: '4',
      title: 'Sales Invoice (SI) & Auto-GST Calculation',
      tag: 'Billing Engine',
      desc: 'Convert dispatched challan into a compliant Sales Invoice. Engine splits taxes into CGST+SGST (intra-state) or IGST (inter-state).',
      desc2: 'Locks immutable financial values, posts receivable debits, and generates print-ready tax invoices with HSN summaries.',
      status: 'SALES_INVOICE_POSTED',
      icon: Receipt
    },
    {
      num: '5',
      title: 'Customer Receipt & Bill-by-Bill Settlement',
      tag: 'Accounts Receivable',
      desc: 'Record customer payment via Bank Transfer, Cash, or Cheque with receipt voucher generation.',
      desc2: 'Settlement engine reconciles payment against outstanding invoice bills and posts credit to customer ledger.',
      status: 'RECEIPT_SETTLED',
      icon: Wallet
    }
  ];

  const procurementSteps = [
    {
      num: '1',
      title: 'Supplier Onboarding & HSN Mapping',
      tag: 'Vendor Master',
      desc: 'Onboard vendor with PAN, MSME certification, GSTIN, payment terms, and mapped supply categories in Master records.',
      desc2: 'Associates vendor state with tax calculation rules and binds valid banking details for automated payout verification.',
      status: 'SUPPLIER_MASTER_LINKED',
      icon: Building2
    },
    {
      num: '2',
      title: 'Purchase Order (PO) Generation & Authorization',
      tag: 'Procurement Order',
      desc: 'Draft formal Purchase Order specifying raw material / product quantities, agreed purchase rates, and delivery schedules.',
      desc2: 'Supports multi-tier managerial approval and structured Excel bulk import for large procurement schedules.',
      status: 'PURCHASE_ORDER_ISSUED',
      icon: FileText
    },
    {
      num: '3',
      title: 'Goods Receipt Note (GRN) Ingest & Quality QC',
      tag: 'Gate Inward & Inspection',
      desc: 'Warehouse gate officer records physical material inward against PO line-items with gross/tare weights and QC inspection.',
      desc2: 'Tracks partial receipts with remaining quantity balances (e.g. PO: 10 units, GRN: 5 units, Remaining: 5 units).',
      status: 'GRN_VERIFIED_QTY',
      icon: PackageCheck
    },
    {
      num: '4',
      title: 'Purchase Invoice (PI) & Landed Cost Entry',
      tag: 'Accounts Payable',
      desc: 'Record vendor tax invoice against accepted GRN items, capturing input tax credit (ITC) eligibility and freight expenses.',
      desc2: 'Matches PO rates against vendor bill with tolerance verification and posts liability credit to supplier ledger.',
      status: 'PURCHASE_INVOICE_LOCKED',
      icon: Receipt
    },
    {
      num: '5',
      title: 'Supplier Payment Voucher & Account Clearance',
      tag: 'Disbursement & Ledger',
      desc: 'Execute payment voucher debiting supplier payable account and crediting bank/cash contra account.',
      desc2: 'Clears vendor aging liabilities and updates real-time financial balance sheets and audit trail reports.',
      status: 'PAYMENT_CLEARED',
      icon: CheckCheck
    }
  ];

  const financeVouchers = [
    {
      title: 'Receipt Voucher',
      badge: 'Cash Inflow',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      iconBg: 'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-[#059669] border-emerald-200/70',
      topBorder: 'border-t-[#059669]',
      icon: Wallet,
      desc: 'Records incoming funds from customers, debtors, or miscellaneous income.',
      flow: 'Debit: Bank/Cash A/c → Credit: Customer Ledger A/c',
      points: ['Bill-by-bill invoice tagging', 'Automatic settlement adjustment', 'Advance payment holding ledger']
    },
    {
      title: 'Payment Voucher',
      badge: 'Cash Outflow',
      badgeColor: 'bg-rose-50 text-[#BE123C] border-rose-200/80',
      iconBg: 'bg-gradient-to-br from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/70',
      topBorder: 'border-t-[#E11D48]',
      icon: ReceiptIndianRupee,
      desc: 'Records disbursements to suppliers, vendors, employee salaries, and operational costs.',
      flow: 'Debit: Supplier/Expense A/c → Credit: Bank/Cash A/c',
      points: ['Vendor invoice due-date matching', 'Tax deduction support', 'Audit-ready transaction records']
    },
    {
      title: 'Journal Voucher',
      badge: 'Book Adjustments',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200/80',
      iconBg: 'bg-gradient-to-br from-amber-50 to-amber-100/80 text-[#D97706] border-amber-200/70',
      topBorder: 'border-t-[#D97706]',
      icon: FileSpreadsheet,
      desc: 'Handles non-cash accounting adjustments, depreciation, provisions, and inter-ledger transfers.',
      flow: 'Debit: Target Ledger A/c → Credit: Source Ledger A/c',
      points: ['Double-entry debit/credit validation', 'Year-end provision entries', 'Cross-department cost allocation']
    },
    {
      title: 'Contra Voucher',
      badge: 'Internal Transfers',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200/80',
      iconBg: 'bg-gradient-to-br from-blue-50 to-blue-100/80 text-[#2563EB] border-blue-200/70',
      topBorder: 'border-t-[#2563EB]',
      icon: RefreshCw,
      desc: 'Records internal monetary movements between company bank accounts and cash registers.',
      flow: 'Debit: Destination Bank/Cash → Credit: Source Bank/Cash',
      points: ['Zero tax impact transactions', 'Bank deposit & withdrawal tracking', 'Petty cash fund replenishment']
    }
  ];

  const masterFoundationCards = [
    {
      title: 'Products & Variants',
      desc: 'Stores SKU catalogs, units, base prices, and reorder alerts.',
      icon: Package,
      badgeCls: 'bg-emerald-50 text-emerald-600 border-emerald-200/70'
    },
    {
      title: 'Customers & Vendors',
      desc: 'Central directory for buyer and supplier GSTINs, contacts, and credit terms.',
      icon: Users,
      badgeCls: 'bg-blue-50 text-blue-600 border-blue-200/70'
    },
    {
      title: 'Tax & GST Rules',
      desc: 'Manages HSN/SAC codes and automatic intra-state or inter-state GST splits.',
      icon: Percent,
      badgeCls: 'bg-amber-50 text-amber-600 border-amber-200/70'
    },
    {
      title: 'Banks & Payment Terms',
      desc: 'Links company bank accounts, cash drawers, and settlement schedules.',
      icon: Building2,
      badgeCls: 'bg-rose-50 text-rose-600 border-rose-200/70'
    }
  ];

  const structureCategories = [
    {
      title: 'Company & Entity Master',
      desc: 'Manages parent companies, GST registrations, financial years, and chart of accounts.',
      icon: Building,
      topBorder: 'border-t-[#E11D48]',
      badgeCls: 'bg-gradient-to-br from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/70'
    },
    {
      title: 'Branch & Pincode Setup',
      desc: 'Tracks regional offices and postal codes to apply CGST/SGST or IGST tax rules automatically.',
      icon: MapPin,
      topBorder: 'border-t-[#D97706]',
      badgeCls: 'bg-gradient-to-br from-amber-50 to-amber-100/80 text-[#D97706] border-amber-200/70'
    },
    {
      title: 'Multi-Warehouse Stock',
      desc: 'Monitors live inventory quantities, low-stock alerts, and transfers across every depot.',
      icon: Warehouse,
      topBorder: 'border-t-[#059669]',
      badgeCls: 'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-[#059669] border-emerald-200/70'
    },
    {
      title: 'Department & Staff Directory',
      desc: 'Assigns employees, sales desks, and warehouse managers to their specific branches.',
      icon: UserCheck,
      topBorder: 'border-t-[#2563EB]',
      badgeCls: 'bg-gradient-to-br from-blue-50 to-blue-100/80 text-[#2563EB] border-blue-200/70'
    },
    {
      title: 'Role & Approval Controls',
      desc: 'Controls who can view, create, approve, or print orders, vouchers, and financial reports.',
      icon: KeyRound,
      topBorder: 'border-t-indigo-600',
      badgeCls: 'bg-gradient-to-br from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/70'
    },
    {
      title: 'Audit & Tax Reports',
      desc: 'Exports clean financial ledgers, HSN summaries, and complete staff edit trails.',
      icon: FileSpreadsheet,
      topBorder: 'border-t-teal-600',
      badgeCls: 'bg-gradient-to-br from-teal-50 to-teal-100/80 text-teal-600 border-teal-200/70'
    }
  ];

  const rolesMatrix = [
    { role: 'Superadmin', desc: 'Highest administrative authority; manages system configurations, tenants, and global audits.', color: '#0F172A', badge: 'Full Control' },
    { role: 'Administrator', desc: 'Oversees daily business operations, master approvals, financial controls, and reports.', color: '#0B3A70', badge: 'Ops Master' },
    { role: 'Seller', desc: 'Focuses on customer sales, quotations, Sales Orders, Challans, and billing invoices.', color: '#059669', badge: 'Sales Desk' },
    { role: 'Buyer', desc: 'Manages supplier relations, procurement contracts, Purchase Orders, and GRN verification.', color: '#D97706', badge: 'Procurement' },
    { role: 'Operator', desc: 'Executes rapid routine data entry, gate pass records, and daily voucher entries.', color: '#64748B', badge: 'Data Entry' }
  ];

  const techStack = [
    {
      category: 'React Frontend',
      summary: 'Fast, responsive screens built for both office desktops and mobile browsers.',
      items: ['React + Vite SPA', 'Instant search & filters', 'Tailwind UI design system'],
      icon: LayoutDashboard,
      topBorder: 'border-t-[#E11D48]',
      badgeCls: 'bg-gradient-to-br from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/70'
    },
    {
      category: 'Node.js & NestJS API',
      summary: 'Reliable business logic server handling orders, taxes, and background jobs.',
      items: ['TypeScript strict validation', 'OpenAPI REST endpoints', 'Token-secured API guards'],
      icon: ServerCog,
      topBorder: 'border-t-[#D97706]',
      badgeCls: 'bg-gradient-to-br from-amber-50 to-amber-100/80 text-[#D97706] border-amber-200/70'
    },
    {
      category: 'PostgreSQL Database',
      summary: 'Bank-grade transactional database keeping ledgers balanced down to the last paise.',
      items: ['ACID transaction safety', 'Multi-branch isolation', 'Fast indexed lookups'],
      icon: Database,
      topBorder: 'border-t-[#059669]',
      badgeCls: 'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-[#059669] border-emerald-200/70'
    },
    {
      category: 'Cloud & Backup Security',
      summary: 'Automated daily backups, multi-language support, and encrypted file storage.',
      items: ['English, Marathi & Hindi UI', 'Automated cloud backups', 'SMS & WhatsApp receipts'],
      icon: ShieldCheck,
      topBorder: 'border-t-[#2563EB]',
      badgeCls: 'bg-gradient-to-br from-blue-50 to-blue-100/80 text-[#2563EB] border-blue-200/70'
    }
  ];

  const connectedApps = [
    {
      id: 'g-nova-iot',
      name: 'G-Nova IoT',
      tag: 'G-Nova Telemetry & 4M ERP',
      image: getAssetUrl('/g-nova-clean.png'),
      badge: 'Hardware IoT'
    },
    {
      id: 'g-track',
      name: 'G Track',
      tag: 'Field Force & GPS Telemetry',
      image: getAssetUrl('/G Track logo.png'),
      badge: 'Live Fleet'
    },
    {
      id: 'gram-unnati',
      name: 'GramUnnati',
      tag: 'Agri-Commerce Platform',
      image: getAssetUrl('/gramunnati-clean.png'),
      badge: 'Agritech'
    },
    {
      id: 'task-management',
      name: 'SynkroBoard',
      tag: 'Task Management & Collaboration',
      image: getAssetUrl('/SynkroBoard.png'),
      badge: 'Productivity'
    }
  ];

  return (
    <div className="w-full bg-[#FCFCFD] text-[#0F172A] font-['Plus_Jakarta_Sans',sans-serif] overflow-x-clip selection:bg-rose-100 selection:text-[#E11D48]">

      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative pt-8 sm:pt-10 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-white via-[#FCFCFD] to-slate-50/70 border-b border-slate-200/70">

        {/* Lightweight GPU Radial Ambient Glow */}
        <div
          className="absolute inset-0 pointer-events-none -z-10"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(225, 29, 72, 0.05) 0%, transparent 70%), radial-gradient(circle 360px at 88% 15%, rgba(16, 185, 129, 0.04) 0%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10 pt-1">

          {/* High-Impact Headline with Curved Underline */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="relative inline-block mb-5"
          >
            <h1
              className="text-[#0F172A] tracking-tight text-3xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.12]"
              style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
            >
              <span>Enterprise Resource </span>
              <br className="hidden sm:inline" />
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 font-extrabold text-[#E11D48]">
                  Planning
                </span>
                <svg
                  className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4 overflow-visible pointer-events-none z-0"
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
              <span className="text-[#0F172A]"> &amp; Operations</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
            className="text-[#475569] text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto mb-6 font-normal text-balance"
          >
            Unified business operations software for agricultural trading, factory production, and procurement. Connect customers, suppliers, warehouse stock, GST billing, and financial ledgers in one live system.
          </motion.p>

          {/* Single Primary Hero CTA */}
          <div className="flex justify-center mb-8">
            <button
              type="button"
              onClick={onOpenExpertModal}
              className="group inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Request Live Demo</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 4 Key Business Benefits Strip (Directly Below Hero CTA) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.14, ease: SMOOTH_EASE }}
            className="max-w-5xl mx-auto mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
          >
            {metricPills.map((pill, idx) => {
              const IconC = pill.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white border border-slate-200/90 hover:border-slate-300 rounded-2xl p-4 h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-200 text-left"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className={`w-10 h-10 rounded-xl ${pill.iconTone} shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center justify-center shrink-0`}>
                      <IconC className="w-5 h-5" strokeWidth={2.1} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50/90 text-[#E11D48] border border-rose-200/70 whitespace-nowrap">
                      {pill.benefit}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#E11D48] transition-colors leading-tight">
                      {pill.label}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {pill.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* END-TO-END ORDER-TO-CASH & INVENTORY FLOW CARD */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.22, ease: SMOOTH_EASE }}
            className="w-full max-w-5xl mx-auto bg-white border border-slate-200/90 rounded-2xl p-6 md:p-8 shadow-sm text-left"
          >
            <div className="pb-4 mb-5 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                End-to-End Order-to-Cash &amp; Inventory Flow
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 font-normal">
                Connected workflow from customer orders and warehouse dispatch to automated GST billing and settlement
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
              {heroFlowSteps.map((s, idx) => {
                const StepIcon = s.icon;
                const stepTone =
                  idx === 0
                    ? 'bg-gradient-to-b from-indigo-50 to-indigo-100/70 text-indigo-700 border border-indigo-200/80'
                    : idx === 1 || idx === 2
                      ? 'bg-gradient-to-b from-amber-50 to-amber-100/70 text-amber-700 border border-amber-200/80'
                      : 'bg-gradient-to-b from-emerald-50 to-emerald-100/70 text-emerald-700 border border-emerald-200/80';
                return (
                  <div
                    key={idx}
                    className="group h-full flex flex-col justify-between bg-white border border-slate-200/90 hover:border-slate-300 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl ${stepTone} shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center justify-center shrink-0`}>
                        <StepIcon className="w-5 h-5" strokeWidth={2.1} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50/90 text-[#E11D48] border border-rose-200/70">
                        STEP {s.step}
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A] group-hover:text-[#E11D48] transition-colors text-xs sm:text-[13px] leading-snug">
                        {s.title}
                      </div>
                      <div className="text-[11px] text-slate-600 font-medium mt-1 leading-snug">
                        {s.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PHASE 1: SALES & DISTRIBUTION CYCLE */}
      {/* ========================================================================= */}
      <section id="sales-flow-section" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">

            {/* LEFT COLUMN */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, ease: SMOOTH_EASE }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-blue-800 text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                <Sparkles size={14} className="text-[#2563EB]" />
                <span>SALES &amp; BILLING CYCLE</span>
              </div>

              <h2
                className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl font-extrabold leading-tight mb-4"
                style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
              >
                Customer Orders, <br className="hidden sm:inline" />
                <span className="text-[#E11D48]">Challans &amp; Invoices</span>
              </h2>

              <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                Guide every customer order from booking and warehouse dispatch to GST invoicing and final payment collection—all linked automatically.
              </p>

              <div className="space-y-3 mb-6 md:mb-8">
                {[
                  'Creates Customer master & sets credit/payment terms',
                  'Books Sales Order (SO) with pricing & item discounts',
                  'Dispatches goods via Delivery Challan & updates stock',
                  'Auto-generates GST Tax Invoice & posts ledger debits',
                  'Records customer payments & updates pending balances'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#0F172A] leading-snug">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.5} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">End-to-End Traceability</div>
                  <div className="text-[11px] text-[#475569]">Every invoice references order origin &amp; challan IDs</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-[#0F172A] border border-slate-200 shadow-2xs">
                  5-Step Pipeline
                </span>
              </div>
            </motion.div>

            {/* RIGHT COLUMN */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
              className="lg:col-span-7"
            >
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl ring-1 ring-slate-900/5 p-5 sm:p-7 relative">

                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                      Sales Execution Flow
                    </span>
                  </div>
                  <span className="text-[11px] text-[#475569]">Click steps to inspect details</span>
                </div>

                <div className="space-y-3 relative">
                  {salesSteps.map((step, index) => {
                    const isActive = activeStepSales === index;

                    return (
                      <div
                        key={step.num}
                        onClick={() => setActiveStepSales(prev => prev === index ? -1 : index)}
                        className={`group rounded-2xl p-4 sm:p-4.5 border transition-all duration-200 cursor-pointer ${isActive
                          ? 'bg-slate-50/80 border-slate-300 ring-2 ring-slate-900/5 shadow-sm'
                          : 'bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/40 hover:shadow-xs'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${isActive ? 'bg-[#0F172A] text-white' : 'bg-slate-100 text-slate-700'
                              }`}>
                              {step.num}
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569] block">
                                {step.tag}
                              </span>
                              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] truncate group-hover:translate-x-1 transition-transform">
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-500 shrink-0 transition-transform duration-200 ${isActive ? 'rotate-180 text-[#0F172A]' : ''
                            }`}>
                            <ChevronDown size={14} />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3.5 mt-3 border-t border-slate-200/80 space-y-2 text-xs">
                                <p className="text-[#0F172A] leading-relaxed font-medium">
                                  {step.desc}
                                </p>
                                <p className="text-[#475569] leading-relaxed">
                                  {step.desc2}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. PHASE 2: PROCUREMENT, GRN & WAREHOUSE INVENTORY */}
      {/* ========================================================================= */}
      <section id="purchase-flow-section" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">

            {/* LEFT COLUMN */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, ease: SMOOTH_EASE }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl ring-1 ring-slate-900/5 p-5 sm:p-7 relative">

                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                      Procurement &amp; Warehouse Inventory Flow
                    </span>
                  </div>
                  <span className="text-[11px] text-[#475569]">Click steps to inspect details</span>
                </div>

                <div className="space-y-3 relative">
                  {procurementSteps.map((step, index) => {
                    const isActive = activeStepProcure === index;

                    return (
                      <div
                        key={step.num}
                        onClick={() => setActiveStepProcure(prev => prev === index ? -1 : index)}
                        className={`group rounded-2xl p-4 sm:p-4.5 border transition-all duration-200 cursor-pointer ${isActive
                          ? 'bg-slate-50/80 border-slate-300 ring-2 ring-slate-900/5 shadow-sm'
                          : 'bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/40 hover:shadow-xs'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${isActive ? 'bg-[#0F172A] text-white' : 'bg-slate-100 text-slate-700'
                              }`}>
                              {step.num}
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569] block">
                                {step.tag}
                              </span>
                              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] truncate group-hover:translate-x-1 transition-transform">
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-500 shrink-0 transition-transform duration-200 ${isActive ? 'rotate-180 text-[#0F172A]' : ''
                            }`}>
                            <ChevronDown size={14} />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3.5 mt-3 border-t border-slate-200/80 space-y-2 text-xs">
                                <p className="text-[#0F172A] leading-relaxed font-medium">
                                  {step.desc}
                                </p>
                                <p className="text-[#475569] leading-relaxed">
                                  {step.desc2}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

              </div>
            </motion.div>

            {/* RIGHT COLUMN */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
              className="lg:col-span-5 flex flex-col justify-center order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                <Sparkles size={14} className="text-[#D97706]" />
                <span>PROCUREMENT &amp; WAREHOUSE INVENTORY</span>
              </div>

              <h2
                className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl font-extrabold leading-tight mb-4"
                style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
              >
                Purchase Orders, <br className="hidden sm:inline" />
                <span className="text-[#E11D48]">GRNs &amp; Inward Stock</span>
              </h2>

              <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                Control vendor contracts, issue bulk Purchase Orders, inspect incoming material with GRN weight checks, and clear supplier bills cleanly.
              </p>

              <div className="space-y-3 mb-6 md:mb-8">
                {[
                  'Onboards verified suppliers & associates HSN/SAC codes',
                  'Issues official Purchase Orders with pricing and bulk Excel import',
                  'Generates Goods Receipt Notes (GRN) with strict quantity tracking',
                  'Verifies vendor Purchase Invoices against inward GRN logs',
                  'Executes disbursement payment vouchers & updates ledger credits'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#0F172A] leading-snug">
                    <div className="w-5 h-5 rounded-full bg-amber-50 text-[#D97706] border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.5} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Multi-Tier Approval Matrix</div>
                  <div className="text-[11px] text-[#475569]">Supports managerial sign-offs before PO lock</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-[#0F172A] border border-slate-200">
                  QC &amp; Gate Pass
                </span>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FINANCIAL CORE & TAX ENGINE */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-2">
              FINANCIAL CORE &amp; TAX ENGINE
            </span>
            <h2
              className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight mb-4"
              style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
            >
              Double-Entry Accounting &amp; Automated GST Engine
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Every voucher balances debits and credits automatically—applying intra-state CGST/SGST or inter-state IGST tax rules without manual work.
            </p>
          </div>

          {/* 4 Voucher Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 md:mb-10">
            {financeVouchers.map((v, idx) => {
              const IconV = v.icon;
              return (
                <motion.div
                  key={idx}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: SMOOTH_EASE }}
                  className={`rounded-3xl bg-white border border-slate-200/90 border-t-2 ${v.topBorder} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TACTILE_SHADOW} ${v.iconBg}`}>
                        <IconV size={19} strokeWidth={2.2} />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${v.badgeColor}`}>
                        {v.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#0F172A] mb-2">
                      {v.title}
                    </h3>

                    <p className="text-xs text-[#475569] leading-relaxed mb-4">
                      {v.desc}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] font-mono text-[#0F172A] font-bold mb-4 leading-snug">
                      {v.flow}
                    </div>

                    <div className="space-y-1.5">
                      {v.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-center gap-2 text-xs text-[#475569]">
                          <Check size={13} className="text-[#059669] shrink-0" strokeWidth={2.5} />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* State-Based GST Computation Comparison */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/90 shadow-lg p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-3 shadow-2xs">
                  <Scale size={14} />
                  <span>STATE-BASED GST COMPUTATION</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] leading-tight mb-3">
                  Automated Intra-State vs Inter-State Tax Rules
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  G Mark ERP inspects company registration state vs buyer/supplier state automatically to apply compliant tax schedules with zero manual calculation mistakes.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 border-t-2 border-t-[#2563EB] shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#2563EB]">Intra-State Transaction</span>
                    <span className="text-[10px] font-bold bg-blue-50 text-[#2563EB] border border-blue-200 px-2 py-0.5 rounded-full">
                      CGST + SGST
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed mb-2">
                    GST is split equally: e.g. 18% tax = <strong className="text-[#0F172A]">CGST 9%</strong> (Central) + <strong className="text-[#0F172A]">SGST 9%</strong> (State).
                  </p>
                  <div className="text-[11px] text-slate-500 font-medium">Applied when Buyer &amp; Seller in same state</div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 border-t-2 border-t-[#059669] shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#059669]">Inter-State Transaction</span>
                    <span className="text-[10px] font-bold bg-emerald-50 text-[#059669] border border-emerald-200 px-2 py-0.5 rounded-full">
                      IGST
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed mb-2">
                    Full statutory tax applies as integrated tax: e.g. 18% tax = <strong className="text-[#0F172A]">IGST 18%</strong>.
                  </p>
                  <div className="text-[11px] text-slate-500 font-medium">Applied when crossing state boundaries</div>
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FINANCIAL REPORTING — PROFIT & LOSS REPORT */}
      {/* ========================================================================= */}
      <section id="profit-loss-section" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, ease: SMOOTH_EASE }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/70 text-[#E11D48] text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                <BarChart3 size={15} className="text-[#E11D48]" />
                <span>FINANCIAL REPORTING</span>
              </div>

              <h2
                className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl font-extrabold leading-tight mb-4"
                style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
              >
                Profit &amp; Loss Report
              </h2>

              <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                The Profit &amp; Loss Report shows your company&apos;s live financial performance for any selected date range—breaking down revenue, expenditure, gross profit, and net profit clearly.
              </p>

              <div className="space-y-3">
                {[
                  'View total revenue, total expenditure, gross profit, and net profit.',
                  'Review detailed income and expenditure entries, including Sales, Purchase, Direct Expenses, and Closing Stock.',
                  'Select a financial year or customize the date range.',
                  'Use Expand All to view detailed account group information.',
                  'Export reports for accounting, financial review, and business analysis.'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#0F172A] leading-snug">
                    <div className="w-5 h-5 rounded-full bg-rose-50 text-[#E11D48] border border-rose-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.5} />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
              className="lg:col-span-7"
            >
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl ring-1 ring-slate-900/5 overflow-hidden transition-all duration-200">

                <div className="bg-slate-50/90 border-b border-slate-100 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200/80 text-[11px] text-slate-500 font-mono">
                    <span>app.gmarkerp.com/reports/profit-loss</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#059669] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Live System</span>
                  </div>
                </div>

                <div className="p-2 sm:p-3 bg-slate-50/50">
                  <img
                    src={getAssetUrl('/Screenshot 2026-10-13 105644.png')}
                    alt="G Mark ERP Profit & Loss Report"
                    className="w-full h-auto rounded-xl border border-slate-200/80 shadow-xs"
                    loading="lazy"
                  />
                </div>

                <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                    <TrendingUp size={14} className="text-[#2563EB]" />
                    <span>Financial Reporting &amp; Analysis</span>
                  </span>
                  <span className="text-[11px] text-[#475569]">
                    Trading Account, Income &amp; Expenditure Ledger
                  </span>
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. MASTERS MODULE — YOUR ERP DATA FOUNDATION */}
      {/* ========================================================================= */}
      <section id="masters-module-section" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, ease: SMOOTH_EASE }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl ring-1 ring-slate-900/5 overflow-hidden transition-all duration-200">

                <div className="bg-slate-50/90 border-b border-slate-100 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200/80 text-[11px] text-slate-500 font-mono">
                    <span>app.gmarkerp.com/masters/group-master</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#059669] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Live System</span>
                  </div>
                </div>

                <div className="p-2 sm:p-3 bg-slate-50/50">
                  <img
                    src={getAssetUrl('/Screenshot 2026-10-13 105712.png')}
                    alt="G Mark ERP Masters Module"
                    className="w-full h-auto rounded-xl border border-slate-200/80 shadow-xs"
                    loading="lazy"
                  />
                </div>

                <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                    <FolderTree size={14} className="text-[#2563EB]" />
                    <span>ERP Master Directory &amp; Data Foundation</span>
                  </span>
                  <span className="text-[11px] text-[#475569]">
                    Centralized Data Governance &amp; Categories
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: 0.08, ease: SMOOTH_EASE }}
              className="lg:col-span-5 flex flex-col justify-center order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[#059669] text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                <Database size={15} className="text-[#059669]" />
                <span>SYSTEM MASTERS</span>
              </div>

              <h2
                className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl font-extrabold leading-tight mb-4"
                style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
              >
                Masters — Your ERP Data Foundation
              </h2>

              <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                Set up your core business records once—products, buyers, suppliers, tax rules, and bank accounts—so daily invoices and orders auto-fill cleanly without re-typing.
              </p>

              {/* 4 Balanced Foundation Sub-Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {masterFoundationCards.map((master, idx) => {
                  const IconComp = master.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:bg-white transition-all duration-200"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${TACTILE_SHADOW} ${master.badgeCls}`}>
                          <IconComp size={17} strokeWidth={2.2} />
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">
                          {master.title}
                        </h4>
                      </div>
                      <p className="text-[11.5px] text-[#475569] leading-snug">
                        {master.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. COMPANY STRUCTURE & STAFF PERMISSIONS */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-2">
              ADMIN &amp; ACCESS CONTROL
            </span>
            <h2
              className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight mb-3"
              style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
            >
              Company Structure &amp; Staff Permissions
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Manage multiple companies, branches, warehouses, and staff role permissions from one central admin panel.
            </p>
          </div>

          {/* 2x2 Balanced Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 md:mb-10">
            {structureCategories.map((m, idx) => {
              const IconC = m.icon;
              return (
                <motion.div
                  key={idx}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                  className={`rounded-3xl p-5 sm:p-6 bg-white border border-slate-200 border-t-2 ${m.topBorder} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TACTILE_SHADOW} ${m.badgeCls}`}>
                      <IconC size={19} strokeWidth={2.2} />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {m.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {m.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* User Roles & Permission Boundaries */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="rounded-3xl bg-white border border-slate-200/90 shadow-lg ring-1 ring-slate-900/5 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200/70 text-[#0F172A] border-slate-300/70 flex items-center justify-center shrink-0 ${TACTILE_SHADOW}`}>
                <Users size={19} strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                  User Roles &amp; Permission Boundaries
                </h3>
                <p className="text-xs text-[#475569]">
                  Clear permission rules so every team member only sees what matches their job
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {rolesMatrix.map((r, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl p-4 bg-slate-50/70 border border-slate-200/90 flex flex-col justify-between hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                  style={{ borderLeftWidth: '4px', borderLeftColor: r.color }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-1.5">
                      <span className="text-xs sm:text-sm font-bold text-[#0F172A]">{r.role}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[#475569]">
                        {r.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. BUILT ON FAST, RELIABLE MODERN TECHNOLOGY */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-2">
              TECHNOLOGY &amp; INFRASTRUCTURE
            </span>
            <h2
              className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight mb-3"
              style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
            >
              Built on Fast, Reliable Modern Technology
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Practical engineering choices that keep your daily screens quick, financial balances accurate, and cloud backups protected.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 md:mb-10">
            {techStack.map((stack, idx) => {
              const IconC = stack.icon;
              return (
                <motion.div
                  key={idx}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: SMOOTH_EASE }}
                  className={`rounded-3xl p-5 sm:p-6 bg-white border border-slate-200/90 border-t-2 ${stack.topBorder} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200`}
                >
                  <div className="flex items-center gap-3 mb-3 pb-3 border-b border-slate-100">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TACTILE_SHADOW} ${stack.badgeCls}`}>
                      <IconC size={19} strokeWidth={2.2} />
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {stack.category}
                    </h3>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed mb-3">
                    {stack.summary}
                  </p>

                  <div className="space-y-1.5">
                    {stack.items.map((item, iIdx) => (
                      <div key={iIdx} className="flex items-center gap-2 text-xs text-[#0F172A] font-medium">
                        <Check size={13} className="text-[#059669] shrink-0" strokeWidth={2.5} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Golden Rule Callout Banner */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-blue-50/80 via-sky-50/60 to-rose-50/40 border border-blue-200/80 shadow-sm flex items-start gap-4 sm:gap-5"
          >
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
              <Zap size={20} strokeWidth={2.2} />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
                How We Keep Every Accounting Flow Reliable
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Every billing update, stock dispatch, and tax change is verified end-to-end across Sales Order → Challan → Invoice → Receipt → Ledger before release.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. CONNECTED ENTERPRISE PLATFORMS */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-2">
              INTEGRATED ECOSYSTEM
            </span>
            <h2
              className="text-[#0F172A] tracking-tight text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight mb-3"
              style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
            >
              Connected Enterprise Platforms
            </h2>
            <p className="text-[#475569] text-xs sm:text-sm">
              Works directly with G-Mark&apos;s factory, fleet, rural marketplace, and team task tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {connectedApps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: SMOOTH_EASE }}
                onClick={() => {
                  if (onSelectApp) {
                    const found = APPLICATIONS.find(a => a.id === item.id) || { id: item.id };
                    onSelectApp(found);
                  } else {
                    window.history.pushState({ page: 'app-detail', appId: item.id }, '', `/app/${item.id}`);
                    window.dispatchEvent(new PopStateEvent('popstate'));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="rounded-3xl p-5 bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer flex items-center gap-4 group"
              >
                <div className="w-14 h-12 flex items-center justify-center shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0F172A] truncate group-hover:text-[#E11D48] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[11px] font-bold text-[#D97706] truncate mt-0.5">
                    {item.tag}
                  </p>
                  <span className="text-[10px] text-[#475569] block truncate mt-0.5">
                    {item.badge}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. BOTTOM CTA BANNER */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white text-center relative overflow-hidden">

        <div className="max-w-4xl mx-auto relative z-10 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/50 rounded-3xl border border-rose-200/80 py-10 md:py-14 px-6 sm:px-12 shadow-xl">

          <div className="flex justify-center mb-4">
            <svg className="w-12 h-8 text-amber-400" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 25 25 L 25 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 15 25 L 5 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 35 25 L 45 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 8 28 L 2 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M 42 28 L 48 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <h2
            className="text-[#0F172A] tracking-tight text-3xl sm:text-5xl font-extrabold leading-tight mb-4"
            style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}
          >
            <span>Run Accounting, Inventory &amp; Billing from </span>
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10 text-[#E11D48]">
                One System
              </span>
              <svg
                className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-2.5 sm:h-3.5 pointer-events-none z-0 overflow-visible"
                viewBox="0 0 260 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M 4,14 Q 130,5 256,12 Q 130,20 6,17"
                  fill="#E11D48"
                  fillOpacity="0.25"
                />
              </svg>
            </span>
          </h2>

          <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Schedule an interactive product walkthrough with our engineering and deployment team to see how G-Mark ERP fits your operations.
          </p>

        </div>
      </section>

    </div>
  );
}
