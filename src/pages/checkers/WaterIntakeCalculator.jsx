import React, { useState } from 'react';
import { CheckCircle2, Droplets, RotateCcw, UserCheck } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { ACTIVITY_LEVELS, CLIMATE_LEVELS } from '../../constants/healthData';
import { calculateWaterIntake, kgToLbs, lbsToKg } from '../../utils/calculators';

export default function WaterIntakeCalculator({ profile, onAddHistory }) {
  const [unit, setUnit] = useState('kg');
  const [weightKg, setWeightKg] = useState(profile.weightKg ? String(profile.weightKg) : '');
  const [weightLbs, setWeightLbs] = useState(
    profile.weightKg ? String(Math.round(kgToLbs(Number(profile.weightKg)) * 10) / 10) : ''
  );
  const [activityId, setActivityId] = useState('moderate');
  const [climateId, setClimateId] = useState('temperate');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const switchUnit = (nextUnit) => {
    if (nextUnit === unit) return;
    if (nextUnit === 'lbs' && weightKg) {
      setWeightLbs(String(Math.round(kgToLbs(Number(weightKg)) * 10) / 10));
    } else if (nextUnit === 'kg' && weightLbs) {
      setWeightKg(String(Math.round(lbsToKg(Number(weightLbs)) * 10) / 10));
    }
    setUnit(nextUnit);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedFlag(false);

    const effectiveKg = unit === 'kg' ? Number(weightKg) : lbsToKg(Number(weightLbs));
    if (
      (unit === 'kg' && weightKg === '') ||
      (unit === 'lbs' && weightLbs === '') ||
      !Number.isFinite(effectiveKg) ||
      effectiveKg < 10 ||
      effectiveKg > 350
    ) {
      setError(
        unit === 'kg'
          ? 'Enter a valid weight between 10 kg and 350 kg.'
          : 'Enter a valid weight between 22 lbs and 772 lbs.'
      );
      setResult(null);
      return;
    }

    setError('');
    const computed = calculateWaterIntake({
      weightKg: effectiveKg,
      activityId,
      climateId,
    });

    if (computed.error) {
      setError(computed.error);
      return;
    }

    setResult(computed);
    onAddHistory({
      type: 'water',
      title: 'Daily Water Intake Goal',
      value: `${computed.liters} L`,
      category: computed.category,
      tone: 'cyan',
      summary: `${computed.weightKg} kg · ${computed.activityLabel} · ${computed.climateLabel}`,
      details: computed,
    });
    setSavedFlag(true);
  };

  const handleReset = () => {
    setWeightKg('');
    setWeightLbs('');
    setActivityId('moderate');
    setClimateId('temperate');
    setError('');
    setResult(null);
    setSavedFlag(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} noValidate className="app-card p-5 sm:p-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
              <Droplets className="h-5.5 w-5.5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Daily Water Intake</h2>
              <p className="text-xs text-slate-500">Personalized hydration target calculator</p>
            </div>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchUnit('kg')}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                unit === 'kg' ? 'bg-white text-cyan-700 shadow-xs' : 'text-slate-500'
              }`}
            >
              kg
            </button>
            <button
              type="button"
              onClick={() => switchUnit('lbs')}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                unit === 'lbs' ? 'bg-white text-cyan-700 shadow-xs' : 'text-slate-500'
              }`}
            >
              lbs
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="water-weight" className="text-sm font-semibold text-slate-700">
                Body Weight ({unit})
              </label>
              {profile.weightKg && (
                <button
                  type="button"
                  onClick={() => {
                    setWeightKg(String(profile.weightKg));
                    setWeightLbs(String(Math.round(kgToLbs(Number(profile.weightKg)) * 10) / 10));
                    setError('');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-cyan-700 hover:underline"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Use Profile ({profile.weightKg} kg)
                </button>
              )}
            </div>
            <input
              id="water-weight"
              type="number"
              step="0.1"
              value={unit === 'kg' ? weightKg : weightLbs}
              onChange={(e) => {
                if (unit === 'kg') setWeightKg(e.target.value);
                else setWeightLbs(e.target.value);
                if (error) setError('');
              }}
              placeholder={unit === 'kg' ? 'e.g., 68' : 'e.g., 150'}
              className={`app-input ${error ? 'app-input-error' : ''}`}
            />
            {error && <p className="mt-1 text-xs font-medium text-rose-600">{error}</p>}
          </div>

          <div>
            <label htmlFor="water-activity" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Daily Activity Level
            </label>
            <select
              id="water-activity"
              value={activityId}
              onChange={(e) => setActivityId(e.target.value)}
              className="app-input"
            >
              {ACTIVITY_LEVELS.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.label} — {level.description}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-semibold text-slate-700">
              Typical Climate / Environment
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {CLIMATE_LEVELS.map((item) => {
                const selected = climateId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setClimateId(item.id)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                      selected
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-900 ring-1 ring-cyan-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className="mt-0.5 text-[11px] opacity-80">{item.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1 sm:flex-none">
              Calculate Water Intake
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
                  Recommended Daily Intake
                </p>
                <p className="mt-1 text-4xl font-extrabold tracking-tight text-cyan-700">
                  {result.liters} <span className="text-lg font-semibold text-slate-500">Liters</span>
                </p>
              </div>
              <StatusBadge label={result.category} tone="cyan" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-cyan-50 p-3 text-center">
                <p className="text-lg font-extrabold text-cyan-800">{result.totalMl}</p>
                <p className="text-[11px] font-semibold text-cyan-700">mL / day</p>
              </div>
              <div className="rounded-xl bg-sky-50 p-3 text-center">
                <p className="text-lg font-extrabold text-sky-800">{result.glasses}</p>
                <p className="text-[11px] font-semibold text-sky-700">250 mL glasses</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-center">
                <p className="text-lg font-extrabold text-emerald-800">{result.flOz}</p>
                <p className="text-[11px] font-semibold text-emerald-700">fl oz / day</p>
              </div>
            </div>

            <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
              <p className="font-bold text-slate-800">Calculation Breakdown</p>
              <div className="flex justify-between text-slate-600">
                <span>Baseline ({result.weightKg} kg × 33 mL)</span>
                <span className="font-semibold text-slate-900">{result.baseMl} mL</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Activity ({result.activityLabel})</span>
                <span className="font-semibold text-slate-900">+{result.activityBonusMl} mL</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Climate ({result.climateLabel})</span>
                <span className="font-semibold text-slate-900">+{result.climateBonusMl} mL</span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              About 20% of daily fluid typically comes from water-rich foods like fruits,
              vegetables, and soups. Adjust upward during illness, fever, or heavy workouts.
            </p>

            {savedFlag && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Saved to your Health History.
              </div>
            )}
          </div>
        ) : (
          <div className="app-card flex flex-col items-center justify-center p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-50 to-sky-100 text-cyan-600">
              <Droplets className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">Stay Consistently Hydrated</h3>
            <p className="mt-1.5 max-w-sm text-sm text-slate-600">
              Enter your body weight, daily activity, and climate to get an easy-to-follow hydration
              target in liters, milliliters, glasses, and fluid ounces.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
