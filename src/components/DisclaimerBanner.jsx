import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function DisclaimerBanner({ compact = false }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/80 text-sky-900 ${
        compact ? 'px-4 py-3 text-xs sm:text-sm' : 'p-4 sm:p-5 text-sm'
      }`}
    >
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-xs">
        <ShieldAlert className="h-4.5 w-4.5" />
      </div>
      <div className="leading-relaxed">
        <p className="font-semibold text-sky-950">Medical Disclaimer</p>
        <p className="mt-0.5 text-sky-900/85">
          Health Checker is for general wellness and educational purposes only. It does{' '}
          <strong>not</strong> provide medical diagnosis, treatment, or professional clinical
          advice. Always consult a qualified healthcare provider regarding any medical condition or
          emergency.
        </p>
      </div>
    </div>
  );
}
