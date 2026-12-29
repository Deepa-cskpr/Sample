import React, { useMemo, useState } from 'react';
import {
  Apple,
  CheckCircle2,
  Dumbbell,
  Droplets,
  Moon,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { HEALTH_TIPS, TIP_CATEGORIES } from '../constants/healthData';

const CATEGORY_META = {
  hydration: {
    label: 'Hydration',
    icon: Droplets,
    badge: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
    iconBg: 'bg-cyan-50 text-cyan-600',
  },
  sleep: {
    label: 'Sleep',
    icon: Moon,
    badge: 'bg-sky-50 text-sky-700 ring-sky-200',
    iconBg: 'bg-sky-50 text-sky-600',
  },
  activity: {
    label: 'Physical Activity',
    icon: Dumbbell,
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  nutrition: {
    label: 'Balanced Nutrition',
    icon: Apple,
    badge: 'bg-teal-50 text-teal-700 ring-teal-200',
    iconBg: 'bg-teal-50 text-teal-600',
  },
};

export default function HealthTips() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [query, setQuery] = useState('');

  // Pick a deterministic tip of the day based on the date
  const featuredTip = useMemo(() => {
    const dayIndex = new Date().getDate() % HEALTH_TIPS.length;
    return HEALTH_TIPS[dayIndex];
  }, []);

  const filteredTips = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return HEALTH_TIPS.filter((tip) => {
      const matchesCategory = selectedCategory === 'all' || tip.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        tip.title.toLowerCase().includes(normalized) ||
        tip.summary.toLowerCase().includes(normalized) ||
        tip.action.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, query]);

  const featuredMeta = CATEGORY_META[featuredTip.category];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Health &amp; Wellness Tips
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Evidence-informed everyday guidance on hydration, sleep, movement, and nutrition.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search wellness tips..."
            aria-label="Search wellness tips"
            className="app-input !py-2 !pl-9 !pr-8 !text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Prominent Disclaimer */}
      <DisclaimerBanner />

      {/* Daily Spotlight */}
      <section className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" />
              Featured Tip Today · {featuredMeta.label}
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              {featuredTip.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              {featuredTip.summary}
            </p>
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              {featuredTip.action}
            </p>
          </div>
          <span className="shrink-0 self-start rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-sky-700 shadow-xs ring-1 ring-sky-100">
            Target: {featuredTip.target}
          </span>
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {TIP_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? 'border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Tips Grid */}
      {filteredTips.length === 0 ? (
        <div className="app-card p-10 text-center">
          <p className="text-base font-bold text-slate-900">No matching tips found</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or selecting a different wellness category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="btn-secondary mt-4"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip) => {
            const meta = CATEGORY_META[tip.category];
            const Icon = meta.icon;
            return (
              <article key={tip.id} className="app-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${meta.badge}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {meta.label}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">{tip.target}</span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-slate-900">{tip.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tip.summary}</p>
                </div>
                <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs font-medium text-slate-700">
                  <span className="font-bold text-emerald-700">Quick step: </span>
                  {tip.action}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
