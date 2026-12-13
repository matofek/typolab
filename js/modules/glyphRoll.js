/**
 * MODUL 05: GLYPH // ROLL
 * Nápad používateľa: Obrovské svetlé písmeno na tmavom pozadí.
 * Vnútri tela znaku je tmavá gulička pod vplyvom gravitácie.
 * Šípky ← → otáčajú celým písmom okolo osi guličky — tá kopíruje vnútorný obvod litery.
 *
 * Technické jadro:
 * - Reálny font vyrenderovaný na skryté plátno -> Chamfer 3-4 Distance Field (SDF).
 * - Presné kolízie a hladké kotúľanie po akýchkoľvek Bézierových oblúkoch.
 * - BFS garancia dosiahnuteľnosti cieľa (cieľ je vždy v najvzdialenejšom dosiahnuteľnom bode).
 * - SPACE = Optický Bold Boost (dočasne zosilní vlasové ťahy napr. v Bodoni).
 */

const GLYPH_LEVELS = [
  {
    id: 1,
    glyph: 'S',
    fontName: 'Inter Bold',
    fontCSS: '700 285px "Inter", sans-serif',
    category: 'Monolineárny neogrotesk',
    hint: 'Rovnomerná šírka ťahu po celej dĺžke S. Vyskúšaj plynulé otáčanie šípkami ← →.',
    boldNeeded: false,
    strokeBoost: 8
  },
  {
    id: 2,
    glyph: 'g',
    fontName: 'EB Garamond',
    fontCSS: '500 275px "EB Garamond", Georgia, serif',
    category: 'Renesančná antikva',
    hint: 'Dvojposchodové „g“ má úzky krk a záchytné uško. Pätky a ohyby použi ako oporné vrecká.',
    boldNeeded: false,
    strokeBoost: 11
  },
  {
    id: 3,
    glyph: 'R',
    fontName: 'Bodoni Moda',
    fontCSS: '600 285px "Bodoni Moda", serif',
    category: 'Klasicistická antikva (Didone)',
    hint: 'Extrémny kontrast! Ak ťa zablokuje úzky vlasový ťah, podrž SPACE (Bold Boost) pre rozšírenie tunela.',
    boldNeeded: true,
    strokeBoost: 13
  },
  {
    id: 4,
    glyph: 'a',
    fontName: 'Playfair Display',
    fontCSS: '600 315px "Playfair Display", serif',
    category: 'Moderná titulková antikva',
    hint: 'Kvapkovité zakončenie na vrchu „a“ slúži ako prírodná záchytná komora pri otočení o 180°.',
    boldNeeded: true,
    strokeBoost: 12
  },
  {
    id: 5,
    glyph: '&',
    fontName: 'Libre Baskerville',
    fontCSS: '700 275px "Libre Baskerville", Georgia, serif',
    category: 'Prechodová antikva · Finálny labyrint',
    hint: 'Prekĺzni cez kríženie slučiek ampersandu a zozbieraj všetky 3 kontrolné body po ceste k cieľu.',
    boldNeeded: true,
    strokeBoost: 12
  }
];

const MASK_N = 360;
const BALL_R_GRID = 6.2; // v súradniciach 360x360 masky (12.4 px v displeji pri scale 2)

let rootEl = null;
let context = null;
let rafId = null;
let lastTs = 0;
let keyDownHandler = null;
let keyUpHandler = null;

const keys = { left: false, right: false, boost: false };

let state = {
  levelIdx: 0,
  phase: 'playing', // 'playing' | 'won' | 'all_won'
  cameraMode: 'lockX', // 'lockX' | 'fog' | 'full'
  theta: 0,
  omega: 0,
  ball: { x: 180, y: 180, vx: 0, vy: 0 },
  spawn: { x: 180, y: 180 },
  goal: { x: 180, y: 100 },
  dots: [],
  collected: 0,
  boostEnergy: 100,
  boostActive: false,
  elapsed: 0,
  score: 0,
  revealZoom: 1,
  regularSDF: null,
  boldSDF: null,
  regularCanvas: null,
  boldCanvas: null
};

