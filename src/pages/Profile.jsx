import React, { useMemo, useState } from 'react';
import { CheckCircle2, Ruler, Save, Scale, UserCircle2 } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { GENDER_OPTIONS } from '../constants/healthData';
import {
  calculateBmi,
  cmToFtIn,
  ftInToCm,
  kgToLbs,
  lbsToKg,
  validateProfileFields,
} from '../utils/calculators';
import { formatDateTime } from '../utils/formatters';

export default function Profile({ profile, onSaveProfile, onAddHistory }) {
  const [name, setName] = useState(profile.name || '');
  const [age, setAge] = useState(profile.age !== '' ? String(profile.age) : '');
  const [gender, setGender] = useState(profile.gender || '');

  const [heightUnit, setHeightUnit] = useState('cm');
  const [weightUnit, setWeightUnit] = useState('kg');

  const initialFtIn = profile.heightCm ? cmToFtIn(Number(profile.heightCm)) : { feet: '', inches: '' };
  const [heightCm, setHeightCm] = useState(profile.heightCm ? String(profile.heightCm) : '');
  const [heightFt, setHeightFt] = useState(initialFtIn.feet !== '' ? String(initialFtIn.feet) : '');
  const [heightIn, setHeightIn] = useState(
    initialFtIn.inches !== '' ? String(initialFtIn.inches) : ''
  );

  const [weightKg, setWeightKg] = useState(profile.weightKg ? String(profile.weightKg) : '');
  const [weightLbs, setWeightLbs] = useState(
    profile.weightKg ? String(Math.round(kgToLbs(Number(profile.weightKg)) * 10) / 10) : ''
  );

  const [errors, setErrors] = useState({});
  const [saveMessage, setSaveMessage] = useState('');
  const [logBmiOnSave, setLogBmiOnSave] = useState(true);

  const effectiveHeightCm = useMemo(() => {
    if (heightUnit === 'cm') return heightCm;
    if (heightFt === '' && heightIn === '') return '';
    return ftInToCm(Number(heightFt || 0), Number(heightIn || 0));
  }, [heightUnit, heightCm, heightFt, heightIn]);

  const effectiveWeightKg = useMemo(() => {
    if (weightUnit === 'kg') return weightKg;
    if (weightLbs === '') return '';
    return lbsToKg(Number(weightLbs));
  }, [weightUnit, weightKg, weightLbs]);

  const liveBmi = useMemo(() => {
    if (effectiveHeightCm === '' || effectiveWeightKg === '') return null;
    const res = calculateBmi(effectiveHeightCm, effectiveWeightKg);
    return res.error ? null : res;
  }, [effectiveHeightCm, effectiveWeightKg]);

  const switchHeightUnit = (unit) => {
    if (unit === heightUnit) return;
    if (unit === 'ft') {
      if (heightCm !== '' && Number(heightCm) > 0) {
        const { feet, inches } = cmToFtIn(Number(heightCm));
        setHeightFt(String(feet));
        setHeightIn(String(inches));
      }
    } else if (heightFt !== '' || heightIn !== '') {
      const cm = Math.round(ftInToCm(Number(heightFt || 0), Number(heightIn || 0)) * 10) / 10;
      setHeightCm(String(cm));
    }
    setHeightUnit(unit);
  };

  const switchWeightUnit = (unit) => {
    if (unit === weightUnit) return;
    if (unit === 'lbs') {
      if (weightKg !== '' && Number(weightKg) > 0) {
        setWeightLbs(String(Math.round(kgToLbs(Number(weightKg)) * 10) / 10));
      }
    } else if (weightLbs !== '' && Number(weightLbs) > 0) {
      setWeightKg(String(Math.round(lbsToKg(Number(weightLbs)) * 10) / 10));
    }
    setWeightUnit(unit);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaveMessage('');

    const validationErrors = validateProfileFields({
      name,
      age,
      gender,
      heightCm: effectiveHeightCm,
      weightKg: effectiveWeightKg,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const saved = onSaveProfile({
      name,
      age: Number(age),
      gender,
      heightCm: effectiveHeightCm,
      weightKg: effectiveWeightKg,
    });

    const bmiResult = calculateBmi(saved.heightCm, saved.weightKg);
    if (logBmiOnSave && !bmiResult.error) {
      onAddHistory({
        type: 'bmi',
        title: 'BMI Check (Profile Update)',
        value: String(bmiResult.bmi),
        category: bmiResult.category,
        tone: bmiResult.tone,
        summary: `Height ${bmiResult.heightCm} cm · Weight ${bmiResult.weightKg} kg`,
        details: {
          bmi: bmiResult.bmi,
          heightCm: bmiResult.heightCm,
          weightKg: bmiResult.weightKg,
          healthyRange: `${bmiResult.minHealthyKg} – ${bmiResult.maxHealthyKg} kg`,
        },
      });
    }

    setSaveMessage(
      logBmiOnSave
        ? 'Profile saved and BMI recorded in your Health History.'
        : 'Profile saved successfully.'
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          User Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Store your basic details locally to pre-fill calculators and automatically track your BMI.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profile Form */}
        <form onSubmit={handleSubmit} noValidate className="app-card p-5 sm:p-6 lg:col-span-7">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <UserCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Personal Details</h2>
              <p className="text-xs text-slate-500">
                {profile.updatedAt
                  ? `Last updated ${formatDateTime(profile.updatedAt)}`
                  : 'Stored privately in your browser local storage'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="profile-name" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                placeholder="e.g., Alex Morgan"
                className={`app-input ${errors.name ? 'app-input-error' : ''}`}
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>}
            </div>

            {/* Age & Gender */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-age" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Age (years)
                </label>
                <input
                  id="profile-age"
                  type="number"
                  min="1"
                  max="120"
                  step="1"
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                    if (errors.age) setErrors((prev) => ({ ...prev, age: '' }));
                  }}
                  placeholder="e.g., 28"
                  className={`app-input ${errors.age ? 'app-input-error' : ''}`}
                />
                {errors.age && <p className="mt-1 text-xs font-medium text-rose-600">{errors.age}</p>}
              </div>

              <div>
                <label htmlFor="profile-gender" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Gender
                </label>
                <select
                  id="profile-gender"
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value);
                    if (errors.gender) setErrors((prev) => ({ ...prev, gender: '' }));
                  }}
                  className={`app-input ${errors.gender ? 'app-input-error' : ''}`}
                >
                  <option value="">Select gender...</option>
                  {GENDER_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.gender && (
                  <p className="mt-1 text-xs font-medium text-rose-600">{errors.gender}</p>
                )}
              </div>
            </div>

            {/* Height */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="profile-height"
                  className="flex items-center gap-1.5 text-sm font-semibold text-slate-700"
                >
                  <Ruler className="h-4 w-4 text-sky-600" />
                  Height
                </label>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => switchHeightUnit('cm')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                      heightUnit === 'cm' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    cm
                  </button>
                  <button
                    type="button"
                    onClick={() => switchHeightUnit('ft')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                      heightUnit === 'ft' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    ft / in
                  </button>
                </div>
              </div>

              {heightUnit === 'cm' ? (
                <input
                  id="profile-height"
                  type="number"
                  min="50"
                  max="250"
                  step="0.1"
                  value={heightCm}
                  onChange={(e) => {
                    setHeightCm(e.target.value);
                    if (errors.height) setErrors((prev) => ({ ...prev, height: '' }));
                  }}
                  placeholder="e.g., 172"
                  className={`app-input ${errors.height ? 'app-input-error' : ''}`}
                />
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <input
                      id="profile-height"
                      type="number"
                      min="1"
                      max="8"
                      step="1"
                      value={heightFt}
                      onChange={(e) => {
                        setHeightFt(e.target.value);
                        if (errors.height) setErrors((prev) => ({ ...prev, height: '' }));
                      }}
                      placeholder="Feet"
                      className={`app-input pr-10 ${errors.height ? 'app-input-error' : ''}`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      ft
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      aria-label="Height inches"
                      type="number"
                      min="0"
                      max="11"
                      step="1"
                      value={heightIn}
                      onChange={(e) => {
                        setHeightIn(e.target.value);
                        if (errors.height) setErrors((prev) => ({ ...prev, height: '' }));
                      }}
                      placeholder="Inches"
                      className={`app-input pr-10 ${errors.height ? 'app-input-error' : ''}`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      in
                    </span>
                  </div>
                </div>
              )}
              {errors.height && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.height}</p>
              )}
            </div>

            {/* Weight */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="profile-weight"
                  className="flex items-center gap-1.5 text-sm font-semibold text-slate-700"
                >
                  <Scale className="h-4 w-4 text-emerald-600" />
                  Weight
                </label>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => switchWeightUnit('kg')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                      weightUnit === 'kg' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    kg
                  </button>
                  <button
                    type="button"
                    onClick={() => switchWeightUnit('lbs')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                      weightUnit === 'lbs' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    lbs
                  </button>
                </div>
              </div>

              {weightUnit === 'kg' ? (
                <input
                  id="profile-weight"
                  type="number"
                  min="10"
                  max="350"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => {
                    setWeightKg(e.target.value);
                    if (errors.weight) setErrors((prev) => ({ ...prev, weight: '' }));
                  }}
                  placeholder="e.g., 68"
                  className={`app-input ${errors.weight ? 'app-input-error' : ''}`}
                />
              ) : (
                <input
                  id="profile-weight"
                  type="number"
                  min="22"
                  max="772"
                  step="0.1"
                  value={weightLbs}
                  onChange={(e) => {
                    setWeightLbs(e.target.value);
                    if (errors.weight) setErrors((prev) => ({ ...prev, weight: '' }));
                  }}
                  placeholder="e.g., 150"
                  className={`app-input ${errors.weight ? 'app-input-error' : ''}`}
                />
              )}
              {errors.weight && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.weight}</p>
              )}
            </div>

            {/* Option to record BMI */}
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={logBmiOnSave}
                onChange={(e) => setLogBmiOnSave(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>Save the calculated BMI to my Health History</span>
            </label>

            {saveMessage && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
              >
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                <span>{saveMessage}</span>
              </div>
            )}

            <button type="submit" className="btn-primary w-full sm:w-auto">
              <Save className="h-4 w-4" />
              Save Profile
            </button>
          </div>
        </form>

        {/* Automatic Live BMI Preview Card */}
        <div className="space-y-4 lg:col-span-5">
          <div className="app-card p-5 sm:p-6">
            <h2 className="text-base font-bold text-slate-900">Automatic BMI Overview</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Updates automatically as you enter your height and weight.
            </p>

            {liveBmi ? (
              <div className="mt-5 space-y-5">
                <div className="flex items-end justify-between gap-4 rounded-2xl bg-gradient-to-br from-sky-50 to-emerald-50 p-4 ring-1 ring-sky-100">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Calculated BMI
                    </p>
                    <p className="mt-1 text-4xl font-extrabold tracking-tight text-slate-900">
                      {liveBmi.bmi}
                    </p>
                  </div>
                  <StatusBadge label={liveBmi.category} tone={liveBmi.tone} />
                </div>

                {/* Spectrum Bar */}
                <div>
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-emerald-500 via-40% via-amber-400 via-65% to-rose-500">
                    <div
                      className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow-md transition-all duration-300"
                      style={{ left: `${liveBmi.scalePercent}%` }}
                      aria-hidden="true"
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

                <div className="rounded-xl bg-slate-50 p-3.5 text-sm">
                  <p className="font-semibold text-slate-800">Healthy weight range for your height</p>
                  <p className="mt-1 text-sky-700 font-bold">
                    {liveBmi.minHealthyKg} kg – {liveBmi.maxHealthyKg} kg
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800">What this category means</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {liveBmi.explanation}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-8 text-center">
                <Scale className="mx-auto h-9 w-9 text-slate-400" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  Enter valid height and weight
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your BMI score, healthy weight range, and clear explanation will appear here
                  automatically.
                </p>
              </div>
            )}
          </div>

          <DisclaimerBanner compact />
        </div>
      </div>
    </div>
  );
}
