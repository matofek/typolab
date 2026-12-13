/**
 * MODUL 05: PILCROW // GRID
 * Priestorová logická hra na sadzobnej mriežke (inšpirovaná Sokoban / Baba Is You).
 * Ovládaš tlačiarenský znak ¶ a prekonávaš reálne typografické prekážky manipuláciou s pravidlami sadzby.
 * Všetkých 6 levelov má matematicky overené riešenie (BFS).
 */

const PILCROW_LEVELS = [
  {
    id: 1,
    name: '01 / OPTICKÝ KERNING',
    par: 7,
    concept: 'Diera v kerningu (~) rozbíja slovo. Dotlač kovovú literu (A) do medzery, aby vznikol spojitý most k značke IMPRIMATUR.',
    takeaway: 'Pri nadpisoch a šikmých pároch (AV, To, WA) nestačí metrický kerning – medzeru treba opticky dotlačiť.',
    initAlign: 'left',
    initWidth: 'normal',
    glyphLabels: ['A'],
    grid: [
      '##########',
      '#@..L..~G#',
      '##########'
    ]
  },
  {
    id: 2,
    name: '02 / RIEKY V BLOKU',
    par: 10,
    concept: 'Úzky stĺpec zarovnaný do bloku vytvára nepriechodné biele rieky (R). Stúp na prepínač zarovnania (J) a prepni na zástavku vľavo.',
    takeaway: 'Ak stĺpec nemá dosť znakov na riadok a delenie slov, zarovnanie do bloku rozbije text riekami – zvoľ zástavku vľavo.',
    initAlign: 'justify',
    initWidth: 'normal',
    glyphLabels: [],
    grid: [
      '##########',
      '#@....R..#',
      '#..#..R.G#',
      '#..J..R..#',
      '##########'
    ]
  },
  {
    id: 3,
    name: '03 / ÚZKY STĹPEC (CONDENSED)',
    par: 14,
    concept: 'Široký blok (W) preteká cez stĺpec. Prepni rez na Condensed (C), čím uvoľníš priechod, a dotlač literu (V) do diery (~).',
    takeaway: 'Keď úzky priestor nepustí, namiesto nelegálneho stláčania cez scaleX použi opticky navrhnutý rez Condensed.',
    initAlign: 'left',
    initWidth: 'normal',
    glyphLabels: ['V'],
    grid: [
      '##########',
      '#@.W###G##',
      '#..W###~##',
      '#..W.L...#',
      '#.C......#',
      '##########'
    ]
  },
  {
    id: 4,
    name: '04 / PEVNÁ MEDZERA (&nbsp;)',
    par: 17,
    concept: 'Jednoznaková predložka na konci riadku (P) blokuje export. Zruš rieky (J), zviaž predložku pevnou medzerou (N) a uzavri dieru (~).',
    takeaway: 'Jednoznakové predložky a spojky (v, s, z, k, u, o, a, i) nesmú zostať na konci riadku – v InDesigne ich rieši pevná medzera.',
    initAlign: 'justify',
    initWidth: 'normal',
    glyphLabels: ['T'],
    grid: [
      '##########',
      '#@...R##G#',
      '#....R##P#',
      '#..L.R##~#',
      '#..J.R...#',
      '#....R.N.#',
      '##########'
    ]
  },
  {
    id: 5,
    name: '05 / DVOJITÝ KERNING A RIEKA',
    par: 29,
    concept: 'Rozbitý titulok má dve medzery za sebou (~~). Zruš rieky (J) a dotlač obe kovové litery (A, V) cez stĺpec až do dier.',
    takeaway: 'Optický rytmus slova tvorí vyvážená plocha medzi všetkými znakmi v titulku naraz, nie izolované dvojice.',
    initAlign: 'justify',
    initWidth: 'normal',
    glyphLabels: ['A', 'V'],
    grid: [
      '############',
      '#@....#....#',
      '#..L..R#####',
      '#.J...R.~~G#',
      '#..L..R#####',
      '#.....#....#',
      '############'
    ]
  },
  {
    id: 6,
    name: '06 / FINÁLNA REDAKCIA',
    par: 19,
    concept: 'Kompletná predtlačová príprava: zruš rieky (J), prepni stĺpec na Condensed (C), zviaž predložku (N) a uzavri dieru v kerningu (~).',
    takeaway: 'Kvalitná typografia je súhra všetkých vrstiev naraz: správna šírka rezu, čitateľné zarovnanie, pevné medzery aj optický kerning.',
    initAlign: 'justify',
    initWidth: 'normal',
    glyphLabels: ['R'],
    grid: [
      '############',
      '#@...R.W##G#',
      '#.J..R.W##P#',
      '#..L.R.W##~#',
      '#..C.R.W...#',
      '#....R.W.N.#',
      '############'
    ]
  }
];