function computeChamferSDF(maskBinary, N) {
  const INF = 1e6;
  const d = new Float32Array(N * N);
  for (let i = 0; i < N * N; i += 1) {
    d[i] = maskBinary[i] ? INF : 0;
  }
  // Forward pass (3-4 Chamfer metric -> /3 = Euclidean approximation)
  for (let y = 1; y < N - 1; y += 1) {
    const row = y * N;
    for (let x = 1; x < N - 1; x += 1) {
      const idx = row + x;
      let v = d[idx];
      if (v === 0) continue;
      const a = d[idx - 1] + 3;
      const b = d[idx - N] + 3;
      const c = d[idx - N - 1] + 4;
      const e = d[idx - N + 1] + 4;
      if (a < v) v = a;
      if (b < v) v = b;
      if (c < v) v = c;
      if (e < v) v = e;
      d[idx] = v;
    }
  }
  // Backward pass
  for (let y = N - 2; y >= 1; y -= 1) {
    const row = y * N;
    for (let x = N - 2; x >= 1; x -= 1) {
      const idx = row + x;
      let v = d[idx];
      if (v === 0) continue;
      const a = d[idx + 1] + 3;
      const b = d[idx + N] + 3;
      const c = d[idx + N + 1] + 4;
      const e = d[idx + N - 1] + 4;
      if (a < v) v = a;
      if (b < v) v = b;
      if (c < v) v = c;
      if (e < v) v = e;
      d[idx] = v;
    }
  }
  for (let i = 0; i < N * N; i += 1) {
    d[i] = d[i] >= INF * 0.5 ? 0 : d[i] / 3.0;
  }
  return d;
}

function buildGlyphMask(level, strokeExtra) {
  const c = document.createElement('canvas');
  c.width = MASK_N;
  c.height = MASK_N;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, MASK_N, MASK_N);

  ctx.font = level.fontCSS;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Optické vycentrovanie skutočného bounding boxu znaku
  const m = ctx.measureText(level.glyph);
  const asc = m.actualBoundingBoxAscent || 120;
  const desc = m.actualBoundingBoxDescent || 40;
  const offsetY = (asc - desc) / 2;

  ctx.fillStyle = '#F3F1EC';
  ctx.fillText(level.glyph, MASK_N / 2, MASK_N / 2 + offsetY * 0.85);
  if (strokeExtra > 0) {
    ctx.strokeStyle = '#F3F1EC';
    ctx.lineJoin = 'round';
    ctx.lineWidth = strokeExtra;
    ctx.strokeText(level.glyph, MASK_N / 2, MASK_N / 2 + offsetY * 0.85);
  }

  const img = ctx.getImageData(0, 0, MASK_N, MASK_N).data;
  const bin = new Uint8Array(MASK_N * MASK_N);
  for (let i = 0; i < MASK_N * MASK_N; i += 1) {
    bin[i] = img[i * 4] > 128 ? 1 : 0;
  }

  const sdf = computeChamferSDF(bin, MASK_N);
  return { canvas: c, sdf };
}

