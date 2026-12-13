/**
 * MODUL 04: TYPE // DECK
 * Taktická kartová hra inšpirovaná Balatro / Slay the Spire.
 * Preži 5 čoraz náročnejších klientov vykladaním funkčných typografických zostáv (2–3 karty),
 * ktoré spúšťajú synergie alebo narážajú na produkčné obmedzenia média.
 */

const CARD_LIBRARY = [
  // PÍSMO / KONTRAST
  { id: 'c-mono', cat: 'KONTRAST', title: 'Monolinear Grotesk', base: 55, tags: ['monolinear', 'sans'], desc: 'Rovnomerný ťah bez vlasových častí. Nezlieva sa na displeji ani pri halácii.' },
  { id: 'c-serif', cat: 'KONTRAST', title: 'Humanistická Antikva', base: 55, tags: ['medium', 'serif'], desc: 'Stredný kaligrafický kontrast a otvorené tvary pre dlhé súvislé čítanie.' },
  { id: 'c-didot', cat: 'KONTRAST', title: 'Klasicistický Didot', base: 65, tags: ['dynamic', 'serif'], desc: 'Extrémny kontrast a vlasové pätky. Silný na kriede, smrteľný na savom papieri.' },
  { id: 'c-slab', cat: 'KONTRAST', title: 'Robustná Egyptienka', base: 55, tags: ['monolinear', 'slab'], desc: 'Masívne pätky držia stabilitu v náročnej tlači a pri výrazných titulkoch.' },

  // PROPORCIA
  { id: 'c-cond', cat: 'PROPORCIA', title: 'Rez Condensed', base: 50, tags: ['condensed'], desc: 'Opticky úzke znaky šetria riadkový priestor v úzkych stĺpcoch a tabuľkách.' },
  { id: 'c-norm', cat: 'PROPORCIA', title: 'Šírka Normal', base: 50, tags: ['normal'], desc: 'Prirodzený horizontálny pomer pre čitateľnosť z uhla aj dlhé texty.' },
  { id: 'c-ext', cat: 'PROPORCIA', title: 'Rez Extended', base: 55, tags: ['extended'], desc: 'Široké proporcie pre panoramatické formáty. V úzkych stĺpcoch zlyháva.' },
  { id: 'c-xhigh', cat: 'PROPORCIA', title: 'High x-height', base: 55, tags: ['x-high'], desc: 'Veľká stredná výška opticky zväčší text pri 6 pt aj z 15 metrov.' },
  { id: 'c-xlow', cat: 'PROPORCIA', title: 'Low x-height', base: 50, tags: ['x-low'], desc: 'Dlhšie horné a dolné doťahy uľahčujú čítanie siluet slov v knihách.' },

  // MIKROTYPOGRAFIA
  { id: 'c-tab', cat: 'MIKROTYPO', title: 'Tabulárne číslice', base: 50, tags: ['micro', 'tabular'], desc: 'Rovnaká šírka každej číslice drží ceny a stĺpce v prísnej zvislici.' },
  { id: 'c-grid', cat: 'MIKROTYPO', title: 'Baseline Grid', base: 55, tags: ['micro', 'grid'], desc: 'Riadková mriežka drží poriadok aj pri pretlaku obsahu na plagáte.' },
  { id: 'c-lead', cat: 'MIKROTYPO', title: 'Preklad riadkov +20 %', base: 50, tags: ['micro', 'leading'], desc: 'Vzduch medzi riadkami zabraňuje zlievaniu pri malých stupňoch a dlhých riadkoch.' },
  { id: 'c-nbsp', cat: 'MIKROTYPO', title: 'GREP Pevné medzery', base: 45, tags: ['micro', 'book'], desc: 'Automaticky vyčistí jednoznakové predložky a jednotky v celej sadzbe.' },
  { id: 'c-kern', cat: 'MIKROTYPO', title: 'Optický kerning', base: 50, tags: ['micro', 'display'], desc: 'Vyrovná kritické šikmé dvojice (AV, To, WA) v titulkoch a značkách.' }
];