let rootEl = null;
let context = null;
let keyHandler = null;

let state = {
  levelIdx: 0,
  phase: 'playing', // 'playing' | 'level_clear' | 'all_clear'
  player: { r: 0, c: 0 },
  boxes: [], // [{ r, c, label }]
  gaps: [],  // [{ r, c }]
  bridged: [], // [{ r, c, label }]
  align: 'left',
  width: 'normal',
  nbsp: false,
  moves: 0,
  undoStack: [],
  totalScore: 0,
  clearedLevels: 0
};

function getLevel() {
  return PILCROW_LEVELS[state.levelIdx];
}

function loadLevel(idx, resetCampaign = false) {
  if (resetCampaign) {
    state.totalScore = 0;
    state.clearedLevels = 0;
  }

  state.levelIdx = idx;
  state.phase = 'playing';
  const lvl = getLevel();

  const boxes = [];
  const gaps = [];
  let player = { r: 1, c: 1 };
  let boxCounter = 0;

  lvl.grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c += 1) {
      const ch = row[c];
      if (ch === '@') {
        player = { r, c };
      } else if (ch === 'L') {
        boxes.push({ r, c, label: lvl.glyphLabels[boxCounter] || 'A' });
        boxCounter += 1;
      } else if (ch === '~') {
        gaps.push({ r, c });
      }
    }
  });

  state.player = player;
  state.boxes = boxes;
  state.gaps = gaps;
  state.bridged = [];
  state.align = lvl.initAlign;
  state.width = lvl.initWidth;
  state.nbsp = false;
  state.moves = 0;
  state.undoStack = [];

  render();
}

function cloneSnapshot() {
  return {
    player: { ...state.player },
    boxes: state.boxes.map((b) => ({ ...b })),
    gaps: state.gaps.map((g) => ({ ...g })),
    bridged: state.bridged.map((b) => ({ ...b })),
    align: state.align,
    width: state.width,
    nbsp: state.nbsp,
    moves: state.moves
  };
}

function undoMove() {
  if (state.phase !== 'playing' || state.undoStack.length === 0) return;
  const prev = state.undoStack.pop();
  state.player = prev.player;
  state.boxes = prev.boxes;
  state.gaps = prev.gaps;
  state.bridged = prev.bridged;
  state.align = prev.align;
  state.width = prev.width;
  state.nbsp = prev.nbsp;
  state.moves = prev.moves;
  render();
}

function isGapAt(r, c) {
  return state.gaps.some((g) => g.r === r && g.c === c);
}

function getBoxIndexAt(r, c) {
  return state.boxes.findIndex((b) => b.r === r && b.c === c);
}

function isTileWalkable(r, c) {
  const lvl = getLevel();
  if (r < 0 || r >= lvl.grid.length || c < 0 || c >= lvl.grid[0].length) return false;
  const ch = lvl.grid[r][c];
  if (ch === '#') return false;
  if (isGapAt(r, c)) return false;
  if (ch === 'R' && state.align === 'justify') return false;
  if (ch === 'W' && state.width === 'normal') return false;
  if (ch === 'P' && !state.nbsp) return false;
  return true;
}

function isTilePushable(r, c) {
  const lvl = getLevel();
  if (r < 0 || r >= lvl.grid.length || c < 0 || c >= lvl.grid[0].length) return false;
  const ch = lvl.grid[r][c];
  if (ch === '#' || getBoxIndexAt(r, c) !== -1) return false;
  if (isGapAt(r, c)) return true; // litera vyplní dieru v kerningu!
  if (ch === 'R' && state.align === 'justify') return false;
  if (ch === 'W' && state.width === 'normal') return false;
  if (ch === 'P' && !state.nbsp) return false;
  return true;
}

