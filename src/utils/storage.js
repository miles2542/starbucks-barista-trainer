// Storage Wrapper for SRS State, Settings, and Drill Stats
import { pushProgressToCloud } from './cloudSync.js';

const STORAGE_KEYS = {
  SRS_DATA: 'sbux_srs_data_v2',
  STATS: 'sbux_stats_v2',
  SETTINGS: 'sbux_settings_v2'
};

export function loadSRSData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SRS_DATA);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Failed to load SRS data', e);
    return {};
  }
}

export function saveSRSData(data) {
  try {
    localStorage.setItem(STORAGE_KEYS.SRS_DATA, JSON.stringify(data));
    pushProgressToCloud(); // Async sync to cloud
  } catch (e) {
    console.error('Failed to save SRS data', e);
  }
}

export function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    return raw ? JSON.parse(raw) : { totalDrills: 0, correctDrills: 0, streak: 0, history: [] };
  } catch (e) {
    return { totalDrills: 0, correctDrills: 0, streak: 0, history: [] };
  }
}

export function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats', e);
  }
}

export function recordDrillResult(itemKey, isSuccess, details = {}) {
  const stats = loadStats();
  stats.totalDrills += 1;
  if (isSuccess) {
    stats.correctDrills += 1;
    stats.streak += 1;
  } else {
    stats.streak = 0;
  }
  
  stats.history.unshift({
    timestamp: Date.now(),
    itemKey,
    isSuccess,
    ...details
  });

  if (stats.history.length > 100) {
    stats.history = stats.history.slice(0, 100);
  }

  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    pushProgressToCloud(); // Async sync to cloud
  } catch (e) {
    console.error('Failed to save stats', e);
  }
  return stats;
}

export function clearAllProgress() {
  localStorage.removeItem(STORAGE_KEYS.SRS_DATA);
  localStorage.removeItem(STORAGE_KEYS.STATS);
  pushProgressToCloud();
}
