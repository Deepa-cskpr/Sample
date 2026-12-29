import React from 'react';

const TONE_STYLES = {
  green: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  blue: 'bg-sky-50 text-sky-800 border-sky-200',
  cyan: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  orange: 'bg-orange-50 text-orange-800 border-orange-200',
  red: 'bg-rose-50 text-rose-800 border-rose-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
};

const DOT_STYLES = {
  green: 'bg-emerald-500',
  blue: 'bg-sky-500',
  cyan: 'bg-cyan-500',
  amber: 'bg-amber-500',
  orange: 'bg-orange-500',
  red: 'bg-rose-500',
  slate: 'bg-slate-400',
};

export default function StatusBadge({ label, tone = 'slate', size = 'md' }) {
  const palette = TONE_STYLES[tone] || TONE_STYLES.slate;
  const dot = DOT_STYLES[tone] || DOT_STYLES.slate;
  const sizing = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs sm:text-sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${palette} ${sizing}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
