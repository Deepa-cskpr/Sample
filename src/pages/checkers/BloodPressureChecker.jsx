import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Gauge, RotateCcw } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { BLOOD_PRESSURE_REFERENCE } from '../../constants/healthData';
import { evaluateBloodPressure } from '../../utils/calculators';

const DOT_MAP = {
  blue: 'bg-sky-500',
  green: 'bg-emerald-500',
  amber: 'bg-amber-400',
  orange: 'bg-orange-500',
  red: 'bg-rose-500',
};

export default function BloodPressureChecker({ onAddHistory }) {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedFlag(false);
    const evaluation = evaluateBloodPressure(systolic, diastolic);

    if (evaluation.errors) {
      setErrors(evaluation.errors);
      setResult(null);
      return;
    }

    setErrors({});
    setResult(evaluation);
    onAddHistory({
      type: 'bp',
      title: 'Blood Pressure Check',
      value: evaluation.reading,
      category: evaluation.category,
      tone: evaluation.tone,
      summary: `Systolic ${evaluation.systolic} mmHg · Diastolic ${evaluation.diastolic} mmHg`,
      details: evaluation,
    });
    setSavedFlag(true);
  };

  const handleReset = () => {
    setSystolic('');
    setDiastolic('');
    setErrors({});
    setResult(null);
    setSavedFlag(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="app-card p-5 sm:p-6 lg:col-span-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            <Gauge className="h-5.5 w-5.5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Blood Pressure Checker</h2>
            <p className="text-xs text-slate-500">Enter values from your blood pressure monitor</p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bp-systolic" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Systolic (Top) <span className="text-xs font-normal text-slate-500">mmHg</span>
              </label>
              <input
                id="bp-systolic"
                type="number"
                min="50"
                max="260"
                step="1"
                value={systolic}
                onChange={(e) => {
                  setSystolic(e.target.value);
                  if (errors.systolic || errors.general) {
                    setErrors((p) => ({ ...p, systolic: '', general: '' }));
                  }
                }}
                placeholder="e.g., 118"
                className={`app-input ${errors.systolic ? 'app-input-error' : ''}`}
              />
              {errors.systolic && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.systolic}</p>
              )}
            </div>

            <div>
              <label htmlFor="bp-diastolic" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Diastolic (Bottom) <span className="text-xs font-normal text-slate-500">mmHg</span>
              </label>
              <input
                id="bp-diastolic"
                type="number"
                min="30"
                max="160"
                step="1"
                value={diastolic}
                onChange={(e) => {
                  setDiastolic(e.target.value);
                  if (errors.diastolic || errors.general) {
                    setErrors((p) => ({ ...p, diastolic: '', general: '' }));
                  }
                }}
                placeholder="e.g., 76"
                className={`app-input ${errors.diastolic ? 'app-input-error' : ''}`}
              />
              {errors.diastolic && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.diastolic}</p>
              )}
            </div>
          </div>

          {errors.general && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {errors.general}
            </p>
          )}

          <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-800">Measurement tip:</strong> Sit quietly for 5 minutes
            with feet flat, back supported, and your cuff at heart level before taking a reading.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1 sm:flex-none">
              Check Blood Pressure
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </form>

      {/* Result / Reference */}
      <div className="space-y-4 lg:col-span-6">
        {result && (
          <div className="app-card space-y-4 p-5 sm:p-6 animate-fade-in">
            {result.urgent && (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs font-semibold text-rose-800 sm:text-sm">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                <span>
                  High-priority reading detected. Please recheck after 5 minutes of calm rest and
                  seek urgent medical evaluation if still above 180/120 mmHg or if you have warning
                  symptoms.
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Blood Pressure Reading
                </p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {result.systolic}/{result.diastolic}{' '}
                  <span className="text-base font-semibold text-slate-500">mmHg</span>
                </p>
              </div>
              <StatusBadge label={result.category} tone={result.tone} />
            </div>

            <p className="text-sm leading-relaxed text-slate-600">{result.explanation}</p>

            <div>
              <h3 className="text-sm font-bold text-slate-800">Recommended Steps</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {result.advice.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{item}</span>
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
        )}

        <div className="app-card p-5 sm:p-6">
          <h3 className="text-base font-bold text-slate-900">Reference Categories</h3>
          <p className="mt-0.5 text-xs text-slate-500">General adult blood pressure reference ranges.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500">
                  <th className="py-2 pr-3 font-semibold">Category</th>
                  <th className="py-2 px-2 font-semibold">Systolic</th>
                  <th className="py-2 pl-2 font-semibold">Diastolic</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {BLOOD_PRESSURE_REFERENCE.map((row) => (
                  <tr key={row.category}>
                    <td className="py-2.5 pr-3 font-semibold text-slate-800">
                      <span className="inline-flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${DOT_MAP[row.tone]}`} />
                        {row.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-slate-600">{row.systolic}</td>
                    <td className="py-2.5 pl-2 text-slate-600">{row.diastolic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