function findSpawnGoalAndDots(sdfNav, sdfReg) {
  const N = MASK_N;
  const minR = BALL_R_GRID + 0.5;

  // 1. Nájdi najnižší bezpečný bod (najväčšie Y) v dolnej časti písmena pre štart
  let spawn = null;
  for (let y = N - 12; y >= 12; y -= 1) {
    let bestX = -1;
    let bestD = 0;
    for (let x = 12; x < N - 12; x += 1) {
      const d = sdfReg[y * N + x];
      if (d >= BALL_R_GRID + 1.5 && d > bestD) {
        bestD = d;
        bestX = x;
      }
    }
    if (bestX !== -1) {
      spawn = { x: bestX, y };
      break;
    }
  }
  if (!spawn) {
    // Fallback na najširší bod v sdfNav
    let maxD = 0;
    spawn = { x: N / 2, y: N / 2 };
    for (let y = 12; y < N - 12; y += 2) {
      for (let x = 12; x < N - 12; x += 2) {
        const d = sdfNav[y * N + x];
        if (d > maxD) {
          maxD = d;
          spawn = { x, y };
        }
      }
    }
  }

  // 2. BFS po všetkých dosiahnuteľných pixeloch (krok 2 px pre rýchlosť)
  const step = 2;
  const cols = Math.floor(N / step);
  const distMap = new Int32Array(cols * cols).fill(-1);
  const qx = new Int16Array(cols * cols);
  const qy = new Int16Array(cols * cols);
  let head = 0;
  let tail = 0;

  const sx = Math.floor(spawn.x / step);
  const sy = Math.floor(spawn.y / step);
  distMap[sy * cols + sx] = 0;
  qx[tail] = sx;
  qy[tail] = sy;
  tail += 1;

  let farX = spawn.x;
  let farY = spawn.y;
  let maxDist = 0;
  const reachable = [];

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (head < tail) {
    const cx = qx[head];
    const cy = qy[head];
    head += 1;
    const cd = distMap[cy * cols + cx];
    const px = cx * step;
    const py = cy * step;

    if (sdfNav[py * N + px] >= BALL_R_GRID + 1.4) {
      reachable.push({ x: px, y: py, d: cd });
      if (cd > maxDist) {
        maxDist = cd;
        farX = px;
        farY = py;
      }
    }

    for (let k = 0; k < 4; k += 1) {
      const nx = cx + dirs[k][0];
      const ny = cy + dirs[k][1];
      if (nx <= 1 || ny <= 1 || nx >= cols - 2 || ny >= cols - 2) continue;
      const nIdx = ny * cols + nx;
      if (distMap[nIdx] !== -1) continue;
      if (sdfNav[(ny * step) * N + (nx * step)] >= minR) {
        distMap[nIdx] = cd + 1;
        qx[tail] = nx;
        qy[tail] = ny;
        tail += 1;
      }
    }
  }

  // 3. Vyber 3 zberateľné body pozdĺž trasy (25 %, 55 %, 80 % geodetickej vzdialenosti)
  const dots = [];
  const targets = [0.28, 0.56, 0.80];
  targets.forEach((ratio) => {
    const targetD = Math.round(maxDist * ratio);
    let best = null;
    let bestDiff = 1e9;
    for (let i = 0; i < reachable.length; i += 1) {
      const p = reachable[i];
      const diff = Math.abs(p.d - targetD);
      const tooClose = dots.some((dt) => Math.hypot(dt.x - p.x, dt.y - p.y) < 34);
      if (!tooClose && diff < bestDiff) {
        bestDiff = diff;
        best = p;
      }
    }
    if (best) {
      dots.push({ x: best.x, y: best.y, taken: false });
    }
  });

  return {
    spawn,
    goal: { x: farX, y: farY },
    dots
  };
}

function sampleSDF(sdf, x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  if (ix < 1 || iy < 1 || ix >= MASK_N - 2 || iy >= MASK_N - 2) return 0;
  const fx = x - ix;
  const fy = y - iy;
  const i00 = sdf[iy * MASK_N + ix];
  const i10 = sdf[iy * MASK_N + ix + 1];
  const i01 = sdf[(iy + 1) * MASK_N + ix];
  const i11 = sdf[(iy + 1) * MASK_N + ix + 1];
  const top = i00 + (i10 - i00) * fx;
  const bot = i01 + (i11 - i01) * fx;
  return top + (bot - top) * fy;
}

function loadLevel(idx, resetScore = false) {
  if (resetScore) state.score = 0;
  state.levelIdx = idx;
  state.phase = 'playing';
  state.theta = 0;
  state.omega = 0;
  state.boostEnergy = 100;
  state.boostActive = false;
  state.elapsed = 0;
  state.collected = 0;
  state.revealZoom = state.cameraMode === 'fog' ? 2.15 : 1.0;

  const level = GLYPH_LEVELS[idx];
  const reg = buildGlyphMask(level, 0);
  const bld = buildGlyphMask(level, level.strokeBoost);

  state.regularCanvas = reg.canvas;
  state.regularSDF = reg.sdf;
  state.boldCanvas = bld.canvas;
  state.boldSDF = bld.sdf;

  const navSDF = level.boldNeeded ? bld.sdf : reg.sdf;
  const layout = findSpawnGoalAndDots(navSDF, reg.sdf);

  state.spawn = layout.spawn;
  state.goal = layout.goal;
  state.dots = layout.dots;
  state.ball = { x: layout.spawn.x, y: layout.spawn.y, vx: 0, vy: 0 };

  renderShell();
}

