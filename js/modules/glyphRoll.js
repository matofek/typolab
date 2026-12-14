/**
 * MODUL 05: GLYPH // ROLL 2.0
 * Vektorovo ostrá fullscreen fyzikálna typografická hra (3 kapitoly: Znak → Slovo → Sadzba).
 *
 * Kľúčové mechaniky:
 * - Čistý vektorový render reálnych fontov na HiDPI plátno (žiadne rozpixelovanie ani pri 300 % zoome).
 * - Fyzika na skrytom 420×420 Chamfer Distance Fielde pre každý znak samostatne (podpora živého kerningu a prekladu).
 * - 3 typy guličiek:
 *     1) Červené (povinné anatomické uzly — pri 2/3 odomknú Tagovaciu diagnostiku)
 *     2) Okrové (bonusové mimo obrys — dosiahnuteľné cez Extended [E] alebo Bold Boost [SPACE])
 *     3) Čierne rizikové (hazard — pri náraze v rýchlosti odrazia guličku a strhnú body)
 * - Kapitola 1: Anatómia (najskôr objavovanie s popisom, potom hľadanie naslepo)
 * - Kapitola 2: Slovo (Alt + ←/→ alebo Q/W mení kerning do mínusu s 10 s odpočtom návratu)
 * - Kapitola 3: Sadzba (Alt + ↑/↓ alebo Q/W mení preklad riadkov / leading s 10 s odpočtom návratu)
 * - Tagovací terminál: feedback štýlu Mastermind („2 z 3 sedia“).
 */

const MASK_N = 420;
const HALF_N = MASK_N / 2;
const BALL_R = 7.0;

const LEVELS = [
  // =========================================================================
  // KAPITOLA 1: JEDEN ZNAK A ANATÓMIA
  // =========================================================================
  {
    id: 1,
    chapter: 'KAPITOLA 01 · ZNAK',
    title: '01 / Otvorené oblúky a chrbát',
    fontName: 'Inter Bold',
    category: 'Monolineárny neogrotesk',
    mode: 'single',
    anatomyBlind: false, // objavovanie — názvy sa odhaľujú hneď po dotknutí
    abilities: { extended: true, bold: false, kerning: false, leading: false },
    hazardCount: 0,
    zoom: 2.35,
    brief: 'Otáčaj písmom [← →] a preskúmaj jeho tvar. Drž [E] Extended, aby sa písmeno roztiahlo po okrovú guličku mimo obrys. Po 2/3 červených bodov stlač [T] Diagnostika.',
    slots: [
      { id: 's0', char: 'S', fontWeight: 700, fontSize: 310, fontFamily: '"Inter", sans-serif', strokeBoost: 14, baseX: 0, baseY: 0 }
    ],
    spawnAnchor: { slot: 0, rx: 0.0, ry: 0.86 },
    anatomyTargets: [
      { id: 'a1', slot: 0, label: 'CHRBÁT (SPINE)', rx: 0.0, ry: 0.50 },
      { id: 'a2', slot: 0, label: 'HORNÉ ZAKONČENIE', rx: 0.55, ry: 0.16 },
      { id: 'a3', slot: 0, label: 'DOLNÉ ZAKONČENIE', rx: -0.58, ry: 0.84 }
    ],
    tags: [
      { id: 'sans', label: 'Bezpätkové (Grotesk)', correct: true },
      { id: 'mono', label: 'Monolineárny ťah', correct: true },
      { id: 'xhigh', label: 'Otvorené zakončenia', correct: true },
      { id: 'hairserif', label: 'Vlasové pätky', correct: false },
      { id: 'dyn', label: 'Dynamický kontrast', correct: false },
      { id: 'oblique', label: 'Kaligrafická šikmá os', correct: false }
    ]
  },
  {
    id: 2,
    chapter: 'KAPITOLA 01 · ZNAK',
    title: '02 / Dvojposchodová anatómia',
    fontName: 'EB Garamond',
    category: 'Renesančná antikva',
    mode: 'single',
    anatomyBlind: false,
    abilities: { extended: true, bold: true, kerning: false, leading: false },
    hazardCount: 2,
    zoom: 2.45,
    brief: 'Pozor na tmavé pulzujúce rizikové guličky — v rýchlosti ťa odrazia. Využi [SPACE] Bold Boost pri úzkom krku a [E] Extended pre okrový bonus.',
    slots: [
      { id: 's0', char: 'g', fontWeight: 500, fontSize: 300, fontFamily: '"EB Garamond", Georgia, serif', strokeBoost: 18, baseX: 0, baseY: 0 }
    ],
    spawnAnchor: { slot: 0, rx: 0.0, ry: 0.88 },
    anatomyTargets: [
      { id: 'a1', slot: 0, label: 'SLUČKA (LOOP)', rx: -0.35, ry: 0.86 },
      { id: 'a2', slot: 0, label: 'OKO (BOWL)', rx: -0.35, ry: 0.34 },
      { id: 'a3', slot: 0, label: 'UŠKO (EAR)', rx: 0.62, ry: 0.14 }
    ],
    tags: [
      { id: 'ren', label: 'Renesančná antikva', correct: true },
      { id: 'med', label: 'Stredný kontrast ťahov', correct: true },
      { id: 'double', label: 'Dvojposchodová kresba', correct: true },
      { id: 'sans', label: 'Bezpätkové (Grotesk)', correct: false },
      { id: 'mono', label: 'Monolineárny ťah', correct: false },
      { id: 'slab', label: 'Egyptienkové pätky', correct: false }
    ]
  },
  {
    id: 3,
    chapter: 'KAPITOLA 01 · ZNAK',
    title: '03 / Vlasový kontrast (Hľadanie naslepo)',
    fontName: 'Bodoni Moda',
    category: 'Klasicistická antikva (Didone)',
    mode: 'single',
    anatomyBlind: true, // Hráč dostane názvy anatomických častí a hľadá ich sám!
    abilities: { extended: true, bold: true, kerning: false, leading: false },
    hazardCount: 2,
    zoom: 2.45,
    brief: 'Vlasové ťahy ťa nepustia bez [SPACE] Bold Boostu! Názvy častí sú teraz skryté — nájdi ich podľa tvaru a po 2/3 odomkni diagnostiku [T].',
    slots: [
      { id: 's0', char: 'R', fontWeight: 600, fontSize: 305, fontFamily: '"Bodoni Moda", serif', strokeBoost: 20, baseX: 0, baseY: 0 }
    ],
    spawnAnchor: { slot: 0, rx: -0.45, ry: 0.72 },
    anatomyTargets: [
      { id: 'a1', slot: 0, label: 'PÄTKA (SERIF)', rx: -0.62, ry: 0.94 },
      { id: 'a2', slot: 0, label: 'BRUŠKO (BOWL)', rx: 0.42, ry: 0.28 },
      { id: 'a3', slot: 0, label: 'CHVOST / NOHA (LEG)', rx: 0.65, ry: 0.90 }
    ],
    tags: [
      { id: 'hairserif', label: 'Vlasové pätky bez nábehu', correct: true },
      { id: 'dyn', label: 'Extrémny dynamický kontrast', correct: true },
      { id: 'vert', label: 'Zvislá os tieňovania', correct: true },
      { id: 'mono', label: 'Monolineárny ťah', correct: false },
      { id: 'sans', label: 'Geometrický grotesk', correct: false },
      { id: 'oblique', label: 'Šikmá kaligrafická os', correct: false }
    ]
  },

  // =========================================================================
  // KAPITOLA 2: SLOVO — KERNING (Alt + ←/→ s 10s odpočtom)
  // =========================================================================
  {
    id: 4,
    chapter: 'KAPITOLA 02 · SLOVO',
    title: '04 / Kerningový most (Alt + ←/→)',
    fontName: 'Playfair Display',
    category: 'Optický kerning šikmého páru',
    mode: 'word',
    anatomyBlind: true,
    abilities: { extended: true, bold: true, kerning: true, leading: false },
    hazardCount: 2,
    zoom: 2.05,
    kernMin: -180,
    kernMax: 40,
    kernScalePx: 0.48, // 100 em-jednotiek = 48 px posun
    brief: 'Začínaš v ľavom znaku. Stiahni KERNING do mínusu cez [Alt + ←] (alebo Q / tlačidlo −20), kým sa šikmé ramená nespoja! Máš 10 s prejsť do druhého písmena skôr, než odskočia späť.',
    slots: [
      { id: 's0', char: 'A', fontWeight: 600, fontSize: 280, fontFamily: '"Playfair Display", serif', strokeBoost: 16, baseX: -112, baseY: 0 },
      { id: 's1', char: 'V', fontWeight: 600, fontSize: 280, fontFamily: '"Playfair Display", serif', strokeBoost: 16, baseX: 112, baseY: 0 }
    ],
    spawnAnchor: { slot: 0, rx: -0.42, ry: 0.88 },
    anatomyTargets: [
      { id: 'a1', slot: 0, label: 'VRCHOL (APEX)', rx: 0.0, ry: 0.10 },
      { id: 'a2', slot: 1, label: 'SPODNÝ HROT (VERTEX)', rx: 0.0, ry: 0.90 },
      { id: 'a3', slot: 1, label: 'PRAVÉ RAMENO „V“', rx: 0.50, ry: 0.14 }
    ],
    tags: [
      { id: 'kernpair', label: 'Šikmý kerningový pár (AV)', correct: true },
      { id: 'dyn', label: 'Vysoký kontrast ťahov', correct: true },
      { id: 'trans', label: 'Moderná titulková antikva', correct: true },
      { id: 'mono', label: 'Monolineárny ťah', correct: false },
      { id: 'sans', label: 'Bezpätkové písmo', correct: false },
      { id: 'cond', label: 'Úzky rez (Condensed)', correct: false }
    ]
  },

  // =========================================================================
  // KAPITOLA 3: SADZBA — RIADKY A PREKLAD / LEADING (Alt + ↑/↓ s 10s odpočtom)
  // =========================================================================
  {
    id: 5,
    chapter: 'KAPITOLA 03 · SADZBA',
    title: '05 / Kolízia riadkov · Preklad (Alt + ↑/↓)',
    fontName: 'Libre Baskerville',
    category: 'Dvojriadková sadzba · Leading',
    mode: 'block',
    anatomyBlind: true,
    abilities: { extended: true, bold: true, kerning: false, leading: true },
    hazardCount: 3,
    zoom: 1.95,
    leadMin: -140,
    leadMax: 40,
    leadScalePx: 0.56,
    brief: 'Dva riadky sadzby nad sebou. Zníž PREKLAD RIADKOV cez [Alt + ↑] (alebo Q / tlačidlo −20), kým dolný doťah horného riadku nenarazí na spodný riadok! Máš 10 s prejsť dole.',
    slots: [
      { id: 's0', char: 'p', fontWeight: 700, fontSize: 235, fontFamily: '"Libre Baskerville", Georgia, serif', strokeBoost: 15, baseX: 0, baseY: -124 },
      { id: 's1', char: 'H', fontWeight: 700, fontSize: 235, fontFamily: '"Libre Baskerville", Georgia, serif', strokeBoost: 15, baseX: 0, baseY: 124 }
    ],
    spawnAnchor: { slot: 0, rx: 0.35, ry: 0.42 },
    anatomyTargets: [
      { id: 'a1', slot: 0, label: 'DOLNÝ DOŤAH (DESCENDER)', rx: -0.45, ry: 0.92 },
      { id: 'a2', slot: 1, label: 'PRIEČKA (CROSSBAR)', rx: 0.0, ry: 0.52 },
      { id: 'a3', slot: 1, label: 'PRAVÁ DOLNÁ PÄTKA', rx: 0.62, ry: 0.92 }
    ],
    tags: [
      { id: 'trans', label: 'Prechodová antikva', correct: true },
      { id: 'leading', label: 'Kolízia doťahov pri nízkom preklade', correct: true },
      { id: 'med', label: 'Stredný kontrast + nábehové pätky', correct: true },
      { id: 'sans', label: 'Bezpätkové písmo', correct: false },
      { id: 'kernpair', label: 'Horizontálny kerningový pár', correct: false },
      { id: 'mono', label: 'Monolineárny ťah', correct: false }
    ]
  }
];