const CLIENTS = [
  {
    id: 'cli-1',
    round: 1,
    isBoss: false,
    name: 'Kaviareň na Hlavnej · Cenník & Menu',
    target: 310,
    brief: 'Menu čítané pri tlmenom osvetlení v interiéri s dvojstĺpcovým zoznamom cien.',
    constraints: [
      { text: 'Šero v interiéri', hazard: true },
      { text: 'Stĺpcové ceny', hazard: false }
    ],
    goodTags: ['monolinear', 'x-high', 'tabular', 'normal', 'leading'],
    badTags: ['dynamic', 'x-low'],
    synergyNote: 'V šere potrebuješ silný rovnomerný ťah, vysokú x-height a zarovnané tabulárne číslice.'
  },
  {
    id: 'cli-2',
    round: 2,
    isBoss: false,
    name: 'Mestská knižnica · 320-stranová beletria',
    target: 460,
    brief: 'Dlhé súvislé čítanie na kvalitnom nenatieranom papieri Munken. Oko nesmie po 20 stranách unavovať monotónnosť.',
    constraints: [
      { text: 'Dlhé súvislé čítanie', hazard: false },
      { text: 'Kvalitný nenatieraný papier', hazard: false }
    ],
    goodTags: ['serif', 'medium', 'normal', 'x-low', 'book', 'leading', 'grid'],
    badTags: ['extended', 'condensed'],
    synergyNote: 'Knižnú klasiku ťahá humanistická antikva, normálna šírka, dlhšie doťahy a čistý GREP + preklad.'
  },
  {
    id: 'cli-3',
    round: 3,
    isBoss: false,
    name: 'Železnice · Podsvietená navigácia (15 m)',
    target: 620,
    brief: 'Smerové tabule na nástupišti čítané v pohybe, z ostrého uhla a pod silným LED podsvietením.',
    constraints: [
      { text: 'Halácia (vlasové ťahy miznú)', hazard: true },
      { text: 'Perspektíva z ostrého uhla', hazard: true }
    ],
    goodTags: ['monolinear', 'normal', 'x-high', 'sans', 'display'],
    badTags: ['condensed', 'dynamic', 'x-low'],
    synergyNote: 'Monolinear + Normal + High x-height prežije haláciu aj čítanie zboku bez deformácie.'
  },
  {
    id: 'cli-4',
    round: 4,
    isBoss: false,
    name: 'Farmácia · Príbalový leták 6 pt',
    target: 760,
    brief: 'Extrémne malý stupeň písma na tenkom savom papieri, kde každá nejasná číslica znamená riziko.',
    constraints: [
      { text: 'Miniatúrny stupeň 6 pt', hazard: true },
      { text: 'Savý tenký papier', hazard: true }
    ],
    goodTags: ['monolinear', 'normal', 'x-high', 'leading', 'tabular', 'book'],
    badTags: ['dynamic', 'condensed', 'x-low', 'extended'],
    synergyNote: 'Pri 6 pt rozhoduje veľká x-height, rovnomerný ťah bez tenkých spojov a vzdušný preklad riadkov.'
  },
  {
    id: 'cli-5',
    round: 5,
    isBoss: true,
    name: 'FINAL BOSS · „Zväčši logo a daj tam o 40 % viac textu!“',
    target: 960,
    brief: 'Úzky vertikálny výstavný banner na sieťotlač. Klient poslal dvojnásobok textu 2 hodiny pred uzávierkou.',
    constraints: [
      { text: 'Úzky vertikál + pretlak textu', hazard: true },
      { text: 'Sieťotlač na hrubé plátno', hazard: true }
    ],
    goodTags: ['condensed', 'monolinear', 'x-high', 'grid', 'slab', 'display'],
    badTags: ['extended', 'dynamic', 'x-low'],
    synergyNote: 'Jediná záchrana bez degradácie dizajnu: pravý Condensed, stabilný Monolinear, High x-height a prísny Baseline Grid.'
  }
];

const UPGRADE_POOL = [
  {
    id: 'up-occam',
    name: 'Okhamova britva',
    desc: '+0.6× k násobiču, ak tvoja zostava neobsahuje ani jednu protirečiacu kartu pre daného klienta.'
  },
  {
    id: 'up-grep',
    name: 'InDesign GREP Skript',
    desc: '+45 základných bodov za každú zahranú kartu z kategórie MIKROTYPO.'
  },
  {
    id: 'up-swiss',
    name: 'Švajčiarska mriežka',
    desc: '+0.35× k násobiču za každú kartu s vlastnosťou Monolinear, High x-height alebo Baseline Grid.'
  },
  {
    id: 'up-hand',
    name: 'Katalóg písmolejárne',
    desc: 'Zväčšuje počet kariet v ruke zo 6 na 7 pre istejšie skladanie kombinácií.'
  },
  {
    id: 'up-craft',
    name: 'Československá typografia',
    desc: '+55 základných bodov za každú zahranú kartu KONTRAST alebo PROPORCIA, ktorá vyhovuje briefu.'
  }
];

