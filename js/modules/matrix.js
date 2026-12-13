/**
 * MODUL 02: SPEC // MATRIX
 * Proporcie písma (Width, Contrast / Ductus, x-height) a funkčné rozhodovanie.
 * Obsahuje 2 typy úloh:
 *   1) Vizuálna kalibrácia — diagnostika neznámeho parametrického vzorníka (H d o p)
 *   2) Funkčný brief — voľba parametrov pre reálne produkčné obmedzenie so živým SVG náhľadom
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

const CALIBRATION_TASKS = [
  {
    id: 'cal-1',
    type: 'calibrate',
    title: 'Vizuálna diagnostika vzorníka',
    description: 'Pozorne odčítaj pomer šírky znakov, rozdiel medzi zvislým a vodorovným ťahom a výšku minuskul voči verzálke H.',
    target: { width: 'condensed', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['condensed'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Šírka Condensed: úzke vnútorné tvary (counters) šetria riadkový priestor.',
      'Kontrast Monolinear: priečka na H a vrcholy na o majú takmer zhodnú hrúbku so zvislým driekom.',
      'Vysoká x-height: minuskuly d, o, p siahajú vysoko k verzálke H, horný doťah d je krátky.'
    ]
  },
  {
    id: 'cal-2',
    type: 'calibrate',
    title: 'Vizuálna diagnostika vzorníka',
    description: 'Sleduj najmä moduláciu ťahu na zaoblených častiach znakov d, o, p a dĺžku horných a dolných doťahov.',
    target: { width: 'normal', contrast: 'dynamic', xHeight: 'low' },
    accepted: { width: ['normal'], contrast: ['dynamic'], xHeight: ['low'] },
    reasons: [
      'Šírka Normal: vyvážený kruhový/oválny pomer bez horizontálneho stláčania či naťahovania.',
      'Kontrast Dynamic: ostrý prechod medzi hrubým zvislým driekom a vlasovým vodorovným ťahom.',
      'Nízka x-height: minuskuly zaberajú len polovicu výšky verzálky H, doťahy sú výrazne dlhé.'
    ]
  },
  {
    id: 'cal-3',
    type: 'calibrate',
    title: 'Vizuálna diagnostika vzorníka',
    description: 'Vyhodnoť horizontálnu siluetu slova a pomer hrúbky vodorovnej priečky písmena H.',
    target: { width: 'extended', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['extended'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Šírka Extended: široké otvorené tvary zdôrazňujú horizontálny ťah riadku.',
      'Kontrast Monolinear: konštantná hrúbka ťahu bez výrazného stenčovania v oblúkoch.',
      'Vysoká x-height: kompaktná bloková silueta s krátkym horným doťahom.'
    ]
  },
  {
    id: 'cal-4',
    type: 'calibrate',
    title: 'Vizuálna diagnostika vzorníka',
    description: 'Porovnaj vnútorný tvar znaku o s jeho zvislými ťahmi a všimni si strednú výšku voči H.',
    target: { width: 'normal', contrast: 'medium', xHeight: 'standard' },
    accepted: { width: ['normal'], contrast: ['medium'], xHeight: ['standard'] },
    reasons: [
      'Šírka Normal: klasické knižné a textové proporcie.',
      'Kontrast Medium: zreteľne tenšie vodorovné ťahy, no bez extrémnych vlasových línií.',
      'Stredná x-height: vyvážený pomer približne 2/3 výšky verzálky.'
    ]
  },
  {
    id: 'cal-5',
    type: 'calibrate',
    title: 'Vizuálna diagnostika vzorníka',
    description: 'Zameraj sa na extrémny kontrast ťahov a kompaktnú šírku písmen.',
    target: { width: 'condensed', contrast: 'dynamic', xHeight: 'low' },
    accepted: { width: ['condensed'], contrast: ['dynamic'], xHeight: ['low'] },
    reasons: [
      'Šírka Condensed: vysoké, úzke proporcie typické pre titulkové a módne rezy.',
      'Kontrast Dynamic: výrazný rozdiel medzi hlavným driekom a tenkými prepojmi.',
      'Nízka x-height: dlhé štíhle doťahy podčiarkujú vertikálny charakter.'
    ]
  },
  {
    id: 'cal-6',
    type: 'calibrate',
    title: 'Vizuálna diagnostika vzorníka',
    description: 'Odhadni proporcie širokého vzorníka so strednou moduláciou ťahu.',
    target: { width: 'extended', contrast: 'medium', xHeight: 'standard' },
    accepted: { width: ['extended'], contrast: ['medium'], xHeight: ['standard'] },
    reasons: [
      'Šírka Extended: veľkorysé horizontálne rozpätie znakov.',
      'Kontrast Medium: viditeľné stenčenie vodorovných prvkov s príjemnou čitateľnosťou.',
      'Stredná x-height: štandardné vyváženie minuskuly voči verzálke.'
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
    accepted: { width: ['normal'], contrast: ['medium', 'dynamic'], xHeight: ['low', 'standard'] },
    reasons: [
      'Width → Normal: prirodzený horizontálny rytmus pre pohodlný pohyb oka po riadku.',
      'Contrast → Medium (príp. Dynamic): modulácia ťahu dodáva slovám charakter a vedie oko bez monotónnosti.',
      'x-height → Standard / Low: dlhšie horné a dolné doťahy pomáhajú mozgu čítať celé tvary slov, nie jednotlivé písmená.'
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
  },
  {
    id: 'brief-ui-dark',
    type: 'brief',
    tag: 'DIGITÁLNE ROZHRANIE · UI',
    title: 'Mikro-popisky v mobilnej aplikácii (Dark Mode)',
    description: 'Biely text na tmavom pozadí displeja pri 11 px. Popisky pri grafoch a ikonách musia zostať ostré bez rozostrenia na subpixelovej mriežke.',
    specs: ['Veľkosť: 11 px', 'Režim: svetlý text na tmavom', 'Médium: OLED displej'],
    target: { width: 'normal', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['normal'], contrast: ['monolinear'], xHeight: ['high'] },
    reasons: [
      'Width → Normal: stabilné, otvorené proporcie pre krátke UI labely.',
      'Contrast → Monolinear: v tmavom režime tenké ťahy miznú alebo blikajú na pixelovej mriežke.',
      'x-height → High: výrazne zlepšuje čitateľnosť malých stupňov na obrazovkách.'
    ]
  },
  {
    id: 'brief-poster-spine',
    type: 'brief',
    tag: 'PLAGÁT · KNIŽNÝ CHRBÁT',
    title: 'Monumentálny titulok na úzkom vertikálnom banneri',
    description: 'Vysoký výstavný banner šírky 60 cm. Názov výstavy má pôsobiť masívne a zabrať celú šírku bez rozdelenia kľúčového slova na dva riadky.',
    specs: ['Formát: úzky vertikál', 'Tlač: sieťotlač na plátno', 'Účel: maximálny dopad'],
    target: { width: 'condensed', contrast: 'monolinear', xHeight: 'high' },
    accepted: { width: ['condensed'], contrast: ['monolinear', 'medium'], xHeight: ['high'] },
    reasons: [
      'Width → Condensed: dovolí použiť výrazne väčší stupeň písma na rovnakú šírku riadku.',
      'Contrast → Monolinear (príp. Medium): sieťotlač na plátno znesie silný, stabilný ťah bez tenkých detailov.',
      'x-height → High: robí z titulku pevnú, monumentálnu grafickú masu.'
    ]
  }
];

const ROUND_SIZE = 8;

let rootEl = null;
let context = null;
let keyHandler = null;

let state = {
  mode: 'mix', // 'mix' | 'calibrate' | 'brief'
  phase: 'playing', // 'playing' | 'feedback' | 'finished'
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

function buildTaskQueue(mode) {
  if (mode === 'calibrate') {
    return shuffle(CALIBRATION_TASKS).slice(0, Math.min(ROUND_SIZE, CALIBRATION_TASKS.length));
  }
  if (mode === 'brief') {
    return shuffle(BRIEF_TASKS).slice(0, Math.min(ROUND_SIZE, BRIEF_TASKS.length));
  }
  // MIX: striedanie kalibrácií a produkčných briefov (4 + 4)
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
    // Pri briefe predvyplníme neutrálny východiskový stav, aby mal študent hneď živý náhľad
    selection: first.type === 'brief'
      ? { width: 'normal', contrast: 'monolinear', xHeight: 'standard' }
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
      ? { width: 'normal', contrast: 'monolinear', xHeight: 'standard' }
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
 * Parametrický SVG generátor vzorníka „H d o p“ s pravou optickou šírkou a kontrastom.
 * Žiadne mechanické CSS scaleX — menia sa priamo šírky znakov, counters a hrúbky ťahov.
 */