function stepPhysics(dt) {
  if (state.phase !== 'playing') {
    if (state.cameraMode === 'fog') {
      state.revealZoom += (1.0 - state.revealZoom) * Math.min(1, dt * 4);
    }
    return;
  }

  state.elapsed += dt;

  // Otáčanie písmena: šípka vpravo otočí písmeno proti smeru hod. ručičiek,
  // takže pravá strana klesne a gulička sa kotúľa DOPRAVA po obvode!
  const targetOmega = (keys.left ? 2.15 : 0) + (keys.right ? -2.15 : 0);
  state.omega += (targetOmega - state.omega) * Math.min(1, dt * 11);
  state.theta += state.omega * dt;

  // Bold Boost energia (SPACE)
  if (keys.boost && state.boostEnergy > 4) {
    state.boostActive = true;
    state.boostEnergy = Math.max(0, state.boostEnergy - dt * 36);
  } else {
    state.boostActive = false;
    state.boostEnergy = Math.min(100, state.boostEnergy + dt * 22);
  }

  const sdf = state.boostActive ? state.boldSDF : state.regularSDF;
  if (!sdf) return;

  // Gravitácia v lokálnych súradniciach písmena (obrazovka dole = (sin θ, cos θ))
  const G = 420;
  const gx = Math.sin(state.theta) * G;
  const gy = Math.cos(state.theta) * G;

  const substeps = 5;
  const h = dt / substeps;
  const b = state.ball;

  for (let s = 0; s < substeps; s += 1) {
    b.vx += gx * h;
    b.vy += gy * h;

    // Jemné trenie vzduchu
    const damp = Math.pow(0.985, h * 60);
    b.vx *= damp;
    b.vy *= damp;

    // Max rýchlosť proti tunelovaniu
    const spd = Math.hypot(b.vx, b.vy);
    if (spd > 280) {
      b.vx = (b.vx / spd) * 280;
      b.vy = (b.vy / spd) * 280;
    }

    b.x += b.vx * h;
    b.y += b.vy * h;

    // Kolízia s vnútornou stenou písmena cez SDF
    const d = sampleSDF(sdf, b.x, b.y);
    if (d < BALL_R_GRID) {
      const eps = 1.2;
      const nxRaw = sampleSDF(sdf, b.x + eps, b.y) - sampleSDF(sdf, b.x - eps, b.y);
      const nyRaw = sampleSDF(sdf, b.x, b.y + eps) - sampleSDF(sdf, b.x, b.y - eps);
      const len = Math.hypot(nxRaw, nyRaw);
      if (len > 0.0001) {
        const nx = nxRaw / len;
        const ny = nyRaw / len;
        const pen = BALL_R_GRID - d;
        b.x += nx * pen;
        b.y += ny * pen;

        const vn = b.vx * nx + b.vy * ny;
        if (vn < 0) {
          // Malý odraz (0.18) a hladké kĺzanie po kontúre písmena
          b.vx -= (1 + 0.18) * vn * nx;
          b.vy -= (1 + 0.18) * vn * ny;
        }
      }
    }
  }

  // Zber kontrolných bodov
  state.dots.forEach((dot) => {
    if (!dot.taken && Math.hypot(b.x - dot.x, b.y - dot.y) < BALL_R_GRID + 7) {
      dot.taken = true;
      state.collected += 1;
      state.score += 50;
      updateHudText();
    }
  });

  // Kontrola cieľa
  if (Math.hypot(b.x - state.goal.x, b.y - state.goal.y) < BALL_R_GRID + 9) {
    const timeBonus = Math.max(30, Math.round(200 - state.elapsed * 4));
    state.score += 150 + timeBonus;
    if (state.levelIdx + 1 >= GLYPH_LEVELS.length) {
      state.phase = 'all_won';
      if (context && context.store) {
        context.store.recordScore('glyphRoll', state.score, GLYPH_LEVELS.length);
        context.onStatsChange?.();
      }
    } else {
      state.phase = 'won';
    }
    renderShell();
  }
}