const PLAYS_PER_ROUND = 3;
const REDRAFTS_PER_ROUND = 2;

let rootEl = null;
let context = null;

let state = {
  phase: 'playing', // 'playing' | 'shop' | 'victory' | 'game_over'
  clientIdx: 0,
  roundScore: 0,
  totalScore: 0,
  playsLeft: PLAYS_PER_ROUND,
  redraftsLeft: REDRAFTS_PER_ROUND,
  hand: [],
  selectedIds: [],
  relics: [],
  shopChoices: [],
  lastPlay: null,
  perfectPlays: 0
};

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getClient() {
  return CLIENTS[state.clientIdx];
}

function getHandSize() {
  return state.relics.some((r) => r.id === 'up-hand') ? 7 : 6;
}

function dealHand() {
  const client = getClient();
  const size = getHandSize();
  // Garantujeme férovú ruku: aspoň 3 karty relevantné pre klienta + zvyšok náhodný
  const goodPool = shuffle(CARD_LIBRARY.filter((c) => c.tags.some((t) => client.goodTags.includes(t))));
  const otherPool = shuffle(CARD_LIBRARY.filter((c) => !goodPool.slice(0, 3).includes(c)));
  const picked = [...goodPool.slice(0, 3), ...otherPool.slice(0, size - 3)];
  state.hand = shuffle(picked);
  state.selectedIds = [];
}

function startNewRun() {
  state = {
    phase: 'playing',
    clientIdx: 0,
    roundScore: 0,
    totalScore: 0,
    playsLeft: PLAYS_PER_ROUND,
    redraftsLeft: REDRAFTS_PER_ROUND,
    hand: [],
    selectedIds: [],
    relics: [],
    shopChoices: [],
    lastPlay: null,
    perfectPlays: 0
  };
  dealHand();
  render();
}

function startClientRound(idx) {
  state.clientIdx = idx;
  state.phase = 'playing';
  state.roundScore = 0;
  state.playsLeft = PLAYS_PER_ROUND;
  state.redraftsLeft = REDRAFTS_PER_ROUND;
  state.lastPlay = null;
  dealHand();
  render();
}

function toggleSelectCard(cardId) {
  if (state.phase !== 'playing') return;
  if (state.selectedIds.includes(cardId)) {
    state.selectedIds = state.selectedIds.filter((id) => id !== cardId);
  } else if (state.selectedIds.length < 3) {
    state.selectedIds = [...state.selectedIds, cardId];
  }
  render();
}

function redraftSelected() {
  if (state.phase !== 'playing' || state.redraftsLeft <= 0) return;
  state.redraftsLeft -= 1;

  const replaceIds = state.selectedIds.length > 0
    ? new Set(state.selectedIds)
    : new Set(state.hand.map((c) => c.id));

  const kept = state.hand.filter((c) => !replaceIds.has(c.id));
  const usedIds = new Set(kept.map((c) => c.id));
  const pool = shuffle(CARD_LIBRARY.filter((c) => !usedIds.has(c.id)));
  const needed = getHandSize() - kept.length;

  state.hand = [...kept, ...pool.slice(0, needed)];
  state.selectedIds = [];
  render();
}

