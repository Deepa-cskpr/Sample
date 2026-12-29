import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, RotateCcw, Sparkles } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { HEALTH_QUESTIONS } from '../../constants/healthData';
import { scoreHealthAssessment } from '../../utils/calculators';

export default function HealthAssessment({ onAddHistory }) {
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [missingIds, setMissingIds] = useState([]);
  const [result, setResult] = useState(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / HEALTH_QUESTIONS.length) * 100);

  const handleSelect = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setMissingIds((prev) => prev.filter((id) => id !== questionId));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedFlag(false);
    const evaluation = scoreHealthAssessment(answers);

    if (evaluation.error) {
      setError(evaluation.error);
      setMissingIds(evaluation.missingIds || []);
      setResult(null);
      return;
    }

    setError('');
    setMissingIds([]);
    setResult(evaluation);
    onAddHistory({
      type: 'assessment',
      title: 'Health Assessment Questionnaire',
      value: `${evaluation.percentage}/100`,
      category: evaluation.category,
      tone: evaluation.tone,
      summary: `${evaluation.totalRaw} of ${evaluation.maxScore} points across ${HEALTH_QUESTIONS.length} wellness habits`,
      details: {
        percentage: evaluation.percentage,
        category: evaluation.category,
      },
    });
    setSavedFlag(true);
  };

  const handleReset = () => {
    setAnswers({});
    setError('');
    setMissingIds([]);
    setResult(null);
    setSavedFlag(false);
  };

  return (
    <div className="space-y-6">
      <div className="app-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <ClipboardCheck className="h-5.5 w-5.5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Basic Health Assessment</h2>
              <p className="text-xs text-slate-500">
                Answer {HEALTH_QUESTIONS.length} quick lifestyle questions for your wellness score
              </p>
            </div>
          </div>

          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
            {answeredCount} / {HEALTH_QUESTIONS.length} answered
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {HEALTH_QUESTIONS.map((q, index) => {
            const isMissing = missingIds.includes(q.id);
            return (
              <fieldset
                key={q.id}
                className={`rounded-2xl border p-4 transition ${
                  isMissing
                    ? 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/40'
                }`}
              >
                <legend className="px-1 text-sm font-bold text-slate-900">
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
                    {index + 1}
                  </span>
                  {q.question}
                </legend>
                <p className="mb-3 ml-8 text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                  {q.domain}
                </p>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition ${
                          selected
                            ? 'border-sky-500 bg-sky-50 font-semibold text-sky-900 ring-1 ring-sky-200'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt.value}
                          checked={selected}
                          onChange={() => handleSelect(q.id, opt.value)}
                          className="h-4 w-4 accent-sky-600"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
                {isMissing && (
                  <p className="mt-2 text-xs font-semibold text-rose-600">
                    Please choose an answer for this question.
                  </p>
                )}
              </fieldset>
            );
          })}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
            >
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1 sm:flex-none">
              <Sparkles className="h-4 w-4" />
              Calculate Wellness Score
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              Start Over
            </button>
          </div>
        </form>
      </div>

      {/* Assessment Results */}
      {result && (
        <div className="app-card space-y-6 p-5 sm:p-6 animate-fade-in">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Your Overall Wellness Score
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                  {result.percentage}
                </span>
                <span className="text-base font-semibold text-slate-500">/ 100</span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                {result.summary}
              </p>
            </div>
            <div className="shrink-0">
              <StatusBadge label={result.category} tone={result.tone} />
            </div>
          </div>

          {/* Domain Bars */}
          <div>
            <h3 className="text-base font-bold text-slate-900">Wellness Breakdown by Habit</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {result.domainScores.map((item) => (
                <div key={item.id} className="rounded-xl bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800">{item.domain}</span>
                    <span className="text-sky-700">{item.score} / {item.max}</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.percent >= 75
                          ? 'bg-emerald-500'
                          : item.percent >= 50
                            ? 'bg-amber-400'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tailored Recommendations */}
          {result.recommendations.length > 0 ? (
            <div>
              <h3 className="text-base font-bold text-slate-900">Top Focus Areas for You</h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {result.recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-sm"
                  >
                    <p className="font-bold text-sky-900">{rec.domain}</p>
                    <p className="mt-1 text-slate-700">{rec.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-900">
              No major lifestyle gaps flagged — keep maintaining these balanced routines!
            </div>
          )}

          {savedFlag && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Saved to your Health History.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