let rootEl = null;
let context = null;
let rafId = null;
let lastTs = 0;
let kd = null;
let ku = null;
let fsHandler = null;
let resizeHandler = null;

const keys = { left: false, right: false, bold: false, extended: false };

let state = {
  levelIdx: 0,
  phase: 'playing', // 'playing' | 'diagnose' | 'won' | 'all_won'
  isPseudoFs: false,
  theta: 0,
  omega: 0,
  zoomCur: 2.35,
  zoomTarget: 2.35,
  extFactor: 1.0,
  boldAmount: 0.0,
  boldEnergy: 100,

  // Kerning & Leading (Kapitola 2 & 3)
  kernEm: 0,
  kernTimer: 0, // 10.0 -> 0.0
  leadEm: 0,
  leadTimer: 0,

  slots: [], // runtime slots with SDFs, metrics, curX, curY
  ball: { x: 0, y: 0, vx: 0, vy: 0, ownerIdx: 0, invuln: 0 },
  redOrbs: [],    // { id, slotIdx, lx, ly, label, taken, revealTimer }
  ochreOrbs: [],  // { id, slotIdx, lx, ly, taken }
  hazards: [],    // { id, slotIdx, lx, ly, phase }

  pickedTags: [],
  diagMessage: '',
  diagTries: 0,
  shake: 0,
  toast: '',
  toastTimer: 0,
  score: 0,
  elapsed: 0
};

// ===========================================================================
// SDF & GEOMETRIA REÁLNEHO FONTU
// ===========================================================================