function evaluateCombo(cards, client) {
  let basePts = 0;
  let mult = 1.0;
  const triggers = [];
  let badHits = 0;
  let goodHits = 0;

  const hasRelic = (id) => state.relics.some((r) => r.id === id);

  cards.forEach((c) => {
    basePts += c.base;
    const isGood = c.tags.some((t) => client.goodTags.includes(t));
    const isBad = c.tags.some((t) => client.badTags.includes(t));

    if (isBad) {
      badHits += 1;
      mult = Math.max(0.35, mult - 0.35);
      triggers.push(`✗ Kolízia s médiom: ${c.title} (−0.35×)`);
    } else if (isGood) {
      goodHits += 1;
      mult += 0.45;
      triggers.push(`✓ Funkčná zhoda: ${c.title} (+0.45×)`);
      if (hasRelic('up-craft') && (c.cat === 'KONTRAST' || c.cat === 'PROPORCIA')) {
        basePts += 55;
      }
    }

    if (hasRelic('up-grep') && c.cat === 'MIKROTYPO') {
      basePts += 45;
      triggers.push('★ GREP Skript (+45 b)');
    }

    if (hasRelic('up-swiss') && (c.tags.includes('monolinear') || c.tags.includes('x-high') || c.tags.includes('grid'))) {
      mult += 0.35;
    }
  });

  // Špeciálne named synergie (3-kartové alebo párové kombá)
  const allTags = new Set(cards.flatMap((c) => c.tags));
  if (allTags.has('monolinear') && allTags.has('x-high') && allTags.has('normal')) {
    mult += 0.75;
    triggers.push('★ SYNERGIA: Maximálna čitateľnosť (+0.75×)');
  }
  if (allTags.has('condensed') && allTags.has('monolinear') && allTags.has('x-high')) {
    mult += 0.75;
    triggers.push('★ SYNERGIA: Švajčiarska efektivita (+0.75×)');
  }
  if (allTags.has('serif') && allTags.has('normal') && (allTags.has('x-low') || allTags.has('book'))) {
    mult += 0.70;
    triggers.push('★ SYNERGIA: Knižná klasika (+0.70×)');
  }
  if (allTags.has('dynamic') && client.badTags.includes('dynamic')) {
    mult = Math.max(0.25, mult * 0.55);
    triggers.push('✗ ANTIVZOR: Vlasové ťahy sa v tomto médiu rozpadli (×0.55)');
  }

  // Bonus za 3 rôzne kategórie (KONTRAST + PROPORCIA + MIKROTYPO)
  const cats = new Set(cards.map((c) => c.cat));
  if (cats.size === 3 && badHits === 0) {
    mult += 0.50;
    triggers.push('★ KOMPLETNÝ SYSTÉM: Kontrast + Proporcia + Mikrotypo (+0.50×)');
  }

  if (hasRelic('up-occam') && badHits === 0 && goodHits >= 2) {
    mult += 0.60;
    triggers.push('★ Okhamova britva (+0.60×)');
  }

  const finalMult = Number(mult.toFixed(2));
  const total = Math.round(basePts * finalMult);

  return {
    basePts,
    finalMult,
    total,
    badHits,
    goodHits,
    triggers
  };
}

function playSelectedCards() {
  if (state.phase !== 'playing') return;
  if (state.selectedIds.length < 2 || state.selectedIds.length > 3) return;

  const client = getClient();
  const playedCards = state.hand.filter((c) => state.selectedIds.includes(c.id));
  const result = evaluateCombo(playedCards, client);

  state.playsLeft -= 1;
  state.roundScore += result.total;
  state.totalScore += result.total;
  if (result.badHits === 0 && result.goodHits >= 2) {
    state.perfectPlays += 1;
  }

  state.lastPlay = {
    cards: playedCards,
    ...result
  };

  if (state.roundScore >= client.target) {
    if (state.clientIdx + 1 >= CLIENTS.length) {
      state.phase = 'victory';
      saveScore();
    } else {
      state.phase = 'shop';
      const ownedIds = new Set(state.relics.map((r) => r.id));
      state.shopChoices = shuffle(UPGRADE_POOL.filter((u) => !ownedIds.has(u.id))).slice(0, 3);
    }
  } else if (state.playsLeft <= 0) {
    state.phase = 'game_over';
    saveScore();
  } else {
    dealHand();
  }

  render();
}

function pickUpgrade(upgradeId) {
  const chosen = UPGRADE_POOL.find((u) => u.id === upgradeId);
  if (chosen) {
    state.relics.push(chosen);
  }
  startClientRound(state.clientIdx + 1);
}

function saveScore() {
  if (context && context.store) {
    context.store.recordScore('deck', state.totalScore, state.perfectPlays);
    if (typeof context.onStatsChange === 'function') {
      context.onStatsChange();
    }
  }
}

