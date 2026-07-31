// Cloud Progress Sync Engine (REST API based - Zero Signup Required)
// Syncs SRS progress, drill history, and stats across devices using a simple Sync Code (e.g. MILES2026)

import { loadSRSData, saveSRSData, loadStats, saveStats } from './storage.js';

const SYNC_KEY_STORAGE = 'sbux_cloud_sync_code';
const FIREBASE_REST_BASE = 'https://starbucks-barista-sync-default-rtdb.firebaseio.com/sync';

export function getSyncCode() {
  return localStorage.getItem(SYNC_KEY_STORAGE) || '';
}

export function setSyncCode(code) {
  const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  localStorage.setItem(SYNC_KEY_STORAGE, cleanCode);
  return cleanCode;
}

export async function pushProgressToCloud() {
  const syncCode = getSyncCode();
  if (!syncCode) return { success: false, reason: 'No sync code set' };

  const srsData = loadSRSData();
  const stats = loadStats();

  const payload = {
    srsData,
    stats,
    updatedAt: Date.now()
  };

  try {
    const res = await fetch(`${FIREBASE_REST_BASE}/${syncCode}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      return { success: true, timestamp: payload.updatedAt };
    }
    return { success: false, reason: `HTTP ${res.status}` };
  } catch (err) {
    console.warn('Cloud sync push error:', err);
    return { success: false, reason: err.message };
  }
}

export async function pullProgressFromCloud() {
  const syncCode = getSyncCode();
  if (!syncCode) return { success: false, reason: 'No sync code set' };

  try {
    const res = await fetch(`${FIREBASE_REST_BASE}/${syncCode}.json`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.srsData) {
        saveSRSData(data.srsData);
        if (data.stats) saveStats(data.stats);
        return { success: true, data };
      }
      return { success: false, reason: 'No cloud data found for code' };
    }
    return { success: false, reason: `HTTP ${res.status}` };
  } catch (err) {
    console.warn('Cloud sync pull error:', err);
    return { success: false, reason: err.message };
  }
}