function computeChamferSDF(bin, N) {
  const INF = 1e6;
  const d = new Float32Array(N * N);
  for (let i = 0; i < N * N; i += 1) d[i] = bin[i] ? INF : 0;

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

function sampleSDFGrid(sdf, lx, ly) {
  // lx, ly sú v centrovaných lokálnych súradniciach [-HALF_N .. +HALF_N]
  const x = lx + HALF_N;
  const y = ly + HALF_N;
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

function buildSlotRuntime(slotDef) {
  const fontCSS = `${slotDef.fontWeight} ${slotDef.fontSize}px ${slotDef.fontFamily}`;

  const renderMask = (strokeW) => {
    const c = document.createElement('canvas');
    c.width = MASK_N;
    c.height = MASK_N;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, MASK_N, MASK_N);

    ctx.font = fontCSS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    const mChar = ctx.measureText(slotDef.char);
    const mCap = ctx.measureText('H');
    const mX = ctx.measureText('x');
    const mDesc = ctx.measureText('pg');

    const asc = mChar.actualBoundingBoxAscent || slotDef.fontSize * 0.72;
    const desc = mChar.actualBoundingBoxDescent || slotDef.fontSize * 0.12;
    const baselineOffset = (asc - desc) / 2;

    ctx.fillStyle = '#FFF';
    ctx.fillText(slotDef.char, HALF_N, HALF_N + baselineOffset);
    if (strokeW > 0) {
      ctx.strokeStyle = '#FFF';
      ctx.lineJoin = 'round';
      ctx.lineWidth = strokeW;
      ctx.strokeText(slotDef.char, HALF_N, HALF_N + baselineOffset);
    }

    const data = ctx.getImageData(0, 0, MASK_N, MASK_N).data;
    const bin = new Uint8Array(MASK_N * MASK_N);
    let minX = MASK_N;
    let maxX = 0;
    let minY = MASK_N;
    let maxY = 0;
    for (let y = 0; y < MASK_N; y += 1) {
      for (let x = 0; x < MASK_N; x += 1) {
        const idx = y * MASK_N + x;
        if (data[idx * 4] > 128) {
          bin[idx] = 1;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    return {
      sdf: computeChamferSDF(bin, MASK_N),
      baselineOffset,
      bbox: {
        minX: minX - HALF_N,
        maxX: maxX - HALF_N,
        minY: minY - HALF_N,
        maxY: maxY - HALF_N
      },
      metrics: {
        baselineY: baselineOffset,
        capY: baselineOffset - (mCap.actualBoundingBoxAscent || slotDef.fontSize * 0.72),
        xY: baselineOffset - (mX.actualBoundingBoxAscent || slotDef.fontSize * 0.50),
        descY: baselineOffset + (mDesc.actualBoundingBoxDescent || slotDef.fontSize * 0.22)
      }
    };
  };

  const reg = renderMask(0);
  const bld = renderMask(slotDef.strokeBoost);

  return {
    ...slotDef,
    fontCSS,
    sdfReg: reg.sdf,
    sdfBold: bld.sdf,
    baselineOffset: reg.baselineOffset,
    bbox: reg.bbox,
    metrics: reg.metrics,
    curX: slotDef.baseX,
    curY: slotDef.baseY
  };
}

function snapInsideSlot(slot, rx, ry, useBoldForNav) {
  const { minX, maxX, minY, maxY } = slot.bbox;
  const cx = (minX + maxX) / 2;
  const halfW = Math.max(20, (maxX - minX) / 2);
  const tx = cx + rx * halfW;
  const ty = minY + ry * (maxY - minY);

  const sdf = useBoldForNav ? slot.sdfBold : slot.sdfReg;
  let best = { lx: tx, ly: ty };
  let bestScore = 1e9;

  for (let y = Math.floor(minY) + 4; y <= Math.ceil(maxY) - 4; y += 3) {
    for (let x = Math.floor(minX) + 4; x <= Math.ceil(maxX) - 4; x += 3) {
      const d = sampleSDFGrid(sdf, x, y);
      if (d >= BALL_R + 1.8) {
        const dist = Math.hypot(x - tx, y - ty);
        if (dist < bestScore) {
          bestScore = dist;
          best = { lx: x, ly: y };
        }
      }
    }
  }
  return best;
}

function findOchreOrbOutsideSlot(slot, avoidPoints) {
  // Nájdeme body TESNE MIMO normálneho obrysu (sdfReg == 0), ale VNÚTRI pri Extended (ext = 1.32)!
  const EXT = 1.32;
  const { minX, maxX, minY, maxY } = slot.bbox;
  const candidates = [];

  for (let y = Math.floor(minY) + 18; y <= Math.ceil(maxY) - 18; y += 6) {
    for (let x = Math.floor(minX * EXT) + 6; x <= Math.ceil(maxX * EXT) - 6; x += 6) {
      const dReg = sampleSDFGrid(slot.sdfReg, x, y);
      if (dReg > 0.5) continue; // musí byť mimo normálneho písmena!
      const dExt = sampleSDFGrid(slot.sdfReg, x / EXT, y);
      if (dExt >= BALL_R + 2.8) {
        const tooClose = avoidPoints.some((p) => Math.hypot(p.lx - x, p.ly - y) < 55);
        if (!tooClose) {
          candidates.push({ lx: x, ly: y, clearance: dExt });
        }
      }
    }
  }

  if (candidates.length === 0) return [];
  // Vyberieme 2 rozostúpené body (jeden naľavo/hore, jeden napravo/dole)
  candidates.sort((a, b) => b.clearance - a.clearance);
  const picked = [candidates[0]];
  for (let i = 1; i < candidates.length && picked.length < 2; i += 1) {
    if (Math.hypot(candidates[i].lx - picked[0].lx, candidates[i].ly - picked[0].ly) > 110) {
      picked.push(candidates[i]);
    }
  }
  return picked;
}

function findHazardsInSlot(slot, count, avoidPoints, useBold) {
  if (count <= 0) return [];
  const sdf = useBold ? slot.sdfBold : slot.sdfReg;
  const { minX, maxX, minY, maxY } = slot.bbox;
  const cands = [];
  for (let y = Math.floor(minY) + 14; y <= Math.ceil(maxY) - 14; y += 8) {
    for (let x = Math.floor(minX) + 14; x <= Math.ceil(maxX) - 14; x += 8) {
      const d = sampleSDFGrid(sdf, x, y);
      if (d >= BALL_R + 4.5) {
        const safeDist = avoidPoints.every((p) => Math.hypot(p.lx - x, p.ly - y) > 54);
        if (safeDist) cands.push({ lx: x, ly: y, d });
      }
    }
  }
  cands.sort((a, b) => b.d - a.d);
  const out = [];
  for (let i = 0; i < cands.length && out.length < count; i += 1) {
    const ok = out.every((h) => Math.hypot(h.lx - cands[i].lx, h.ly - cands[i].ly) > 85);
    if (ok) out.push({ lx: cands[i].lx, ly: cands[i].ly, phase: i * 1.9 });
  }
  return out;
}

// ===========================================================================
// NAČÍTANIE LEVELU & ŠTART
// ===========================================================================

function getLevel() {
  return LEVELS[state.levelIdx];
}

function showToast(text, duration = 2.4) {
  state.toast = text;
  state.toastTimer = duration;
}

function loadLevel(idx, resetScore = false) {
  if (resetScore) state.score = 0;
  state.levelIdx = idx;
  state.phase = 'playing';

  const lvl = getLevel();
  state.theta = 0;
  state.omega = 0;
  state.zoomCur = lvl.zoom;
  state.zoomTarget = lvl.zoom;
  state.extFactor = 1.0;
  state.boldAmount = 0.0;
  state.boldEnergy = 100;
  state.kernEm = 0;
  state.kernTimer = 0;
  state.leadEm = 0;
  state.leadTimer = 0;
  state.pickedTags = [];
  state.diagMessage = '';
  state.diagTries = 0;
  state.shake = 0;
  state.elapsed = 0;
  state.toast = '';
  state.toastTimer = 0;

  state.slots = lvl.slots.map((s) => buildSlotRuntime(s));

  const useBold = lvl.abilities.bold;
  const spawnSlot = state.slots[lvl.spawnAnchor.slot];
  const sp = snapInsideSlot(spawnSlot, lvl.spawnAnchor.rx, lvl.spawnAnchor.ry, useBold);
  state.ball = {
    x: spawnSlot.curX + sp.lx,
    y: spawnSlot.curY + sp.ly,
    vx: 0,
    vy: 0,
    ownerIdx: lvl.spawnAnchor.slot,
    invuln: 0
  };

  // Červené povinné anatomické uzly
  state.redOrbs = lvl.anatomyTargets.map((t) => {
    const sl = state.slots[t.slot];
    const snapped = snapInsideSlot(sl, t.rx, t.ry, useBold);
    return {
      id: t.id,
      slotIdx: t.slot,
      lx: snapped.lx,
      ly: snapped.ly,
      label: t.label,
      taken: false,
      revealTimer: 0
    };
  });

  // Okrové bonusové guličky MIMO normálny obrys (chytíš cez Extended!)
  state.ochreOrbs = [];
  if (lvl.abilities.extended) {
    const primarySlot = state.slots[0];
    const avoid = [sp, ...state.redOrbs.filter((r) => r.slotIdx === 0)];
    const found = findOchreOrbOutsideSlot(primarySlot, avoid);
    found.forEach((p, i) => {
      state.ochreOrbs.push({ id: `och-${i}`, slotIdx: 0, lx: p.lx, ly: p.ly, taken: false });
    });
  }

  // Rizikové čierne guličky
  state.hazards = [];
  if (lvl.hazardCount > 0) {
    const perSlot = Math.max(1, Math.ceil(lvl.hazardCount / state.slots.length));
    state.slots.forEach((sl, sIdx) => {
      const avoid = [
        ...(sIdx === lvl.spawnAnchor.slot ? [sp] : []),
        ...state.redOrbs.filter((r) => r.slotIdx === sIdx)
      ];
      const hz = findHazardsInSlot(sl, perSlot, avoid, useBold);
      hz.forEach((h, i) => {
        if (state.hazards.length < lvl.hazardCount) {
          state.hazards.push({ id: `hz-${sIdx}-${i}`, slotIdx: sIdx, lx: h.lx, ly: h.ly, phase: h.phase });
        }
      });
    });
  }

  renderUI();
  resizeCanvas();
}

// ===========================================================================
// KERNING (Alt + ←/→) A LEADING (Alt + ↑/↓) S 10-SEKUNDOVÝM ODPOČTOM
// ===========================================================================

function adjustKerning(deltaEm) {
  const lvl = getLevel();
  if (state.phase !== 'playing' || !lvl.abilities.kerning) return;
  const next = Math.max(lvl.kernMin, Math.min(lvl.kernMax, state.kernEm + deltaEm));
  if (next === state.kernEm) return;
  state.kernEm = next;
  if (state.kernEm !== 0) {
    state.kernTimer = 10.0;
  } else {
    state.kernTimer = 0;
  }
  updateHudReadouts();
}

function adjustLeading(deltaEm) {
  const lvl = getLevel();
  if (state.phase !== 'playing' || !lvl.abilities.leading) return;
  const next = Math.max(lvl.leadMin, Math.min(lvl.leadMax, state.leadEm + deltaEm));
  if (next === state.leadEm) return;
  state.leadEm = next;
  if (state.leadEm !== 0) {
    state.leadTimer = 10.0;
  } else {
    state.leadTimer = 0;
  }
  updateHudReadouts();
}

function updateSlotPositions(dt) {
  const lvl = getLevel();
  const prevPositions = state.slots.map((s) => ({ x: s.curX, y: s.curY }));

  // 10s odpočet pre kerning
  if (lvl.abilities.kerning && state.kernTimer > 0) {
    state.kernTimer = Math.max(0, state.kernTimer - dt);
    if (state.kernTimer === 0) {
      state.kernEm = 0;
      showToast('KERNING SA VRÁTIL NA 0 / 1000 EM', 1.8);
    }
  }

  // 10s odpočet pre preklad riadkov
  if (lvl.abilities.leading && state.leadTimer > 0) {
    state.leadTimer = Math.max(0, state.leadTimer - dt);
    if (state.leadTimer === 0) {
      state.leadEm = 0;
      showToast('PREKLAD RIADKOV SA VRÁTIL DO NORMÁLU', 1.8);
    }
  }

  // Plynulé dobiehanie cieľovej polohy každého znaku
  const lerpRate = Math.min(1, dt * 9);
  state.slots.forEach((sl, idx) => {
    let targetX = sl.baseX;
    let targetY = sl.baseY;

    if (lvl.abilities.kerning && state.slots.length === 2) {
      const halfShift = (state.kernEm * lvl.kernScalePx) / 2;
      targetX = idx === 0 ? sl.baseX - halfShift : sl.baseX + halfShift;
    }
    if (lvl.abilities.leading && state.slots.length === 2) {
      const halfShiftY = (state.leadEm * lvl.leadScalePx) / 2;
      targetY = idx === 0 ? sl.baseY - halfShiftY : sl.baseY + halfShiftY;
    }

    sl.curX += (targetX - sl.curX) * lerpRate;
    sl.curY += (targetY - sl.curY) * lerpRate;
  });

  // Gulička sa vezie spolu so znakom, v ktorom sa práve nachádza!
  const owner = state.slots[state.ball.ownerIdx];
  const prev = prevPositions[state.ball.ownerIdx];
  if (owner && prev) {
    state.ball.x += owner.curX - prev.x;
    state.ball.y += owner.curY - prev.y;
  }
}

// ===========================================================================
// FYZIKA GULIČKY NAD ZJEDNOTENÝM SDF (UNION)
// ===========================================================================

function sampleWorldSDF(wx, wy) {
  const useBold = state.boldAmount > 0.35;
  const ext = state.extFactor;
  let bestD = 0;
  let bestIdx = state.ball.ownerIdx;

  for (let i = 0; i < state.slots.length; i += 1) {
    const sl = state.slots[i];
    const lx = (wx - sl.curX) / ext;
    const ly = wy - sl.curY;
    const d = sampleSDFGrid(useBold ? sl.sdfBold : sl.sdfReg, lx, ly);
    if (d > bestD) {
      bestD = d;
      bestIdx = i;
    }
  }
  return { d: bestD, ownerIdx: bestIdx };
}

function stepPhysics(dt) {
  const lvl = getLevel();

  // Plynulé zoomovanie (napr. pri odhalení na konci levelu)
  state.zoomCur += (state.zoomTarget - state.zoomCur) * Math.min(1, dt * 4.5);
  if (state.toastTimer > 0) state.toastTimer = Math.max(0, state.toastTimer - dt);
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 2.5);

  if (state.phase !== 'playing') return;

  state.elapsed += dt;
  updateSlotPositions(dt);

  // Otáčanie písmena šípkami ← →
  const targetOmega = (keys.left ? 2.15 : 0) + (keys.right ? -2.15 : 0);
  state.omega += (targetOmega - state.omega) * Math.min(1, dt * 11);
  state.theta += state.omega * dt;

  // Extended [E]
  const wantExt = lvl.abilities.extended && keys.extended;
  const targetExt = wantExt ? 1.32 : 1.0;
  state.extFactor += (targetExt - state.extFactor) * Math.min(1, dt * 10);

  // Bold Boost [SPACE]
  const wantBold = lvl.abilities.bold && keys.bold && state.boldEnergy > 4;
  if (wantBold) {
    state.boldAmount += (1 - state.boldAmount) * Math.min(1, dt * 14);
    state.boldEnergy = Math.max(0, state.boldEnergy - dt * 32);
  } else {
    state.boldAmount += (0 - state.boldAmount) * Math.min(1, dt * 12);
    state.boldEnergy = Math.min(100, state.boldEnergy + dt * 24);
  }

  const b = state.ball;
  if (b.invuln > 0) b.invuln = Math.max(0, b.invuln - dt);

  // Gravitácia v súradniciach otočeného písmena
  const G = 470;
  const gx = Math.sin(state.theta) * G;
  const gy = Math.cos(state.theta) * G;

  const substeps = 6;
  const h = dt / substeps;

  for (let s = 0; s < substeps; s += 1) {
    b.vx += gx * h;
    b.vy += gy * h;

    const damp = Math.pow(0.985, h * 60);
    b.vx *= damp;
    b.vy *= damp;

    const spd = Math.hypot(b.vx, b.vy);
    if (spd > 310) {
      b.vx = (b.vx / spd) * 310;
      b.vy = (b.vy / spd) * 310;
    }

    b.x += b.vx * h;
    b.y += b.vy * h;

    const res = sampleWorldSDF(b.x, b.y);
    if (res.d > 0) b.ownerIdx = res.ownerIdx;

    if (res.d < BALL_R) {
      const eps = 1.4;
      const nxRaw = sampleWorldSDF(b.x + eps, b.y).d - sampleWorldSDF(b.x - eps, b.y).d;
      const nyRaw = sampleWorldSDF(b.x, b.y + eps).d - sampleWorldSDF(b.x, b.y - eps).d;
      const len = Math.hypot(nxRaw, nyRaw);
      if (len > 0.0001) {
        const nx = nxRaw / len;
        const ny = nyRaw / len;
        const pen = BALL_R - res.d;
        b.x += nx * pen;
        b.y += ny * pen;

        const vn = b.vx * nx + b.vy * ny;
        if (vn < 0) {
          b.vx -= (1 + 0.16) * vn * nx;
          b.vy -= (1 + 0.16) * vn * ny;
        }
      } else {
        // Záchranné vtiahnutie späť k stredu aktuálneho znaku pri náhlom stiahnutí Extended/Kerningu
        const sl = state.slots[b.ownerIdx];
        const dx = sl.curX - b.x;
        const dy = sl.curY - b.y;
        const dl = Math.hypot(dx, dy) || 1;
        b.x += (dx / dl) * 3;
        b.y += (dy / dl) * 3;
      }
    }
  }

  // 1. Zber červených anatomických uzlov
  let unlockedNow = false;
  const takenBefore = state.redOrbs.filter((o) => o.taken).length;
  state.redOrbs.forEach((orb) => {
    if (orb.revealTimer > 0) orb.revealTimer = Math.max(0, orb.revealTimer - dt);
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx * state.extFactor;
    const oy = sl.curY + orb.ly;
    if (Math.hypot(b.x - ox, b.y - oy) < BALL_R + 10) {
      orb.taken = true;
      orb.revealTimer = 4.0;
      state.score += 100;
      showToast(`OBJAVENÉ: ${orb.label} (+100 b)`, 2.5);
    }
  });
  const takenAfter = state.redOrbs.filter((o) => o.taken).length;
  if (takenBefore < 2 && takenAfter >= 2) {
    unlockedNow = true;
    showToast('DIAGNOSTIKA ODOMKNUTÁ! STLAČ [T] PRE TAGOVANIE PÍSMA', 3.4);
  }
  if (takenAfter !== takenBefore || unlockedNow) {
    updateHudReadouts();
  }

  // 2. Zber okrových bonusových guličiek (pozícia fixná v neškálovanom svete -> chytíš len cez Extended!)
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    if (Math.hypot(b.x - ox, b.y - oy) < BALL_R + 10) {
      orb.taken = true;
      state.score += 200;
      showToast('BONUS EXTENDED ZACHYTENÝ! (+200 b)', 2.4);
      updateHudReadouts();
    }
  });

  // 3. Kolízia s rizikovými čiernymi guličkami (Hazard)
  if (b.invuln <= 0) {
    const speed = Math.hypot(b.vx, b.vy);
    state.hazards.forEach((hz) => {
      const sl = state.slots[hz.slotIdx];
      const hx = sl.curX + hz.lx * state.extFactor;
      const hy = sl.curY + hz.ly;
      const dist = Math.hypot(b.x - hx, b.y - hy);
      if (dist < BALL_R + 9) {
        if (speed > 85) {
          // Náraz v rýchlosti -> odraz, kopanec do rotácie a −40 b
          const nx = (b.x - hx) / (dist || 1);
          const ny = (b.y - hy) / (dist || 1);
          b.vx = nx * 210;
          b.vy = ny * 210;
          state.omega += (Math.random() > 0.5 ? 1 : -1) * 2.6;
          state.score = Math.max(0, state.score - 40);
          b.invuln = 1.25;
          state.shake = 0.6;
          showToast('RIZIKOVÝ NÁRAZ! SPOMAĽ V ZÁKRUTE (−40 b)', 2.0);
          updateHudReadouts();
        }
      }
    });
  }

  updateHudReadouts(true);
}

// ===========================================================================
// VEKTOROVÉ VYKRESĽOVANIE (ZERO PIXELATION, HiDPI)
// ===========================================================================

function resizeCanvas() {
  const canvas = rootEl?.querySelector('#glyph-roll-canvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
}

function drawFrame() {
  const canvas = rootEl?.querySelector('#glyph-roll-canvas');
  if (!canvas || state.slots.length === 0) return;

  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = canvas.width / dpr;
  const H = canvas.height / dpr;

  ctx.save();
  ctx.scale(dpr, dpr);

  // Tmavé atramentové pozadie (bez #000000)
  ctx.fillStyle = '#181817';
  ctx.fillRect(0, 0, W, H);

  // Jemná stredová zvislá os X (kotva guličky)
  ctx.save();
  ctx.strokeStyle = 'rgba(243, 241, 236, 0.07)';
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.moveTo(W / 2, 0);
  ctx.lineTo(W / 2, H);
  ctx.stroke();
  ctx.restore();

  const b = state.ball;
  const lvl = getLevel();
  const isRevealed = state.phase === 'won' || state.phase === 'all_won';

  // Pri hraní kotvíme guličku na osi X uprostred; pri výhre plynulo odzoomujeme na celok
  const pivotX = isRevealed ? 0 : b.x;
  const pivotY = isRevealed ? 0 : b.y;
  const camX = W / 2 + (state.shake > 0 ? (Math.random() - 0.5) * 10 * state.shake : 0);
  const camY = H * (isRevealed ? 0.50 : 0.54) + (state.shake > 0 ? (Math.random() - 0.5) * 10 * state.shake : 0);

  // Prispôsobenie mierky rozmeru plátna (fullscreen vs okno)
  const baseFit = Math.min(W, H) / 430;
  const zoom = state.zoomCur * baseFit;

  ctx.save();
  ctx.translate(camX, camY);
  ctx.rotate(isRevealed ? 0 : state.theta);
  ctx.scale(zoom, zoom);
  ctx.translate(-pivotX, -pivotY);

  // 1. Typografické orientačné osi (BASE, X-HEIGHT, CAP, DESC) pre každý riadok
  const drawnRows = new Set();
  state.slots.forEach((sl) => {
    const rowKey = Math.round(sl.curY);
    if (drawnRows.has(rowKey)) return;
    drawnRows.add(rowKey);

    const m = sl.metrics;
    const xLeft = -360;
    const xRight = 360;

    ctx.save();
    ctx.lineWidth = 1 / zoom;
    ctx.font = `500 ${Math.max(8, 10 / zoom)}px "IBM Plex Mono", monospace`;

    // CAP-HEIGHT (jemná sivá)
    ctx.strokeStyle = 'rgba(243, 241, 236, 0.16)';
    ctx.setLineDash([4 / zoom, 4 / zoom]);
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.capY);
    ctx.lineTo(xRight, sl.curY + m.capY);
    ctx.stroke();

    // X-HEIGHT (švajčiarska červená)
    ctx.strokeStyle = 'rgba(209, 50, 35, 0.45)';
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.xY);
    ctx.lineTo(xRight, sl.curY + m.xY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(209, 50, 35, 0.72)';
    ctx.fillText('X-HEIGHT', -190, sl.curY + m.xY - 4 / zoom);

    // BASELINE (ostrá orientačná linka)
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(243, 241, 236, 0.30)';
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.baselineY);
    ctx.lineTo(xRight, sl.curY + m.baselineY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(243, 241, 236, 0.42)';
    ctx.fillText('BASELINE', -190, sl.curY + m.baselineY + 11 / zoom);

    // DESCENDER
    ctx.setLineDash([3 / zoom, 5 / zoom]);
    ctx.strokeStyle = 'rgba(243, 241, 236, 0.12)';
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.descY);
    ctx.lineTo(xRight, sl.curY + m.descY);
    ctx.stroke();
    ctx.restore();
  });

  // 2. ČISTÝ VEKTOROVÝ RENDER REÁLNYCH PÍSMEN (#F3F1EC)
  state.slots.forEach((sl) => {
    ctx.save();
    ctx.translate(sl.curX, sl.curY);
    ctx.scale(state.extFactor, 1);
    ctx.font = sl.fontCSS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#F3F1EC';
    ctx.fillText(sl.char, 0, sl.baselineOffset);

    if (state.boldAmount > 0.04) {
      ctx.strokeStyle = '#F3F1EC';
      ctx.lineJoin = 'round';
      ctx.lineWidth = sl.strokeBoost * state.boldAmount;
      ctx.strokeText(sl.char, 0, sl.baselineOffset);
    }
    ctx.restore();
  });

  const now = performance.now() * 0.004;

  // 3. Okrové bonusové guličky (MIMO normálneho obrysu — svietia v tme!)
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    const pulse = 1 + Math.sin(now * 1.4) * 0.16;

    ctx.save();
    ctx.beginPath();
    ctx.arc(ox, oy, 8.5 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(217, 155, 38, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ox, oy, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = '#D99B26';
    ctx.fill();
    ctx.restore();
  });

  // 4. Červené povinné anatomické uzly
  state.redOrbs.forEach((orb) => {
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx * state.extFactor;
    const oy = sl.curY + orb.ly;

    if (!orb.taken) {
      const pulse = 1 + Math.sin(now * 1.8) * 0.14;
      ctx.save();
      ctx.beginPath();
      ctx.arc(ox, oy, 9 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#D13223';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ox, oy, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = '#D13223';
      ctx.fill();
      ctx.restore();
    } else if (orb.revealTimer > 0 || isRevealed) {
      // Zobraz anatomický popis priamo pri bode (v protirotácii, aby sa vždy dal čítať rovno!)
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(isRevealed ? 0 : -state.theta);
      const fs = Math.max(7, 11 / zoom);
      ctx.font = `600 ${fs}px "IBM Plex Mono", monospace`;
      const tw = ctx.measureText(orb.label).width;
      const pad = 5 / zoom;
      ctx.fillStyle = '#181817';
      ctx.fillRect(-tw / 2 - pad, -fs - pad * 2.2, tw + pad * 2, fs + pad * 1.4);
      ctx.strokeStyle = '#1E6B47';
      ctx.lineWidth = 1 / zoom;
      ctx.strokeRect(-tw / 2 - pad, -fs - pad * 2.2, tw + pad * 2, fs + pad * 1.4);
      ctx.fillStyle = '#F3F1EC';
      ctx.textAlign = 'center';
      ctx.fillText(orb.label, 0, -pad * 1.3);
      ctx.restore();
    }
  });

  // 5. Rizikové čierne guličky (Hazard)
  state.hazards.forEach((hz) => {
    const sl = state.slots[hz.slotIdx];
    const hx = sl.curX + hz.lx * state.extFactor;
    const hy = sl.curY + hz.ly;
    const pulse = 1 + Math.sin(now * 2.4 + hz.phase) * 0.18;

    ctx.save();
    ctx.beginPath();
    ctx.arc(hx, hy, 8.2 * pulse, 0, Math.PI * 2);
    ctx.fillStyle = '#181817';
    ctx.fill();
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([3, 2]);
    ctx.stroke();

    // Výstražný krížik vnútri
    ctx.setLineDash([]);
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx - 3, hy - 3);
    ctx.lineTo(hx + 3, hy + 3);
    ctx.moveTo(hx + 3, hy - 3);
    ctx.lineTo(hx - 3, hy + 3);
    ctx.stroke();
    ctx.restore();
  });

  // 6. Hráčova čierna gulička
  ctx.save();
  ctx.beginPath();
  ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2);
  ctx.fillStyle = b.invuln > 0 && Math.floor(now * 6) % 2 === 0 ? '#D13223' : '#181817';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(b.x, b.y, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = state.boldAmount > 0.3 ? '#D13223' : (state.extFactor > 1.08 ? '#D99B26' : '#F3F1EC');
  ctx.fill();
  ctx.restore();

  ctx.restore(); // koniec transformácie kamery

  // 7. In-canvas minimalistický HUD (vždy ostrý vo fullscreene)
  ctx.save();
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  const deg = ((Math.round((state.theta * 180) / Math.PI) % 360) + 360) % 360;

  ctx.fillStyle = 'rgba(243, 241, 236, 0.78)';
  ctx.fillText(`${lvl.chapter}  ·  ROTÁCIA ${String(deg).padStart(3, '0')}°`, 18, 26);

  // Aktívny anatomický checklist vľavo hore
  const listStartY = 48;
  state.redOrbs.forEach((orb, idx) => {
    const y = listStartY + idx * 18;
    const showName = orb.taken || lvl.anatomyBlind;
    ctx.fillStyle = orb.taken ? '#5CC28F' : '#F3F1EC';
    const mark = orb.taken ? '✓' : '●';
    const txt = showName ? orb.label : `NEZNÁMY UZEL 0${idx + 1}`;
    ctx.fillText(`${mark} ${txt}`, 18, y);
  });

  // Živý ukazovateľ Kerningu / Leadingu a 10s odpočet (vpravo hore)
  if (lvl.abilities.kerning) {
    ctx.textAlign = 'right';
    ctx.fillStyle = state.kernEm < 0 ? '#D13223' : 'rgba(243, 241, 236, 0.85)';
    ctx.fillText(`KERNING: ${state.kernEm} / 1000 EM`, W - 18, 26);
    if (state.kernTimer > 0) {
      ctx.fillStyle = '#D13223';
      ctx.fillText(`NÁVRAT O: ${state.kernTimer.toFixed(1)} s`, W - 18, 44);
      ctx.fillStyle = 'rgba(243, 241, 236, 0.18)';
      ctx.fillRect(W - 158, 52, 140, 6);
      ctx.fillStyle = '#D13223';
      ctx.fillRect(W - 158, 52, Math.round(140 * (state.kernTimer / 10)), 6);
    }
    ctx.textAlign = 'left';
  }
  if (lvl.abilities.leading) {
    ctx.textAlign = 'right';
    ctx.fillStyle = state.leadEm < 0 ? '#D13223' : 'rgba(243, 241, 236, 0.85)';
    ctx.fillText(`PREKLAD (LEADING): ${state.leadEm > 0 ? '+' : ''}${state.leadEm}`, W - 18, 26);
    if (state.leadTimer > 0) {
      ctx.fillStyle = '#D13223';
      ctx.fillText(`NÁVRAT O: ${state.leadTimer.toFixed(1)} s`, W - 18, 44);
      ctx.fillStyle = 'rgba(243, 241, 236, 0.18)';
      ctx.fillRect(W - 158, 52, 140, 6);
      ctx.fillStyle = '#D13223';
      ctx.fillRect(W - 158, 52, Math.round(140 * (state.leadTimer / 10)), 6);
    }
    ctx.textAlign = 'left';
  }

  // Spodné indikátory schopností (Bold / Extended)
  let barX = 18;
  if (lvl.abilities.bold) {
    ctx.fillStyle = 'rgba(243, 241, 236, 0.72)';
    ctx.fillText('BOLD [SPACE]', barX, H - 28);
    ctx.fillStyle = 'rgba(243, 241, 236, 0.16)';
    ctx.fillRect(barX, H - 20, 118, 6);
    ctx.fillStyle = state.boldAmount > 0.2 ? '#D13223' : '#F3F1EC';
    ctx.fillRect(barX, H - 20, Math.round(1.18 * state.boldEnergy), 6);
    barX += 138;
  }
  if (lvl.abilities.extended) {
    ctx.fillStyle = state.extFactor > 1.05 ? '#D99B26' : 'rgba(243, 241, 236, 0.72)';
    ctx.fillText(`EXTENDED [E]: ${state.extFactor > 1.05 ? 'AKTÍVNE' : 'VYP'}`, barX, H - 17);
  }

  // Toast hláška v spodnom strede
  if (state.toastTimer > 0 && state.toast) {
    ctx.font = '600 11.5px "IBM Plex Mono", monospace';
    const tw = ctx.measureText(state.toast).width;
    ctx.fillStyle = 'rgba(24, 24, 23, 0.90)';
    ctx.fillRect(W / 2 - tw / 2 - 14, H - 54, tw + 28, 28);
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 1;
    ctx.strokeRect(W / 2 - tw / 2 - 14, H - 54, tw + 28, 28);
    ctx.fillStyle = '#F3F1EC';
    ctx.textAlign = 'center';
    ctx.fillText(state.toast, W / 2, H - 36);
    ctx.textAlign = 'left';
  }

  ctx.restore();
  ctx.restore();
}