function renderShop() {
  const client = getClient();
  const cardsHtml = state.shopChoices.map((u) => `
    <article class="shop-card">
      <div>
        <div class="feedback-status">ATELIÉROVÝ NÁSTROJ</div>
        <h3 class="feedback-headline" style="font-size: 19px; margin-top: 6px;">${u.name}</h3>
        <p class="feedback-note" style="font-size: 14px;">${u.desc}</p>
      </div>
      <button type="button" class="btn btn-primary" data-upgrade-id="${u.id}">Pridať do ateliéru</button>
    </article>
  `).join('');

  return `
    <section class="summary-box" style="grid-template-columns: 1fr;">
      <div>
        <div class="feedback-status" style="color: var(--ok-green);">ZADANIE SCHVÁLENÉ · ${state.roundScore} / ${client.target} BODOV</div>
        <h3 class="feedback-headline">Klient spokojný. Vyber si 1 pasívne vylepšenie do ďalšieho kola:</h3>
        <p class="feedback-note">${client.synergyNote}</p>
        <div class="shop-grid">${cardsHtml}</div>
      </div>
    </section>
  `;
}

function renderEndScreen() {
  const isWin = state.phase === 'victory';
  const client = getClient();
  return `
    <section class="summary-box">
      <div>
        <div class="feedback-status" style="color: ${isWin ? 'var(--ok-green)' : 'var(--swiss-red)'};">
          ${isWin ? 'UZÁVIERKA PREŽITÁ · VŠETCI KLIENTI SCHVÁLENÍ' : 'TERMÍN PREPADOL · KLIENT ZAMIETOL NÁVRH'}
        </div>
        <h3 class="feedback-headline">
          ${isWin ? 'Zvládol si aj Final Bossa bez kompromisu v dizajne!' : `Zastavil ťa klient: ${client.name}`}
        </h3>
        <p class="feedback-note">
          ${client.synergyNote}
        </p>
        <div class="summary-stats">
          <div>
            <span class="summary-stat-val">${state.totalScore}</span>
            <span class="summary-stat-lbl">CELKOVÉ SKÓRE</span>
          </div>
          <div>
            <span class="summary-stat-val">${state.clientIdx + (isWin ? 1 : 0)}/5</span>
            <span class="summary-stat-lbl">KLIENTOV</span>
          </div>
          <div>
            <span class="summary-stat-val">${state.perfectPlays}</span>
            <span class="summary-stat-lbl">ČISTÝCH ZOSTÁV</span>
          </div>
        </div>
      </div>
      <div>
        <button type="button" class="btn btn-primary" id="btn-deck-restart">Nová kampaň</button>
      </div>
    </section>
  `;
}

