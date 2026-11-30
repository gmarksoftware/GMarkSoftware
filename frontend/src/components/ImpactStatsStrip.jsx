import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, animate } from 'framer-motion';

const SMOOTH_SLOW_EASING = [0.16, 1, 0.3, 1];

function MetricCounter({ targetValue, prefix = '', suffix = '', decimals = 0, duration = 1.8, inView, prefersReduced, appendSuffixAtEnd = false }) {
  const [displayValue, setDisplayValue] = React.useState('0');
  const [isCompleted, setIsCompleted] = React.useState(false);

  React.useEffect(() => {
    if (!inView) return;
    if (prefersReduced || targetValue === null || targetValue === undefined) {
      if (targetValue !== null && targetValue !== undefined) {
        setDisplayValue(decimals > 0 ? targetValue.toFixed(decimals) : Math.floor(targetValue).toString());
        setIsCompleted(true);
      }
      return;
    }

    const controls = animate(0, targetValue, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplayValue(latest.toFixed(decimals));
        } else {
          setDisplayValue(Math.floor(latest).toString());
        }
      },
      onComplete: () => {
        if (decimals > 0) {
          setDisplayValue(targetValue.toFixed(decimals));
        } else {
          setDisplayValue(Math.floor(targetValue).toString());
        }
        setIsCompleted(true);
      },
    });

    return () => controls.stop();
  }, [inView, targetValue, decimals, duration, prefersReduced]);

  const activeSuffix = appendSuffixAtEnd ? (isCompleted ? suffix : '') : suffix;

  return (
    <span className="inline-flex items-baseline tabular-nums">
      {prefix && <span className="select-none">{prefix}</span>}
      <span>{displayValue}</span>
      {activeSuffix && (
        <motion.span
          initial={appendSuffixAtEnd ? { opacity: 0, scale: 0.85 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="select-none"
        >
          {activeSuffix}
        </motion.span>
      )}
    </span>
  );
}

export default function ImpactStatsStrip() {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const STATS = [
    {
      targetValue: 10,
      prefix: '',
      suffix: '+',
      decimals: 0,
      appendSuffixAtEnd: true,
      label: 'Enterprise Modules',
      sub: 'One Unified Workspace',
      color: '#2563EB'
    },
    {
      targetValue: null,
      staticText: 'Real-Time',
      label: 'Instant Data Sync',
      sub: 'Zero Delay Across Branches',
      color: '#059669'
    },
    {
      targetValue: 100,
      prefix: '',
      suffix: '%',
      decimals: 0,
      appendSuffixAtEnd: false,
      label: 'GST & Audit Ready',
      sub: 'Automated Tax Compliance',
      color: '#D97706'
    },
    {
      targetValue: 99.99,
      prefix: '',
      suffix: '%',
      decimals: 2,
      appendSuffixAtEnd: false,
      label: 'Platform Uptime',
      sub: '24/7 Dedicated Support',
      color: '#059669'
    }
  ];

  return (
    <div className="w-full bg-gradient-to-b from-slate-50/40 via-white to-slate-50/50 pt-16 sm:pt-20 pb-10 sm:pb-12 border-t border-slate-200/60">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <motion.div
          ref={statsRef}
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : (prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 })}
          transition={{ duration: 0.9, ease: SMOOTH_SLOW_EASING }}
          className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-[0_14px_40px_-15px_rgba(15,23,42,0.08)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center md:divide-x md:divide-slate-200/70">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={isStatsInView ? { opacity: 1, y: 0 } : (prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 })}
                transition={{ duration: 0.8, delay: i * 0.1, ease: SMOOTH_SLOW_EASING }}
                className="flex flex-col items-center group cursor-default px-2 sm:px-4"
              >
                <span
                  className="text-3xl sm:text-4xl font-extrabold tracking-tight select-none whitespace-nowrap"
                  style={{ color: stat.color }}
                >
                  {stat.staticText ? (
                    <span>{stat.staticText}</span>
                  ) : (
                    <MetricCounter
                      targetValue={stat.targetValue}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      appendSuffixAtEnd={stat.appendSuffixAtEnd}
                      inView={isStatsInView}
                      duration={1.8}
                      prefersReduced={prefersReduced}
                    />
                  )}
                </span>
                <span className="text-sm font-bold text-slate-800 mt-2 group-hover:text-[#F45D5D] transition-colors duration-200">
                  {stat.label}
                </span>
                <span className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {stat.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
