import { store } from './store.js';
import * as chronoModule from './modules/chrono.js';
import * as matrixModule from './modules/matrix.js';
import * as pressModule from './modules/press.js';
import * as deckModule from './modules/deck.js';
import * as pilcrowModule from './modules/pilcrow.js';

/**
 * Register herných modulov TYPO // LAB.
 * Každý modul exportuje mount(container, context) a unmount().
 */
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
    hint: 'OVLÁDANIE: VYBER 2–3 KARTY Z RUKY A ZAHRAJ FUNKČNÚ ZOSTAVU PROTI ZADANIU KLIENTA',
    enabled: true,
    module: deckModule
  },
  {
    id: 'pilcrow',
    index: '05',
    title: 'PILCROW // GRID',
    hint: 'OVLÁDANIE: ŠÍPKY / WASD PRE POHYB ¶ · Z = SPÄŤ · R = REŠTART LEVELU',
    enabled: true,
    module: pilcrowModule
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
switchModule('chrono');