function applySwitchAt(r, c) {
  const ch = getLevel().grid[r][c];
  if (ch === 'J') {
    state.align = state.align === 'justify' ? 'left' : 'justify';
  } else if (ch === 'C') {
    state.width = state.width === 'normal' ? 'condensed' : 'normal';
  } else if (ch === 'N') {
    state.nbsp = true;
  }
}

function tryMove(dr, dc) {
  if (state.phase !== 'playing') return;

  const nr = state.player.r + dr;
  const nc = state.player.c + dc;
  const boxIdx = getBoxIndexAt(nr, nc);

  if (boxIdx !== -1) {
    const br = nr + dr;
    const bc = nc + dc;
    if (!isTilePushable(br, bc)) return;

    state.undoStack.push(cloneSnapshot());

    const pushedBox = state.boxes[boxIdx];
    if (isGapAt(br, bc)) {
      // Premostenie diery v kerningu
      state.boxes.splice(boxIdx, 1);
      state.gaps = state.gaps.filter((g) => !(g.r === br && g.c === bc));
      state.bridged.push({ r: br, c: bc, label: pushedBox.label });
    } else {
      state.boxes[boxIdx] = { ...pushedBox, r: br, c: bc };
    }

    state.player = { r: nr, c: nc };
    state.moves += 1;
    applySwitchAt(nr, nc);
  } else {
    if (!isTileWalkable(nr, nc)) return;
    state.undoStack.push(cloneSnapshot());
    state.player = { r: nr, c: nc };
    state.moves += 1;
    applySwitchAt(nr, nc);
  }

  // Kontrola cieľa (G)
  const lvl = getLevel();
  if (lvl.grid[state.player.r][state.player.c] === 'G') {
    const parBonus = state.moves <= lvl.par ? 100 : Math.max(20, 100 - (state.moves - lvl.par) * 5);
    state.totalScore += 150 + parBonus;
    state.clearedLevels += 1;

    if (state.levelIdx + 1 >= PILCROW_LEVELS.length) {
      state.phase = 'all_clear';
      if (context && context.store) {
        context.store.recordScore('pilcrow', state.totalScore, state.clearedLevels);
        if (typeof context.onStatsChange === 'function') {
          context.onStatsChange();
        }
      }
    } else {
      state.phase = 'level_clear';
    }
  }

  render();
}

function handleKeyDown(e) {
  if (state.phase === 'playing') {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      tryMove(-1, 0);
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      tryMove(1, 0);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      tryMove(0, -1);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      tryMove(0, 1);
    } else if (e.key === 'z' || e.key === 'Z') {
      e.preventDefault();
      undoMove();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      loadLevel(state.levelIdx, false);
    }
  } else if (state.phase === 'level_clear' && e.key === 'Enter') {
    e.preventDefault();
    loadLevel(state.levelIdx + 1, false);
  } else if (state.phase === 'all_clear' && e.key === 'Enter') {
    e.preventDefault();
    loadLevel(0, true);
  }
}

