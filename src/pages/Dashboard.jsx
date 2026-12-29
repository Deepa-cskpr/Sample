import React from 'react';
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Droplets,
  Gauge,
  HeartPulse,
  History,
  Lightbulb,
  Scale,
  Sparkles,
  UserCircle2,
} from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import StatusBadge from '../components/StatusBadge';
import { calculateBmi } from '../utils/calculators';
import { formatShortDate, getGreeting } from '../utils/formatters';

const FEATURE_CARDS = [
  {
    id: 'bmi',
    title: 'BMI Calculator',
    description: 'Check your Body Mass Index with metric or imperial units and healthy weight range.',
    icon: Scale,
    iconBg: 'bg-sky-50 text-sky-600 ring-sky-100',
    tag: 'Body Metrics',
  },
  {
    id: 'bp',
    title: 'Blood Pressure Checker',
    description: 'Evaluate systolic and diastolic readings against standard reference categories.',
    icon: Gauge,
    iconBg: 'bg-rose-50 text-rose-600 ring-rose-100',
    tag: 'Cardiovascular',
  },
  {
    id: 'hr',
    title: 'Heart Rate Checker',
    description: 'Interpret your resting pulse and calculate target exercise heart rate zones.',
    icon: HeartPulse,
    iconBg: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    tag: 'Pulse & Fitness',
  },
  {
    id: 'water',
    title: 'Daily Water Intake',
    description: 'Estimate daily hydration goals tailored to body weight, activity, and climate.',
    icon: Droplets,
    iconBg: 'bg-cyan-50 text-cyan-600 ring-cyan-100',
    tag: 'Hydration',
  },
  {
    id: 'assessment',
    title: 'Health Assessment',
    description: 'Complete an 8-question lifestyle check to get your wellness score and action tips.',
    icon: ClipboardCheck,
    iconBg: 'bg-teal-50 text-teal-600 ring-teal-100',
    tag: 'Wellbeing Score',
  },
];

export default function Dashboard({ profile, history, onNavigate, onOpenTool, getLatestByType }) {
  const hasProfile = Boolean(profile?.name && profile?.heightCm && profile?.weightKg);
  const profileBmi = hasProfile ? calculateBmi(profile.heightCm, profile.weightKg) : null;

  const latestBmi = getLatestByType('bmi');
  const latestBp = getLatestByType('bp');
  const latestHr = getLatestByType('hr');
  const latestWater = getLatestByType('water');

  const snapshotCards = [
    {
      label: 'Current BMI',
      value: latestBmi
        ? latestBmi.value
        : profileBmi && !profileBmi.error
          ? String(profileBmi.bmi)
          : '—',
      sub: latestBmi
        ? latestBmi.category
        : profileBmi && !profileBmi.error
          ? profileBmi.category
          : 'Not calculated yet',
      tone: latestBmi ? latestBmi.tone : profileBmi && !profileBmi.error ? profileBmi.tone : 'slate',
      icon: Scale,
      onClick: () => onOpenTool('bmi'),
    },
    {
      label: 'Blood Pressure',
      value: latestBp ? latestBp.value : '—',
      sub: latestBp ? latestBp.category : 'No reading logged',
      tone: latestBp ? latestBp.tone : 'slate',
      icon: Gauge,
      onClick: () => onOpenTool('bp'),
    },
    {
      label: 'Heart Rate',
      value: latestHr ? latestHr.value : '—',
      sub: latestHr ? latestHr.category : 'No pulse logged',
      tone: latestHr ? latestHr.tone : 'slate',
      icon: HeartPulse,
      onClick: () => onOpenTool('hr'),
    },
    {
      label: 'Water Goal',
      value: latestWater ? latestWater.value : '—',
      sub: latestWater ? latestWater.category : 'Calculate daily goal',
      tone: latestWater ? latestWater.tone : 'slate',
      icon: Droplets,
      onClick: () => onOpenTool('water'),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-700 via-sky-600 to-emerald-600 p-6 text-white shadow-lg shadow-sky-200/60 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-emerald-300/20 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-emerald-200" />
              <span>{getGreeting(profile?.name)}</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Health Checker
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-sky-50 sm:text-base">
              Monitor your essential wellness indicators in one calm, private dashboard. Everything
              is calculated instantly and stored locally on your device.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenTool('bmi')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-sky-700 shadow-sm transition hover:bg-sky-50"
              >
                <Activity className="h-4 w-4" />
                Start Health Check
              </button>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <UserCircle2 className="h-4 w-4" />
                {hasProfile ? 'Update Profile' : 'Create Profile'}
              </button>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="grid grid-cols-2 gap-3 sm:min-w-[260px]">
            <div className="rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-sm">
              <p className="text-xs font-medium text-sky-100">Checks Saved</p>
              <p className="mt-1 text-2xl font-extrabold">{history.length}</p>
              <p className="mt-1 text-[11px] text-emerald-100">Stored locally</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-sm">
              <p className="text-xs font-medium text-sky-100">Last Check</p>
              <p className="mt-1 text-lg font-extrabold leading-tight">
                {history[0] ? formatShortDate(history[0].timestamp) : 'Today'}
              </p>
              <p className="mt-1 text-[11px] text-emerald-100">
                {history[0] ? 'Recent activity' : 'Ready to start'}
              </p>
            </div>
            <div className="col-span-2 flex items-center justify-between rounded-2xl border border-white/20 bg-white/12 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <Lightbulb className="h-4 w-4 text-emerald-200" />
                <span className="text-xs font-semibold text-white">Daily Wellness Tip</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tips')}
                className="cursor-pointer text-xs font-bold text-emerald-200 underline-offset-2 hover:underline"
              >
                Explore Tips
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Health Snapshot Row */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Your Health Snapshot</h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 sm:text-sm"
            >
              <History className="h-4 w-4" />
              View History
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {snapshotCards.map(({ label, value, sub, tone, icon: Icon, onClick }) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="app-card app-card-hover flex cursor-pointer flex-col items-start p-4 text-left"
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900">
                {value}
              </p>
              <div className="mt-2">
                <StatusBadge label={sub} tone={tone} size="sm" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Health Checking Features Grid */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Health Checking Tools</h2>
            <p className="text-sm text-slate-600">
              Select any tool below to perform an instant check and save it to your history.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map(({ id, title, description, icon: Icon, iconBg, tag }) => (
            <button
              key={id}
              type="button"
              onClick={() => onOpenTool(id)}
              className="app-card app-card-hover group flex cursor-pointer flex-col justify-between p-5 text-left"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700">
                Open tool
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}

          {/* Quick Tips / History Navigation Card */}
          <div className="app-card flex flex-col justify-between bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/90 p-5">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200">
                <Lightbulb className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">Healthy Living Guides</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Browse practical tips on hydration, restorative sleep, daily movement, and balanced
                nutrition.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('tips')}
                className="btn-secondary !px-3.5 !py-2 !text-xs"
              >
                Read Health Tips
              </button>
              <button
                type="button"
                onClick={() => onNavigate('history')}
                className="btn-secondary !px-3.5 !py-2 !text-xs"
              >
                View History ({history.length})
              </button>
            </div>
          </div>
        </div>
      </section>

      <DisclaimerBanner compact />
    </div>
  );
}
