/**
 * Safe localStorage wrapper with JSON parsing and graceful fallbacks.
 * Compatible with desktop browsers and Android WebView (Capacitor).
 */

export const STORAGE_KEYS = {
  PROFILE: 'health_checker_profile_v1',
  HISTORY: 'health_checker_history_v1',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
