/**
 * MODUL 08: COUNTER // FLIP
 * Plošinovka v pozitíve a negatíve (figúra ↔ pozadie):
 * [F] / [Shift] -> FLIP: pri dotyku s hranou prejdeš zo svetlého priestoru DO VNÚTRA tmavého písma (a naopak).
 * [E]           -> APERTÚRA: prepína Neogrotesk (uzavretý znak) ↔ Humanista (otvorená štrbina).
 */

const W_F = 920;
const H_F = 460;
const CELL = 20; // 46 x 23 čistá figúra-pozadie mriežka
const COLS = W_F / CELL;
const ROWS = H_F / CELL;

function buildMaskFromRects(inkRects, apertureGates, isOpen) {
  // 1 = INK (tmavé písmo), 0 = PAPER (svetlý priestor / vnútorný tvar)
  const g = new Uint8Array(COLS * ROWS);
  const fill = (x, y, w, h, val) => {
    const c0 = Math.max(0, Math.floor(x / CELL));
    const r0 = Math.max(0, Math.floor(y / CELL));
    const c1 = Math.min(COLS, Math.ceil((x + w) / CELL));
    const r1 = Math.min(ROWS, Math.ceil((y + h) / CELL));
    for (let r = r0; r < r1; r += 1) {
      for (let c = c0; c < c1; c += 1) {
        g[r * COLS + c] = val;
      }
    }
  };

  inkRects.forEach((rc) => fill(rc[0], rc[1], rc[2], rc[3], 1));
  // Ak je apertúra ZATVORENÁ (Neogrotesk), gate je INK (1) -> blokuje biely priestor, ale tvorí čierny most!
  // Ak je apertúra OTVORENÁ (Humanista), gate je PAPER (0) -> otvára východ z vnútorného tvaru!
  apertureGates.forEach((gt) => fill(gt[0], gt[1], gt[2], gt[3], isOpen ? 0 : 1));
  return g;
}

const FLIP_LEVELS = [
  {
    id: 1,
    name: '01 / ÚNIK Z UZAVRETÉHO „e“',
    takeaway: 'Uzavretá apertúra neogrotesku (Helvetica) uzatvára vnútorný tvar; otvorený humanistický rez púšťa svetlo a uľahčuje rozlíšenie „e“ a „c“.',
    hint: 'Si uväznený v bielom vnútornom tvare „e“! Stlač [E] Humanista (otvoríš apertúru), vyskoč von a dotkni sa tmavej pravej steny + stlač [F] Flip, aby si vošiel dnu k cieľu.',
    spawn: { x: 170, y: 260, inInk: false },
    goal: { x: 770, y: 270, inInk: true },
    initOpen: false,
    // Obrovské písmeno „e“ vľavo + veľké „H“ vpravo s cieľom vnútri tmavého drieku!
    inkRects: [
      // Okrajová podlaha
      [0, 420, 920, 40],
      // Písmeno „e“ (ľavá komora)
      [80, 100, 260, 40],  // horný oblúk
      [80, 100, 40, 280],  // ľavý driek
      [80, 340, 260, 40],  // dolný oblúk
      [300, 100, 40, 140], // horná pravá stena
      [120, 200, 220, 40], // priečka „e“
      // Pravé prepojenie + cieľová komora v tmavom tele znaku „H“
      [500, 200, 340, 140],
      [500, 100, 80, 320]
    ],
    // Apertúra „e“: v Neogrotesku uzavretá, v Humanistovi otvorená!
    apertureGates: [
      [300, 240, 40, 100]
    ]
  },
  {
    id: 2,
    name: '02 / POZITÍVNY MOST, NEGATÍVNY TUNEL',
    takeaway: 'Práca s figúrou a pozadím: to, čo v pozitíve tvorí priepasť, sa v negatíve mení na pevnú cestu (a uzavretá apertúra spojí tmavý tunel).',
    hint: 'Postav sa na tmavý blok, stlač [F] Flip a vojdi DO VNÚTRA tmavého mosta. Stlač [E] Neogrotesk, čím uzavrieš apertúru a premostíš tmavý tunel až na pravú stranu, potom [F] von na cieľ!',
    spawn: { x: 80, y: 210, inInk: false },
    goal: { x: 810, y: 190, inInk: false },
    initOpen: true,
    inkRects: [
      [0, 420, 920, 40],
      // Ľavá platforma (hrubý atrament)
      [40, 260, 260, 120],
      // Vysoká biela stena na povrchu (prekáža v pozitíve) — ale pod ňou vedie tmavý tunel!
      [300, 60, 60, 200],
      [300, 260, 120, 120],
      // Pravý blok
      [540, 260, 340, 120],
      // Horná stena blokujúca preskok v pozitíve
      [520, 60, 60, 200]
    ],
    // Tmavý most medzi x=420 a x=540 — existuje ako tmavý tunel LEN pri zatvorenej apertúre (Neogrotesk)!
    apertureGates: [
      [420, 260, 120, 120]
    ]
  },
  {
    id: 3,
    name: '03 / LABYRINT FIGÚRY A POZADIA',
    takeaway: 'Typograf vidí súčasne čierny tvar písmena aj biele vnútorné tvary okolo neho — obe vrstvy nesú rovnocennú informáciu.',
    hint: 'Striedaj [F] Flip (vnútri vs. vonku) a [E] Apertúra na prelomenie uzamknutých vnútorných komôr až do pravého horného rohu!',
    spawn: { x: 80, y: 340, inInk: false },
    goal: { x: 820, y: 120, inInk: false },
    initOpen: false,
    inkRects: [
      [0, 420, 920, 40],
      [40, 380, 180, 40],
      // Veľký tmavý „U“ tunel vedúci hore
      [200, 160, 100, 260],
      [200, 160, 240, 100],
      // Pravá komora „C“
      [540, 160, 340, 80],
      [540, 160, 80, 220],
      [540, 320, 340, 60],
      [800, 240, 80, 140]
    ],
    apertureGates: [
      [440, 160, 100, 100]
    ]
  }
];