function drawFrame() {
  const canvas = rootEl?.querySelector('#glyph-roll-canvas');
  if (!canvas || !state.regularCanvas) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  // Tmavé atramentové pozadie (bez čistej #000000)
  ctx.fillStyle = '#181817';
  ctx.fillRect(0, 0, W, H);

  // Jemný technický kríž na pozadí (ukazuje zvislú os X, na ktorej drží gulička)
  ctx.save();
  ctx.strokeStyle = 'rgba(243, 241, 236, 0.09)';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(W / 2, 0);
  ctx.lineTo(W / 2, H);
  ctx.stroke();
  ctx.restore();

  const b = state.ball;
  const glyphImg = state.boostActive ? state.boldCanvas : state.regularCanvas;

  let scale = 1.48;
  let camX = W / 2;
  let camY = H / 2;
  let pivotX = MASK_N / 2;
  let pivotY = MASK_N / 2;

  if (state.cameraMode === 'lockX') {
    // Martinov nápad: gulička drží svoju polohu na osi X v strede plátna,
    // zatiaľ čo obrovské písmeno sa otáča priamo okolo nej a kopíruje jej obvod!
    scale = 1.52;
    pivotX = b.x;
    pivotY = b.y;
    camX = W / 2;
    camY = H * 0.56;
  } else if (state.cameraMode === 'fog') {
    scale = 1.48 * state.revealZoom;
    pivotX = b.x;
    pivotY = b.y;
    camX = W / 2;
    camY = H / 2;
  } else {
    scale = 1.22;
    pivotX = MASK_N / 2;
    pivotY = MASK_N / 2;
    camX = W / 2;
    camY = H / 2;
  }

  ctx.save();
  ctx.translate(camX, camY);
  ctx.rotate(state.theta);
  ctx.scale(scale, scale);
  ctx.translate(-pivotX, -pivotY);

  // Obrovské biele písmeno (#F3F1EC)
  ctx.drawImage(glyphImg, 0, 0);

  // Zberateľné kontrolné body
  state.dots.forEach((dot) => {
    if (dot.taken) return;
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#9A5B13';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#181817';
    ctx.stroke();
  });

  // Cieľ (švajčiarska červená terčová značka)
  const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.14;
  ctx.beginPath();
  ctx.arc(state.goal.x, state.goal.y, 8.5 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#D13223';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(state.goal.x, state.goal.y, 4.2, 0, Math.PI * 2);
  ctx.fillStyle = '#D13223';
  ctx.fill();

  // Čierna gulička vnútri bieleho písmena
  ctx.beginPath();
  ctx.arc(b.x, b.y, BALL_R_GRID, 0, Math.PI * 2);
  ctx.fillStyle = '#181817';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(b.x, b.y, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = state.boostActive ? '#D13223' : '#F3F1EC';
  ctx.fill();

  ctx.restore();

  // V režime HMLA (Discovery) pridaj radiačnú clonu okolo guličky, kým nedorazí do cieľa
  if (state.cameraMode === 'fog' && state.phase === 'playing') {
    const grad = ctx.createRadialGradient(camX, camY, 74, camX, camY, 210);
    grad.addColorStop(0, 'rgba(24, 24, 23, 0)');
    grad.addColorStop(0.7, 'rgba(24, 24, 23, 0.88)');
    grad.addColorStop(1, 'rgba(24, 24, 23, 0.99)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  // Indikátor uhla a Bold Boost baru v rohu plátna
  ctx.save();
  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = 'rgba(243, 241, 236, 0.72)';
  const deg = ((Math.round((state.theta * 180) / Math.PI) % 360) + 360) % 360;
  ctx.fillText(`ROTÁCIA: ${String(deg).padStart(3, '0')}°`, 18, 24);
  ctx.fillText(`BOLD BOOST [SPACE]`, 18, H - 28);

  ctx.fillStyle = 'rgba(243, 241, 236, 0.16)';
  ctx.fillRect(18, H - 20, 140, 7);
  ctx.fillStyle = state.boostActive ? '#D13223' : '#F3F1EC';
  ctx.fillRect(18, H - 20, Math.round(1.4 * state.boostEnergy), 7);
  ctx.restore();
}

function updateHudText() {
  const scoreEl = rootEl?.querySelector('#gr-score');
  const dotsEl = rootEl?.querySelector('#gr-dots');
  if (scoreEl) scoreEl.textContent = String(state.score);
  if (dotsEl) dotsEl.textContent = `${state.collected}/${state.dots.length}`;
}

function startLoop() {
  stopLoop();
  lastTs = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.035, (now - lastTs) / 1000);
    lastTs = now;
    stepPhysics(dt);
    drawFrame();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function renderShell() {
  if (!rootEl) return;
  const level = GLYPH_LEVELS[state.levelIdx];

  const lvlTabs = GLYPH_LEVELS.map((l, i) => `
    <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-gr-lvl="${i}">
      ${l.glyph}
    </button>
  `).join('');

  const bannerHtml = (state.phase === 'won' || state.phase === 'all_won')
    ? `
      <div class="feedback-panel is-correct" style="min-height: auto; margin-top: 16px;">
        <div>
          <div class="feedback-status">${state.phase === 'all_won' ? 'VŠETKÝCH 5 LITERIEK PREJDENÝCH' : 'CIEĽ DOSIAHNUTÝ'}</div>
          <h3 class="feedback-headline">${level.glyph} — ${level.fontName} (${level.category})</h3>
          <p class="feedback-note">Čas: ${state.elapsed.toFixed(1)} s · Zozbierané body: ${state.collected}/${state.dots.length}.</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-gr-next">
            ${state.phase === 'all_won' ? 'Hrať odznova [Enter]' : 'Ďalšie písmeno [Enter]'}
          </button>
        </div>
      </div>
    `
    : `
      <div class="press-inspector" style="margin-top: 16px;">
        <div class="feedback-status">${state.cameraMode === 'fog' ? 'REŽIM HMLA · ANONYMNÁ LITERA' : `${level.fontName.toUpperCase()} · ${level.category.toUpperCase()}`}</div>
        <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${level.hint}</p>
        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
          <button type="button" class="btn" id="btn-gr-rot-l">⟲ OTÁČAŤ VĽAVO [←]</button>
          <button type="button" class="btn" id="btn-gr-rot-r">⟳ OTÁČAŤ VPRAVO [→]</button>
          <button type="button" class="btn btn-primary" id="btn-gr-boost">BOLD BOOST [SPACE]</button>
        </div>
      </div>
    `;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>05 / GLYPH // ROLL</h2>
        <p>Otáčaj obrovským písmom okolo guličky — gravitácia a kontrast ťahov určujú cestu k červenému cieľu.</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">BODY<strong id="gr-dots">${state.collected}/${state.dots.length}</strong></div>
          <div class="hud-item">SKÓRE<strong id="gr-score">${state.score}</strong></div>
        </div>
        <div class="segmented-bar" role="group" aria-label="Kamera">
          <button type="button" class="seg-btn ${state.cameraMode === 'lockX' ? 'is-active' : ''}" data-gr-cam="lockX">Kotva X</button>
          <button type="button" class="seg-btn ${state.cameraMode === 'fog' ? 'is-active' : ''}" data-gr-cam="fog">Hmla Zoom</button>
          <button type="button" class="seg-btn ${state.cameraMode === 'full' ? 'is-active' : ''}" data-gr-cam="full">Celok</button>
        </div>
        <div class="segmented-bar" role="group" aria-label="Písmeno">
          ${lvlTabs}
        </div>
        <button type="button" class="btn" id="btn-gr-reset">Reštart [R]</button>
      </div>
    </div>

    <div class="game-canvas-card is-dark-stage">
      <canvas id="glyph-roll-canvas" class="game-canvas" width="920" height="470"></canvas>
    </div>

    ${bannerHtml}
  `;

  rootEl.querySelectorAll('[data-gr-lvl]').forEach((btn) => {
    btn.addEventListener('click', () => loadLevel(Number(btn.dataset.grLvl), false));
  });

  rootEl.querySelectorAll('[data-gr-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cameraMode = btn.dataset.grCam;
      state.revealZoom = state.cameraMode === 'fog' ? 2.15 : 1.0;
      renderShell();
    });
  });

  rootEl.querySelector('#btn-gr-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-gr-next')?.addEventListener('click', () => {
    if (state.phase === 'all_won') loadLevel(0, true);
    else loadLevel(state.levelIdx + 1, false);
  });

  // Podpora držania tlačidiel myšou / dotykom
  const bindHold = (selector, prop) => {
    const el = rootEl.querySelector(selector);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[prop] = true; });
    const release = () => { keys[prop] = false; };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointerleave', release);
    el.addEventListener('pointercancel', release);
  };
  bindHold('#btn-gr-rot-l', 'left');
  bindHold('#btn-gr-rot-r', 'right');
  bindHold('#btn-gr-boost', 'boost');
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;
  keys.left = false;
  keys.right = false;
  keys.boost = false;

  keyDownHandler = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
    else if (e.key === ' ') { e.preventDefault(); keys.boost = true; }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); loadLevel(state.levelIdx, false); }
    else if (e.key === 'Enter' && (state.phase === 'won' || state.phase === 'all_won')) {
      e.preventDefault();
      if (state.phase === 'all_won') loadLevel(0, true);
      else loadLevel(state.levelIdx + 1, false);
    }
  };

  keyUpHandler = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    else if (e.key === ' ') keys.boost = false;
  };

  window.addEventListener('keydown', keyDownHandler);
  window.addEventListener('keyup', keyUpHandler);

  const boot = () => {
    loadLevel(0, true);
    startLoop();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(boot);
  } else {
    boot();
  }
}

export function unmount() {
  stopLoop();
  if (keyDownHandler) window.removeEventListener('keydown', keyDownHandler);
  if (keyUpHandler) window.removeEventListener('keyup', keyUpHandler);
  keyDownHandler = null;
  keyUpHandler = null;
  rootEl = null;
  context = null;
}