function renderSpecimenSVG(params, { showGuides = true, maskPrefix = 'spec' } = {}) {
  const widthMap = { condensed: 52, normal: 82, extended: 116 };
  const vStrokeMap = { condensed: 12.5, normal: 15.5, extended: 17.5 };
  const contrastRatioMap = { monolinear: 0.94, medium: 0.54, dynamic: 0.20 };
  const xHeightRatioMap = { low: 0.50, standard: 0.66, high: 0.80 };
  const gapMap = { condensed: 18, normal: 24, extended: 28 };

  const W = widthMap[params.width] || widthMap.normal;
  const v = vStrokeMap[params.width] || vStrokeMap.normal;
  const h = Number((v * (contrastRatioMap[params.contrast] || 0.94)).toFixed(2));
  const gap = gapMap[params.width] || 24;

  const yCap = 40;
  const yBase = 164;
  const yDesc = 200;
  const capH = yBase - yCap; // 124
  const xH = Math.round(capH * (xHeightRatioMap[params.xHeight] || 0.66));
  const yX = yBase - xH;

  const totalW = 4 * W + 3 * gap;
  const startX = Math.round((640 - totalW) / 2);

  const xHChar = startX;
  const xDChar = startX + W + gap;
  const xOChar = startX + 2 * (W + gap);
  const xPChar = startX + 3 * (W + gap);

  const overshoot = 2;
  const rxOut = W / 2;
  const ryOut = xH / 2 + overshoot;
  const rxIn = Math.max(8, W / 2 - v);
  const ryIn = Math.max(8, ryOut - h);
  const cyBowl = yX + xH / 2;

  const crossY = Math.round(yCap + capH * 0.48 - h / 2);

  const maskD = `${maskPrefix}-mask-d`;
  const maskO = `${maskPrefix}-mask-o`;
  const maskP = `${maskPrefix}-mask-p`;

  const guidesMarkup = showGuides
    ? `
      <g class="svg-guides" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#7F7D77">
        <line x1="20" y1="${yCap}" x2="620" y2="${yCap}" stroke="#CFCBC2" stroke-width="1" stroke-dasharray="3 3" />
        <text x="24" y="${yCap - 5}">CAP / ASC</text>

        <line x1="20" y1="${yX}" x2="620" y2="${yX}" stroke="#D13223" stroke-width="1" stroke-dasharray="4 3" opacity="0.85" />
        <text x="24" y="${yX - 5}" fill="#D13223">X-HEIGHT (${Math.round((xH / capH) * 100)} %)</text>

        <line x1="20" y1="${yBase}" x2="620" y2="${yBase}" stroke="#4D4C48" stroke-width="1" />
        <text x="24" y="${yBase + 13}">BASELINE</text>

        <line x1="20" y1="${yDesc}" x2="620" y2="${yDesc}" stroke="#CFCBC2" stroke-width="1" stroke-dasharray="3 3" />
        <text x="24" y="${yDesc + 12}">DESC</text>
      </g>
    `
    : `
      <g class="svg-guides">
        <line x1="24" y1="${yBase}" x2="616" y2="${yBase}" stroke="#CFCBC2" stroke-width="1" />
      </g>
    `;

  return `
    <svg class="specimen-svg" viewBox="0 0 640 224" role="img" aria-label="Parametrický typografický vzorník H d o p">
      <defs>
        <mask id="${maskD}">
          <rect x="0" y="0" width="640" height="224" fill="white" />
          <ellipse cx="${xDChar + rxOut}" cy="${cyBowl}" rx="${rxIn}" ry="${ryIn}" fill="black" />
        </mask>
        <mask id="${maskO}">
          <rect x="0" y="0" width="640" height="224" fill="white" />
          <ellipse cx="${xOChar + rxOut}" cy="${cyBowl}" rx="${rxIn}" ry="${ryIn}" fill="black" />
        </mask>
        <mask id="${maskP}">
          <rect x="0" y="0" width="640" height="224" fill="white" />
          <ellipse cx="${xPChar + rxOut}" cy="${cyBowl}" rx="${rxIn}" ry="${ryIn}" fill="black" />
        </mask>
      </defs>

      ${guidesMarkup}

      <g fill="#181817">
        <!-- Znak H -->
        <rect x="${xHChar}" y="${yCap}" width="${v}" height="${capH}" />
        <rect x="${xHChar + W - v}" y="${yCap}" width="${v}" height="${capH}" />
        <rect x="${xHChar + v - 0.5}" y="${crossY}" width="${W - 2 * v + 1}" height="${h}" />

        <!-- Znak d -->
        <g mask="url(#${maskD})">
          <ellipse cx="${xDChar + rxOut}" cy="${cyBowl}" rx="${rxOut}" ry="${ryOut}" />
          <rect x="${xDChar + W - v}" y="${yCap}" width="${v}" height="${capH}" />
        </g>

        <!-- Znak o -->
        <ellipse cx="${xOChar + rxOut}" cy="${cyBowl}" rx="${rxOut}" ry="${ryOut}" mask="url(#${maskO})" />

        <!-- Znak p -->
        <g mask="url(#${maskP})">
          <ellipse cx="${xPChar + rxOut}" cy="${cyBowl}" rx="${rxOut}" ry="${ryOut}" />
          <rect x="${xPChar}" y="${yX}" width="${v}" height="${yDesc - yX}" />
        </g>
      </g>
    </svg>
  `;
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
          Každé typografické rozhodnutie je výsledkom média, veľkosti písma a priestoru. Nižšie máš prehľad optimálnych kombinácií z tohto kola.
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

function renderTaskView() {
  const task = getCurrentTask();
  const isFeedback = state.phase === 'feedback';
  const isBrief = task.type === 'brief';

  // Aký vzorník vykreslíme?
  // - Pri KALIBRÁCII zobrazujeme cieľový neznámy vzorník (bez vodiacich čiar, kým nepotvrdí).
  // - Pri BRIEFE zobrazujeme živý vzorník podľa toho, čo žiak práve naklikal (po vyhodnotení ukážeme cieľový).
  const specimenParams = isBrief
    ? (isFeedback ? task.target : state.selection)
    : task.target;

  const showGuides = isBrief || isFeedback;
  const stageCaptionLeft = isBrief
    ? (isFeedback ? 'OPTIMÁLNA ŠPECIFIKÁCIA PRE BRIEF' : 'ŽIVÝ NÁHĽAD TVOJEJ VOĽBY')
    : (isFeedback ? 'ODHALENÉ METRIKY VZORNÍKA' : 'ANONYMNÝ VZORNÍK NA DIAGNOSTIKU');

  const stageCaptionRight = showGuides
    ? `${labelForOption('width', specimenParams.width).toUpperCase()} · ${labelForOption('contrast', specimenParams.contrast).toUpperCase()} · X-${labelForOption('xHeight', specimenParams.xHeight).toUpperCase()}`
    : 'METRIKY SKRYTÉ';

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

        <div class="svg-stage">
          <div class="svg-stage-caption">
            <span>${stageCaptionLeft}</span>
            <span>${stageCaptionRight}</span>
          </div>
          ${renderSpecimenSVG(specimenParams, { showGuides, maskPrefix: `m-${state.taskIndex}` })}
        </div>
      </article>

      <div class="matrix-console">
        ${axesMarkup}
        ${actionAreaHtml}
      </div>
    </section>
  `;
}

function render() {
  if (!rootEl) return;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>02 / SPEC // MATRIX</h2>
        <p>Diagnostikuj proporcie písma a vyberaj správnu šírku, kontrast a x-height pre reálne zadania.</p>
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
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;

  keyHandler = (e) => handleKeyDown(e);
  window.addEventListener('keydown', keyHandler);

  startNewRound('mix');
}

export function unmount() {
  if (keyHandler) {
    window.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
  rootEl = null;
  context = null;
}
