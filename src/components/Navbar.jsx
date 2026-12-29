import React from 'react';
import {
  Activity,
  History,
  Home,
  Lightbulb,
  Stethoscope,
  UserCircle2,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'checker', label: 'Checker', icon: Stethoscope },
  { id: 'tips', label: 'Tips', icon: Lightbulb },
  { id: 'history', label: 'History', icon: History },
  { id: 'profile', label: 'Profile', icon: UserCircle2 },
];

export default function Navbar({ activePage, onNavigate, profileName, historyCount }) {
  const firstName = profileName ? profileName.trim().split(' ')[0] : '';

  return (
    <>
      {/* Desktop & Tablet Top Header */}
      <header className="sticky top-0 z-40 border-b border-sky-100/90 bg-white/90 backdrop-blur-md safe-top">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow-sm shadow-sky-200">
              <Activity className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <div>
              <span className="block text-base font-bold leading-tight tracking-tight text-slate-900 sm:text-lg">
                Health Checker
              </span>
              <span className="hidden text-[11px] font-medium text-emerald-700 sm:block">
                Personal Wellness Companion
              </span>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  className={`relative flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 ring-1 ring-sky-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={isActive ? 2.4 : 2} />
                  <span>{label}</span>
                  {id === 'history' && historyCount > 0 && (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                        isActive ? 'bg-sky-600 text-white' : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {historyCount > 99 ? '99+' : historyCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Profile Pill (Right side) */}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 sm:text-sm"
            aria-label="Open user profile"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-xs font-bold text-white">
              {firstName ? firstName.charAt(0).toUpperCase() : <UserCircle2 className="h-4 w-4" />}
            </span>
            <span className="max-w-[96px] truncate sm:max-w-[140px]">
              {firstName || 'Set Profile'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (Native-feeling for Capacitor Android) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md safe-bottom md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 px-1 py-1.5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`relative flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition ${
                  isActive ? 'text-sky-700' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-full transition ${
                    isActive ? 'bg-sky-100 text-sky-700' : ''
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={isActive ? 2.4 : 2} />
                </span>
                <span>{label}</span>
                {id === 'history' && historyCount > 0 && (
                  <span className="absolute right-3 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[9px] font-bold text-white">
                    {historyCount > 9 ? '9+' : historyCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
