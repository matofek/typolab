/**
 * MODUL 05: GLYPH // ROLL 2.2
 * Vektorovo ostrá fullscreen fyzikálna typografická hra (3 kapitoly: Znak → Slovo → Sadzba).
 *
 * Opravy v2.2:
 * - Explicitné asynchrónne načítanie fontov (`document.fonts.load`) PRED výpočtom SDF masky:
 *   kolízna maska a vektorový znak teraz sedia na 100 % presne (koniec posunu v EB Garamond / Bodoni).
 * - Okrové bonusové body pre Extended [E] sú umiestnené bezpečne mimo dosah normálneho rezu
 *   aj Bold Boostu (min. 16 px mimo obrys, Extended rozšírené na 1.44×), takže bez [E] ich nie je možné vziať.
 * - Live aktualizácia počítadla červených bodov v pravom rohovom čipe pri každom zbere (0/2 → 1/2 → panel).
 * - Vyššie odsadenie spodného HUD textu nad ovládacou lištou, aby sa nikdy neprekrývali.
 */

const MASK_N = 420;
const HALF_N = MASK_N / 2;
const BALL_R = 5.4;
const EXT_MAX = 1.44;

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
    anatomyBlind: false,
    abilities: { extended: true, bold: false, kerning: false, leading: false },
    hazardCount: 0,
    zoom: 3.75,
    brief: 'Otáčaj písmom [← →] a preskúmaj fragment tvaru. Drž [E] Extended, aby písmeno dosiahlo na okrový bonus ďaleko mimo obrys. Po 2/3 červených bodov sa v pravom rohu rovno vysunú tagy.',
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
    zoom: 3.85,
    brief: 'Pozor na tmavé rizikové body — v rýchlosti ťa odrazia. V úzkom krku použi [SPACE] Bold Boost a na okrový bonus mimo obrys podrž [E] Extended.',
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
    anatomyBlind: true,
    abilities: { extended: true, bold: true, kerning: false, leading: false },
    hazardCount: 2,
    zoom: 3.85,
    brief: 'Vlasové ťahy ťa nepustia bez [SPACE] Bold Boostu! Názvy častí hľadáš podľa tvaru — po 2/3 sa v pravom rohu vysunie diagnostika.',
    slots: [
      { id: 's0', char: 'R', fontWeight: 600, fontSize: 305, fontFamily: '"Bodoni Moda", serif', strokeBoost: 22, baseX: 0, baseY: 0 }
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
    zoom: 3.15,
    kernMin: -180,
    kernMax: 40,
    kernScalePx: 0.48,
    brief: 'Stiahni KERNING do mínusu cez [Alt + ←] (alebo Q / tlačidlo −20), kým sa šikmé ramená nespoja! Máš 10 s prejsť do druhého znaku skôr, než odskočia späť.',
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
    zoom: 3.05,
    leadMin: -140,
    leadMax: 40,
    leadScalePx: 0.56,
    brief: 'Dva riadky sadzby nad sebou. Zníž PREKLAD RIADKOV cez [Alt + ↑] (alebo Q / −20), kým dolný doťah horného riadku nespojí cestu na spodný riadok! Máš 10 s prejsť dole.',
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
let loadToken = 0;

const keys = { left: false, right: false, bold: false, extended: false };

let state = {
  levelIdx: 0,
  phase: 'loading', // 'loading' | 'playing' | 'won' | 'all_won'
  isPseudoFs: false,
  diagCollapsed: false,
  theta: 0,
  omega: 0,
  zoomCur: 3.75,
  zoomTarget: 3.75,
  extFactor: 1.0,
  boldAmount: 0.0,
  boldEnergy: 100,

  kernEm: 0,
  kernTimer: 0,
  leadEm: 0,
  leadTimer: 0,

  slots: [],
  ball: { x: 0, y: 0, vx: 0, vy: 0, ownerIdx: 0, invuln: 0, safeX: 0, safeY: 0 },
  redOrbs: [],
  ochreOrbs: [],
  hazards: [],

  pickedTags: [],
  diagMessage: '',
  diagTries: 0,
  toast: '',
  toastTimer: 0,
  score: 0,
  elapsed: 0
};

// ===========================================================================
// EXPLICITNÉ NAČÍTANIE FONTOV + OBOJSTRANNÝ SIGNED DISTANCE FIELD
// ===========================================================================

async function ensureLevelFontsLoaded(lvl) {
  if (!document.fonts || typeof document.fonts.load !== 'function') return;
  const tasks = lvl.slots.map((s) => {
    const css = `${s.fontWeight} ${s.fontSize}px ${s.fontFamily}`;
    return document.fonts.load(css, `${s.char}Hxpg`).catch(() => {});
  });
  tasks.push(document.fonts.load('600 12px "IBM Plex Mono"', '0123456789').catch(() => {}));
  await Promise.all(tasks);
  await document.fonts.ready;
}

function computeUnsignedChamfer(bin, N, targetVal) {
  const INF = 1e6;
  const d = new Float32Array(N * N);
  for (let i = 0; i < N * N; i += 1) {
    d[i] = bin[i] === targetVal ? INF : 0;
  }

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

function computeSignedDistanceField(bin, N) {
  const inside = computeUnsignedChamfer(bin, N, 1);
  const outside = computeUnsignedChamfer(bin, N, 0);
  const sdf = new Float32Array(N * N);
  for (let i = 0; i < N * N; i += 1) {
    sdf[i] = bin[i] ? inside[i] : -outside[i];
  }
  return sdf;
}

function sampleSDFGrid(sdf, lx, ly) {
  const x = lx + HALF_N;
  const y = ly + HALF_N;
  if (x < 1 || y < 1 || x >= MASK_N - 2 || y >= MASK_N - 2) {
    const dx = Math.max(0, 1 - x, x - (MASK_N - 2));
    const dy = Math.max(0, 1 - y, y - (MASK_N - 2));
    return -120 - Math.hypot(dx, dy);
  }
  const ix = Math.floor(x);
  const iy = Math.floor(y);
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
      sdf: computeSignedDistanceField(bin, MASK_N),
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
      if (d >= BALL_R + 2.2) {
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

/**
 * Umiestni okrové bonusové body DOSTATOČNE ĎALEKO mimo normálneho obrysu (min. 16 px mimo
 * normálneho písmena aj mimo Bold Boostu), ale stále pohodlne vnútri pri Extended (1.44×).
 */
function findOchreOrbOutsideSlot(slot, avoidPoints) {
  const { minX, maxX, minY, maxY } = slot.bbox;
  const candidates = [];

  for (let y = Math.floor(minY) + 14; y <= Math.ceil(maxY) - 14; y += 5) {
    for (let x = Math.floor(minX * EXT_MAX) + 6; x <= Math.ceil(maxX * EXT_MAX) - 6; x += 5) {
      const dReg = sampleSDFGrid(slot.sdfReg, x, y);
      const dBold = sampleSDFGrid(slot.sdfBold, x, y);
      // Musí byť ďaleko mimo normálneho rezu (-16 px) aj mimo Bold Boostu (-7 px)
      if (dReg > -16.0 || dBold > -7.0) continue;

      // Pri plnom Extended musí gulička pohodlne vojsť do tohto bodu
      const dExt = sampleSDFGrid(slot.sdfReg, x / EXT_MAX, y);
      if (dExt >= BALL_R + 1.4) {
        const tooClose = avoidPoints.some((p) => Math.hypot(p.lx - x, p.ly - y) < 55);
        if (!tooClose) {
          // Preferujeme body čo najďalej od normálneho obrysu (-dReg) s dostatočným priestorom v Extended
          candidates.push({ lx: x, ly: y, score: -dReg * 1.4 + dExt });
        }
      }
    }
  }

  if (candidates.length === 0) return [];
  candidates.sort((a, b) => b.score - a.score);
  const picked = [candidates[0]];
  for (let i = 1; i < candidates.length && picked.length < 2; i += 1) {
    // Druhý bonus ideálne na opačnej strane znaku alebo aspoň 120 px ďaleko
    if (Math.hypot(candidates[i].lx - picked[0].lx, candidates[i].ly - picked[0].ly) > 120) {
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
      if (d >= BALL_R + 5.5) {
        const safeDist = avoidPoints.every((p) => Math.hypot(p.lx - x, p.ly - y) > 58);
        if (safeDist) cands.push({ lx: x, ly: y, d });
      }
    }
  }
  cands.sort((a, b) => b.d - a.d);
  const out = [];
  for (let i = 0; i < cands.length && out.length < count; i += 1) {
    const ok = out.every((h) => Math.hypot(h.lx - cands[i].lx, h.ly - cands[i].ly) > 88);
    if (ok) out.push({ lx: cands[i].lx, ly: cands[i].ly, phase: i * 1.9 });
  }
  return out;
}

// ===========================================================================
// ASYNCHRÓNNE NAČÍTANIE LEVELU (GARANTOVANÝ FONT PRED SDF)
// ===========================================================================

function getLevel() {
  return LEVELS[state.levelIdx];
}

function showToast(text, duration = 2.4) {
  state.toast = text;
  state.toastTimer = duration;
}

async function loadLevel(idx, resetScore = false) {
  loadToken += 1;
  const myToken = loadToken;

  if (resetScore) state.score = 0;
  state.levelIdx = idx;
  state.phase = 'loading';
  state.diagCollapsed = false;
  state.slots = [];

  const lvl = getLevel();
  renderUI();
  resizeCanvas();

  // POČKÁME na reálne stiahnutie všetkých fontov levelu -> až potom pečieme SDF masky!
  await ensureLevelFontsLoaded(lvl);
  if (myToken !== loadToken || !rootEl) return;

  state.phase = 'playing';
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
  state.elapsed = 0;
  state.toast = '';
  state.toastTimer = 0;

  state.slots = lvl.slots.map((s) => buildSlotRuntime(s));

  const useBold = lvl.abilities.bold;
  const spawnSlot = state.slots[lvl.spawnAnchor.slot];
  const sp = snapInsideSlot(spawnSlot, lvl.spawnAnchor.rx, lvl.spawnAnchor.ry, false);
  const bx = spawnSlot.curX + sp.lx;
  const by = spawnSlot.curY + sp.ly;
  state.ball = {
    x: bx,
    y: by,
    vx: 0,
    vy: 0,
    ownerIdx: lvl.spawnAnchor.slot,
    invuln: 0,
    safeX: bx,
    safeY: by
  };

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

  state.ochreOrbs = [];
  if (lvl.abilities.extended) {
    const primarySlot = state.slots[0];
    const avoid = [sp, ...state.redOrbs.filter((r) => r.slotIdx === 0)];
    const found = findOchreOrbOutsideSlot(primarySlot, avoid);
    found.forEach((p, i) => {
      state.ochreOrbs.push({ id: `och-${i}`, slotIdx: 0, lx: p.lx, ly: p.ly, taken: false });
    });
  }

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

  updateHudReadouts();
  renderSidePanel();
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
  state.kernTimer = state.kernEm !== 0 ? 10.0 : 0;
}

function adjustLeading(deltaEm) {
  const lvl = getLevel();
  if (state.phase !== 'playing' || !lvl.abilities.leading) return;
  const next = Math.max(lvl.leadMin, Math.min(lvl.leadMax, state.leadEm + deltaEm));
  if (next === state.leadEm) return;
  state.leadEm = next;
  state.leadTimer = state.leadEm !== 0 ? 10.0 : 0;
}

function updateSlotPositions(dt) {
  const lvl = getLevel();
  const prevPositions = state.slots.map((s) => ({ x: s.curX, y: s.curY }));

  if (lvl.abilities.kerning && state.kernTimer > 0) {
    state.kernTimer = Math.max(0, state.kernTimer - dt);
    if (state.kernTimer === 0) {
      state.kernEm = 0;
      showToast('KERNING SA VRÁTIL NA 0 / 1000 EM', 1.8);
    }
  }

  if (lvl.abilities.leading && state.leadTimer > 0) {
    state.leadTimer = Math.max(0, state.leadTimer - dt);
    if (state.leadTimer === 0) {
      state.leadEm = 0;
      showToast('PREKLAD RIADKOV SA VRÁTIL DO NORMÁLU', 1.8);
    }
  }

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

  const owner = state.slots[state.ball.ownerIdx];
  const prev = prevPositions[state.ball.ownerIdx];
  if (owner && prev) {
    const dx = owner.curX - prev.x;
    const dy = owner.curY - prev.y;
    state.ball.x += dx;
    state.ball.y += dy;
    state.ball.safeX += dx;
    state.ball.safeY += dy;
  }
}

// ===========================================================================
// FYZIKA GULIČKY S OBOJSTRANNÝM SDF (100 % ZOSÚLADENÉ S VEKTOROVÝM FONTOM)
// ===========================================================================

function sampleWorldSDF(wx, wy, customBold = state.boldAmount, customExt = state.extFactor) {
  let bestD = -1e6;
  let bestIdx = state.ball.ownerIdx;

  for (let i = 0; i < state.slots.length; i += 1) {
    const sl = state.slots[i];
    const lx = (wx - sl.curX) / customExt;
    const ly = wy - sl.curY;
    const dReg = sampleSDFGrid(sl.sdfReg, lx, ly);
    const dBold = sampleSDFGrid(sl.sdfBold, lx, ly);
    const d = dReg + (dBold - dReg) * customBold;
    if (d > bestD) {
      bestD = d;
      bestIdx = i;
    }
  }
  return { d: bestD, ownerIdx: bestIdx };
}

function stepPhysics(dt) {
  const lvl = getLevel();

  state.zoomCur += (state.zoomTarget - state.zoomCur) * Math.min(1, dt * 4.2);
  if (state.toastTimer > 0) state.toastTimer = Math.max(0, state.toastTimer - dt);

  if (state.phase !== 'playing' || state.slots.length === 0) return;

  state.elapsed += dt;
  updateSlotPositions(dt);

  const targetOmega = (keys.right ? 2.15 : 0) + (keys.left ? -2.15 : 0);
  state.omega += (targetOmega - state.omega) * Math.min(1, dt * 11);
  state.theta += state.omega * dt;

  // Extended [E] s invariantným spriahnutím polohy guličky
  const prevExt = state.extFactor;
  const wantExt = lvl.abilities.extended && keys.extended;
  const targetExt = wantExt ? EXT_MAX : 1.0;
  state.extFactor += (targetExt - state.extFactor) * Math.min(1, dt * 10);
  if (Math.abs(state.extFactor - prevExt) > 1e-6) {
    const owner = state.slots[state.ball.ownerIdx];
    if (owner) {
      const ratio = state.extFactor / prevExt;
      state.ball.x = owner.curX + (state.ball.x - owner.curX) * ratio;
      state.ball.safeX = owner.curX + (state.ball.safeX - owner.curX) * ratio;
    }
  }

  // Bold Boost [SPACE]
  const wantBold = lvl.abilities.bold && keys.bold && state.boldEnergy > 2;
  if (wantBold) {
    state.boldAmount += (1 - state.boldAmount) * Math.min(1, dt * 12);
    state.boldEnergy = Math.max(0, state.boldEnergy - dt * 28);
  } else {
    const nextBold = state.boldAmount + (0 - state.boldAmount) * Math.min(1, dt * 10);
    const dAtNext = sampleWorldSDF(state.ball.x, state.ball.y, nextBold, state.extFactor).d;
    if (dAtNext >= BALL_R - 0.6 || nextBold >= state.boldAmount) {
      state.boldAmount = nextBold;
    } else {
      state.boldAmount = Math.max(nextBold, state.boldAmount - dt * 0.35);
    }
    state.boldEnergy = Math.min(100, state.boldEnergy + dt * 24);
  }

  const b = state.ball;
  if (b.invuln > 0) b.invuln = Math.max(0, b.invuln - dt);

  const G = 450;
  const gx = Math.sin(state.theta) * G;
  const gy = Math.cos(state.theta) * G;

  const substeps = 8;
  const h = dt / substeps;

  for (let s = 0; s < substeps; s += 1) {
    b.vx += gx * h;
    b.vy += gy * h;

    const damp = Math.pow(0.984, h * 60);
    b.vx *= damp;
    b.vy *= damp;

    const spd = Math.hypot(b.vx, b.vy);
    if (spd > 250) {
      b.vx = (b.vx / spd) * 250;
      b.vy = (b.vy / spd) * 250;
    }

    b.x += b.vx * h;
    b.y += b.vy * h;

    for (let iter = 0; iter < 5; iter += 1) {
      const res = sampleWorldSDF(b.x, b.y);
      if (res.d > 0) b.ownerIdx = res.ownerIdx;
      if (res.d >= BALL_R) break;

      const eps = 1.25;
      const nxRaw = sampleWorldSDF(b.x + eps, b.y).d - sampleWorldSDF(b.x - eps, b.y).d;
      const nyRaw = sampleWorldSDF(b.x, b.y + eps).d - sampleWorldSDF(b.x, b.y - eps).d;
      const len = Math.hypot(nxRaw, nyRaw);

      if (len > 0.20) {
        const nx = nxRaw / len;
        const ny = nyRaw / len;
        const pen = BALL_R - res.d;
        b.x += nx * Math.min(pen * 0.78, 2.4);
        b.y += ny * Math.min(pen * 0.78, 2.4);

        if (iter === 0) {
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            b.vx -= (1 + 0.12) * vn * nx;
            b.vy -= (1 + 0.12) * vn * ny;
          }
        }
      } else {
        b.vx *= 0.85;
        b.vy *= 0.85;
        break;
      }
    }

    const finalCheck = sampleWorldSDF(b.x, b.y);
    if (finalCheck.d >= BALL_R * 0.80) {
      b.safeX = b.x;
      b.safeY = b.y;
    } else if (finalCheck.d < BALL_R * 0.35) {
      b.x = b.safeX;
      b.y = b.safeY;
      b.vx *= -0.15;
      b.vy *= -0.15;
    }
  }

  // 1. Zber červených anatomických uzlov
  const unlockedBefore = canDiagnose();
  const takenBefore = state.redOrbs.filter((o) => o.taken).length;
  state.redOrbs.forEach((orb) => {
    if (orb.revealTimer > 0) orb.revealTimer = Math.max(0, orb.revealTimer - dt);
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx * state.extFactor;
    const oy = sl.curY + orb.ly;
    if (Math.hypot(b.x - ox, b.y - oy) < BALL_R + 7.5) {
      orb.taken = true;
      orb.revealTimer = 4.5;
      state.score += 100;
      showToast(`OBJAVENÉ: ${orb.label} (+100 b)`, 2.5);
    }
  });
  const takenAfter = state.redOrbs.filter((o) => o.taken).length;
  const unlockedAfter = canDiagnose();

  if (takenAfter !== takenBefore) {
    if (!unlockedBefore && unlockedAfter) {
      state.diagCollapsed = false;
      showToast('DIAGNOSTIKA ODOMKNUTÁ V PRAVOM ROHU!', 3.2);
    }
    updateHudReadouts();
    renderSidePanel();
  }

  // 2. Zber okrových bonusových guličiek (vyžaduje reálne Extended priblíženie!)
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    if (state.extFactor < 1.18) return; // Bez Extended nikdy nezoberieš
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    if (Math.hypot(b.x - ox, b.y - oy) < BALL_R + 5.0) {
      orb.taken = true;
      state.score += 200;
      showToast('BONUS EXTENDED ZACHYTENÝ! (+200 b)', 2.4);
      updateHudReadouts();
    }
  });

  // 3. Kolízia s rizikovými čiernymi guličkami
  if (b.invuln <= 0) {
    const speed = Math.hypot(b.vx, b.vy);
    state.hazards.forEach((hz) => {
      const sl = state.slots[hz.slotIdx];
      const hx = sl.curX + hz.lx * state.extFactor;
      const hy = sl.curY + hz.ly;
      const dist = Math.hypot(b.x - hx, b.y - hy);
      if (dist < BALL_R + 7.5 && speed > 95) {
        const nx = (b.x - hx) / (dist || 1);
        const ny = (b.y - hy) / (dist || 1);
        b.vx = nx * 165;
        b.vy = ny * 165;
        state.score = Math.max(0, state.score - 40);
        b.invuln = 1.4;
        showToast('RIZIKOVÝ NÁRAZ! SPOMAĽ V ZÁKRUTE (−40 b)', 2.0);
        updateHudReadouts();
      }
    });
  }
}

// ===========================================================================
// VEKTOROVÉ VYKRESĽOVANIE (HiDPI, MAKRO-FRAGMENT)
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
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = canvas.width / dpr;
  const H = canvas.height / dpr;

  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#181817';
  ctx.fillRect(0, 0, W, H);

  if (state.phase === 'loading' || state.slots.length === 0) {
    ctx.fillStyle = 'rgba(243, 241, 236, 0.72)';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NAČÍTAVAM VEKTOROVÉ METRIKY PÍSMA…', W / 2, H / 2);
    ctx.restore();
    return;
  }

  const panelOpen = canDiagnose() && !state.diagCollapsed && state.phase === 'playing';
  const camX = panelOpen && W > 760 ? W * 0.40 : W * 0.50;
  const isRevealed = state.phase === 'won' || state.phase === 'all_won';
  const camY = H * (isRevealed ? 0.50 : 0.52);

  // Stredová zvislá os X
  ctx.save();
  ctx.strokeStyle = 'rgba(243, 241, 236, 0.07)';
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.moveTo(camX, 0);
  ctx.lineTo(camX, H);
  ctx.stroke();
  ctx.restore();

  const b = state.ball;
  const lvl = getLevel();
  const pivotX = isRevealed ? 0 : b.x;
  const pivotY = isRevealed ? 0 : b.y;
  const rot = isRevealed ? 0 : state.theta;

  const baseFit = Math.min(W, H) / 430;
  const zoom = state.zoomCur * baseFit;

  ctx.save();
  ctx.translate(camX, camY);
  ctx.rotate(rot);
  ctx.scale(zoom, zoom);
  ctx.translate(-pivotX, -pivotY);

  // 1. Typografické orientačné osi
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
    ctx.font = `500 ${Math.max(4, 10 / zoom)}px "IBM Plex Mono", monospace`;

    ctx.strokeStyle = 'rgba(243, 241, 236, 0.16)';
    ctx.setLineDash([4 / zoom, 4 / zoom]);
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.capY);
    ctx.lineTo(xRight, sl.curY + m.capY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(209, 50, 35, 0.48)';
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.xY);
    ctx.lineTo(xRight, sl.curY + m.xY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(209, 50, 35, 0.72)';
    ctx.fillText('X-HEIGHT', -170, sl.curY + m.xY - 4 / zoom);

    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(243, 241, 236, 0.30)';
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.baselineY);
    ctx.lineTo(xRight, sl.curY + m.baselineY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(243, 241, 236, 0.42)';
    ctx.fillText('BASELINE', -170, sl.curY + m.baselineY + 11 / zoom);

    ctx.setLineDash([3 / zoom, 5 / zoom]);
    ctx.strokeStyle = 'rgba(243, 241, 236, 0.12)';
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.descY);
    ctx.lineTo(xRight, sl.curY + m.descY);
    ctx.stroke();
    ctx.restore();
  });

  // 2. VEKTOROVÝ RENDER REÁLNYCH PÍSMEN (#F3F1EC)
  state.slots.forEach((sl) => {
    ctx.save();
    ctx.translate(sl.curX, sl.curY);
    ctx.scale(state.extFactor, 1);
    ctx.font = sl.fontCSS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#F3F1EC';
    ctx.fillText(sl.char, 0, sl.baselineOffset);

    if (state.boldAmount > 0.03) {
      ctx.strokeStyle = '#F3F1EC';
      ctx.lineJoin = 'round';
      ctx.lineWidth = sl.strokeBoost * state.boldAmount;
      ctx.strokeText(sl.char, 0, sl.baselineOffset);
    }
    ctx.restore();
  });

  const now = performance.now() * 0.004;

  // 3. Okrové bonusové guličky (ďaleko mimo normálneho obrysu — dosiahnuteľné len cez Extended)
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    const pulse = 1 + Math.sin(now * 1.3) * 0.14;

    ctx.save();
    ctx.beginPath();
    ctx.arc(ox, oy, 7.0 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(217, 155, 38, 0.78)';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ox, oy, 3.8, 0, Math.PI * 2);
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
      const pulse = 1 + Math.sin(now * 1.6) * 0.12;
      ctx.save();
      ctx.beginPath();
      ctx.arc(ox, oy, 7.4 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#D13223';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ox, oy, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = '#D13223';
      ctx.fill();
      ctx.restore();
    } else if (orb.revealTimer > 0 || isRevealed) {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(isRevealed ? 0 : -state.theta);
      const fs = Math.max(4.5, 11 / zoom);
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

  // 5. Rizikové čierne guličky
  state.hazards.forEach((hz) => {
    const sl = state.slots[hz.slotIdx];
    const hx = sl.curX + hz.lx * state.extFactor;
    const hy = sl.curY + hz.ly;

    ctx.save();
    ctx.beginPath();
    ctx.arc(hx, hy, 7.0, 0, Math.PI * 2);
    ctx.fillStyle = '#181817';
    ctx.fill();
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([2.5, 2]);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx - 2.6, hy - 2.6);
    ctx.lineTo(hx + 2.6, hy + 2.6);
    ctx.moveTo(hx + 2.6, hy - 2.6);
    ctx.lineTo(hx - 2.6, hy + 2.6);
    ctx.stroke();
    ctx.restore();
  });

  // 6. Hráčova čierna gulička (vždy striktne vnútri bieleho znaku)
  ctx.save();
  if (b.invuln > 0) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, BALL_R + 3.0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(209, 50, 35, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2);
  ctx.fillStyle = '#181817';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(b.x, b.y, 1.9, 0, Math.PI * 2);
  ctx.fillStyle = state.boldAmount > 0.25 ? '#D13223' : (state.extFactor > 1.06 ? '#D99B26' : '#F3F1EC');
  ctx.fill();
  ctx.restore();

  ctx.restore(); // koniec transformácie kamery

  // 7. Smerový kompas k najbližšiemu neobjavenému červenému bodu mimo záberu
  if (state.phase === 'playing') {
    let nearest = null;
    let minDist = 1e9;
    state.redOrbs.forEach((orb) => {
      if (orb.taken) return;
      const sl = state.slots[orb.slotIdx];
      const wx = sl.curX + orb.lx * state.extFactor;
      const wy = sl.curY + orb.ly;
      const d = Math.hypot(wx - b.x, wy - b.y);
      if (d < minDist) {
        minDist = d;
        nearest = { wx, wy };
      }
    });

    if (nearest) {
      const dxW = nearest.wx - pivotX;
      const dyW = nearest.wy - pivotY;
      const sx = camX + (dxW * Math.cos(rot) - dyW * Math.sin(rot)) * zoom;
      const sy = camY + (dxW * Math.sin(rot) + dyW * Math.cos(rot)) * zoom;

      const margin = 44;
      const rightBound = panelOpen && W > 760 ? W - 295 : W - margin;
      if (sx < margin || sx > rightBound || sy < margin || sy > H - 90) {
        const ang = Math.atan2(sy - camY, sx - camX);
        const rad = Math.min(camX - 36, camY - 66, 210);
        const px = camX + Math.cos(ang) * rad;
        const py = camY + Math.sin(ang) * rad;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        ctx.fillStyle = '#D13223';
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-5, -5);
        ctx.lineTo(-5, 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // 8. In-canvas HUD (čisté odsadenie od spodnej ovládacej lišty)
  ctx.save();
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  const deg = ((Math.round((state.theta * 180) / Math.PI) % 360) + 360) % 360;

  ctx.fillStyle = 'rgba(243, 241, 236, 0.78)';
  ctx.fillText(`${lvl.chapter}  ·  ROTÁCIA ${String(deg).padStart(3, '0')}°`, 18, 26);

  const listStartY = 48;
  state.redOrbs.forEach((orb, idx) => {
    const y = listStartY + idx * 18;
    const showName = orb.taken || lvl.anatomyBlind;
    ctx.fillStyle = orb.taken ? '#5CC28F' : '#F3F1EC';
    const mark = orb.taken ? '✓' : '●';
    const txt = showName ? orb.label : `NEZNÁMY UZEL 0${idx + 1}`;
    ctx.fillText(`${mark} ${txt}`, 18, y);
  });

  const microY = listStartY + state.redOrbs.length * 18 + 18;
  if (lvl.abilities.kerning) {
    ctx.fillStyle = state.kernEm < 0 ? '#D13223' : 'rgba(243, 241, 236, 0.85)';
    ctx.fillText(`KERNING: ${state.kernEm} / 1000 EM`, 18, microY);
    if (state.kernTimer > 0) {
      ctx.fillStyle = '#D13223';
      ctx.fillText(`NÁVRAT O: ${state.kernTimer.toFixed(1)} s`, 18, microY + 18);
      ctx.fillStyle = 'rgba(243, 241, 236, 0.18)';
      ctx.fillRect(18, microY + 25, 140, 6);
      ctx.fillStyle = '#D13223';
      ctx.fillRect(18, microY + 25, Math.round(140 * (state.kernTimer / 10)), 6);
    }
  }
  if (lvl.abilities.leading) {
    ctx.fillStyle = state.leadEm < 0 ? '#D13223' : 'rgba(243, 241, 236, 0.85)';
    ctx.fillText(`PREKLAD (LEADING): ${state.leadEm > 0 ? '+' : ''}${state.leadEm}`, 18, microY);
    if (state.leadTimer > 0) {
      ctx.fillStyle = '#D13223';
      ctx.fillText(`NÁVRAT O: ${state.leadTimer.toFixed(1)} s`, 18, microY + 18);
      ctx.fillStyle = 'rgba(243, 241, 236, 0.18)';
      ctx.fillRect(18, microY + 25, 140, 6);
      ctx.fillStyle = '#D13223';
      ctx.fillRect(18, microY + 25, Math.round(140 * (state.leadTimer / 10)), 6);
    }
  }

  // Spodné indikátory Bold / Extended bezpečne nad spodnou lištou (H - 82 / H - 72)
  let barX = 18;
  if (lvl.abilities.bold) {
    ctx.fillStyle = 'rgba(243, 241, 236, 0.72)';
    ctx.fillText('BOLD [SPACE]', barX, H - 78);
    ctx.fillStyle = 'rgba(243, 241, 236, 0.16)';
    ctx.fillRect(barX, H - 70, 118, 6);
    ctx.fillStyle = state.boldAmount > 0.2 ? '#D13223' : '#F3F1EC';
    ctx.fillRect(barX, H - 70, Math.round(1.18 * state.boldEnergy), 6);
    barX += 138;
  }
  if (lvl.abilities.extended) {
    ctx.fillStyle = state.extFactor > 1.15 ? '#D99B26' : 'rgba(243, 241, 236, 0.72)';
    ctx.fillText(`EXTENDED [E]: ${state.extFactor > 1.15 ? 'AKTÍVNE' : 'VYP'}`, barX, H - 68);
  }

  // Toast hláška v hornom strede
  if (state.toastTimer > 0 && state.toast) {
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    const tw = ctx.measureText(state.toast).width;
    ctx.fillStyle = 'rgba(24, 24, 23, 0.92)';
    ctx.fillRect(camX - tw / 2 - 14, 14, tw + 28, 26);
    ctx.strokeStyle = '#D13223';
    ctx.lineWidth = 1;
    ctx.strokeRect(camX - tw / 2 - 14, 14, tw + 28, 26);
    ctx.fillStyle = '#F3F1EC';
    ctx.textAlign = 'center';
    ctx.fillText(state.toast, camX, 31);
    ctx.textAlign = 'left';
  }

  ctx.restore();
  ctx.restore();
}

// ===========================================================================
// ROHOVÝ BOČNÝ PANEL DIAGNOSTIKY (BEZ MODÁLNEHO OKNA!)
// ===========================================================================

function canDiagnose() {
  if (state.redOrbs.length === 0) return false;
  const redCount = state.redOrbs.filter((o) => o.taken).length;
  return redCount >= Math.ceil((state.redOrbs.length * 2) / 3);
}

function toggleTag(tagId) {
  if (state.phase !== 'playing' || !canDiagnose()) return;
  if (state.pickedTags.includes(tagId)) {
    state.pickedTags = state.pickedTags.filter((id) => id !== tagId);
  } else if (state.pickedTags.length < 3) {
    state.pickedTags = [...state.pickedTags, tagId];
  }
  renderSidePanel();
}

function submitDiagnosis() {
  if (state.phase !== 'playing' || !canDiagnose() || state.pickedTags.length !== 3) return;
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
    renderSidePanel();
    updateHudReadouts();
  } else {
    state.score = Math.max(0, state.score - 30);
    const slovo = hits === 1 ? 'sedí' : 'sedia';
    state.diagMessage = `${hits} z 3 ${slovo} (−30 b). Otáčaj písmo ďalej a uprav výber.`;
    renderSidePanel();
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

function updateHudReadouts() {
  if (!rootEl) return;
  const redTaken = state.redOrbs.filter((o) => o.taken).length;
  const ochTaken = state.ochreOrbs.filter((o) => o.taken).length;

  const scoreEl = rootEl.querySelector('#gr2-score');
  const redEl = rootEl.querySelector('#gr2-red');
  const ochEl = rootEl.querySelector('#gr2-och');
  if (scoreEl) scoreEl.textContent = String(state.score);
  if (redEl) redEl.textContent = `${redTaken}/${state.redOrbs.length}`;
  if (ochEl) ochEl.textContent = `${ochTaken}/${state.ochreOrbs.length}`;
}

function renderSidePanel() {
  const slot = rootEl?.querySelector('#gr-side-slot');
  if (!slot) return;
  const lvl = getLevel();

  if (state.phase === 'loading') {
    slot.innerHTML = '';
    return;
  }

  if (state.phase === 'won' || state.phase === 'all_won') {
    const isAll = state.phase === 'all_won';
    const glyphStr = lvl.slots.map((s) => s.char).join(lvl.mode === 'word' ? ' ' : ' / ');
    slot.innerHTML = `
      <aside class="gr-corner-panel is-win">
        <div class="gr-corner-head">
          <span style="color: #5CC28F;">${isAll ? 'VŠETKY KAPITOLY HOTOVÉ' : '3 Z 3 SEDIA · ODHALENÉ'}</span>
        </div>
        <div class="gr-corner-title">${glyphStr} — ${lvl.fontName}</div>
        <div class="gr-corner-sub">${lvl.category}</div>
        <button type="button" class="btn btn-primary" style="width: 100%; margin-top: 12px;" id="btn-gr2-next">
          ${isAll ? 'Nová kampaň [Enter]' : 'Ďalší level [Enter]'}
        </button>
      </aside>
    `;
    slot.querySelector('#btn-gr2-next')?.addEventListener('click', () => {
      if (isAll) loadLevel(0, true);
      else loadLevel(state.levelIdx + 1, false);
    });
    return;
  }

  if (!canDiagnose()) {
    const redTaken = state.redOrbs.filter((o) => o.taken).length;
    slot.innerHTML = `
      <div class="gr-corner-chip">
        <span>DIAGNOSTIKA ZAMKNUTÁ</span>
        <strong>${redTaken} / 2 ČERVENÉ</strong>
      </div>
    `;
    return;
  }

  if (state.diagCollapsed) {
    slot.innerHTML = `
      <button type="button" class="gr-corner-chip is-unlocked" id="btn-gr2-expand">
        <span>● DIAGNOSTIKA ODOMKNUTÁ</span>
        <strong>OTVORIŤ [T]</strong>
      </button>
    `;
    slot.querySelector('#btn-gr2-expand')?.addEventListener('click', () => {
      state.diagCollapsed = false;
      renderSidePanel();
    });
    return;
  }

  const pills = lvl.tags.map((t) => {
    const active = state.pickedTags.includes(t.id);
    return `
      <button type="button" class="gr-side-tag ${active ? 'is-picked' : ''}" data-tag-id="${t.id}">
        <span>${active ? '■' : '□'}</span>
        <span>${t.label}</span>
      </button>
    `;
  }).join('');

  slot.innerHTML = `
    <aside class="gr-corner-panel">
      <div class="gr-corner-head">
        <span style="color: var(--swiss-red);">DIAGNOSTIKA · VYBER 3</span>
        <button type="button" class="gr-mini-close" id="btn-gr2-collapse" title="Zbaliť [T]">—</button>
      </div>
      <div class="gr-side-tag-list">${pills}</div>
      ${state.diagMessage ? `<div class="gr-corner-alert">${state.diagMessage}</div>` : ''}
      <button
        type="button"
        class="btn btn-primary"
        style="width: 100%; margin-top: 10px;"
        id="btn-gr2-verify"
        ${state.pickedTags.length === 3 ? '' : 'disabled'}
      >
        Overiť (${state.pickedTags.length}/3) [Enter]
      </button>
    </aside>
  `;

  slot.querySelectorAll('[data-tag-id]').forEach((b) => {
    b.addEventListener('click', () => toggleTag(b.dataset.tagId));
  });
  slot.querySelector('#btn-gr2-verify')?.addEventListener('click', submitDiagnosis);
  slot.querySelector('#btn-gr2-collapse')?.addEventListener('click', () => {
    state.diagCollapsed = true;
    renderSidePanel();
  });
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
        <h2>05 / GLYPH // ROLL 2.2</h2>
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

      <div id="gr-side-slot"></div>

      <div class="gr-dock">
        <div class="gr-dock-left">
          <button type="button" class="btn" id="btn-gr2-rot-l">← DOĽAVA</button>
          <button type="button" class="btn" id="btn-gr2-rot-r">DOPRAVA →</button>
          ${lvl.abilities.extended ? '<button type="button" class="btn" id="btn-gr2-ext">EXTENDED [E]</button>' : ''}
          ${lvl.abilities.bold ? '<button type="button" class="btn" id="btn-gr2-bold">BOLD [SPACE]</button>' : ''}
          ${kernControls}
          ${leadControls}
        </div>
        <div class="gr-dock-right">
          <button type="button" class="btn" id="btn-gr2-reset">R</button>
          <button type="button" class="btn" id="btn-gr2-fs-inner">⛶</button>
        </div>
      </div>
    </div>

    <div class="press-inspector" style="margin-top: 14px;">
      <div class="feedback-status">ZADANIE LEVELU · ČERVENÉ = ANATÓMIA · OKROVÉ = EXTENDED BONUS · ČIERNE = RIZIKO</div>
      <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${lvl.brief}</p>
    </div>
  `;

  rootEl.querySelectorAll('[data-gr2-lvl]').forEach((b) => {
    b.addEventListener('click', () => loadLevel(Number(b.dataset.gr2Lvl), false));
  });

  rootEl.querySelector('#btn-gr2-fs')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-fs-inner')?.addEventListener('click', toggleFullscreen);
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
  renderSidePanel();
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

    if (e.altKey) {
      if (e.key === 'ArrowLeft' && lvl.abilities.kerning) { e.preventDefault(); adjustKerning(-20); return; }
      if (e.key === 'ArrowRight' && lvl.abilities.kerning) { e.preventDefault(); adjustKerning(20); return; }
      if (e.key === 'ArrowUp' && lvl.abilities.leading) { e.preventDefault(); adjustLeading(-20); return; }
      if (e.key === 'ArrowDown' && lvl.abilities.leading) { e.preventDefault(); adjustLeading(20); return; }
    }

    if (state.phase === 'won' || state.phase === 'all_won') {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (state.phase === 'all_won') loadLevel(0, true);
        else loadLevel(state.levelIdx + 1, false);
      }
      return;
    }

    if (e.key === 'Enter' && canDiagnose() && !state.diagCollapsed && state.pickedTags.length === 3) {
      e.preventDefault();
      submitDiagnosis();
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
    else if (e.key === 't' || e.key === 'T') {
      if (canDiagnose()) {
        e.preventDefault();
        state.diagCollapsed = !state.diagCollapsed;
        renderSidePanel();
      }
    }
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

  startLoop();
  loadLevel(0, true);
}

export function unmount() {
  stopLoop();
  loadToken += 1;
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
