import React from 'react';

const VARIANT_CLASSES = {
  crimson:
    'bg-gradient-to-br from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/70',
  blue:
    'bg-gradient-to-br from-blue-50 to-blue-100/80 text-[#2563EB] border-blue-200/70',
  emerald:
    'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-[#059669] border-emerald-200/70',
  amber:
    'bg-gradient-to-br from-amber-50 to-amber-100/80 text-[#D97706] border-amber-200/70',
  slate:
    'bg-gradient-to-br from-slate-100 to-slate-200/70 text-slate-800 border-slate-300/70',
};

const SIZE_CLASSES = {
  sm: { box: 'w-8 h-8 rounded-lg', icon: 'w-4 h-4' },
  md: { box: 'w-10 h-10 rounded-xl', icon: 'w-5 h-5' },
  lg: { box: 'w-11 h-11 rounded-xl', icon: 'w-5 h-5' },
};

/**
 * Structured, tactile enterprise icon badge with crisp 1px inner border,
 * top inner highlight, and high-contrast semantic fill.
 */
export default function ProductIconBadge({
  icon: Icon,
  variant = 'crimson',
  size = 'md',
  className = '',
  iconClassName = '',
}) {
  if (!Icon) return null;

  const variantCls = VARIANT_CLASSES[variant] || VARIANT_CLASSES.crimson;
  const sizeCls = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <div
      className={`${sizeCls.box} border shadow-[0_2px_6px_-1px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] flex items-center justify-center shrink-0 ${variantCls} ${className}`}
    >
      <Icon className={`${sizeCls.icon} ${iconClassName}`} strokeWidth={2.2} />
    </div>
  );
}