// ===========================================================================
// TAGOVACÍ TERMINÁL („2 z 3 sedia“) A FULLSCREEN
// ===========================================================================

function canDiagnose() {
  const redCount = state.redOrbs.filter((o) => o.taken).length;
  return redCount >= Math.ceil((state.redOrbs.length * 2) / 3);
}

function openDiagnose() {
  if (state.phase !== 'playing' || !canDiagnose()) {
    showToast('NAZBIERAJ ASPOŇ 2 Z 3 ČERVENÝCH ANATOMICKÝCH UZLOV', 2.2);
    return;
  }
  state.phase = 'diagnose';
  state.diagMessage = '';
  renderOverlay();
}

function closeDiagnose() {
  if (state.phase !== 'diagnose') return;
  state.phase = 'playing';
  renderOverlay();
}

function toggleTag(tagId) {
  if (state.phase !== 'diagnose') return;
  if (state.pickedTags.includes(tagId)) {
    state.pickedTags = state.pickedTags.filter((id) => id !== tagId);
  } else if (state.pickedTags.length < 3) {
    state.pickedTags = [...state.pickedTags, tagId];
  }
  renderOverlay();
}

function submitDiagnosis() {
  if (state.phase !== 'diagnose' || state.pickedTags.length !== 3) return;
  const lvl = getLevel();
  const correctIds = new Set(lvl.tags.filter((t) => t.correct).map((t) => t.id));
  const hits = state.pickedTags.filter((id) => correctIds.has(id)).length;

  state.diagTries += 1;
  if (hits === 3) {
    const bonus = Math.max(80, 250 - (state.diagTries - 1) * 50);
    state.score += bonus;
    state.zoomTarget = lvl.mode === 'single' ? 1.05 : 0.88;
    if (state.levelIdx + 1 >= LEVELS.length) {
      state.phase = 'all_won';
      if (context && context.store) {
        context.store.recordScore('glyphRoll', state.score, LEVELS.length);
        context.onStatsChange?.();
      }
    } else {
      state.phase = 'won';
    }
    renderOverlay();
    updateHudReadouts();
  } else {
    state.score = Math.max(0, state.score - 30);
    const slovo = hits === 1 ? 'sedí' : 'sedia';
    state.diagMessage = `${hits} z 3 ${slovo} — vráť sa k detailu písma alebo uprav kombináciu (−30 b).`;
    renderOverlay();
    updateHudReadouts();
  }
}