function renderPlaying() {
  const client = getClient();
  const pct = Math.min(100, Math.round((state.roundScore / client.target) * 100));

  const constraintsHtml = client.constraints.map((c) => `
    <span class="constraint-chip ${c.hazard ? 'is-hazard' : ''}">${c.hazard ? '⚠ ' : '· '}${c.text}</span>
  `).join('');

  const relicsHtml = state.relics.length > 0
    ? state.relics.map((r) => `<span class="relic-pill" title="${r.desc}">★ ${r.name}</span>`).join('')
    : '<span class="feedback-meta">Zatiaľ bez pasívnych vylepšení (získaš po 1. klientovi)</span>';

  let lastPlayHtml = '';
  if (state.lastPlay) {
    const lp = state.lastPlay;
    const goodClass = lp.badHits === 0 ? 'is-good' : 'is-bad';
    lastPlayHtml = `
      <div class="deck-breakdown ${goodClass}">
        <div class="feedback-status">
          POSLEDNÁ ZOSTAVA: ${lp.basePts} BODOV × ${lp.finalMult} = +${lp.total} BODOV
        </div>
        <div style="font-size: 13.5px; margin-top: 6px; display: flex; flex-wrap: wrap; gap: 10px;">
          ${lp.triggers.map((t) => `<span>${t}</span>`).join('')}
        </div>
      </div>
    `;
  }

  const handHtml = state.hand.map((c) => {
    const picked = state.selectedIds.includes(c.id);
    return `
      <button type="button" class="play-card ${picked ? 'is-picked' : ''}" data-card-id="${c.id}">
        <div>
          <div class="play-card-cat">
            <span>${c.cat}</span>
            <span class="play-card-pts">+${c.base}</span>
          </div>
          <div class="play-card-title" style="margin-top: 8px;">${c.title}</div>
          <div class="play-card-desc" style="margin-top: 6px;">${c.desc}</div>
        </div>
        <div class="play-card-tags">
          ${c.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
        </div>
      </button>
    `;
  }).join('');

  const canPlay = state.selectedIds.length >= 2 && state.selectedIds.length <= 3;

  return `
    <section class="deck-top-grid">
      <article class="client-banner ${client.isBoss ? 'is-boss' : ''}">
        <div class="feedback-status" style="color: ${client.isBoss ? 'var(--swiss-red)' : 'var(--ink-muted)'};">
          KLIENT 0${client.round} / 05 ${client.isBoss ? '· BOSS LEVEL' : ''}
        </div>
        <h3 class="feedback-headline" style="margin-top: 6px;">${client.name}</h3>
        <p class="feedback-note" style="font-size: 14.5px;">${client.brief}</p>
        <div class="client-constraints">${constraintsHtml}</div>
      </article>

      <aside class="score-meter-card">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px;">
            <span class="feedback-status">CIEĽ SCHVÁLENIA</span>
            <span style="font-family: var(--font-mono); font-size: 18px; font-weight: 700;">
              ${state.roundScore} / ${client.target}
            </span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${pct >= 100 ? 'is-done' : ''}" style="width: ${pct}%;"></div>
          </div>
        </div>

        <div class="hud-strip" style="justify-content: space-between;">
          <div class="hud-item">KOREKTÚRY<strong>${state.playsLeft}</strong></div>
          <div class="hud-item">REDRAFTY<strong>${state.redraftsLeft}</strong></div>
        </div>

        <div class="relic-strip">${relicsHtml}</div>
      </aside>
    </section>

    ${lastPlayHtml}

    <section class="deck-hand-section">
      <div class="deck-hand-bar">
        <span class="feedback-meta">
          VYBER 2 AŽ 3 KARTY DO FUNKČNEJ ZOSTAVY (VYBRANÉ: ${state.selectedIds.length}/3)
        </span>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button type="button" class="btn" id="btn-deck-redraft" ${state.redraftsLeft <= 0 ? 'disabled' : ''}>
            Vymeniť karty (${state.redraftsLeft})
          </button>
          <button type="button" class="btn btn-primary" id="btn-deck-play" ${canPlay ? '' : 'disabled'}>
            Zahrať zostavu (${state.selectedIds.length})
          </button>
        </div>
      </div>

      <div class="hand-grid">${handHtml}</div>
    </section>
  `;
}

function render() {
  if (!rootEl) return;

  let bodyHtml = '';
  if (state.phase === 'playing') bodyHtml = renderPlaying();
  else if (state.phase === 'shop') bodyHtml = renderShop();
  else bodyHtml = renderEndScreen();

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>04 / TYPE // DECK</h2>
        <p>Taktická kartová hra. Kombinuj kontrasty, proporcie a mikrotypografiu tak, aby prežili nároky klienta.</p>
      </div>

      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">KLIENT<strong>0${state.clientIdx + 1}/05</strong></div>
          <div class="hud-item">CELKOM<strong>${state.totalScore}</strong></div>
        </div>
        <button type="button" class="btn" id="btn-deck-reset-top">Nová hra</button>
      </div>
    </div>

    ${bodyHtml}
  `;

  rootEl.querySelectorAll('[data-card-id]').forEach((btn) => {
    btn.addEventListener('click', () => toggleSelectCard(btn.dataset.cardId));
  });

  rootEl.querySelectorAll('[data-upgrade-id]').forEach((btn) => {
    btn.addEventListener('click', () => pickUpgrade(btn.dataset.upgradeId));
  });

  rootEl.querySelector('#btn-deck-play')?.addEventListener('click', playSelectedCards);
  rootEl.querySelector('#btn-deck-redraft')?.addEventListener('click', redraftSelected);
  rootEl.querySelector('#btn-deck-reset-top')?.addEventListener('click', startNewRun);
  rootEl.querySelector('#btn-deck-restart')?.addEventListener('click', startNewRun);
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;
  startNewRun();
}

export function unmount() {
  rootEl = null;
  context = null;
}
