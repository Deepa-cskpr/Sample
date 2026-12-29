import React from 'react';
import {
  ClipboardCheck,
  Droplets,
  Gauge,
  HeartPulse,
  Scale,
} from 'lucide-react';
import BmiCalculator from './checkers/BmiCalculator';
import BloodPressureChecker from './checkers/BloodPressureChecker';
import HeartRateChecker from './checkers/HeartRateChecker';
import WaterIntakeCalculator from './checkers/WaterIntakeCalculator';
import HealthAssessment from './checkers/HealthAssessment';
import DisclaimerBanner from '../components/DisclaimerBanner';

const TOOLS = [
  { id: 'bmi', label: 'BMI Calculator', shortLabel: 'BMI', icon: Scale },
  { id: 'bp', label: 'Blood Pressure', shortLabel: 'BP', icon: Gauge },
  { id: 'hr', label: 'Heart Rate', shortLabel: 'Heart Rate', icon: HeartPulse },
  { id: 'water', label: 'Water Intake', shortLabel: 'Water', icon: Droplets },
  { id: 'assessment', label: 'Health Assessment', shortLabel: 'Assessment', icon: ClipboardCheck },
];

export default function HealthChecker({ activeTool, onSelectTool, profile, onAddHistory }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Health Checker
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Choose a calculator or wellness check below. Every result can be saved locally to your
          Health History.
        </p>
      </div>

      {/* Tool Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Health checker tools"
        className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {TOOLS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTool === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTool(id)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'border-sky-600 bg-gradient-to-r from-sky-600 to-emerald-600 text-white shadow-sm shadow-sky-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tool */}
      <div role="tabpanel" className="animate-fade-in">
        {activeTool === 'bmi' && (
          <BmiCalculator profile={profile} onAddHistory={onAddHistory} />
        )}
        {activeTool === 'bp' && <BloodPressureChecker onAddHistory={onAddHistory} />}
        {activeTool === 'hr' && (
          <HeartRateChecker profile={profile} onAddHistory={onAddHistory} />
        )}
        {activeTool === 'water' && (
          <WaterIntakeCalculator profile={profile} onAddHistory={onAddHistory} />
        )}
        {activeTool === 'assessment' && <HealthAssessment onAddHistory={onAddHistory} />}
      </div>

      <DisclaimerBanner compact />
    </div>
  );
}