function toggleFullscreen() {
  const wrap = rootEl?.querySelector('#gr-arena-wrap');
  if (!wrap) return;

  if (document.fullscreenElement) {
    document.exitFullscreen?.();
    return;
  }
  if (state.isPseudoFs) {
    state.isPseudoFs = false;
    wrap.classList.remove('is-pseudo-fs');
    requestAnimationFrame(resizeCanvas);
    return;
  }

  if (wrap.requestFullscreen) {
    wrap.requestFullscreen().catch(() => {
      state.isPseudoFs = true;
      wrap.classList.add('is-pseudo-fs');
      requestAnimationFrame(resizeCanvas);
    });
  } else {
    state.isPseudoFs = true;
    wrap.classList.add('is-pseudo-fs');
    requestAnimationFrame(resizeCanvas);
  }
}

// ===========================================================================
// UI & OVERLAY RENDER
// ===========================================================================

function updateHudReadouts(lightOnly = false) {
  if (!rootEl) return;
  const redTaken = state.redOrbs.filter((o) => o.taken).length;
  const ochTaken = state.ochreOrbs.filter((o) => o.taken).length;
  const unlocked = canDiagnose();

  const scoreEl = rootEl.querySelector('#gr2-score');
  const redEl = rootEl.querySelector('#gr2-red');
  const ochEl = rootEl.querySelector('#gr2-och');
  if (scoreEl) scoreEl.textContent = String(state.score);
  if (redEl) redEl.textContent = `${redTaken}/${state.redOrbs.length}`;
  if (ochEl) ochEl.textContent = `${ochTaken}/${state.ochreOrbs.length}`;

  if (!lightOnly) {
    const diagBtn = rootEl.querySelector('#btn-gr2-diag');
    if (diagBtn) {
      diagBtn.disabled = !unlocked || state.phase !== 'playing';
      diagBtn.classList.toggle('btn-primary', unlocked && state.phase === 'playing');
      diagBtn.textContent = unlocked ? 'DIAGNOSTIKA ODOMKNUTÁ [T]' : `DIAGNOSTIKA (${redTaken}/2)`;
    }
  }
}