let rootEl = null;
let context = null;
let rafId = null;
let lastTs = 0;
let kd = null;
let ku = null;

const input = { left: false, right: false, jump: false, jumpQueued: 0 };

let state = {
  levelIdx: 0,
  phase: 'playing',
  inInk: false, // false = POZITÍV (chodíš v bielom), true = NEGATÍV (chodíš v čiernom!)
  apertureOpen: false, // false = Neogrotesk, true = Humanista
  flash: 0,
  msg: '',
  msgTimer: 0,
  player: { x: 80, y: 200, w: 20, h: 24, vx: 0, vy: 0, onGround: false, coyote: 0 },
  score: 0
};

function getLevel() {
  return FLIP_LEVELS[state.levelIdx];
}

function getCurrentMask() {
  const lvl = getLevel();
  return buildMaskFromRects(lvl.inkRects, lvl.apertureGates, state.apertureOpen);
}

function cellIsWall(mask, c, r, inInk) {
  if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return true;
  const val = mask[r * COLS + c];
  // V Pozitíve (inInk=false) je stena INK (1). V Negatíve (inInk=true) je stena PAPER (0)!
  return inInk ? val === 0 : val === 1;
}

function rectCollides(mask, x, y, w, h, inInk) {
  const c0 = Math.floor(x / CELL);
  const r0 = Math.floor(y / CELL);
  const c1 = Math.floor((x + w - 0.01) / CELL);
  const r1 = Math.floor((y + h - 0.01) / CELL);
  for (let r = r0; r <= r1; r += 1) {
    for (let c = c0; c <= c1; c += 1) {
      if (cellIsWall(mask, c, r, inInk)) return true;
    }
  }
  return false;
}

function loadLevel(idx, resetScore = false) {
  if (resetScore) state.score = 0;
  state.levelIdx = idx;
  state.phase = 'playing';
  const lvl = getLevel();
  state.inInk = lvl.spawn.inInk;
  state.apertureOpen = lvl.initOpen;
  state.flash = 0;
  state.msg = '';
  state.msgTimer = 0;
  state.player = {
    x: lvl.spawn.x,
    y: lvl.spawn.y,
    w: 20,
    h: 24,
    vx: 0,
    vy: 0,
    onGround: false,
    coyote: 0
  };
  renderShell();
}

