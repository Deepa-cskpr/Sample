import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import HealthChecker from './pages/HealthChecker';
import HealthTips from './pages/HealthTips';
import HealthHistory from './pages/HealthHistory';
import { useHealthStore } from './hooks/useHealthStore';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [activeTool, setActiveTool] = useState('bmi');

  const {
    profile,
    history,
    saveProfile,
    addHistoryEntry,
    deleteHistoryEntry,
    clearHistory,
    getLatestByType,
  } = useHealthStore();

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTool = (toolId) => {
    setActiveTool(toolId);
    setActivePage('checker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        profileName={profile.name}
        historyCount={history.length}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 sm:px-6 md:pb-10">
        {activePage === 'dashboard' && (
          <Dashboard
            profile={profile}
            history={history}
            onNavigate={handleNavigate}
            onOpenTool={handleOpenTool}
            getLatestByType={getLatestByType}
          />
        )}

        {activePage === 'checker' && (
          <HealthChecker
            activeTool={activeTool}
            onSelectTool={setActiveTool}
            profile={profile}
            onAddHistory={addHistoryEntry}
          />
        )}

        {activePage === 'tips' && <HealthTips />}

        {activePage === 'history' && (
          <HealthHistory
            history={history}
            onDeleteEntry={deleteHistoryEntry}
            onClearHistory={clearHistory}
            onOpenTool={handleOpenTool}
          />
        )}

        {activePage === 'profile' && (
          <Profile
            profile={profile}
            onSaveProfile={saveProfile}
            onAddHistory={addHistoryEntry}
          />
        )}
      </main>

      <footer className="hidden border-t border-slate-200/80 bg-white/70 py-5 md:block">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-xs text-slate-500 sm:flex-row">
          <p className="font-medium text-slate-600">
            Health Checker · Personal Wellness Companion
          </p>
          <p>Data stored locally on your device · Not a substitute for medical diagnosis.</p>
        </div>
      </footer>
    </div>
  );
}