function renderOverlay() {
  const slot = rootEl?.querySelector('#gr-overlay-slot');
  if (!slot) return;
  const lvl = getLevel();

  if (state.phase === 'diagnose') {
    const pills = lvl.tags.map((t) => {
      const active = state.pickedTags.includes(t.id);
      return `
        <button type="button" class="tag-pill-btn ${active ? 'is-picked' : ''}" data-tag-id="${t.id}">
          ${active ? '■ ' : '□ '}${t.label}
        </button>
      `;
    }).join('');

    slot.innerHTML = `
      <div class="gr-modal-backdrop">
        <div class="gr-modal-card">
          <div class="feedback-status" style="color: var(--swiss-red);">TAGOVACIA DIAGNOSTIKA · VYBER PRESNE 3 ZNAKY</div>
          <h3 class="feedback-headline" style="margin-top: 6px;">Čo si práve videl v tvare tohto písma?</h3>
          <p class="feedback-note" style="font-size: 13.5px;">
            Označ presne 3 typografické vlastnosti, ktoré zodpovedajú písmu pod guličkou. Pri chybe dostaneš len počet správnych zhôd.
          </p>
          <div class="tag-pill-grid">${pills}</div>
          ${state.diagMessage ? `<div class="gr-diag-alert">${state.diagMessage}</div>` : ''}
          <div class="feedback-actions" style="margin-top: 18px;">
            <button type="button" class="btn btn-primary" id="btn-gr2-verify" ${state.pickedTags.length === 3 ? '' : 'disabled'}>
              Overiť (${state.pickedTags.length}/3) [Enter]
            </button>
            <button type="button" class="btn" id="btn-gr2-back">Späť do písmena [Esc]</button>
          </div>
        </div>
      </div>
    `;

    slot.querySelectorAll('[data-tag-id]').forEach((b) => {
      b.addEventListener('click', () => toggleTag(b.dataset.tagId));
    });
    slot.querySelector('#btn-gr2-verify')?.addEventListener('click', submitDiagnosis);
    slot.querySelector('#btn-gr2-back')?.addEventListener('click', closeDiagnose);
    return;
  }

  if (state.phase === 'won' || state.phase === 'all_won') {
    const isAll = state.phase === 'all_won';
    const glyphStr = lvl.slots.map((s) => s.char).join(lvl.mode === 'word' ? ' ' : ' / ');
    slot.innerHTML = `
      <div class="gr-win-banner">
        <div>
          <div class="feedback-status" style="color: #5CC28F;">
            ${isAll ? 'VŠETKY 3 KAPITOLY DOKONČENÉ!' : '3 Z 3 SEDIA · PÍSMO ODHALENÉ'}
          </div>
          <div style="font-size: 19px; font-weight: 700; color: #F3F1EC; margin-top: 2px;">
            ${glyphStr} — ${lvl.fontName} (${lvl.category})
          </div>
        </div>
        <button type="button" class="btn btn-primary" id="btn-gr2-next">
          ${isAll ? 'Nová kampaň [Enter]' : 'Ďalší level [Enter]'}
        </button>
      </div>
    `;
    slot.querySelector('#btn-gr2-next')?.addEventListener('click', () => {
      if (isAll) loadLevel(0, true);
      else loadLevel(state.levelIdx + 1, false);
    });
    return;
  }

  slot.innerHTML = '';
}

