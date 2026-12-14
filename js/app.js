import { store } from './store.js';
import * as chronoModule from './modules/chrono.js';
import * as matrixModule from './modules/matrix.js';
import * as pressModule from './modules/press.js';
import * as deckModule from './modules/deck.js';
import * as glyphRollModule from './modules/glyphRoll.js';
import * as axisJumpModule from './modules/axisJump.js';
import * as serifShiftModule from './modules/serifShift.js';
import * as counterFlipModule from './modules/counterFlip.js';

const MODULES = [
  {
    id: 'chrono',
    index: '01',
    title: 'CHRONO // AXIS',
    hint: 'OVLÁDANIE: DRAG & DROP, KLIK NA SLOT ALEBO ŠÍPKY ← → + ENTER',
    enabled: true,
    module: chronoModule
  },
  {
    id: 'matrix',
    index: '02',
    title: 'SPEC // MATRIX',
    hint: 'OVLÁDANIE: ZVOĽ 3 PARAMETRE REÁLNEHO PÍSMA + ENTER',
    enabled: true,
    module: matrixModule
  },
  {
    id: 'press',
    index: '03',
    title: 'IMPRIMATUR // PRESS',
    hint: 'OVLÁDANIE: KLIKNI NA TYPOGRAFICKÚ CHYBU NA HÁRKU SKÔR, NEŽ JU ZALISUJE VALEC',
    enabled: true,
    module: pressModule
  },
  {
    id: 'deck',
    index: '04',
    title: 'TYPE // DECK',
    hint: 'OVLÁDANIE: VYBER 2–3 KARTY Z RUKY A ZAHRAJ FUNKČNÚ ZOSTAVU',
    enabled: true,
    module: deckModule
  },
  {
    id: 'glyphRoll',
    index: '05',
    title: 'GLYPH // ROLL 4.0',
    hint: 'OVLÁDANIE: ← → / NÁKLON (LABYRINT & VOLANT) · SPACE = BOLD · E = EXTENDED · I = KURZÍVA · PINCH / ALT+ŠÍPKY = KERNING & PREKLAD · F = FULLSCREEN',
    enabled: true,
    module: glyphRollModule
  },
  {
    id: 'axisJump',
    index: '06',
    title: 'AXIS // JUMP',
    hint: 'OVLÁDANIE: ← → + MEDZERNÍK SKOK · KLÁVESY 1–4 PREPÍNAJÚ OSI PÍSMA NAŽIVO',
    enabled: true,
    module: axisJumpModule
  },
  {
    id: 'serifShift',
    index: '07',
    title: 'SERIF // SHIFT',
    hint: 'OVLÁDANIE: ← → + MEDZERNÍK · KLÁVESY 1 (GROTESK) / 2 (ANTIKVA) / 3 (DIDOT)',
    enabled: true,
    module: serifShiftModule
  },
  {
    id: 'counterFlip',
    index: '08',
    title: 'COUNTER // FLIP',
    hint: 'OVLÁDANIE: ← → + MEDZERNÍK · F / SHIFT = PREVRÁTENIE FIGÚRY · E = APERTÚRA',
    enabled: true,
    module: counterFlipModule
  }
];

const stageEl = document.getElementById('stage');
const navEl = document.getElementById('module-nav');
const bestEl = document.getElementById('global-best');
const streakEl = document.getElementById('global-streak');
const statusEl = document.getElementById('status-module');
const hintEl = document.getElementById('status-hint');

let activeEntry = null;

function updateHeaderStats() {
  const state = store.getState();
  bestEl.textContent = String(state.bestScore).padStart(3, '0');
  streakEl.textContent = String(state.bestStreak).padStart(2, '0');
}

function renderNav() {
  navEl.innerHTML = '';

  MODULES.forEach((entry) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-btn';
    if (activeEntry && activeEntry.id === entry.id) {
      btn.classList.add('is-active');
    }
    btn.disabled = !entry.enabled;
    btn.innerHTML = `
      <span class="nav-index">${entry.index}</span>
      <span>${entry.title}</span>
    `;
    btn.addEventListener('click', () => switchModule(entry.id));
    navEl.appendChild(btn);
  });
}

function switchModule(moduleId) {
  const nextEntry = MODULES.find((m) => m.id === moduleId && m.enabled);
  if (!nextEntry) return;

  if (activeEntry && activeEntry.module && typeof activeEntry.module.unmount === 'function') {
    activeEntry.module.unmount();
  }

  stageEl.innerHTML = '';
  activeEntry = nextEntry;
  renderNav();

  statusEl.textContent = `MODUL: ${nextEntry.index} ${nextEntry.title}`;
  if (hintEl && nextEntry.hint) {
    hintEl.textContent = nextEntry.hint;
  }

  nextEntry.module.mount(stageEl, {
    store,
    onStatsChange: updateHeaderStats
  });
}

updateHeaderStats();
// Štartujeme na 05 GLYPH // ROLL pre rýchle otestovanie nových fyzikálnych prototypov
switchModule('glyphRoll');

// ==========================================================================
// PWA Registrácia Service Workera & Android Install Prompt
// ==========================================================================
if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Tichý fallback pri lokálnom preview
    });
  });
}

let deferredInstallPrompt = null;
const installBtn = document.getElementById('btn-install-pwa');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (installBtn) installBtn.hidden = false;
});

installBtn?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (installBtn) installBtn.hidden = true;
});
