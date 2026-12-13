/**
 * MODUL 02: SPEC // MATRIX
 * Proporcie reálnych, opticky navrhnutých písiem (Width, Contrast, x-height)
 * s presným meraním metrík cez Canvas TextMetrics (CAP, X-HEIGHT %, BASELINE, DESC).
 *
 * Vlastné licencované CS fonty (.woff2) stačí vymeniť v tabuľke REAL_FONT_SPECIMENS nižšie.
 */

const AXES = [
  {
    key: 'width',
    label: '01 / ŠÍRKA ZNAKU (WIDTH)',
    sub: 'Horizontálna proporcia a hustota sadzby',
    options: [
      { value: 'condensed', en: 'Condensed', sk: 'Úzke' },
      { value: 'normal', en: 'Normal', sk: 'Normálne' },
      { value: 'extended', en: 'Extended', sk: 'Široké' }
    ]
  },
  {
    key: 'contrast',
    label: '02 / KONTRAST ŤAHOV (DUCTUS)',
    sub: 'Pomer zvislých a vodorovných ťahov',
    options: [
      { value: 'monolinear', en: 'Monolinear', sk: 'Rovnomerný' },
      { value: 'medium', en: 'Medium', sk: 'Stredný' },
      { value: 'dynamic', en: 'Dynamic', sk: 'Vysoký / dynamický' }
    ]
  },
  {
    key: 'xHeight',
    label: '03 / STREDNÁ VÝŠKA (X-HEIGHT)',
    sub: 'Pomer výšky minuskuly k verzálke a doťahom',
    options: [
      { value: 'low', en: 'Low', sk: 'Nízka' },
      { value: 'standard', en: 'Standard', sk: 'Stredná' },
      { value: 'high', en: 'High', sk: 'Vysoká' }
    ]
  }
];

/**
 * Knižnica reálnych písiem (žiadne umelé CSS scaleX deformácie).
 */
const REAL_FONT_SPECIMENS = [
  {
    id: 'barlow-cond',
    name: 'Barlow Condensed',
    family: '"Barlow Condensed", sans-serif',
    weight: 500,
    sizePx: 86,
    width: 'condensed',
    contrast: 'monolinear',
    xHeight: 'high',
    note: 'Skutočný úzky neogrotesk s rovnomerným ťahom a vysokou strednou výškou – ideálny pre tabuľky a titulky v úzkych stĺpcoch.'
  },
  {
    id: 'inter',
    name: 'Inter',
    family: '"Inter", sans-serif',
    weight: 500,
    sizePx: 72,
    width: 'normal',
    contrast: 'monolinear',
    xHeight: 'high',
    note: 'Moderný obrazovkový neogrotesk: normálna šírka, vyrovnaný ťah a veľmi vysoká x-height pre čitateľnosť v malých stupňoch.'
  },
  {
    id: 'michroma',
    name: 'Michroma',
    family: '"Michroma", sans-serif',
    weight: 400,
    sizePx: 54,
    width: 'extended',
    contrast: 'monolinear',
    xHeight: 'high',
    note: 'Široké, horizontálne natiahnuté technické písmo s takmer jednotnou hrúbkou ťahu a vysokou strednou výškou.'
  },
  {
    id: 'josefin',
    name: 'Josefin Sans',
    family: '"Josefin Sans", sans-serif',
    weight: 500,
    sizePx: 78,
    width: 'normal',
    contrast: 'monolinear',
    xHeight: 'low',
    note: 'Geometrický bezpätkový rez inšpirovaný 20. rokmi: rovnomerný ťah, no výrazne nízka x-height s dlhými doťahmi.'
  },
  {
    id: 'eb-garamond',
    name: 'EB Garamond',
    family: '"EB Garamond", serif',
    weight: 500,
    sizePx: 82,
    width: 'normal',
    contrast: 'medium',
    xHeight: 'low',
    note: 'Klasická renesančná antikva: jemný až stredný kaligrafický kontrast a nízka x-height pre pokojné dlhé čítanie.'
  },
  {
    id: 'libre-baskerville',
    name: 'Libre Baskerville',
    family: '"Libre Baskerville", serif',
    weight: 400,
    sizePx: 68,
    width: 'normal',
    contrast: 'medium',
    xHeight: 'standard',
    note: 'Prechodová antikva prispôsobená pre dnešné obrazovky: normálna až mierne širšia kresba, stredný kontrast a vyvážená stredná výška.'
  },
  {
    id: 'bodoni-moda',
    name: 'Bodoni Moda',
    family: '"Bodoni Moda", serif',
    weight: 500,
    sizePx: 78,
    width: 'normal',
    contrast: 'dynamic',
    xHeight: 'low',
    note: 'Klasicistická Didone antikva: extrémny dynamický kontrast medzi hrubým driekom a vlasovým ťahom, nízka x-height.'
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond',
    family: '"Cormorant Garamond", serif',
    weight: 600,
    sizePx: 84,
    width: 'condensed',
    contrast: 'dynamic',
    xHeight: 'low',
    note: 'Štíhly display rez so zúženými proporciami, ostrým dynamickým kontrastom a výrazne nízkou strednou výškou.'
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    family: '"Playfair Display", serif',
    weight: 500,
    sizePx: 72,
    width: 'normal',
    contrast: 'dynamic',
    xHeight: 'high',
    note: 'Titulková prechodovo-klasicistická antikva s vysokým kontrastom ťahov, ale súčasne veľkou x-height pre kompaktné riadkovanie.'
  },
  {
    id: 'syne',
    name: 'Syne',
    family: '"Syne", sans-serif',
    weight: 500,
    sizePx: 64,
    width: 'extended',
    contrast: 'medium',
    xHeight: 'standard',
    note: 'Výrazne široký súčasný display grotesk so zámerne modulovaným kontrastom ťahov a strednou výškou.'
  }
];