function renderCell(lvl, r, c) {
  const ch = lvl.grid[r][c];
  const isPlayer = state.player.r === r && state.player.c === c;
  const box = state.boxes.find((b) => b.r === r && b.c === c);
  const gap = isGapAt(r, c);
  const bridge = state.bridged.find((b) => b.r === r && b.c === c);

  let cellClass = 'p-cell p-cell-floor';
  let inner = '';

  if (ch === '#') {
    cellClass = 'p-cell p-cell-wall';
  } else if (ch === 'G') {
    cellClass = 'p-cell p-cell-goal';
    inner = '<span>✓</span><span class="p-sublabel">TLAČ</span>';
  } else if (gap) {
    cellClass = 'p-cell p-cell-gap';
    inner = '<span>~</span><span class="p-sublabel">KERN</span>';
  } else if (bridge) {
    cellClass = 'p-cell p-cell-bridged';
    inner = `<span>${bridge.label}</span><span class="p-sublabel">OK</span>`;
  } else if (ch === 'R') {
    cellClass = state.align === 'justify' ? 'p-cell p-cell-river-open' : 'p-cell p-cell-river-closed';
    inner = state.align === 'justify'
      ? '<span>‖</span><span class="p-sublabel">RIEKA</span>'
      : '<span>≡</span><span class="p-sublabel">VĽAVO</span>';
  } else if (ch === 'W') {
    cellClass = state.width === 'normal' ? 'p-cell p-cell-wide-open' : 'p-cell p-cell-wide-closed';
    inner = state.width === 'normal'
      ? '<span>↔</span><span class="p-sublabel">PRETEK</span>'
      : '<span>›‹</span><span class="p-sublabel">COND</span>';
  } else if (ch === 'P') {
    cellClass = !state.nbsp ? 'p-cell p-cell-prep-open' : 'p-cell p-cell-prep-closed';
    inner = !state.nbsp
      ? '<span>v_</span><span class="p-sublabel">KONIEC</span>'
      : '<span>&amp;</span><span class="p-sublabel">PEVNÁ</span>';
  } else if (ch === 'J') {
    cellClass = 'p-cell p-cell-switch';
    inner = '<span>J</span><span class="p-sublabel">ZAROV</span>';
  } else if (ch === 'C') {
    cellClass = 'p-cell p-cell-switch';
    inner = '<span>C</span><span class="p-sublabel">COND</span>';
  } else if (ch === 'N') {
    cellClass = 'p-cell p-cell-switch';
    inner = '<span>N</span><span class="p-sublabel">NBSP</span>';
  }

  if (box) {
    inner = `<div class="p-token-box">${box.label}</div>`;
  }
  if (isPlayer) {
    inner = '<div class="p-token-player">¶</div>';
  }

  return `<div class="${cellClass}">${inner}</div>`;
}

