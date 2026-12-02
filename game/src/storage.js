// localStorage persistence for campaign progress, stars, score, and sap.
const KEY = "graft-orchard-save-v1";

export function defaultSave() {
  return { unlocked: 1, stars: {}, bestScores: {}, totalScore: 0, sap: 6,
    endlessBestStreak: 0, soundOn: true, savedAt: null };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    return { ...defaultSave(), ...JSON.parse(raw) };
  } catch {
    return defaultSave();
  }
}

export function persistSave(save) {
  save.savedAt = new Date().toISOString();
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private mode */ }
  return save;
}

export function resetSave() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  return defaultSave();
}

export function completedCount(save) {
  return Object.keys(save.stars).filter((id) => save.stars[id] > 0).length;
}

export function totalStars(save) {
  return Object.values(save.stars).reduce((sum, n) => sum + n, 0);
}