function flashMessage(txt) {
  state.msg = txt;
  state.msgTimer = 1.6;
}

function tryFlip() {
  if (state.phase !== 'playing') return;
  const mask = getCurrentMask();
  const nextInInk = !state.inInk;
  const p = state.player;

  // Smart Edge-Phase: skús nájsť najbližšiu voľnú pozíciu cez hranu figúry/pozadia!
  const offsets = [
    [0, p.h + 4],   // dole pod nohy (najčastejšie: skok do zeme!)
    [0, -(p.h + 4)], // hore nad hlavu (vynorenie z tunela!)
    [p.w + 4, 0],   // vpravo cez stenu
    [-(p.w + 4), 0], // vľavo cez stenu
    [p.w + 4, -8],
    [-(p.w + 4), -8],
    [0, p.h + 14],
    [0, -(p.h + 14)]
  ];

  for (let i = 0; i < offsets.length; i += 1) {
    const nx = p.x + offsets[i][0];
    const ny = p.y + offsets[i][1];
    if (nx < 4 || ny < 4 || nx + p.w > W_F - 4 || ny + p.h > H_F - 4) continue;
    if (!rectCollides(mask, nx, ny, p.w, p.h, nextInInk)) {
      p.x = nx;
      p.y = ny;
      p.vy = -120;
      state.inInk = nextInInk;
      state.flash = 0.35;
      updateButtons();
      return;
    }
  }

  flashMessage('DOTKNI SA HRANY PÍSMA PRE PREVRÁTENIE [F]');
}

function toggleAperture() {
  if (state.phase !== 'playing') return;
  const lvl = getLevel();
  const nextOpen = !state.apertureOpen;
  const nextMask = buildMaskFromRects(lvl.inkRects, lvl.apertureGates, nextOpen);
  const p = state.player;
  if (rectCollides(nextMask, p.x, p.y, p.w, p.h, state.inInk)) {
    flashMessage('USTÚP ZO ŠTRBINY APERTÚRY PRED PREPNAŤÍM [E]');
    return;
  }
  state.apertureOpen = nextOpen;
  state.flash = 0.2;
  updateButtons();
}

function stepPhysics(dt) {
  if (state.phase !== 'playing') return;
  if (state.flash > 0) state.flash = Math.max(0, state.flash - dt);
  if (state.msgTimer > 0) state.msgTimer = Math.max(0, state.msgTimer - dt);

  const mask = getCurrentMask();
  const p = state.player;
  const lvl = getLevel();

  const targetVx = (input.left ? -265 : 0) + (input.right ? 265 : 0);
  p.vx += (targetVx - p.vx) * Math.min(1, dt * (p.onGround ? 24 : 14));

  if (input.jumpQueued > 0) input.jumpQueued = Math.max(0, input.jumpQueued - dt);
  if (p.onGround) p.coyote = 0.11;
  else p.coyote = Math.max(0, p.coyote - dt);

  if (input.jumpQueued > 0 && p.coyote > 0) {
    p.vy = -575;
    p.onGround = false;
    p.coyote = 0;
    input.jumpQueued = 0;
  }

  p.vy += 1450 * dt;
  if (p.vy > 780) p.vy = 780;

  // Sub-stepped grid collision (nulové zasekávanie)
  const nx = p.x + p.vx * dt;
  if (!rectCollides(mask, nx, p.y, p.w, p.h, state.inInk)) {
    p.x = nx;
  } else {
    p.vx = 0;
  }

  const ny = p.y + p.vy * dt;
  if (!rectCollides(mask, p.x, ny, p.w, p.h, state.inInk)) {
    p.y = ny;
    p.onGround = false;
  } else {
    if (p.vy > 0) p.onGround = true;
    p.vy = 0;
  }

  // Cieľ
  if (state.inInk === lvl.goal.inInk && Math.hypot((p.x + p.w / 2) - lvl.goal.x, (p.y + p.h / 2) - lvl.goal.y) < 28) {
    state.score += 250;
    if (state.levelIdx + 1 >= FLIP_LEVELS.length) {
      state.phase = 'all_won';
      if (context && context.store) {
        context.store.recordScore('counterFlip', state.score, FLIP_LEVELS.length);
        context.onStatsChange?.();
      }
    } else {
      state.phase = 'won';
    }
    renderShell();
  }
}