const CALIBRATION_TASKS = [
  {
    id: 'cal-barlow',
    type: 'calibrate',
    specimenId: 'barlow-cond',
    title: 'Vizuálna diagnostika reálneho písma',
    description: 'Odčítaj skutočnú proporciu šírky, rozdiel medzi zvislým a vodorovným ťahom a výšku minuskul voči verzálke H.',
    target: { width: 'condensed', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['condensed'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Barlow Condensed je opticky úzke písmo (Condensed) navrhnuté na šetrenie miesta v riadku.',
      'Kontrast je Monolinear – zvislé aj vodorovné ťahy majú takmer totožnú hrúbku.',
      'Vysoká x-height zväčšuje vnútorné tvary a zlepšuje čitateľnosť z diaľky.'
    ]
  },
  {
    id: 'cal-bodoni',
    type: 'calibrate',
    specimenId: 'bodoni-moda',
    title: 'Vizuálna diagnostika reálneho písma',
    description: 'Všímaj si vlasové vodorovné ťahy, pätky bez nábehu a pomer výšky minuskul voči verzálke.',
    target: { width: 'normal', contrast: 'dynamic', xHeight: 'low' },
    accepted: { width: ['normal'], contrast: ['dynamic'], xHeight: ['low', 'standard'] },
    reasons: [
      'Bodoni Moda má klasické proporcie šírky (Normal).',
      'Extrémny rozdiel medzi hrubým driekom a vlasovým prepojom definuje Dynamic kontrast.',
      'Nízka stredná výška s dlhými doťahmi dodáva písmu ušľachtilý, redakčný výraz.'
    ]
  },
  {
    id: 'cal-michroma',
    type: 'calibrate',
    specimenId: 'michroma',
    title: 'Vizuálna diagnostika reálneho písma',
    description: 'Analyzuj horizontálne rozpätie znakov o, p, d a konštantnosť hrúbky linky.',
    target: { width: 'extended', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['extended'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Michroma má výrazne široké znaky (Extended) s obdĺžnikovými vnútornými tvarmi.',
      'Rovnomerná hrúbka ťahu bez tenkých vlasových častí (Monolinear).',
      'Vysoká x-height robí riadok vizuálne súdržným a technickým.'
    ]
  },
  {
    id: 'cal-josefin',
    type: 'calibrate',
    specimenId: 'josefin',
    title: 'Vizuálna diagnostika reálneho písma',
    description: 'Porovnaj výšku písmena x/o voči hornému doťahu d a skontroluj moduláciu ťahov.',
    target: { width: 'normal', contrast: 'monolinear', xHeight: 'low' },
    accepted: { width: ['normal'], contrast: ['monolinear'], xHeight: ['low'] },
    reasons: [
      'Josefin Sans stojí na geometrickej konštrukcii v normálnej šírke.',
      'Ťah je Monolinear, no prekvapivo nízka x-height (okolo 50 %) zásadne mení charakter sadzby.',
      'Práve preto sa bezpätkové písmo s nízkou x-height nehodí na 6 pt príbalové letáky.'
    ]
  },
  {
    id: 'cal-garamond',
    type: 'calibrate',
    specimenId: 'eb-garamond',
    title: 'Vizuálna diagnostika reálneho písma',
    description: 'Sleduj jemný kaligrafický prechod ťahov a dĺžku horných doťahov nad minuskulami.',
    target: { width: 'normal', contrast: 'medium', xHeight: 'low' },
    accepted: { width: ['normal'], contrast: ['medium'], xHeight: ['low', 'standard'] },
    reasons: [
      'EB Garamond má klasickú knižnú šírku (Normal).',
      'Stredný kontrast (Medium) bez extrémnych vlasových ťahov zabezpečuje trvácnosť v tlači.',
      'Nízka x-height necháva veľkorysé horné a dolné doťahy pre rýchle skenovanie tvaru slov.'
    ]
  },
  {
    id: 'cal-cormorant',
    type: 'calibrate',
    specimenId: 'cormorant',
    title: 'Vizuálna diagnostika reálneho písma',
    description: 'Vyhodnoť štíhlu vertikálnu kresbu, ostrosť kontrastu a pomer minuskul.',
    target: { width: 'condensed', contrast: 'dynamic', xHeight: 'low' },
    accepted: { width: ['condensed', 'normal'], contrast: ['dynamic'], xHeight: ['low'] },
    reasons: [
      'Cormorant Garamond je zúžený display rez (Condensed) navrhnutý pre veľké stupne.',
      'Ostrý prechod medzi hrubým a tenkým ťahom spadá do Dynamic kontrastu.',
      'Nízka x-height zvýrazňuje krehkosť a eleganciu pri plagátových a knižných titulkoch.'
    ]
  }
];

const BRIEF_TASKS = [
  {
    id: 'brief-leaflet',
    type: 'brief',
    tag: 'FARMÁCIA · MIKROTYPOGRAFIA',
    title: 'Príbalový leták lieku',
    description: 'Hustý informačný text sádzaný v miniatúrnom stupni na tenký, mierne savý ofsetový papier. Prioritou je absolútna čitateľnosť bez zlievania znakov.',
    specs: ['Veľkosť: 6 pt', 'Médium: tenký savý papier', 'Účel: kritické inštrukcie'],
    target: { width: 'normal', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['normal'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Width → Normal: Condensed by pri 6 pt uzavrel vnútorné tvary (a, e, o) a zhoršil čitateľnosť.',
      'Contrast → Monolinear: vlasové ťahy pri dynamickom kontraste by sa na savom papieri rozpadli alebo rozpili.',
      'x-height → High: veľká stredná výška opticky zväčší text a otvorí vnútorné tvary minuskul.'
    ]
  },
  {
    id: 'brief-timetable',
    type: 'brief',
    tag: 'INFORMAČNÝ DIZAJN · TABUĽKY',
    title: 'Úzke stĺpce cestovného poriadku',
    description: 'Viacstĺpcový železničný poriadok vo vitríne. Do úzkeho priestoru je nutné zmestiť názvy staníc, poznámky a časy bez lámania slov.',
    specs: ['Veľkosť: 8–9 pt', 'Priestor: prísne úzky stĺpec', 'Účel: rýchle vyhľadávanie'],
    target: { width: 'condensed', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['condensed'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Width → Condensed: šetrí horizontálne miesto v stĺpci bez nutnosti zmenšovať stupeň písma.',
      'Contrast → Monolinear: zabezpečí rovnomernú čitateľnosť a stabilitu aj z väčšieho odstupu.',
      'x-height → High: zvyšuje rozlíšiteľnosť krátkych slov a skratiek v hustom zozname.'
    ]
  },
  {
    id: 'brief-novel',
    type: 'brief',
    tag: 'KNIŽNÁ SADZBA · BELETRIA',
    title: '320-stranový román na nenatieranom papieri',
    description: 'Dlhé súvislé čítanie v ideálnej čitateľskej vzdialenosti. Písmo nesmie unavovať oko a musí podporovať plynulé rozpoznávanie siluet slov.',
    specs: ['Veľkosť: 10 pt', 'Papier: kvalitný Munken 90 g', 'Účel: dlhé súvislé čítanie'],
    target: { width: 'normal', contrast: 'medium', xHeight: 'standard' },
    accepted: { width: ['normal'], contrast: ['medium'], xHeight: ['low', 'standard'] },
    reasons: [
      'Width → Normal: prirodzený horizontálny rytmus pre pohodlný pohyb oka po riadku.',
      'Contrast → Medium: mierna modulácia ťahu dodáva slovám charakter bez oslňovania očí.',
      'x-height → Standard / Low: dlhšie horné a dolné doťahy pomáhajú mozgu čítať celé tvary slov.'
    ]
  },
  {
    id: 'brief-wayfinding',
    type: 'brief',
    tag: 'ORIENTAČNÝ SYSTÉM · ARCHITEKTÚRA',
    title: 'Navigačné tabule na železničnej stanici',
    description: 'Podsvietené smerovky čítané z 15 metrov, často v pohybe, pod ostrým uhlom a za zhoršených svetelných podmienok.',
    specs: ['Vzdialenosť: 15 m', 'Svetlo: podsvietenie / šero', 'Účel: okamžitá orientácia'],
    target: { width: 'normal', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['normal'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Width → Normal: pri pohľade zboku (perspektívne skrátenie) by sa Condensed písmo zúžilo na nečitateľný čiarový kód.',
      'Contrast → Monolinear: podsvietenie spôsobuje haláciu, ktorá tenké ťahy okamžite „zožerie“.',
      'x-height → High: názvy nástupíšť sádzané v minuskulách sú čitateľné z výrazne väčšej diaľky.'
    ]
  },
  {
    id: 'brief-facade',
    type: 'brief',
    tag: 'VEĽKOFORMÁT · IDENTITA',
    title: 'Nízky širokouhlý nápis na priečelí galérie',
    description: 'Architektonický pás nad vstupom má pomer strán 10 : 1. Titulok má vyplniť horizontálnu šírku prirodzene, bez umelého rozstrkávania písmen.',
    specs: ['Formát: panoramatický 10:1', 'Aplikácia: rezaná fólia / kov', 'Účel: vizuálna dominanta'],
    target: { width: 'extended', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['extended'], contrast: ['monolinear', 'medium'], xHeight: ['high', 'standard'] },
    reasons: [
      'Width → Extended: rešpektuje nízky, široký formát plochy bez ničenia medziznakových medzier.',
      'Contrast → Monolinear (príp. Medium): technicky čisté pri vyrezávaní a čitateľné z ulice.',
      'x-height → High: vytvára kompaktný, vyrovnaný architektonický pás.'
    ]
  },
  {
    id: 'brief-editorial',
    type: 'brief',
    tag: 'EDITORIAL · LUXUSNÁ TLAČ',
    title: 'Titulka módneho a kultúrneho magazínu',
    description: 'Veľkorysý titulok v hornej tretine obálky tlačený na hladký kriedový papier. Zadanie požaduje rafinovanosť, drámu a redakčnú eleganciu.',
    specs: ['Veľkosť: 72 pt', 'Papier: lesklá krieda 250 g', 'Účel: estetický výraz'],
    target: { width: 'normal', contrast: 'dynamic', xHeight: 'low' },
    accepted: { width: ['normal', 'condensed'], contrast: ['dynamic'], xHeight: ['low'] },
    reasons: [
      'Width → Normal (príp. Condensed): dáva vyniknúť proporčnej elegancii titulku.',
      'Contrast → Dynamic: 72 pt a hladká krieda umožňujú brilantnú reprodukciu vlasových ťahov bez straty detailu.',
      'x-height → Low: štíhle, pretiahnuté doťahy pôsobia ušľachtilo a kultivovane.'
    ]
  }
];

const ROUND_SIZE = 8;

let rootEl = null;
let context = null;
let keyHandler = null;
let resizeHandler = null;

let state = {
  mode: 'mix',
  phase: 'playing',
  tasks: [],
  taskIndex: 0,
  selection: { width: null, contrast: null, xHeight: null },
  score: 0,
  streak: 0,
  maxStreak: 0,
  totalParamsHit: 0,
  totalParamsPossible: 0,
  history: [],
  lastResult: null
};

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function findClosestRealSpecimen(params) {
  let best = REAL_FONT_SPECIMENS[1];
  let bestScore = -1;
  REAL_FONT_SPECIMENS.forEach((spec) => {
    let s = 0;
    if (spec.width === params.width) s += 3;
    if (spec.contrast === params.contrast) s += 3;
    if (spec.xHeight === params.xHeight) s += 2;
    if (s > bestScore) {
      bestScore = s;
      best = spec;
    }
  });
  return best;
}

function getSpecimenById(id) {
  return REAL_FONT_SPECIMENS.find((f) => f.id === id) || REAL_FONT_SPECIMENS[0];
}

function buildTaskQueue(mode) {
  if (mode === 'calibrate') {
    return shuffle(CALIBRATION_TASKS).slice(0, Math.min(ROUND_SIZE, CALIBRATION_TASKS.length));
  }
  if (mode === 'brief') {
    return shuffle(BRIEF_TASKS).slice(0, Math.min(ROUND_SIZE, BRIEF_TASKS.length));
  }
  const cals = shuffle(CALIBRATION_TASKS).slice(0, 4);
  const briefs = shuffle(BRIEF_TASKS).slice(0, 4);
  const mixed = [];
  for (let i = 0; i < 4; i += 1) {
    mixed.push(cals[i], briefs[i]);
  }
  return mixed;
}

function startNewRound(mode = state.mode) {
  const tasks = buildTaskQueue(mode);
  const first = tasks[0];

  state = {
    mode,
    phase: 'playing',
    tasks,
    taskIndex: 0,
    selection: first.type === 'brief'
      ? { width: 'normal', contrast: 'monolinear', xHeight: 'high' }
      : { width: null, contrast: null, xHeight: null },
    score: 0,
    streak: 0,
    maxStreak: 0,
    totalParamsHit: 0,
    totalParamsPossible: 0,
    history: [],
    lastResult: null
  };

  render();
}

function getCurrentTask() {
  return state.tasks[state.taskIndex] || null;
}

function selectOption(axisKey, value) {
  if (state.phase !== 'playing') return;
  state.selection = {
    ...state.selection,
    [axisKey]: value
  };
  render();
}

function isSelectionComplete() {
  return Boolean(state.selection.width && state.selection.contrast && state.selection.xHeight);
}

function evaluateCurrentTask() {
  if (state.phase !== 'playing' || !isSelectionComplete()) return;

  const task = getCurrentTask();
  const axisEval = {};
  let hits = 0;

  AXES.forEach((axis) => {
    const picked = state.selection[axis.key];
    const allowed = task.accepted[axis.key];
    const ok = allowed.includes(picked);
    axisEval[axis.key] = {
      picked,
      expected: task.target[axis.key],
      allowed,
      ok
    };
    if (ok) hits += 1;
  });

  state.totalParamsHit += hits;
  state.totalParamsPossible += 3;

  let verdict = 'wrong';
  let points = 0;

  if (hits === 3) {
    verdict = 'correct';
    state.streak += 1;
    if (state.streak > state.maxStreak) state.maxStreak = state.streak;
    points = 150 + state.streak * 25;
  } else if (hits === 2) {
    verdict = 'partial';
    state.streak = 0;
    points = 60;
  } else {
    verdict = 'wrong';
    state.streak = 0;
    points = 0;
  }

  state.score += points;
  state.lastResult = {
    task,
    hits,
    verdict,
    points,
    axisEval
  };
  state.history.push(state.lastResult);
  state.phase = 'feedback';

  render();
}

function nextTask() {
  if (state.phase !== 'feedback') return;

  if (state.taskIndex + 1 >= state.tasks.length) {
    state.phase = 'finished';
    if (context && context.store) {
      context.store.recordScore('matrix', state.score, state.maxStreak);
      if (typeof context.onStatsChange === 'function') {
        context.onStatsChange();
      }
    }
  } else {
    state.taskIndex += 1;
    const next = getCurrentTask();
    state.selection = next.type === 'brief'
      ? { width: 'normal', contrast: 'monolinear', xHeight: 'high' }
      : { width: null, contrast: null, xHeight: null };
    state.lastResult = null;
    state.phase = 'playing';
  }

  render();
}

function handleKeyDown(e) {
  if (e.key === 'Enter') {
    if (state.phase === 'playing' && isSelectionComplete()) {
      e.preventDefault();
      evaluateCurrentTask();
    } else if (state.phase === 'feedback') {
      e.preventDefault();
      nextTask();
    } else if (state.phase === 'finished') {
      e.preventDefault();
      startNewRound(state.mode);
    }
  }
}

/**
 * Vykreslí reálne písmo na HiDPI Canvas a zmeria jeho skutočnú výšku H, x a p.
 */
function drawRealFontCanvas(canvas, specimen, showGuides) {
  if (!canvas || !specimen) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;

  const dpr = window.devicePixelRatio || 1;
  const W = Math.round(rect.width);
  const H = Math.round(rect.height || 230);

  canvas.width = W * dpr;
  canvas.height = H * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Archívny papier
  ctx.fillStyle = '#F3F1EC';
  ctx.fillRect(0, 0, W, H);

  // Prispôsob veľkosť podľa šírky plátna
  const scaleFactor = Math.min(1, W / 560);
  const fontSize = Math.round(specimen.sizePx * scaleFactor);
  const fontSpec = `${specimen.weight} ${fontSize}px ${specimen.family}`;
  ctx.font = fontSpec;
  ctx.textBaseline = 'alphabetic';

  const sampleWord = 'Hamburgefonstiv';
  const wordWidth = ctx.measureText(sampleWord).width;
  const finalSize = wordWidth > W - 88 ? Math.floor(fontSize * ((W - 88) / wordWidth)) : fontSize;
  ctx.font = `${specimen.weight} ${finalSize}px ${specimen.family}`;

  // Skutočné pixelové metriky vyrenderovaného reálneho písma
  const mCap = ctx.measureText('H');
  const mX = ctx.measureText('x');
  const mDesc = ctx.measureText('pg');

  const capH = mCap.actualBoundingBoxAscent || finalSize * 0.72;
  const xH = mX.actualBoundingBoxAscent || finalSize * 0.50;
  const descH = mDesc.actualBoundingBoxDescent || finalSize * 0.22;
  const xPct = Math.round((xH / capH) * 100);

  const baselineY = Math.round(H * 0.67);
  const capY = Math.round(baselineY - capH);
  const xY = Math.round(baselineY - xH);
  const descY = Math.round(baselineY + descH);

  // Vodiace čiary metrík
  if (showGuides) {
    ctx.save();
    ctx.font = '500 10px "IBM Plex Mono", monospace';

    // CAP line
    ctx.strokeStyle = '#CFCBC2';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(16, capY);
    ctx.lineTo(W - 16, capY);
    ctx.stroke();
    ctx.fillStyle = '#7F7D77';
    ctx.fillText('CAP', 18, capY - 5);

    // X-HEIGHT line (švajčiarska červená)
    ctx.strokeStyle = '#D13223';
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.moveTo(16, xY);
    ctx.lineTo(W - 16, xY);
    ctx.stroke();
    ctx.fillStyle = '#D13223';
    ctx.fillText(`X-HEIGHT · ${xPct} %`, 18, xY - 5);

    // BASELINE
    ctx.setLineDash([]);
    ctx.strokeStyle = '#4D4C48';
    ctx.beginPath();
    ctx.moveTo(16, baselineY);
    ctx.lineTo(W - 16, baselineY);
    ctx.stroke();
    ctx.fillStyle = '#4D4C48';
    ctx.fillText('BASELINE', 18, baselineY + 13);

    // DESCENDER
    ctx.strokeStyle = '#CFCBC2';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(16, descY);
    ctx.lineTo(W - 16, descY);
    ctx.stroke();
    ctx.fillStyle = '#7F7D77';
    ctx.fillText('DESC', 18, descY + 12);

    ctx.restore();
  } else {
    ctx.strokeStyle = '#CFCBC2';
    ctx.beginPath();
    ctx.moveTo(20, baselineY);
    ctx.lineTo(W - 20, baselineY);
    ctx.stroke();
  }

  // Samotný vzorník reálneho písma
  ctx.font = `${specimen.weight} ${finalSize}px ${specimen.family}`;
  ctx.fillStyle = '#181817';
  const measuredW = ctx.measureText(sampleWord).width;
  const startX = Math.max(24, Math.round((W - measuredW) / 2));
  ctx.fillText(sampleWord, startX, baselineY);

  // Subtílny kontrolný detail znakov pod hlavným slovom
  ctx.font = `${specimen.weight} ${Math.max(15, Math.round(finalSize * 0.28))}px ${specimen.family}`;
  ctx.fillStyle = '#4D4C48';
  const subText = 'H d o p a g e   0123456789   „Šťastný dizajn“';
  const subW = ctx.measureText(subText).width;
  ctx.fillText(subText, Math.max(24, Math.round((W - subW) / 2)), H - 14);
}

function labelForOption(axisKey, value) {
  const axis = AXES.find((a) => a.key === axisKey);
  const opt = axis?.options.find((o) => o.value === value);
  return opt ? opt.en : value;
}

function renderSummary() {
  const accuracy = state.totalParamsPossible > 0
    ? Math.round((state.totalParamsHit / state.totalParamsPossible) * 100)
    : 0;

  const reviewCards = state.history.map((item, idx) => {
    const colorClass = item.hits === 3 ? 'ok' : (item.hits === 2 ? 'anchor' : 'wrong');
    const summaryLine = `${labelForOption('width', item.task.target.width)} · ${labelForOption('contrast', item.task.target.contrast)} · x-${labelForOption('xHeight', item.task.target.xHeight)}`;
    return `
      <article class="review-card">
        <div class="review-card-top">
          <span>#${String(idx + 1).padStart(2, '0')} · ${item.task.type === 'brief' ? 'BRIEF' : 'KALIBRÁCIA'}</span>
          <span class="placed-tag ${colorClass}">${item.hits}/3</span>
        </div>
        <div class="review-card-title">${item.task.title}</div>
        <div class="review-card-params">${summaryLine}</div>
      </article>
    `;
  }).join('');

  return `
    <section class="summary-box">
      <div>
        <div class="feedback-status">SÉRIA DOKONČENÁ</div>
        <h3 class="feedback-headline">
          Úspešnosť parametrov: ${accuracy} % (${state.totalParamsHit}/${state.totalParamsPossible})
        </h3>
        <p class="feedback-note">
          Všetky vzorníky boli vykreslené v reálnych optických rezoch so živým meraním x-height z metrík fontu.
        </p>
        <div class="summary-stats">
          <div>
            <span class="summary-stat-val">${state.score}</span>
            <span class="summary-stat-lbl">SKÓRE</span>
          </div>
          <div>
            <span class="summary-stat-val">${state.maxStreak}</span>
            <span class="summary-stat-lbl">MAX SÉRIA (3/3)</span>
          </div>
          <div>
            <span class="summary-stat-val">${accuracy} %</span>
            <span class="summary-stat-lbl">PRESNOSŤ</span>
          </div>
        </div>
      </div>
      <div>
        <button type="button" class="btn btn-primary" id="btn-matrix-restart">Nová séria [Enter]</button>
      </div>
    </section>

    <section class="matrix-review-grid">
      ${reviewCards}
    </section>
  `;
}

function getActiveSpecimen(task, isFeedback) {
  if (task.type === 'calibrate') {
    return getSpecimenById(task.specimenId);
  }
  const params = isFeedback ? task.target : state.selection;
  return findClosestRealSpecimen(params);
}

function renderTaskView() {
  const task = getCurrentTask();
  const isFeedback = state.phase === 'feedback';
  const isBrief = task.type === 'brief';
  const specimen = getActiveSpecimen(task, isFeedback);

  const showGuides = isBrief || isFeedback;
  const stageCaptionLeft = isBrief
    ? (isFeedback ? 'OPTIMÁLNY REÁLNY VZORNÍK PRE BRIEF' : 'REÁLNY VZORNÍK PODĽA TVOJEJ VOĽBY')
    : (isFeedback ? `ODHALENÉ PÍSMO: ${specimen.name.toUpperCase()}` : 'ANONYMNÉ REÁLNE PÍSMO NA DIAGNOSTIKU');

  const stageCaptionRight = showGuides
    ? `${labelForOption('width', specimen.width).toUpperCase()} · ${labelForOption('contrast', specimen.contrast).toUpperCase()} · X-${labelForOption('xHeight', specimen.xHeight).toUpperCase()}`
    : 'METRIKY SKRYTÉ';

  const fontFooterLeft = (!isBrief && !isFeedback)
    ? 'PÍSMO: SKRYTÉ DO OVERENIA'
    : `REÁLNY REZ: ${specimen.name}`;

  const specsHtml = task.specs
    ? `<div class="matrix-specs-row">${task.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}</div>`
    : '';

  const axesMarkup = AXES.map((axis) => {
    const evalInfo = isFeedback ? state.lastResult.axisEval[axis.key] : null;
    const cardStateClass = evalInfo
      ? (evalInfo.ok ? 'is-axis-ok' : 'is-axis-wrong')
      : '';

    const rightHeader = evalInfo
      ? `<span class="axis-result-badge">${evalInfo.ok ? '✓ SPRÁVNE' : `✗ CIEĽ: ${evalInfo.allowed.map((v) => labelForOption(axis.key, v)).join(' / ')}`}</span>`
      : `<span class="axis-sub">${axis.sub}</span>`;

    const buttonsHtml = axis.options.map((opt) => {
      const isSelected = state.selection[axis.key] === opt.value;
      const isExpected = Boolean(evalInfo && !evalInfo.ok && evalInfo.allowed.includes(opt.value));

      return `
        <button
          type="button"
          class="axis-btn ${isSelected ? 'is-selected' : ''} ${isExpected ? 'is-expected' : ''}"
          data-axis="${axis.key}"
          data-val="${opt.value}"
          ${isFeedback ? 'disabled' : ''}
        >
          <span class="axis-btn-en">${opt.en}</span>
          <span class="axis-btn-sk">${opt.sk}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="axis-card ${cardStateClass}">
        <div class="axis-header">
          <span class="axis-label">${axis.label}</span>
          ${rightHeader}
        </div>
        <div class="axis-options">
          ${buttonsHtml}
        </div>
      </div>
    `;
  }).join('');

  let actionAreaHtml = '';
  if (!isFeedback) {
    const ready = isSelectionComplete();
    actionAreaHtml = `
      <div class="matrix-submit-row">
        <span class="feedback-meta">
          ${ready ? 'VŠETKY 3 OSI NASTAVENÉ' : 'VYBER HODNOTU NA VŠETKÝCH 3 OSIACH'}
        </span>
        <button type="button" class="btn btn-primary" id="btn-matrix-submit" ${ready ? '' : 'disabled'}>
          Overiť špecifikáciu [Enter]
        </button>
      </div>
    `;
  } else {
    const res = state.lastResult;
    const panelClass = res.verdict === 'correct'
      ? 'is-correct'
      : (res.verdict === 'partial' ? 'is-partial' : 'is-wrong');
    const statusTitle = res.verdict === 'correct'
      ? `PRESNÁ ŠPECIFIKÁCIA (3/3) · +${res.points} BODOV`
      : (res.verdict === 'partial'
        ? `ČIASTOČNÁ ZHODA (2/3) · +${res.points} BODOV`
        : `NESPRÁVNA KOMBINÁCIA (${res.hits}/3)`);

    actionAreaHtml = `
      <div class="feedback-panel matrix-feedback-box ${panelClass}">
        <div>
          <div class="feedback-status">${statusTitle}</div>
          <ul class="matrix-reason-list">
            ${task.reasons.map((r) => `<li>${r}</li>`).join('')}
          </ul>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-matrix-next">
            ${state.taskIndex + 1 >= state.tasks.length ? 'Vyhodnotiť sériu' : 'Ďalšie zadanie [Enter]'}
          </button>
        </div>
      </div>
    `;
  }

  return `
    <section class="matrix-grid">
      <article class="matrix-card">
        <div class="matrix-card-header">
          <span>ÚLOHA ${state.taskIndex + 1} Z ${state.tasks.length}</span>
          <span class="matrix-pill ${isBrief ? 'is-brief' : 'is-calibrate'}">
            ${isBrief ? 'FUNKČNÝ BRIEF' : 'VIZUÁLNA KALIBRÁCIA'}
          </span>
        </div>

        <div class="matrix-prompt-body">
          ${task.tag ? `<div class="matrix-brief-tag">${task.tag}</div>` : ''}
          <h3 class="matrix-brief-title">${task.title}</h3>
          <p class="matrix-brief-desc">${task.description}</p>
          ${specsHtml}
        </div>

        <div class="canvas-stage">
          <div class="svg-stage-caption">
            <span>${stageCaptionLeft}</span>
            <span>${stageCaptionRight}</span>
          </div>
          <canvas id="matrix-specimen-canvas" class="specimen-canvas"></canvas>
          <div class="specimen-font-footer">
            <span>${fontFooterLeft}</span>
            <span>MERANÉ Z REÁLNYCH METRÍK FONTU</span>
          </div>
        </div>
      </article>

      <div class="matrix-console">
        ${axesMarkup}
        ${actionAreaHtml}
      </div>
    </section>
  `;
}

function redrawCanvas() {
  if (!rootEl || state.phase === 'finished') return;
  const canvas = rootEl.querySelector('#matrix-specimen-canvas');
  const task = getCurrentTask();
  if (!canvas || !task) return;
  const isFeedback = state.phase === 'feedback';
  const showGuides = task.type === 'brief' || isFeedback;
  const specimen = getActiveSpecimen(task, isFeedback);

  drawRealFontCanvas(canvas, specimen, showGuides);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const currentCanvas = rootEl?.querySelector('#matrix-specimen-canvas');
      if (currentCanvas) drawRealFontCanvas(currentCanvas, specimen, showGuides);
    });
  }
}

function render() {
  if (!rootEl) return;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>02 / SPEC // MATRIX</h2>
        <p>Diagnostikuj proporcie reálnych písiem a vyberaj správnu šírku, kontrast a x-height pre prax.</p>
      </div>

      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">SKÓRE<strong>${state.score}</strong></div>
          <div class="hud-item">SÉRIA<strong>${state.streak}</strong></div>
          <div class="hud-item">ÚLOHA<strong>${Math.min(state.taskIndex + 1, state.tasks.length)}/${state.tasks.length}</strong></div>
        </div>

        <div class="segmented-bar" role="group" aria-label="Režim úloh">
          <button type="button" class="seg-btn ${state.mode === 'mix' ? 'is-active' : ''}" data-mode="mix">Mix</button>
          <button type="button" class="seg-btn ${state.mode === 'calibrate' ? 'is-active' : ''}" data-mode="calibrate">Kalibrácia</button>
          <button type="button" class="seg-btn ${state.mode === 'brief' ? 'is-active' : ''}" data-mode="brief">Briefy</button>
        </div>

        <button type="button" class="btn" id="btn-matrix-reset">Reštart</button>
      </div>
    </div>

    ${state.phase === 'finished' ? renderSummary() : renderTaskView()}
  `;

  rootEl.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.mode;
      if (nextMode && nextMode !== state.mode) {
        startNewRound(nextMode);
      }
    });
  });

  rootEl.querySelectorAll('.axis-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectOption(btn.dataset.axis, btn.dataset.val);
    });
  });

  rootEl.querySelector('#btn-matrix-reset')?.addEventListener('click', () => startNewRound(state.mode));
  rootEl.querySelector('#btn-matrix-submit')?.addEventListener('click', evaluateCurrentTask);
  rootEl.querySelector('#btn-matrix-next')?.addEventListener('click', nextTask);
  rootEl.querySelector('#btn-matrix-restart')?.addEventListener('click', () => startNewRound(state.mode));

  requestAnimationFrame(redrawCanvas);
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;

  keyHandler = (e) => handleKeyDown(e);
  resizeHandler = () => redrawCanvas();
  window.addEventListener('keydown', keyHandler);
  window.addEventListener('resize', resizeHandler);

  startNewRound('mix');
}

export function unmount() {
  if (keyHandler) {
    window.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler);
    resizeHandler = null;
  }
  rootEl = null;
  context = null;
}
