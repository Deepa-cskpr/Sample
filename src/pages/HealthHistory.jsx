import React, { useMemo, useState } from 'react';
import {
  ClipboardCheck,
  Download,
  Droplets,
  Gauge,
  HeartPulse,
  History,
  Scale,
  Stethoscope,
  Trash2,
} from 'lucide-react';
import EmptyState from '../components/EmptyState';
import StatusBadge from '../components/StatusBadge';
import { HISTORY_TYPE_META } from '../constants/healthData';
import { formatDateTime } from '../utils/formatters';

const TYPE_ICONS = {
  bmi: Scale,
  bp: Gauge,
  hr: HeartPulse,
  water: Droplets,
  assessment: ClipboardCheck,
};

const TYPE_ICON_STYLE = {
  bmi: 'bg-sky-50 text-sky-600 ring-sky-100',
  bp: 'bg-rose-50 text-rose-600 ring-rose-100',
  hr: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  water: 'bg-cyan-50 text-cyan-600 ring-cyan-100',
  assessment: 'bg-teal-50 text-teal-600 ring-teal-100',
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Records' },
  { id: 'bmi', label: 'BMI' },
  { id: 'bp', label: 'Blood Pressure' },
  { id: 'hr', label: 'Heart Rate' },
  { id: 'water', label: 'Water Intake' },
  { id: 'assessment', label: 'Assessment' },
];

export default function HealthHistory({ history, onDeleteEntry, onClearHistory, onOpenTool }) {
  const [filterType, setFilterType] = useState('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredHistory = useMemo(() => {
    if (filterType === 'all') return history;
    return history.filter((item) => item.type === filterType);
  }, [history, filterType]);

  const categoriesCount = useMemo(() => {
    return new Set(history.map((item) => item.type)).size;
  }, [history]);

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        app: 'Health Checker',
        exportedAt: new Date().toISOString(),
        records: history,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `health-checker-history-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleConfirmClear = () => {
    onClearHistory();
    setFilterType('all');
    setConfirmClear(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Health History
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Review previous health checks stored locally on your device.
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleExportJson} className="btn-secondary !text-xs sm:!text-sm">
              <Download className="h-4 w-4" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="btn-secondary !border-rose-200 !text-rose-700 hover:!bg-rose-50 hover:!border-rose-300 !text-xs sm:!text-sm"
            >
              <Trash2 className="h-4 w-4" />
              Clear History
            </button>
          </div>
        )}
      </div>

      {/* Inline Clear Confirmation Modal */}
      {confirmClear && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-history-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
        >
          <div className="app-card w-full max-w-md p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Trash2 className="h-5 w-5" />
            </div>
            <h2 id="clear-history-title" className="mt-4 text-lg font-bold text-slate-900">
              Clear all health history?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              This will permanently remove all {history.length} saved calculation
              {history.length === 1 ? '' : 's'} from local storage on this device. Your user profile
              will not be deleted.
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button type="button" onClick={handleConfirmClear} className="btn-danger">
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      {history.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="app-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Entries
            </p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{history.length}</p>
          </div>
          <div className="app-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Categories Tracked
            </p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-700">{categoriesCount} / 5</p>
          </div>
          <div className="app-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Most Recent Check
            </p>
            <p className="mt-1 text-sm font-bold text-sky-700">
              {formatDateTime(history[0]?.timestamp)}
            </p>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      {history.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {FILTER_OPTIONS.map((opt) => {
            const count =
              opt.id === 'all' ? history.length : history.filter((h) => h.type === opt.id).length;
            const isActive = filterType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilterType(opt.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* History List */}
      {history.length === 0 ? (
        <EmptyState
          icon={History}
          title="No health records yet"
          description="Use any calculator in the Health Checker tab—your BMI, blood pressure, heart rate, water intake, and wellness scores will appear here."
          action={
            <button type="button" onClick={() => onOpenTool('bmi')} className="btn-primary">
              <Stethoscope className="h-4 w-4" />
              Run First Check
            </button>
          }
        />
      ) : filteredHistory.length === 0 ? (
        <EmptyState
          icon={History}
          title="No entries in this category"
          description="Try selecting a different filter or run a new check in this category."
          action={
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className="btn-secondary"
            >
              Show All Records
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredHistory.map((item) => {
            const Icon = TYPE_ICONS[item.type] || History;
            const iconStyle = TYPE_ICON_STYLE[item.type] || 'bg-slate-100 text-slate-600';
            const meta = HISTORY_TYPE_META[item.type] || { label: 'Health Check' };

            return (
              <div
                key={item.id}
                className="app-card flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${iconStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                        {item.title || meta.label}
                      </h3>
                      <StatusBadge label={item.category} tone={item.tone} size="sm" />
                    </div>
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">{item.summary}</p>
                    <p className="mt-1 text-[11px] font-medium text-slate-400">
                      {formatDateTime(item.timestamp)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Result
                    </p>
                    <p className="text-xl font-extrabold text-slate-900">{item.value}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(item.id)}
                    aria-label={`Delete ${item.title || meta.label} record`}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
