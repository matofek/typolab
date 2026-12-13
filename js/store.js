/**
 * Lokálne úložisko progresu pre TYPO // LAB.
 * Pripravené na budúce rozšírenie o Firebase rebríček.
 */

const STORAGE_KEY = 'typo_lab_v1';

const defaultState = {
  bestScore: 0,
  bestStreak: 0,
  modules: {}
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Tichý fallback pri blokovanom localStorage
  }
}

export const store = {
  getState() {
    return load();
  },

  recordScore(moduleId, score, streak) {
    const state = load();
    const mod = state.modules[moduleId] || { bestScore: 0, bestStreak: 0, rounds: 0 };

    mod.rounds += 1;
    if (score > mod.bestScore) mod.bestScore = score;
    if (streak > mod.bestStreak) mod.bestStreak = streak;

    state.modules[moduleId] = mod;
    if (score > state.bestScore) state.bestScore = score;
    if (streak > state.bestStreak) state.bestStreak = streak;

    save(state);
    return state;
  }
};