function drawFrame() {
  const canvas = rootEl?.querySelector('#counter-flip-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const lvl = getLevel();
  const mask = getCurrentMask();

  // Farby sa pri FLIP vizuálne prehodia (figúra ↔ pozadie)!
  const bgCol = state.inInk ? '#181817' : '#F3F1EC';
  const solidCol = state.inInk ? '#F3F1EC' : '#181817';

  ctx.fillStyle = bgCol;
  ctx.fillRect(0, 0, W_F, H_F);

  // Vykresli steny (v Pozitíve sú steny INK=1; v Negatíve sú steny PAPER=0)
  ctx.fillStyle = solidCol;
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      if (cellIsWall(mask, c, r, state.inInk)) {
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
      }
    }
  }

  // Zvýrazni štrbinu APERTÚRY jemným červeným rámčekom
  lvl.apertureGates.forEach((gt) => {
    ctx.save();
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(gt[0] + 1, gt[1] + 1, gt[2] - 2, gt[3] - 2);
    ctx.font = '600 9.5px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#D13223';
    ctx.fillText(state.apertureOpen ? 'OTVORENÁ' : 'UZAVRETÁ', gt[0] + 4, gt[1] - 5);
    ctx.restore();
  });

  // Cieľová značka
  ctx.save();
  ctx.beginPath();
  ctx.arc(lvl.goal.x, lvl.goal.y, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#D13223';
  ctx.fill();
  ctx.fillStyle = '#F9F8F4';
  ctx.font = '700 10px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('OK', lvl.goal.x, lvl.goal.y + 4);
  ctx.restore();

  // Hráč
  const p = state.player;
  ctx.fillStyle = '#D13223';
  ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillStyle = '#F9F8F4';
  ctx.font = '700 14px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(state.inInk ? '−' : '+', p.x + p.w / 2, p.y + 17);
  ctx.textAlign = 'left';

  // HUD v rohu plátna
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#D13223';
  ctx.fillText(state.inInk ? 'REŽIM: NEGATÍV (VNÚTRI PÍSMA)' : 'REŽIM: POZITÍV (BIELY PRIESTOR)', 16, 24);

  if (state.msgTimer > 0) {
    ctx.fillStyle = '#D13223';
    ctx.fillRect(W_F / 2 - 190, 12, 380, 26);
    ctx.fillStyle = '#F9F8F4';
    ctx.textAlign = 'center';
    ctx.fillText(state.msg, W_F / 2, 29);
    ctx.textAlign = 'left';
  }
}

function updateButtons() {
  if (!rootEl) return;
  const fBtn = rootEl.querySelector('#cf-btn-flip');
  const eBtn = rootEl.querySelector('#cf-btn-aper');
  if (fBtn) {
    fBtn.textContent = state.inInk ? '[F] REŽIM: NEGATÍV (VNÚTRI)' : '[F] REŽIM: POZITÍV (VONKU)';
    fBtn.classList.toggle('is-on', state.inInk);
  }
  if (eBtn) {
    eBtn.textContent = state.apertureOpen ? '[E] APERTÚRA: HUMANISTA (OTVORENÁ)' : '[E] APERTÚRA: NEOGROTESK (UZAVRETÁ)';
    eBtn.classList.toggle('is-on', state.apertureOpen);
  }
}

function startLoop() {
  stopLoop();
  lastTs = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.032, (now - lastTs) / 1000);
    lastTs = now;
    stepPhysics(dt);
    drawFrame();
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function stopLoop() {
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
}

