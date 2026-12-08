import React from 'react';
import { ArrowRight, CheckCircle2, Building2 } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industriesData';

export default function IndustryPage({ industrySlug, onOpenExpertModal }) {
  const industry = INDUSTRIES_DATA[industrySlug] || INDUSTRIES_DATA.manufacturing;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-12 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold tracking-wider uppercase mb-5">
            <Building2 className="w-3.5 h-3.5" style={{ color: industry.accent }} />
            <span>{industry.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            <span>{industry.titlePrefix}</span>
            <span className="text-[#DC2626]">{industry.titleHighlight}</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-medium max-w-3xl mb-4">
            {industry.tagline}
          </p>
          <p className="text-base text-slate-500 max-w-3xl leading-relaxed">
            {industry.description}
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {industry.metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                {m.label}
              </div>
              <div
                className="text-3xl font-extrabold mb-1"
                style={{ color: industry.accent }}
              >
                {m.value}
              </div>
              <div className="text-sm text-slate-500">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-10 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-[#DC2626] mb-6">
            Key Capabilities for {industry.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {industry.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-5 rounded-xl bg-slate-50 border border-slate-200/60"
              >
                <CheckCircle2
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]"
                />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#DC2626] mb-2">
                    {cap.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {cap.points.map((pt, pIdx) => (
                      <li key={pIdx} className="text-xs sm:text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                        <span className="text-[#DC2626] font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended G-Mark Suites */}
        {industry.recommendedSuites && industry.recommendedSuites.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#DC2626] mb-4">
              Recommended G-Mark Suites
            </h2>
            <div className="flex flex-wrap gap-3">
              {industry.recommendedSuites.map((suite, idx) => {
                const nameLower = suite.name.toLowerCase();
                const pillClasses = nameLower.includes('synkro')
                  ? 'bg-rose-50/90 hover:bg-rose-100 text-[#DC2626] border-rose-200/80 hover:border-rose-300'
                  : nameLower.includes('field') || nameLower.includes('fleet')
                    ? 'bg-indigo-50/90 hover:bg-indigo-100 text-indigo-700 border-indigo-200/80 hover:border-indigo-300'
                    : 'bg-emerald-50/90 hover:bg-emerald-100 text-emerald-700 border-emerald-200/80 hover:border-emerald-300';

                return (
                  <a
                    key={idx}
                    href={suite.route}
                    className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full border font-semibold text-sm shadow-xs hover:shadow transition-all duration-200 cursor-pointer ${pillClasses}`}
                  >
                    <span>{suite.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