function renderSidebar(lvl) {
  if (state.phase === 'level_clear' || state.phase === 'all_clear') {
    const isAll = state.phase === 'all_clear';
    return `
      <div class="feedback-panel is-correct" style="min-height: auto;">
        <div>
          <div class="feedback-status">${isAll ? 'VŠETKÝCH 6 STRÁN EXPORTOVANÝCH' : 'STRANA EXPORTOVANÁ · IMPRIMATUR'}</div>
          <h3 class="feedback-headline">${lvl.name} (${state.moves} ťahov · par ${lvl.par})</h3>
          <p class="feedback-note">${lvl.takeaway}</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-pilcrow-next">
            ${isAll ? 'Hrať odznova [Enter]' : 'Ďalší level [Enter]'}
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="press-inspector">
      <div class="feedback-status">${lvl.name}</div>
      <p class="feedback-note" style="font-size: 14px; margin-top: 8px;">${lvl.concept}</p>

      <div class="dpad-grid" aria-label="Ovládací kríž">
        <div></div>
        <button type="button" class="dpad-btn" data-dir="up" aria-label="Hore">↑</button>
        <div></div>
        <button type="button" class="dpad-btn" data-dir="left" aria-label="Vľavo">←</button>
        <button type="button" class="dpad-btn" data-dir="down" aria-label="Dole">↓</button>
        <button type="button" class="dpad-btn" data-dir="right" aria-label="Vpravo">→</button>
      </div>

      <div style="display: flex; justify-content: center; gap: 8px; margin-top: 12px;">
        <button type="button" class="btn" id="btn-pilcrow-undo" ${state.undoStack.length === 0 ? 'disabled' : ''}>Späť [Z]</button>
        <button type="button" class="btn" id="btn-pilcrow-reset">Reštart [R]</button>
      </div>
    </div>

    <div class="press-log">
      <div class="feedback-status">LEGENDA SADZOBNEJ MRIEŽKY</div>
      <div class="pilcrow-legend">
        <div class="legend-row"><span class="legend-chip" style="background: var(--swiss-red); color: #F9F8F4; border-radius: 50%;">¶</span> Hráč (Pilcrow) — dotlač sa na ✓ TLAČ</div>
        <div class="legend-row"><span class="legend-chip" style="background: #363532; color: #F9F8F4;">A</span> Kovová litera — dotlač ju do diery (~ KERN)</div>
        <div class="legend-row"><span class="legend-chip" style="border-color: #181817;">J</span> Prepínač zarovnania — zatvára RIEKY (‖)</div>
        <div class="legend-row"><span class="legend-chip" style="border-color: #181817;">C</span> Prepínač Condensed — zužuje PRETEK (↔)</div>
        <div class="legend-row"><span class="legend-chip" style="border-color: #181817;">N</span> Pevná medzera — odstraňuje predložku (v_)</div>
      </div>
    </div>
  `;
}

function render() {
  if (!rootEl) return;
  const lvl = getLevel();
  const cols = lvl.grid[0].length;

  let cellsHtml = '';
  for (let r = 0; r < lvl.grid.length; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      cellsHtml += renderCell(lvl, r, c);
    }
  }

  const levelTabs = PILCROW_LEVELS.map((l, idx) => `
    <button type="button" class="seg-btn ${idx === state.levelIdx ? 'is-active' : ''}" data-lvl-idx="${idx}">0${l.id}</button>
  `).join('');

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>05 / PILCROW // GRID</h2>
        <p>Priestorový typografický hlavolam. Oprav sadzbu na mriežke, aby si uvoľnil cestu k exportu.</p>
      </div>

      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">ŤAHY<strong>${state.moves}</strong> (PAR ${lvl.par})</div>
          <div class="hud-item">SKÓRE<strong>${state.totalScore}</strong></div>
        </div>
        <div class="segmented-bar" role="group" aria-label="Výber levelu">
          ${levelTabs}
        </div>
      </div>
    </div>

    <section class="pilcrow-layout">
      <div class="pilcrow-board-card">
        <div class="pilcrow-rules-strip">
          <span class="rule-pill ${state.align === 'justify' ? 'is-alert' : 'is-clean'}">
            ZAROVNANIE: ${state.align === 'justify' ? 'DO BLOKU (RIEKY!)' : 'ZÁSTAVKA VĽAVO'}
          </span>
          <span class="rule-pill ${state.width === 'normal' ? 'is-alert' : 'is-clean'}">
            ŠÍRKA REZU: ${state.width === 'normal' ? 'NORMAL' : 'CONDENSED'}
          </span>
          <span class="rule-pill ${state.nbsp ? 'is-clean' : ''}">
            PEVNÁ MEDZERA: ${state.nbsp ? 'AKTÍVNA' : 'VYPNUTÁ'}
          </span>
        </div>

        <div class="pilcrow-grid" style="grid-template-columns: repeat(${cols}, minmax(34px, 56px)); justify-content: center;">
          ${cellsHtml}
        </div>
      </div>

      <aside class="press-sidebar">
        ${renderSidebar(lvl)}
      </aside>
    </section>
  `;

  rootEl.querySelectorAll('[data-lvl-idx]').forEach((btn) => {
    btn.addEventListener('click', () => loadLevel(Number(btn.dataset.lvlIdx), false));
  });

  rootEl.querySelector('[data-dir="up"]')?.addEventListener('click', () => tryMove(-1, 0));
  rootEl.querySelector('[data-dir="down"]')?.addEventListener('click', () => tryMove(1, 0));
  rootEl.querySelector('[data-dir="left"]')?.addEventListener('click', () => tryMove(0, -1));
  rootEl.querySelector('[data-dir="right"]')?.addEventListener('click', () => tryMove(0, 1));

  rootEl.querySelector('#btn-pilcrow-undo')?.addEventListener('click', undoMove);
  rootEl.querySelector('#btn-pilcrow-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-pilcrow-next')?.addEventListener('click', () => {
    if (state.phase === 'all_clear') loadLevel(0, true);
    else loadLevel(state.levelIdx + 1, false);
  });
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;

  keyHandler = (e) => handleKeyDown(e);
  window.addEventListener('keydown', keyHandler);

  loadLevel(0, true);
}

export function unmount() {
  if (keyHandler) {
    window.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
  rootEl = null;
  context = null;
}