function renderUI() {
  if (!rootEl) return;
  const lvl = getLevel();
  const lvlTabs = LEVELS.map((l, i) => `
    <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-gr2-lvl="${i}">
      0${l.id}
    </button>
  `).join('');

  const kernControls = lvl.abilities.kerning
    ? `
      <div class="gr-micro-group">
        <span class="gr-micro-lbl">KERNING [ALT+←/→ · Q/W]</span>
        <button type="button" class="btn" id="btn-gr2-k-minus">−20</button>
        <button type="button" class="btn" id="btn-gr2-k-plus">+20</button>
      </div>
    `
    : '';

  const leadControls = lvl.abilities.leading
    ? `
      <div class="gr-micro-group">
        <span class="gr-micro-lbl">PREKLAD [ALT+↑/↓ · Q/W]</span>
        <button type="button" class="btn" id="btn-gr2-l-minus">−20</button>
        <button type="button" class="btn" id="btn-gr2-l-plus">+20</button>
      </div>
    `
    : '';

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>05 / GLYPH // ROLL 2.0</h2>
        <p>${lvl.chapter} · ${lvl.title}</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">● ČERVENÉ<strong id="gr2-red">0/3</strong></div>
          <div class="hud-item">● OKROVÉ<strong id="gr2-och">0/2</strong></div>
          <div class="hud-item">SKÓRE<strong id="gr2-score">${state.score}</strong></div>
        </div>
        <div class="segmented-bar" role="group" aria-label="Levely">${lvlTabs}</div>
        <button type="button" class="btn" id="btn-gr2-fs">FULLSCREEN [F]</button>
      </div>
    </div>

    <div class="gr-arena-wrap ${state.isPseudoFs ? 'is-pseudo-fs' : ''}" id="gr-arena-wrap">
      <canvas id="glyph-roll-canvas" class="gr-vector-canvas"></canvas>

      <div class="gr-dock">
        <div class="gr-dock-left">
          <button type="button" class="btn" id="btn-gr2-rot-l">⟲ [←]</button>
          <button type="button" class="btn" id="btn-gr2-rot-r">⟳ [→]</button>
          ${lvl.abilities.extended ? '<button type="button" class="btn" id="btn-gr2-ext">EXTENDED [E]</button>' : ''}
          ${lvl.abilities.bold ? '<button type="button" class="btn" id="btn-gr2-bold">BOLD [SPACE]</button>' : ''}
          ${kernControls}
          ${leadControls}
        </div>
        <div class="gr-dock-right">
          <button type="button" class="btn" id="btn-gr2-diag" disabled>DIAGNOSTIKA (0/2)</button>
          <button type="button" class="btn" id="btn-gr2-reset">R</button>
          <button type="button" class="btn" id="btn-gr2-fs-inner">⛶</button>
        </div>
      </div>

      <div id="gr-overlay-slot"></div>
    </div>

    <div class="press-inspector" style="margin-top: 14px;">
      <div class="feedback-status">ZADANIE LEVELU · 3 TYPY GULIČIEK (ČERVENÉ = ANATÓMIA · OKROVÉ = EXTENDED BONUS · ČIERNE = RIZIKO)</div>
      <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${lvl.brief}</p>
    </div>
  `;

  rootEl.querySelectorAll('[data-gr2-lvl]').forEach((b) => {
    b.addEventListener('click', () => loadLevel(Number(b.dataset.gr2Lvl), false));
  });

  rootEl.querySelector('#btn-gr2-fs')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-fs-inner')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-diag')?.addEventListener('click', openDiagnose);
  rootEl.querySelector('#btn-gr2-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-gr2-k-minus')?.addEventListener('click', () => adjustKerning(-20));
  rootEl.querySelector('#btn-gr2-k-plus')?.addEventListener('click', () => adjustKerning(20));
  rootEl.querySelector('#btn-gr2-l-minus')?.addEventListener('click', () => adjustLeading(-20));
  rootEl.querySelector('#btn-gr2-l-plus')?.addEventListener('click', () => adjustLeading(20));

  const bindHold = (sel, keyName) => {
    const el = rootEl.querySelector(sel);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[keyName] = true; });
    const off = () => { keys[keyName] = false; };
    el.addEventListener('pointerup', off);
    el.addEventListener('pointerleave', off);
    el.addEventListener('pointercancel', off);
  };
  bindHold('#btn-gr2-rot-l', 'left');
  bindHold('#btn-gr2-rot-r', 'right');
  bindHold('#btn-gr2-ext', 'extended');
  bindHold('#btn-gr2-bold', 'bold');

  updateHudReadouts();
  renderOverlay();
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

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;
  keys.left = false;
  keys.right = false;
  keys.bold = false;
  keys.extended = false;

  kd = (e) => {
    const lvl = getLevel();

    // Alt + šípky (ako v Illustratore / InDesigne!) pre kerning & leading
    if (e.altKey) {
      if (e.key === 'ArrowLeft' && lvl.abilities.kerning) { e.preventDefault(); adjustKerning(-20); return; }
      if (e.key === 'ArrowRight' && lvl.abilities.kerning) { e.preventDefault(); adjustKerning(20); return; }
      if (e.key === 'ArrowUp' && lvl.abilities.leading) { e.preventDefault(); adjustLeading(-20); return; }
      if (e.key === 'ArrowDown' && lvl.abilities.leading) { e.preventDefault(); adjustLeading(20); return; }
    }

    if (state.phase === 'diagnose') {
      if (e.key === 'Escape') { e.preventDefault(); closeDiagnose(); }
      else if (e.key === 'Enter' && state.pickedTags.length === 3) { e.preventDefault(); submitDiagnosis(); }
      return;
    }

    if (state.phase === 'won' || state.phase === 'all_won') {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (state.phase === 'all_won') loadLevel(0, true);
        else loadLevel(state.levelIdx + 1, false);
      }
      return;
    }

    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
    else if (e.key === ' ') { e.preventDefault(); keys.bold = true; }
    else if (e.key === 'e' || e.key === 'E') { e.preventDefault(); keys.extended = true; }
    else if (e.key === 'q' || e.key === 'Q') {
      e.preventDefault();
      if (lvl.abilities.kerning) adjustKerning(-20);
      else if (lvl.abilities.leading) adjustLeading(-20);
    }
    else if (e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      if (lvl.abilities.kerning) adjustKerning(20);
      else if (lvl.abilities.leading) adjustLeading(20);
    }
    else if (e.key === 't' || e.key === 'T') { e.preventDefault(); openDiagnose(); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); loadLevel(state.levelIdx, false); }
  };

  ku = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    else if (e.key === ' ') keys.bold = false;
    else if (e.key === 'e' || e.key === 'E') keys.extended = false;
  };

  resizeHandler = () => resizeCanvas();
  fsHandler = () => requestAnimationFrame(resizeCanvas);

  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);
  window.addEventListener('resize', resizeHandler);
  document.addEventListener('fullscreenchange', fsHandler);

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
  if (kd) window.removeEventListener('keydown', kd);
  if (ku) window.removeEventListener('keyup', ku);
  if (resizeHandler) window.removeEventListener('resize', resizeHandler);
  if (fsHandler) document.removeEventListener('fullscreenchange', fsHandler);
  if (document.fullscreenElement) document.exitFullscreen?.();
  kd = null;
  ku = null;
  resizeHandler = null;
  fsHandler = null;
  rootEl = null;
  context = null;
}