function renderShell() {
  if (!rootEl) return;
  const lvl = getLevel();
  const lvlTabs = FLIP_LEVELS.map((l, i) => `
    <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-cf-lvl="${i}">0${l.id}</button>
  `).join('');

  const bottomHtml = (state.phase === 'won' || state.phase === 'all_won')
    ? `
      <div class="feedback-panel is-correct" style="min-height: auto; margin-top: 16px;">
        <div>
          <div class="feedback-status">${state.phase === 'all_won' ? 'VŠETKY KOMORY PREVRÁTENÉ' : 'LEVEL DOKONČENÝ'}</div>
          <h3 class="feedback-headline">${lvl.name}</h3>
          <p class="feedback-note">${lvl.takeaway}</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-cf-next">
            ${state.phase === 'all_won' ? 'Hrať odznova [Enter]' : 'Ďalší level [Enter]'}
          </button>
        </div>
      </div>
    `
    : `
      <div class="axis-controls-bar" style="grid-template-columns: repeat(2, 1fr);">
        <button type="button" class="btn btn-toggle" id="cf-btn-flip"></button>
        <button type="button" class="btn btn-toggle" id="cf-btn-aper"></button>
      </div>
      <div class="press-inspector" style="margin-top: 12px;">
        <div class="feedback-status">${lvl.name} · POHYB: ← → + MEDZERNÍK · FLIP: F / SHIFT · APERTÚRA: E</div>
        <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${lvl.hint}</p>
      </div>
    `;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>08 / COUNTER // FLIP</h2>
        <p>Prevracaj figúru a pozadie pri dotyku hrany [F] a otváraj alebo zatváraj apertúru písma [E].</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">SKÓRE<strong>${state.score}</strong></div>
        </div>
        <div class="segmented-bar">${lvlTabs}</div>
        <button type="button" class="btn" id="btn-cf-reset">Reštart [R]</button>
      </div>
    </div>

    <div class="game-canvas-card">
      <canvas id="counter-flip-canvas" class="game-canvas" width="${W_F}" height="${H_F}"></canvas>
    </div>

    ${bottomHtml}
  `;

  updateButtons();
  rootEl.querySelectorAll('[data-cf-lvl]').forEach((b) => {
    b.addEventListener('click', () => loadLevel(Number(b.dataset.cfLvl), false));
  });
  rootEl.querySelector('#cf-btn-flip')?.addEventListener('click', tryFlip);
  rootEl.querySelector('#cf-btn-aper')?.addEventListener('click', toggleAperture);
  rootEl.querySelector('#btn-cf-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-cf-next')?.addEventListener('click', () => {
    if (state.phase === 'all_won') loadLevel(0, true);
    else loadLevel(state.levelIdx + 1, false);
  });
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;
  input.left = false;
  input.right = false;
  input.jump = false;
  input.jumpQueued = 0;

  kd = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); input.left = true; }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); input.right = true; }
    else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
      e.preventDefault();
      if (!input.jump) input.jumpQueued = 0.14;
      input.jump = true;
    }
    else if (e.key === 'f' || e.key === 'F' || e.key === 'Shift') { e.preventDefault(); tryFlip(); }
    else if (e.key === 'e' || e.key === 'E' || e.key === 'q' || e.key === 'Q') { e.preventDefault(); toggleAperture(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); loadLevel(state.levelIdx, false); }
    else if (e.key === 'Enter' && (state.phase === 'won' || state.phase === 'all_won')) {
      e.preventDefault();
      if (state.phase === 'all_won') loadLevel(0, true);
      else loadLevel(state.levelIdx + 1, false);
    }
  };

  ku = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') input.left = false;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') input.right = false;
    else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') input.jump = false;
  };

  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);

  loadLevel(0, true);
  startLoop();
}

export function unmount() {
  stopLoop();
  if (kd) window.removeEventListener('keydown', kd);
  if (ku) window.removeEventListener('keyup', ku);
  kd = null;
  ku = null;
  rootEl = null;
  context = null;
}
