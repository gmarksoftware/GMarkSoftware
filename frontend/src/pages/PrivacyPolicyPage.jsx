import React from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  UserCheck,
  Activity,
  Monitor,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Ban,
  Share2,
  Clock,
  Mail,
  ArrowRight
} from 'lucide-react';

const COLLECTED_INFO = [
  {
    title: 'Consultation & Demo Inquiries',
    icon: Mail,
    collects: 'Name, work email, organization name, target solution, and project scope.',
    purpose: 'To respond to consultation requests, schedule product demos, and share deployment details.'
  },
  {
    title: 'Platform & Account Credentials',
    icon: UserCheck,
    collects: 'User profile details, role assignments, and authentication logs.',
    purpose: 'To provision workspaces, enforce role-based access, and secure account logins.'
  },
  {
    title: 'Operational & Device Telemetry',
    icon: Activity,
    collects: 'Asset records, work orders, GPS check-ins, and sensor telemetry across BizDrona, SynkroBoard, GramUnnati, and 4M Maintenance CMMS.',
    purpose: 'To power real-time dashboards, preventive maintenance alerts, and field tracking.'
  },
  {
    title: 'Website & Session Diagnostics',
    icon: Monitor,
    collects: 'Browser type, device viewport, and basic error or performance telemetry.',
    purpose: 'To keep our web applications fast, reliable, and compatible across devices.'
  }
];

const HOW_WE_USE = [
  {
    title: 'Deliver Requested Services',
    desc: 'Provision software environments, configure integrations, and fulfill demo or consultation requests.'
  },
  {
    title: 'Operate & Maintain Platforms',
    desc: 'Run core ERP, CMMS, IoT telemetry, and supply-chain workflows with high availability.'
  },
  {
    title: 'Security & Governance',
    desc: 'Monitor system health, prevent unauthorized access, and maintain audit-ready activity logs.'
  },
  {
    title: 'Customer Support & Updates',
    desc: 'Resolve technical tickets, send operational alerts, and share essential platform updates.'
  }
];

const SECURITY_PILLARS = [
  {
    title: 'Encryption & Access Protection',
    icon: Lock,
    desc: 'All web, mobile, and edge traffic uses TLS 1.3 encryption, with AES-256 encryption at rest and strict role-based permissions.'
  },
  {
    title: 'Full Customer Data Ownership',
    icon: ShieldCheck,
    desc: 'Your organization retains 100% ownership and control of all operational, financial, and telemetry data.'
  },
  {
    title: 'No Data Selling',
    icon: Ban,
    desc: 'G Mark Software Private Limited never sells, rents, or trades customer or personal data to third parties.'
  }
];

export default function PrivacyPolicyPage({ onOpenExpertModal }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200/80 pt-10 pb-12 md:pt-14 md:pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-4"
          >
            <span>Privacy </span>
            <span className="text-[#DC2626]">Policy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            <strong className="text-slate-900 font-semibold">G Mark Software Private Limited</strong> is committed to protecting your privacy across our website and enterprise platforms—including <strong className="text-slate-900 font-semibold">BizDrona</strong>, <strong className="text-slate-900 font-semibold">SynkroBoard</strong>, <strong className="text-slate-900 font-semibold">GramUnnati</strong>, and <strong className="text-slate-900 font-semibold">4M Maintenance CMMS</strong>.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-8">
        {/* 1. Information We Collect (4-Card Grid) */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 text-[#DC2626] flex items-center justify-center shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
              1. Information We Collect
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COLLECTED_INFO.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <IconComp className="w-4 h-4 text-[#DC2626] shrink-0" />
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                      <strong className="text-slate-800">What: </strong>
                      {item.collects}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Purpose: </strong>
                      {item.purpose}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. How We Use Information */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight mb-5">
            2. How We Use Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HOW_WE_USE.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Data Security & Ownership (3-Pillar Row) */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight mb-6">
            3. Data Security &amp; Ownership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SECURITY_PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
                >
                  <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 text-[#DC2626] flex items-center justify-center mb-3">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Data Sharing & 5. Data Retention (Two-Column Row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 text-[#DC2626] flex items-center justify-center shrink-0">
                <Share2 className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight">
                4. Data Sharing &amp; Third-Party Infrastructure
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              We share data only with trusted cloud hosting, communication gateways (such as SMS, email, or WhatsApp alerts), and authorized ERP/API integrations explicitly configured by your organization under strict confidentiality agreements.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 text-[#DC2626] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight">
                5. Data Retention &amp; Your Privacy Rights
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              We retain inquiry and workspace records only as long as required to deliver services, fulfill contractual obligations, or comply with legal requirements. You may request access, correction, or deletion of your personal data at any time.
            </p>
          </div>
        </div>

        {/* 6. Contact Us */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 text-[#DC2626] flex items-center justify-center shrink-0 mt-0.5">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight mb-1">
                6. Contact Us
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Have questions about this Privacy Policy or how your organization&apos;s data is handled? Reach out to our team directly.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenExpertModal?.()}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-sm shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
}
