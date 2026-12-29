import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Scale, UserCheck } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { BMI_CATEGORIES_TABLE } from '../../constants/healthData';
import { calculateBmi, cmToFtIn, ftInToCm, kgToLbs, lbsToKg } from '../../utils/calculators';

const BADGE_ROW_DOT = {
  blue: 'bg-sky-500',
  green: 'bg-emerald-500',
  amber: 'bg-amber-400',
  orange: 'bg-orange-500',
  red: 'bg-rose-500',
};

export default function BmiCalculator({ profile, onAddHistory }) {
  const [unit, setUnit] = useState('metric');
  const [heightCm, setHeightCm] = useState(profile.heightCm ? String(profile.heightCm) : '');
  const [weightKg, setWeightKg] = useState(profile.weightKg ? String(profile.weightKg) : '');

  const initFt = profile.heightCm ? cmToFtIn(Number(profile.heightCm)) : { feet: '', inches: '' };
  const [heightFt, setHeightFt] = useState(initFt.feet !== '' ? String(initFt.feet) : '');
  const [heightIn, setHeightIn] = useState(initFt.inches !== '' ? String(initFt.inches) : '');
  const [weightLbs, setWeightLbs] = useState(
    profile.weightKg ? String(Math.round(kgToLbs(Number(profile.weightKg)) * 10) / 10) : ''
  );

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const hasProfileMetrics = Boolean(profile.heightCm && profile.weightKg);

  const handleUnitChange = (nextUnit) => {
    if (nextUnit === unit) return;
    setErrors({});
    if (nextUnit === 'imperial') {
      if (heightCm) {
        const { feet, inches } = cmToFtIn(Number(heightCm));
        setHeightFt(String(feet));
        setHeightIn(String(inches));
      }
      if (weightKg) {
        setWeightLbs(String(Math.round(kgToLbs(Number(weightKg)) * 10) / 10));
      }
    } else {
      if (heightFt || heightIn) {
        setHeightCm(String(Math.round(ftInToCm(Number(heightFt || 0), Number(heightIn || 0)) * 10) / 10));
      }
      if (weightLbs) {
        setWeightKg(String(Math.round(lbsToKg(Number(weightLbs)) * 10) / 10));
      }
    }
    setUnit(nextUnit);
  };

  const handleUseProfile = () => {
    if (!hasProfileMetrics) return;
    setHeightCm(String(profile.heightCm));
    setWeightKg(String(profile.weightKg));
    const { feet, inches } = cmToFtIn(Number(profile.heightCm));
    setHeightFt(String(feet));
    setHeightIn(String(inches));
    setWeightLbs(String(Math.round(kgToLbs(Number(profile.weightKg)) * 10) / 10));
    setErrors({});
  };

  const handleReset = () => {
    setHeightCm('');
    setWeightKg('');
    setHeightFt('');
    setHeightIn('');
    setWeightLbs('');
    setErrors({});
    setResult(null);
    setSavedFlag(false);
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setSavedFlag(false);

    const nextErrors = {};
    let hCm;
    let wKg;

    if (unit === 'metric') {
      hCm = Number(heightCm);
      wKg = Number(weightKg);
      if (heightCm === '' || !Number.isFinite(hCm) || hCm < 50 || hCm > 250) {
        nextErrors.height = 'Enter a height between 50 cm and 250 cm.';
      }
      if (weightKg === '' || !Number.isFinite(wKg) || wKg < 10 || wKg > 350) {
        nextErrors.weight = 'Enter a weight between 10 kg and 350 kg.';
      }
    } else {
      if (heightFt === '' && heightIn === '') {
        nextErrors.height = 'Enter your height in feet and inches.';
      } else {
        hCm = ftInToCm(Number(heightFt || 0), Number(heightIn || 0));
        if (!Number.isFinite(hCm) || hCm < 50 || hCm > 250) {
          nextErrors.height = 'Height must be between 1 ft 8 in and 8 ft 2 in.';
        }
      }
      wKg = lbsToKg(Number(weightLbs));
      if (weightLbs === '' || !Number.isFinite(wKg) || wKg < 10 || wKg > 350) {
        nextErrors.weight = 'Enter a weight between 22 lbs and 772 lbs.';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setResult(null);
      return;
    }

    setErrors({});
    const computed = calculateBmi(hCm, wKg);
    if (computed.error) {
      setErrors({ general: computed.error });
      return;
    }

    setResult(computed);
    onAddHistory({
      type: 'bmi',
      title: 'BMI Check',
      value: String(computed.bmi),
      category: computed.category,
      tone: computed.tone,
      summary: `Height ${computed.heightCm} cm · Weight ${computed.weightKg} kg`,
      details: computed,
    });
    setSavedFlag(true);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Input Card */}
      <form onSubmit={handleCalculate} noValidate className="app-card p-5 sm:p-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Scale className="h-5.5 w-5.5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">BMI Calculator</h2>
              <p className="text-xs text-slate-500">Body Mass Index for adults</p>
            </div>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleUnitChange('metric')}
              className={`cursor-pointer rounded-md px-3 py-1 transition ${
                unit === 'metric' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500'
              }`}
            >
              Metric
            </button>
            <button
              type="button"
              onClick={() => handleUnitChange('imperial')}
              className={`cursor-pointer rounded-md px-3 py-1 transition ${
                unit === 'imperial' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500'
              }`}
            >
              Imperial
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {hasProfileMetrics && (
            <button
              type="button"
              onClick={handleUseProfile}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-100"
            >
              <UserCheck className="h-3.5 w-3.5" />
              Fill from Profile ({profile.heightCm} cm, {profile.weightKg} kg)
            </button>
          )}

          {unit === 'metric' ? (
            <>
              <div>
                <label htmlFor="bmi-height-cm" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Height (cm)
                </label>
                <input
                  id="bmi-height-cm"
                  type="number"
                  min="50"
                  max="250"
                  step="0.1"
                  value={heightCm}
                  onChange={(e) => {
                    setHeightCm(e.target.value);
                    if (errors.height) setErrors((p) => ({ ...p, height: '' }));
                  }}
                  placeholder="e.g., 170"
                  className={`app-input ${errors.height ? 'app-input-error' : ''}`}
                />
                {errors.height && <p className="mt-1 text-xs font-medium text-rose-600">{errors.height}</p>}
              </div>

              <div>
                <label htmlFor="bmi-weight-kg" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Weight (kg)
                </label>
                <input
                  id="bmi-weight-kg"
                  type="number"
                  min="10"
                  max="350"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => {
                    setWeightKg(e.target.value);
                    if (errors.weight) setErrors((p) => ({ ...p, weight: '' }));
                  }}
                  placeholder="e.g., 68"
                  className={`app-input ${errors.weight ? 'app-input-error' : ''}`}
                />
                {errors.weight && <p className="mt-1 text-xs font-medium text-rose-600">{errors.weight}</p>}
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="bmi-height-ft" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Height (ft / in)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <input
                      id="bmi-height-ft"
                      type="number"
                      min="1"
                      max="8"
                      step="1"
                      value={heightFt}
                      onChange={(e) => {
                        setHeightFt(e.target.value);
                        if (errors.height) setErrors((p) => ({ ...p, height: '' }));
                      }}
                      placeholder="5"
                      className={`app-input pr-10 ${errors.height ? 'app-input-error' : ''}`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      ft
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      aria-label="Height in inches"
                      type="number"
                      min="0"
                      max="11"
                      step="1"
                      value={heightIn}
                      onChange={(e) => {
                        setHeightIn(e.target.value);
                        if (errors.height) setErrors((p) => ({ ...p, height: '' }));
                      }}
                      placeholder="7"
                      className={`app-input pr-10 ${errors.height ? 'app-input-error' : ''}`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      in
                    </span>
                  </div>
                </div>
                {errors.height && <p className="mt-1 text-xs font-medium text-rose-600">{errors.height}</p>}
              </div>

              <div>
                <label htmlFor="bmi-weight-lbs" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Weight (lbs)
                </label>
                <input
                  id="bmi-weight-lbs"
                  type="number"
                  min="22"
                  max="772"
                  step="0.1"
                  value={weightLbs}
                  onChange={(e) => {
                    setWeightLbs(e.target.value);
                    if (errors.weight) setErrors((p) => ({ ...p, weight: '' }));
                  }}
                  placeholder="e.g., 150"
                  className={`app-input ${errors.weight ? 'app-input-error' : ''}`}
                />
                {errors.weight && <p className="mt-1 text-xs font-medium text-rose-600">{errors.weight}</p>}
              </div>
            </>
          )}

          {errors.general && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {errors.general}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1 sm:flex-none">
              Calculate BMI
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </form>

      {/* Result & Reference Card */}
      <div className="space-y-4 lg:col-span-6">
        {result ? (
          <div className="app-card space-y-5 p-5 sm:p-6 animate-fade-in">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Your BMI Result
                </p>
                <p className="mt-1 text-4xl font-extrabold tracking-tight text-slate-900">
                  {result.bmi}
                </p>
              </div>
              <StatusBadge label={result.category} tone={result.tone} />
            </div>

            <div>
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-emerald-500 via-40% via-amber-400 via-65% to-rose-500">
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow-md transition-all duration-300"
                  style={{ left: `${result.scalePercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-slate-500">
                <span>14</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>35</span>
                <span>42+</span>
              </div>
            </div>

            <div className="rounded-xl bg-sky-50/70 p-3.5 text-sm">
              <p className="font-semibold text-slate-800">Healthy Weight Range for Your Height</p>
              <p className="mt-0.5 text-base font-extrabold text-sky-700">
                {result.minHealthyKg} kg – {result.maxHealthyKg} kg
              </p>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">{result.explanation}</p>

            <div>
              <h3 className="text-sm font-bold text-slate-800">Helpful Next Steps</h3>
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
            <h3 className="text-base font-bold text-slate-900">BMI Reference Chart (Adults)</h3>
            <p className="mt-1 text-xs text-slate-500">
              Standard WHO adult BMI reference categories.
            </p>
            <div className="mt-4 divide-y divide-slate-100">
              {BMI_CATEGORIES_TABLE.map((row) => (
                <div key={row.category} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${BADGE_ROW_DOT[row.tone]}`} />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{row.category}</p>
                      <p className="text-xs text-slate-500">{row.note}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-slate-700">{row.range}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
