import React, { useState } from 'react';
import { CheckCircle2, HeartPulse, RotateCcw, UserCheck } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { evaluateHeartRate } from '../../utils/calculators';

export default function HeartRateChecker({ profile, onAddHistory }) {
  const [bpm, setBpm] = useState('');
  const [age, setAge] = useState(profile.age ? String(profile.age) : '');
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedFlag(false);
    const evaluation = evaluateHeartRate(bpm, age);

    if (evaluation.errors) {
      setErrors(evaluation.errors);
      setResult(null);
      return;
    }

    setErrors({});
    setResult(evaluation);
    onAddHistory({
      type: 'hr',
      title: 'Heart Rate Check',
      value: `${evaluation.bpm} bpm`,
      category: evaluation.category,
      tone: evaluation.tone,
      summary: evaluation.age
        ? `Resting pulse ${evaluation.bpm} bpm · Age ${evaluation.age} (Max est. ${evaluation.zones?.maxHr || '—'} bpm)`
        : `Resting pulse ${evaluation.bpm} bpm`,
      details: evaluation,
    });
    setSavedFlag(true);
  };

  const handleReset = () => {
    setBpm('');
    setAge(profile.age ? String(profile.age) : '');
    setErrors({});
    setResult(null);
    setSavedFlag(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} noValidate className="app-card p-5 sm:p-6 lg:col-span-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <HeartPulse className="h-5.5 w-5.5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Heart Rate Checker</h2>
            <p className="text-xs text-slate-500">Resting pulse evaluation &amp; training zones</p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="hr-bpm" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Resting Heart Rate <span className="text-xs font-normal text-slate-500">(beats per minute)</span>
            </label>
            <input
              id="hr-bpm"
              type="number"
              min="30"
              max="220"
              step="1"
              value={bpm}
              onChange={(e) => {
                setBpm(e.target.value);
                if (errors.bpm) setErrors((p) => ({ ...p, bpm: '' }));
              }}
              placeholder="e.g., 72"
              className={`app-input ${errors.bpm ? 'app-input-error' : ''}`}
            />
            {errors.bpm && <p className="mt-1 text-xs font-medium text-rose-600">{errors.bpm}</p>}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="hr-age" className="text-sm font-semibold text-slate-700">
                Age <span className="text-xs font-normal text-slate-500">(optional, for exercise zones)</span>
              </label>
              {profile.age && (
                <button
                  type="button"
                  onClick={() => setAge(String(profile.age))}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Use Profile ({profile.age})
                </button>
              )}
            </div>
            <input
              id="hr-age"
              type="number"
              min="1"
              max="120"
              step="1"
              value={age}
              onChange={(e) => {
                setAge(e.target.value);
                if (errors.age) setErrors((p) => ({ ...p, age: '' }));
              }}
              placeholder="e.g., 28"
              className={`app-input ${errors.age ? 'app-input-error' : ''}`}
            />
            {errors.age && <p className="mt-1 text-xs font-medium text-rose-600">{errors.age}</p>}
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-800">How to check manually:</strong> Place two fingers on
            the inside of your wrist, count beats for 30 seconds, and multiply by 2 while seated
            calmly.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1 sm:flex-none">
              Check Heart Rate
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-4 lg:col-span-6">
        {result ? (
          <div className="app-card space-y-5 p-5 sm:p-6 animate-fade-in">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Resting Heart Rate
                </p>
                <p className="mt-1 text-4xl font-extrabold tracking-tight text-slate-900">
                  {result.bpm} <span className="text-base font-semibold text-slate-500">bpm</span>
                </p>
              </div>
              <StatusBadge label={result.category} tone={result.tone} />
            </div>

            <p className="text-sm leading-relaxed text-slate-600">{result.explanation}</p>

            {result.zones && (
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-emerald-950">Estimated Exercise Zones</h3>
                  <span className="text-xs font-bold text-emerald-700">
                    Max HR ≈ {result.zones.maxHr} bpm
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                    <p className="text-[11px] font-semibold text-slate-500">Light (50–60%)</p>
                    <p className="mt-0.5 text-sm font-bold text-sky-700">{result.zones.light}</p>
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                    <p className="text-[11px] font-semibold text-slate-500">Moderate (60–70%)</p>
                    <p className="mt-0.5 text-sm font-bold text-emerald-700">
                      {result.zones.moderate}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                    <p className="text-[11px] font-semibold text-slate-500">Vigorous (70–85%)</p>
                    <p className="mt-0.5 text-sm font-bold text-rose-600">{result.zones.vigorous}</p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className="text-sm font-bold text-slate-800">Key Guidance</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {result.advice.map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {savedFlag && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Saved to your Health History.
              </div>
            )}
          </div>
        ) : (
          <div className="app-card p-5 sm:p-6">
            <h3 className="text-base font-bold text-slate-900">Typical Adult Resting Pulse</h3>
            <p className="mt-1 text-xs text-slate-500">
              Resting heart rate varies with age, fitness, stress, hydration, and medications.
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between rounded-xl bg-sky-50 px-4 py-3">
                <span className="font-semibold text-sky-900">Below 50 bpm</span>
                <span className="text-xs font-bold text-sky-700">Low / Very Trained</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
                <span className="font-semibold text-emerald-900">50 – 59 bpm</span>
                <span className="text-xs font-bold text-emerald-700">Athletic / Low-Normal</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-emerald-50/70 px-4 py-3">
                <span className="font-semibold text-emerald-900">60 – 100 bpm</span>
                <span className="text-xs font-bold text-emerald-700">Normal Resting Range</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3">
                <span className="font-semibold text-amber-900">101 – 120 bpm</span>
                <span className="text-xs font-bold text-amber-700">Slightly Elevated</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-rose-50 px-4 py-3">
                <span className="font-semibold text-rose-900">Above 120 bpm</span>
                <span className="text-xs font-bold text-rose-700">High (Consult Doctor)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
