import { useCallback, useEffect, useState } from 'react';
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';
import { createRecordId } from '../utils/formatters';

const DEFAULT_PROFILE = {
  name: '',
  age: '',
  gender: '',
  heightCm: '',
  weightKg: '',
  updatedAt: null,
};

function sanitizeProfile(raw) {
  if (!raw || typeof raw !== 'object') return DEFAULT_PROFILE;
  return {
    name: typeof raw.name === 'string' ? raw.name : '',
    age: raw.age ?? '',
    gender: typeof raw.gender === 'string' ? raw.gender : '',
    heightCm: raw.heightCm ?? '',
    weightKg: raw.weightKg ?? '',
    updatedAt: raw.updatedAt || null,
  };
}

/**
 * Centralized state store for user profile and health history,
 * automatically persisted to localStorage.
 */
export function useHealthStore() {
  const [profile, setProfile] = useState(() =>
    sanitizeProfile(readStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE))
  );

  const [history, setHistory] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.HISTORY, []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PROFILE, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.HISTORY, history);
  }, [history]);

  const saveProfile = useCallback((nextProfile) => {
    const cleaned = {
      name: String(nextProfile.name || '').trim(),
      age: Number(nextProfile.age),
      gender: nextProfile.gender,
      heightCm: Math.round(Number(nextProfile.heightCm) * 10) / 10,
      weightKg: Math.round(Number(nextProfile.weightKg) * 10) / 10,
      updatedAt: new Date().toISOString(),
    };
    setProfile(cleaned);
    return cleaned;
  }, []);

  const addHistoryEntry = useCallback((entry) => {
    const record = {
      id: createRecordId(),
      timestamp: new Date().toISOString(),
      ...entry,
    };
    setHistory((prev) => [record, ...prev].slice(0, 200));
    return record;
  }, []);

  const deleteHistoryEntry = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    removeStorage(STORAGE_KEYS.HISTORY);
  }, []);

  const getLatestByType = useCallback(
    (type) => history.find((item) => item.type === type) || null,
    [history]
  );

  return {
    profile,
    history,
    saveProfile,
    addHistoryEntry,
    deleteHistoryEntry,
    clearHistory,
    getLatestByType,
  };
}
