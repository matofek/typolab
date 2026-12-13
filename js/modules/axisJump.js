/**
 * MODUL 06: AXIS // JUMP
 * Plošinovka, kde v reálnom čase prepínaš 4 osi variabilného písma:
 * [1] x-height (Low ↔ High)      -> minuskuly fungujú ako výťahy k verzálkam
 * [2] Width (Condensed ↔ Extended)-> rozširuje mosty cez priepasti / otvára šachty
 * [3] Weight (Light ↔ Black)     -> Black uzatvára vnútorný tvar (counter), Light ho otvára, no tenké lávky praskajú
 * [4] Italic (Roman ↔ Italic)    -> nakláňa zvislé drieky na šikmé rampy
 */

const BASE_Y = 392;
const CAP_Y = 172;
const W_CANVAS = 920;
const H_CANVAS = 460;

const AXIS_LEVELS = [
  {
    id: 1,
    name: '01 / X-HEIGHT VÝŤAH & ŠÍRKA',
    takeaway: 'Vysoká x-height dvíha minuskuly k verzálkam; rez Extended prirodzene preklenuje horizontálny priestor.',
    hint: 'Vyskoč na minuskulu „x“ a stlač [1] High x-height — vynesie ťa na „H“. Pred priepasťou stlač [2] Extended.',
    spawn: { x: 64, y: BASE_Y - 30 },
    goal: { x: 842, y: 172 - 36 },
    initAxes: { xHigh: false, extended: false, black: true, italic: false },
    elements: [
      { kind: 'ground', x: 20, w: 185, label: 'účařie' },
      { kind: 'xLift', x: 215, w: 96, glyph: 'x' },
      { kind: 'capBlock', x: 335, w: 110, glyph: 'H' },
      // Priepasť 445..695 -> v Condensed má m len 80px (nedoskočíš), v Extended sa natiahne na 205px!
      { kind: 'widthSpan', cx: 575, y: 212, h: 24, wCond: 74, wExt: 218, glyph: 'm' },
      { kind: 'capBlock', x: 745, w: 150, glyph: 'T' }
    ]
  },
  {
    id: 2,
    name: '02 / VNÚTORNÝ TVAR (COUNTER) & KURZÍVA',
    takeaway: 'V hrubom reze Black sa vnútorné tvary (counters) uzatvárajú; v Light sa otvárajú, ale tenké ťahy strácajú stabilitu.',
    hint: 'Cez tučné „O“ neprejdeš — stlač [3] Light pre otvorenie vnútorného tvaru. Zvislý driek „I“ sklop na rampu klávesom [4] Italic.',
    spawn: { x: 58, y: BASE_Y - 30 },
    goal: { x: 840, y: 184 - 36 },
    initAxes: { xHigh: false, extended: false, black: true, italic: false },
    elements: [
      { kind: 'ground', x: 20, w: 330, label: 'účařie' },
      // Obrovské O s counter tunelom: v Black je otvor len 18px (hráč má 26px -> neprejde), v Light má 64px!
      { kind: 'counterWall', x: 210, topY: 185, botY: BASE_Y, w: 96, glyph: 'O' },
      // Krehký mostík v Light (praská po 0.65 s), pevný v Black!
      { kind: 'fragileSpan', x: 375, y: 344, w: 155, h: 20, glyph: '—' },
      { kind: 'ground', x: 545, w: 180, label: 'účařie' },
      // Zvislý driek I, ktorý sa pri [4] Italic nakloní na schodnú rampu z (590, BASE_Y) hore k (750, 184)
      { kind: 'italicRamp', xBase: 590, yBase: BASE_Y, height: 206, glyph: 'I' },
      { kind: 'capBlock', x: 752, yTop: 184, w: 144, glyph: 'A' }
    ]
  },
  {
    id: 3,
    name: '03 / SYSTÉMOVÁ KOMBINÁCIA',
    takeaway: 'Variabilné písmo mení priestor okolo seba: Condensed uvoľňuje vertikálny priechod, Light otvára counters a x-height + Italic riešia výšku.',
    hint: 'Stlač [2] Condensed, nech prepadneš šachtou, [3] Light cez vnútorný tvar „a“, potom [1] High x-height a [4] Italic k cieľu!',
    spawn: { x: 64, y: 152 - 30 },
    goal: { x: 844, y: 172 - 36 },
    initAxes: { xHigh: false, extended: true, black: true, italic: false },
    elements: [
      { kind: 'platform', x: 20, y: 152, w: 140, h: 22, glyph: 'F' },
      // V Extended upchá šachtu, v Condensed otvorí otvor pre pád dole!
      { kind: 'widthSpan', cx: 215, y: 152, h: 22, wCond: 52, wExt: 140, glyph: 'w' },
      { kind: 'ground', x: 165, w: 280, label: 'účařie' },
      { kind: 'counterWall', x: 318, topY: 205, botY: BASE_Y, w: 90, glyph: 'a' },
      { kind: 'xLift', x: 468, w: 94, glyph: 'n' },
      { kind: 'italicRamp', xBase: 585, yBase: 280, height: 108, glyph: 'l' },
      { kind: 'capBlock', x: 735, w: 162, glyph: 'E' }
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
  phase: 'playing', // 'playing' | 'won' | 'all_won'
  axes: { xHigh: false, extended: false, black: true, italic: false },
  anim: { xHigh: 0, extended: 0, black: 1, italic: 0 },
  player: { x: 60, y: 300, w: 22, h: 26, vx: 0, vy: 0, onGround: false, coyote: 0 },
  fragileTimers: {}, // elIdx -> { standingTime, brokenUntil }
  score: 0,
  deaths: 0
};

function getLevel() {
  return AXIS_LEVELS[state.levelIdx];
}

function loadLevel(idx, resetScore = false) {
  if (resetScore) {
    state.score = 0;
    state.deaths = 0;
  }
  state.levelIdx = idx;
  state.phase = 'playing';
  const lvl = getLevel();
  state.axes = { ...lvl.initAxes };
  state.anim = {
    xHigh: lvl.initAxes.xHigh ? 1 : 0,
    extended: lvl.initAxes.extended ? 1 : 0,
    black: lvl.initAxes.black ? 1 : 0,
    italic: lvl.initAxes.italic ? 1 : 0
  };
  state.player = {
    x: lvl.spawn.x,
    y: lvl.spawn.y,
    w: 22,
    h: 26,
    vx: 0,
    vy: 0,
    onGround: false,
    coyote: 0
  };
  state.fragileTimers = {};
  renderShell();
}

function toggleAxis(key) {
  if (state.phase !== 'playing') return;
  state.axes[key] = !state.axes[key];
  updateAxisButtons();
}

function buildColliders(lvl, nowSec) {
  const rects = [];
  const ramps = [];
  const xHVal = state.anim.xHigh;
  const extVal = state.anim.extended;
  const blkVal = state.anim.black;
  const itaVal = state.anim.italic;

  lvl.elements.forEach((el, idx) => {
    if (el.kind === 'ground') {
      rects.push({ x: el.x, y: BASE_Y, w: el.w, h: 68, kind: 'ground', el });
    } else if (el.kind === 'platform') {
      rects.push({ x: el.x, y: el.y, w: el.w, h: el.h, kind: 'platform', el });
    } else if (el.kind === 'capBlock') {
      const top = el.yTop || CAP_Y;
      rects.push({ x: el.x, y: top, w: el.w, h: BASE_Y - top + 68, kind: 'capBlock', el });
    } else if (el.kind === 'xLift') {
      const h = 92 + xHVal * 112; // 92px (Low) -> 204px (High, reaches right below CAP_Y!)
      const top = BASE_Y - h;
      rects.push({ x: el.x, y: top, w: el.w, h: h + 68, kind: 'xLift', el, liftDelta: true });
    } else if (el.kind === 'widthSpan') {
      const w = el.wCond + (el.wExt - el.wCond) * extVal;
      rects.push({ x: el.cx - w / 2, y: el.y, w, h: el.h, kind: 'widthSpan', el });
    } else if (el.kind === 'counterWall') {
      // Horná a dolná stena písmena O/a; medzera medzi nimi je counter!
      const totalH = el.botY - el.topY;
      const counterH = 68 - blkVal * 52; // Light = 68px (priechodné!), Black = 16px (zatvorené!)
      const gapTop = el.botY - 14 - counterH;
      const topH = Math.max(20, gapTop - el.topY);
      rects.push({ x: el.x, y: el.topY, w: el.w, h: topH, kind: 'counterTop', el });
      rects.push({ x: el.x, y: el.botY - 14, w: el.w, h: 14, kind: 'counterBot', el });
    } else if (el.kind === 'fragileSpan') {
      const st = state.fragileTimers[idx];
      const isBroken = st && st.brokenUntil > nowSec;
      if (!isBroken) {
        rects.push({ x: el.x, y: el.y, w: el.w, h: el.h, kind: 'fragileSpan', el, elIdx: idx });
      }
    } else if (el.kind === 'italicRamp') {
      if (itaVal < 0.45) {
        // Zvislá stena I (neprekonateľná)
        rects.push({ x: el.xBase + 56, y: el.yBase - el.height, w: 28, h: el.height, kind: 'italicWall', el });
      } else {
        // Sklopená rampa po ktorej vybehneš hore!
        ramps.push({
          x1: el.xBase,
          y1: el.yBase,
          x2: el.xBase + 158,
          y2: el.yBase - el.height,
          el
        });
      }
    }
  });

  return { rects, ramps };
}

function stepPhysics(dt) {
  if (state.phase !== 'playing') return;

  const prevXHigh = state.anim.xHigh;
  const speed = Math.min(1, dt * 8.5);
  state.anim.xHigh += ((state.axes.xHigh ? 1 : 0) - state.anim.xHigh) * speed;
  state.anim.extended += ((state.axes.extended ? 1 : 0) - state.anim.extended) * speed;
  state.anim.black += ((state.axes.black ? 1 : 0) - state.anim.black) * speed;
  state.anim.italic += ((state.axes.italic ? 1 : 0) - state.anim.italic) * speed;

  const liftDy = -(state.anim.xHigh - prevXHigh) * 112;
  const nowSec = performance.now() / 1000;
  const lvl = getLevel();
  const { rects, ramps } = buildColliders(lvl, nowSec);
  const p = state.player;

  // Ak hráč stojí na x-height výťahu, posuň ho spolu s ním hore
  if (p.onGround && Math.abs(liftDy) > 0.01) {
    const onLift = rects.some((r) => r.kind === 'xLift' && p.x + p.w > r.x + 2 && p.x < r.x + r.w - 2 && Math.abs((p.y + p.h) - r.y) < 10);
    if (onLift) {
      p.y += liftDy;
    }
  }

  // Horizontálny pohyb
  const targetVx = (input.left ? -285 : 0) + (input.right ? 285 : 0);
  const accel = p.onGround ? 24 : 14;
  p.vx += (targetVx - p.vx) * Math.min(1, dt * accel);

  // Jump buffering + coyote time
  if (input.jumpQueued > 0) input.jumpQueued = Math.max(0, input.jumpQueued - dt);
  if (p.onGround) p.coyote = 0.11;
  else p.coyote = Math.max(0, p.coyote - dt);

  if (input.jumpQueued > 0 && p.coyote > 0) {
    p.vy = -610;
    p.onGround = false;
    p.coyote = 0;
    input.jumpQueued = 0;
  }

  // Gravitácia
  p.vy += 1500 * dt;
  if (p.vy > 820) p.vy = 820;

  // Pohyb X + kolízie X
  p.x += p.vx * dt;
  p.x = Math.max(8, Math.min(W_CANVAS - p.w - 8, p.x));
  rects.forEach((r) => {
    if (p.x < r.x + r.w && p.x + p.w > r.x && p.y < r.y + r.h && p.y + p.h > r.y) {
      if (p.vx > 0) p.x = r.x - p.w;
      else if (p.vx < 0) p.x = r.x + r.w;
      p.vx = 0;
    }
  });

  // Pohyb Y + kolízie Y
  p.y += p.vy * dt;
  p.onGround = false;

  rects.forEach((r) => {
    if (p.x < r.x + r.w && p.x + p.w > r.x && p.y < r.y + r.h && p.y + p.h > r.y) {
      if (p.vy >= 0) {
        p.y = r.y - p.h;
        p.vy = 0;
        p.onGround = true;

        // Krehká Light lávka sa rozpadne po 0.65 s, ak si v reze Light!
        if (r.kind === 'fragileSpan' && !state.axes.black) {
          const st = state.fragileTimers[r.elIdx] || { standingTime: 0, brokenUntil: 0 };
          st.standingTime += dt;
          if (st.standingTime >= 0.65) {
            st.brokenUntil = nowSec + 2.2;
            st.standingTime = 0;
          }
          state.fragileTimers[r.elIdx] = st;
        }
      } else {
        p.y = r.y + r.h;
        p.vy = 0;
      }
    }
  });

  // Kolízia so sklopenou Italic rampou
  ramps.forEach((rmp) => {
    const footX = p.x + p.w / 2;
    if (footX >= rmp.x1 - 8 && footX <= rmp.x2 + 8) {
      const t = Math.max(0, Math.min(1, (footX - rmp.x1) / (rmp.x2 - rmp.x1)));
      const surfY = rmp.y1 + (rmp.y2 - rmp.y1) * t;
      if (p.vy >= -40 && p.y + p.h >= surfY - 12 && p.y + p.h <= surfY + 26) {
        p.y = surfY - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    }
  });

  // Pád pod účařie -> okamžitý čistý respawn
  if (p.y > H_CANVAS + 30) {
    state.deaths += 1;
    p.x = lvl.spawn.x;
    p.y = lvl.spawn.y;
    p.vx = 0;
    p.vy = 0;
  }

  // Cieľová vlajka
  if (Math.hypot((p.x + p.w / 2) - lvl.goal.x, (p.y + p.h / 2) - lvl.goal.y) < 28) {
    state.score += 250;
    if (state.levelIdx + 1 >= AXIS_LEVELS.length) {
      state.phase = 'all_won';
      if (context && context.store) {
        context.store.recordScore('axisJump', state.score, AXIS_LEVELS.length);
        context.onStatsChange?.();
      }
    } else {
      state.phase = 'won';
    }
    renderShell();
  }
}

function drawFrame() {
  const canvas = rootEl?.querySelector('#axis-jump-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const lvl = getLevel();
  const nowSec = performance.now() / 1000;
  const { rects, ramps } = buildColliders(lvl, nowSec);

  // Archívny papier
  ctx.fillStyle = '#F3F1EC';
  ctx.fillRect(0, 0, W_CANVAS, H_CANVAS);

  // Typografické vodiace linky (CAP, X-HEIGHT živý, BASELINE)
  const curXH = 92 + state.anim.xHigh * 112;
  const curXY = BASE_Y - curXH;

  ctx.save();
  ctx.font = '500 10px "IBM Plex Mono", monospace';

  ctx.strokeStyle = '#CFCBC2';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(0, CAP_Y);
  ctx.lineTo(W_CANVAS, CAP_Y);
  ctx.stroke();
  ctx.fillStyle = '#7F7D77';
  ctx.fillText('CAP-HEIGHT', 14, CAP_Y - 5);

  ctx.strokeStyle = 'rgba(209, 50, 35, 0.55)';
  ctx.beginPath();
  ctx.moveTo(0, curXY);
  ctx.lineTo(W_CANVAS, curXY);
  ctx.stroke();
  ctx.fillStyle = '#D13223';
  ctx.fillText(`X-HEIGHT (${state.axes.xHigh ? 'HIGH' : 'LOW'})`, 14, curXY - 5);

  ctx.setLineDash([]);
  ctx.strokeStyle = '#4D4C48';
  ctx.beginPath();
  ctx.moveTo(0, BASE_Y);
  ctx.lineTo(W_CANVAS, BASE_Y);
  ctx.stroke();
  ctx.fillStyle = '#4D4C48';
  ctx.fillText('BASELINE', 14, BASE_Y + 14);
  ctx.restore();

  // Vykresli bloky a písmená
  rects.forEach((r) => {
    ctx.save();
    if (r.kind === 'ground') {
      ctx.fillStyle = '#EAE7DF';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = '#181817';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x + r.w, r.y);
      ctx.stroke();
    } else if (r.kind === 'xLift') {
      ctx.fillStyle = state.axes.xHigh ? '#2B2A28' : '#3C3B38';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = '#D13223';
      ctx.fillRect(r.x, r.y, r.w, 5);
      ctx.font = '700 48px "Inter", sans-serif';
      ctx.fillStyle = 'rgba(243, 241, 236, 0.25)';
      ctx.textAlign = 'center';
      ctx.fillText(r.el.glyph, r.x + r.w / 2, r.y + 52);
    } else if (r.kind === 'widthSpan') {
      ctx.fillStyle = '#181817';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = '#F3F1EC';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(state.axes.extended ? '← EXTENDED →' : 'COND', r.x + r.w / 2, r.y + 15);
    } else if (r.kind === 'fragileSpan') {
      const st = state.fragileTimers[r.elIdx];
      const shake = (st && st.standingTime > 0 && !state.axes.black) ? Math.sin(nowSec * 55) * 3 : 0;
      ctx.fillStyle = state.axes.black ? '#181817' : '#9A5B13';
      ctx.fillRect(r.x + shake, r.y, r.w, state.axes.black ? r.h : 7);
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = state.axes.black ? '#F3F1EC' : '#9A5B13';
      ctx.textAlign = 'center';
      ctx.fillText(state.axes.black ? 'BLACK (PEVNÉ)' : 'LIGHT (KREHKÉ!)', r.x + r.w / 2, state.axes.black ? r.y + 13 : r.y - 6);
    } else if (r.kind === 'counterTop' || r.kind === 'counterBot') {
      ctx.fillStyle = state.axes.black ? '#181817' : '#3E3D3A';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      if (r.kind === 'counterTop') {
        ctx.font = '700 11px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#F3F1EC';
        ctx.textAlign = 'center';
        ctx.fillText(state.axes.black ? `${r.el.glyph} BLACK` : `${r.el.glyph} LIGHT`, r.x + r.w / 2, r.y + 22);
      }
    } else {
      ctx.fillStyle = '#181817';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      if (r.el?.glyph) {
        ctx.font = '700 56px "Inter", sans-serif';
        ctx.fillStyle = 'rgba(243, 241, 236, 0.22)';
        ctx.textAlign = 'center';
        ctx.fillText(r.el.glyph, r.x + r.w / 2, r.y + 62);
      }
    }
    ctx.restore();
  });

  // Sklopená Italic rampa
  ramps.forEach((rmp) => {
    ctx.save();
    ctx.strokeStyle = '#181817';
    ctx.lineWidth = 18;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(rmp.x1, rmp.y1);
    ctx.lineTo(rmp.x2, rmp.y2);
    ctx.stroke();

    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rmp.x1, rmp.y1 - 9);
    ctx.lineTo(rmp.x2, rmp.y2 - 9);
    ctx.stroke();
    ctx.restore();
  });

  // Cieľová vlajka IMPRIMATUR
  ctx.save();
  ctx.fillStyle = '#D13223';
  ctx.fillRect(lvl.goal.x - 2, lvl.goal.y - 26, 3, 56);
  ctx.fillRect(lvl.goal.x + 1, lvl.goal.y - 26, 38, 20);
  ctx.fillStyle = '#F9F8F4';
  ctx.font = '700 10px "IBM Plex Mono", monospace';
  ctx.fillText('OK', lvl.goal.x + 12, lvl.goal.y - 12);
  ctx.restore();

  // Hráč (červený typografický blok ¶)
  const p = state.player;
  ctx.save();
  ctx.fillStyle = '#D13223';
  ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillStyle = '#F9F8F4';
  ctx.font = '700 16px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('¶', p.x + p.w / 2, p.y + 19);
  ctx.restore();
}

function updateAxisButtons() {
  if (!rootEl) return;
  const map = {
    xHigh: ['#ax-btn-1', state.axes.xHigh ? '[1] X-HEIGHT: HIGH' : '[1] X-HEIGHT: LOW'],
    extended: ['#ax-btn-2', state.axes.extended ? '[2] WIDTH: EXTENDED' : '[2] WIDTH: CONDENSED'],
    black: ['#ax-btn-3', state.axes.black ? '[3] WEIGHT: BLACK' : '[3] WEIGHT: LIGHT'],
    italic: ['#ax-btn-4', state.axes.italic ? '[4] ITALIC: 15° RAMPA' : '[4] ITALIC: ROMAN 0°']
  };
  Object.entries(map).forEach(([k, [sel, text]]) => {
    const btn = rootEl.querySelector(sel);
    if (!btn) return;
    btn.textContent = text;
    btn.classList.toggle('is-on', state.axes[k]);
  });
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
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function renderShell() {
  if (!rootEl) return;
  const lvl = getLevel();
  const lvlTabs = AXIS_LEVELS.map((l, i) => `
    <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-ax-lvl="${i}">0${l.id}</button>
  `).join('');

  const bottomHtml = (state.phase === 'won' || state.phase === 'all_won')
    ? `
      <div class="feedback-panel is-correct" style="min-height: auto; margin-top: 16px;">
        <div>
          <div class="feedback-status">${state.phase === 'all_won' ? 'VŠETKY VARIABILNÉ LEVELY DOKONČENÉ' : 'LEVEL ZVLÁDNUTÝ'}</div>
          <h3 class="feedback-headline">${lvl.name}</h3>
          <p class="feedback-note">${lvl.takeaway}</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-ax-next">
            ${state.phase === 'all_won' ? 'Hrať odznova [Enter]' : 'Ďalší level [Enter]'}
          </button>
        </div>
      </div>
    `
    : `
      <div class="axis-controls-bar">
        <button type="button" class="btn btn-toggle" id="ax-btn-1"></button>
        <button type="button" class="btn btn-toggle" id="ax-btn-2"></button>
        <button type="button" class="btn btn-toggle" id="ax-btn-3"></button>
        <button type="button" class="btn btn-toggle" id="ax-btn-4"></button>
      </div>
      <div class="press-inspector" style="margin-top: 12px;">
        <div class="feedback-status">${lvl.name} · POHYB: ← → + MEDZERNÍK / W</div>
        <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${lvl.hint}</p>
      </div>
    `;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>06 / AXIS // JUMP</h2>
        <p>Plošinovka s variabilným písmom. Prepínaj osi klávesmi 1–4 priamo počas behu a skoku.</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">SKÓRE<strong>${state.score}</strong></div>
        </div>
        <div class="segmented-bar">${lvlTabs}</div>
        <button type="button" class="btn" id="btn-ax-reset">Reštart [R]</button>
      </div>
    </div>

    <div class="game-canvas-card">
      <canvas id="axis-jump-canvas" class="game-canvas" width="${W_CANVAS}" height="${H_CANVAS}"></canvas>
    </div>

    ${bottomHtml}
  `;

  updateAxisButtons();

  rootEl.querySelectorAll('[data-ax-lvl]').forEach((b) => {
    b.addEventListener('click', () => loadLevel(Number(b.dataset.axLvl), false));
  });
  rootEl.querySelector('#ax-btn-1')?.addEventListener('click', () => toggleAxis('xHigh'));
  rootEl.querySelector('#ax-btn-2')?.addEventListener('click', () => toggleAxis('extended'));
  rootEl.querySelector('#ax-btn-3')?.addEventListener('click', () => toggleAxis('black'));
  rootEl.querySelector('#ax-btn-4')?.addEventListener('click', () => toggleAxis('italic'));
  rootEl.querySelector('#btn-ax-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-ax-next')?.addEventListener('click', () => {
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
    else if (e.key === '1') toggleAxis('xHigh');
    else if (e.key === '2') toggleAxis('extended');
    else if (e.key === '3') toggleAxis('black');
    else if (e.key === '4') toggleAxis('italic');
    else if (e.key === 'r' || e.key === 'R') loadLevel(state.levelIdx, false);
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
