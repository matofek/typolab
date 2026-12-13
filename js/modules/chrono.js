/**
 * MODUL 01: CHRONO // AXIS
 * Vizuálna chronológia vývoja písma a typografickej technológie.
 * Podporuje Drag & Drop, kliknutie na slot aj ovládanie klávesnicou.
 */

const CHRONO_DATASET = [
  {
    id: 'gutenberg-1455',
    year: 1455,
    name: 'Textúra (42-riadková biblia)',
    author: 'Johannes Gutenberg',
    category: 'Lomené písmo',
    glyphs: 'Aa Bg q&',
    sample: 'Kníhtlač z pohyblivých litier',
    specimenClass: 'spec-textura',
    note: 'Úzky, hustý a zvislý rytmus vychádzal z gotických rukopisov. Cieľom bolo šetriť drahý pergamen a vytvoriť jednoliatu, tmavú plochu sadzby.'
  },
  {
    id: 'jenson-1470',
    year: 1470,
    name: 'Jensonova antikva',
    author: 'Nicolas Jenson',
    category: 'Benátska renesančná antikva',
    glyphs: 'Ae gQ &R',
    sample: 'Humanistická renesančná forma',
    specimenClass: 'spec-venetian',
    note: 'Prvé dôsledne kníhtlačiarske prevedenie humanistickej minuskuly. Nízky kontrast, šikmá os tieňovania a šikmé brvno na „e“ odkazujú na široké pero.'
  },
  {
    id: 'aldine-1501',
    year: 1501,
    name: 'Aldova kurzíva',
    author: 'Francesco Griffo / Aldus Manutius',
    category: 'Renesančná kurzíva',
    glyphs: 'Aa eg Qk',
    sample: 'Prvé vreckové vydania kníh',
    specimenClass: 'spec-italic',
    note: 'Nevznikla na vyznačovanie textu, ale z čistej ekonomiky tlače: užší a naklonený rez umožnil zmestiť klasické diela do vreckového formátu octavo.'
  },
  {
    id: 'baskerville-1757',
    year: 1757,
    name: 'Baskerville',
    author: 'John Baskerville',
    category: 'Prechodová antikva',
    glyphs: 'Ag Qw &e',
    sample: 'Hladený papier a sýta čerň',
    specimenClass: 'spec-baskerville',
    note: 'Vyšší kontrast ťahov a takmer zvislá os si vyžiadali technologický posun: Baskerville vyvinul hladký velínový papier a jemnejšiu tlačiarenskú farbu.'
  },
  {
    id: 'didot-1784',
    year: 1784,
    name: 'Didot',
    author: 'Firmin Didot',
    category: 'Klasicistická antikva',
    glyphs: 'Aa Rg Q&',
    sample: 'Vlasový ťah a zvislá os',
    specimenClass: 'spec-didot',
    note: 'Extrémny kontrast, striktne zvislá os tieňovania a vlasové pätky bez nábehu. Priamy dôsledok osvietenského racionalizmu a presného kovorytia.'
  },
  {
    id: 'caslon-egyptian-1816',
    year: 1816,
    name: 'Two Lines English Egyptian',
    author: 'William Caslon IV',
    category: 'Raný grotesk (len verzálky)',
    glyphs: 'AG QR E&',
    sample: 'PRVÉ BEZPÄTKOVÉ TLAČOVÉ PÍSMO',
    specimenClass: 'spec-early-sans',
    note: 'Prvé komerčné bezpätkové kníhtlačiarske písmo v písmolejárskom vzorníku. Existovalo len vo verzálkach ako priemyselný pútač pre plagáty.'
  },
  {
    id: 'clarendon-1845',
    year: 1845,
    name: 'Clarendon',
    author: 'Robert Besley',
    category: 'Egyptienka (Slab Serif)',
    glyphs: 'Aa gR Q&',
    sample: 'Výrazné pätky pre akcidenciu',
    specimenClass: 'spec-clarendon',
    note: 'Prvé písmo chránené britským patentom. Masívne pätky s plynulým nábehom vznikli na silné vyznačovanie hesiel v slovníkoch, katalógoch a reklamách.'
  },
  {
    id: 'akzidenz-1898',
    year: 1898,
    name: 'Akzidenz-Grotesk',
    author: 'Písmolejáreň Berthold',
    category: 'Starší (statický) grotesk',
    glyphs: 'Aa gR Q&',
    sample: 'Objektívna funkčná neutralita',
    specimenClass: 'spec-grotesk',
    note: 'Vzniklo ako anonymné pracovné písmo pre formuláre a cenníky bez secesného ornamentu. Stalo sa základným stavebným kameňom švajčiarskej typografie.'
  },
  {
    id: 'futura-1927',
    year: 1927,
    name: 'Futura',
    author: 'Paul Renner',
    category: 'Geometrický grotesk',
    glyphs: 'Aa gQ R&',
    sample: 'Kruh, štvorec a trojuholník',
    specimenClass: 'spec-futura',
    note: 'Konštrukcia odvodená z čistých geometrických tvarov (s nevyhnutnými optickými korekciami). Typografický manifest modernizmu a éry Bauhausu.'
  },
  {
    id: 'helvetica-1957',
    year: 1957,
    name: 'Helvetica (Neue Haas Grotesk)',
    author: 'Max Miedinger & Eduard Hoffmann',
    category: 'Neogrotesk',
    glyphs: 'Aa gR Q&',
    sample: 'Čistý poriadok bez emócie',
    specimenClass: 'spec-helvetica',
    note: 'Vysoká stredná výška, uzavreté vnútorné tvary a striktne vodorovné zakončenia ťahov. Ideálny nástroj povojnových korporátnych a navigačných systémov.'
  },
  {
    id: 'emigre-1985',
    year: 1985,
    name: 'Emigre Bitmap (Oakland)',
    author: 'Zuzana Ličko',
    category: 'Raný digitálny (rastrový) font',
    glyphs: 'Aa gR Q&',
    sample: '72 DPI PIXELOVÁ MRIEŽKA',
    specimenClass: 'spec-bitmap',
    note: 'Bratislavská rodáčka Zuzana Ličko na prvom Macintoshi nenapodobňovala olovo, ale priznala hrubú rastrovú mriežku obrazovky ako konštrukčný princíp.'
  },
  {
    id: 'georgia-1996',
    year: 1996,
    name: 'Georgia',
    author: 'Matthew Carter',
    category: 'Obrazovková antikva',
    glyphs: 'Aa gR Q&',
    sample: 'Čitateľnosť na nízkom rozlíšení',
    specimenClass: 'spec-georgia',
    note: 'Navrhnutá pre CRT monitory s nízkym rozlíšením: väčšia stredná výška, otvorené proporcie a robustné pätky zabezpečovali čitateľnosť aj pri 10 px.'
  },
  {
    id: 'variable-2016',
    year: 2016,
    name: 'OpenType 1.8 (Variable Fonts)',
    author: 'Adobe · Apple · Google · Microsoft',
    category: 'Parametrický formát',
    glyphs: 'Aa gR Q&',
    sample: 'Plynulé osi hrúbky a šírky',
    specimenClass: 'spec-variable',
    note: 'Jeden súbor obsahuje plynulý interpolačný priestor (hrúbka, šírka, optická veľkosť). Písmo prestalo byť statickým zoznamom rezov a reaguje na médium.'
  }
];

const CARDS_PER_ROUND = 8;
const MAX_LIVES = 3;

let rootEl = null;
let context = null;
let keyHandler = null;

let state = {
  phase: 'playing', // 'playing' | 'feedback' | 'finished'
  blindMode: false,
  placed: [],
  deck: [],
  currentCard: null,
  selectedSlot: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  correctCount: 0,
  totalAttempts: 0,
  lives: MAX_LIVES,
  lastFeedback: null
};

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startNewRound() {
  const shuffled = shuffle(CHRONO_DATASET);
  const anchor = { ...shuffled[0], status: 'anchor', isRecent: false };
  const deck = shuffled.slice(1, 1 + CARDS_PER_ROUND);

  state = {
    ...state,
    phase: 'playing',
    placed: [anchor],
    deck: deck.slice(1),
    currentCard: deck[0],
    selectedSlot: 1,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    totalAttempts: 0,
    lives: MAX_LIVES,
    lastFeedback: null
  };

  render();
}

function placeAtSlot(slotIndex) {
  if (state.phase !== 'playing' || !state.currentCard) return;

  const card = state.currentCard;
  const left = slotIndex > 0 ? state.placed[slotIndex - 1] : null;
  const right = slotIndex < state.placed.length ? state.placed[slotIndex] : null;

  const isCorrect = (!left || card.year >= left.year) && (!right || card.year <= right.year);

  state.totalAttempts += 1;

  const cleanedPlaced = state.placed.map((c) => ({ ...c, isRecent: false }));
  const inserted = {
    ...card,
    status: isCorrect ? 'correct' : 'wrong',
    isRecent: true
  };
  cleanedPlaced.push(inserted);
  cleanedPlaced.sort((a, b) => a.year - b.year);

  if (isCorrect) {
    state.correctCount += 1;
    state.streak += 1;
    if (state.streak > state.maxStreak) state.maxStreak = state.streak;
    const multiplier = state.blindMode ? 1.5 : 1;
    state.score += Math.round((100 + state.streak * 25) * multiplier);
  } else {
    state.streak = 0;
    state.lives -= 1;
  }

  state.placed = cleanedPlaced;
  state.lastFeedback = {
    isCorrect,
    card,
    chosenRange: formatRange(left, right)
  };
  state.phase = 'feedback';

  render();
  scrollToRecentCard();
}

function formatRange(left, right) {
  if (!left && right) return `pred ${right.year}`;
  if (left && !right) return `po ${left.year}`;
  if (left && right) return `${left.year} — ${right.year}`;
  return '';
}

function nextStep() {
  if (state.phase !== 'feedback') return;

  if (state.lives <= 0 || state.deck.length === 0) {
    state.phase = 'finished';
    state.currentCard = null;
    if (context && context.store) {
      context.store.recordScore('chrono', state.score, state.maxStreak);
      if (typeof context.onStatsChange === 'function') {
        context.onStatsChange();
      }
    }
  } else {
    state.currentCard = state.deck[0];
    state.deck = state.deck.slice(1);
    state.phase = 'playing';
    state.selectedSlot = Math.floor(state.placed.length / 2);
  }

  render();
}

function toggleBlindMode() {
  state.blindMode = !state.blindMode;
  render();
}

function scrollToRecentCard() {
  requestAnimationFrame(() => {
    const recentEl = rootEl?.querySelector('.placed-card.is-recent-ok, .placed-card.is-recent-wrong');
    if (recentEl) {
      recentEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

function handleKeyDown(e) {
  if (state.phase === 'playing') {
    const maxSlot = state.placed.length;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      state.selectedSlot = Math.max(0, state.selectedSlot - 1);
      renderTimelineOnly();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      state.selectedSlot = Math.min(maxSlot, state.selectedSlot + 1);
      renderTimelineOnly();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      placeAtSlot(state.selectedSlot);
    }
  } else if (state.phase === 'feedback') {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      nextStep();
    }
  } else if (state.phase === 'finished') {
    if (e.key === 'Enter') {
      e.preventDefault();
      startNewRound();
    }
  }
}

function renderLives() {
  let html = '';
  for (let i = 0; i < MAX_LIVES; i += 1) {
    html += `<span class="hud-lives-dot ${i >= state.lives ? 'is-lost' : ''}"></span>`;
  }
  return html;
}

function renderWorkbench() {
  if (state.phase === 'finished') {
    const accuracy = state.totalAttempts > 0
      ? Math.round((state.correctCount / state.totalAttempts) * 100)
      : 0;
    const endTitle = state.lives > 0 ? 'KOLO DOKONČENÉ' : 'KONIEC POKUSOV';

    return `
      <section class="summary-box">
        <div>
          <div class="feedback-status">${endTitle}</div>
          <h3 class="feedback-headline">
            Presnosť zaradenia: ${accuracy} % (${state.correctCount}/${state.totalAttempts})
          </h3>
          <p class="feedback-note">
            Nižšie máš kompletnú zoradenú os z tohto kola. Všímaj si súvislosť medzi tvarom pätiek, kontrastom ťahov a technológiou média.
          </p>
          <div class="summary-stats">
            <div>
              <span class="summary-stat-val">${state.score}</span>
              <span class="summary-stat-lbl">SKÓRE</span>
            </div>
            <div>
              <span class="summary-stat-val">${state.maxStreak}</span>
              <span class="summary-stat-lbl">MAX SÉRIA</span>
            </div>
            <div>
              <span class="summary-stat-val">${state.blindMode ? '1.5×' : '1.0×'}</span>
              <span class="summary-stat-lbl">NÁROČNOSŤ</span>
            </div>
          </div>
        </div>
        <div>
          <button type="button" class="btn btn-primary" id="btn-restart">Nové kolo [Enter]</button>
        </div>
      </section>
    `;
  }

  const card = state.phase === 'feedback' ? state.lastFeedback.card : state.currentCard;
  const remaining = state.deck.length + (state.phase === 'playing' ? 1 : 0);
  const canDrag = state.phase === 'playing';

  const identityHtml = state.blindMode && state.phase === 'playing'
    ? `
      <div class="card-name">Anonymná ukážka</div>
      <div class="card-author">Režim naslepo (+50 % bodov)</div>
    `
    : `
      <div class="card-name">${card.name}</div>
      <div class="card-author">${card.author}</div>
    `;

  let feedbackHtml = '';
  if (state.phase === 'playing') {
    feedbackHtml = `
      <div class="feedback-panel">
        <div>
          <div class="feedback-status">ZADANIE · KARTA ${CARDS_PER_ROUND - remaining + 1} Z ${CARDS_PER_ROUND}</div>
          <h3 class="feedback-headline">Potiahni kartu na správne miesto časovej osi</h3>
          <p class="feedback-note">
            Chyť kartu vľavo a pretiahni ju do medzery medzi už vyložené karty na osi nižšie, alebo jednoducho klikni na zvolený slot <strong>[+]</strong>.
          </p>
        </div>
        <div class="feedback-meta">
          V BALÍČKU ZOSTÁVA: ${state.deck.length} ${state.deck.length === 1 ? 'KARTA' : 'KARIET'}
        </div>
      </div>
    `;
  } else {
    const fb = state.lastFeedback;
    const statusText = fb.isCorrect
      ? 'SPRÁVNE ZARADENIE'
      : `ODCHÝLKA · TVOJ TIP: ${fb.chosenRange.toUpperCase()}`;

    feedbackHtml = `
      <div class="feedback-panel ${fb.isCorrect ? 'is-correct' : 'is-wrong'}">
        <div>
          <div class="feedback-status">${statusText}</div>
          <h3 class="feedback-headline">${fb.card.year} — ${fb.card.name}</h3>
          <p class="feedback-note">${fb.card.note}</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-next">
            ${state.lives <= 0 || state.deck.length === 0 ? 'Vyhodnotiť kolo' : 'Ďalšia karta [Enter]'}
          </button>
          <span class="feedback-meta">${fb.card.category}</span>
        </div>
      </div>
    `;
  }

  return `
    <section class="chrono-workbench">
      <div class="deck-area">
        ${remaining > 2 ? '<div class="deck-ghost deck-ghost-2"></div>' : ''}
        ${remaining > 1 ? '<div class="deck-ghost deck-ghost-1"></div>' : ''}
        <article
          class="active-card ${canDrag ? 'is-draggable' : ''}"
          id="active-card"
          draggable="${canDrag}"
        >
          <div class="card-kicker">
            <span class="card-grip">${canDrag ? '⋮⋮ POTIAHNI' : 'VZORNÍK'}</span>
            <span class="badge-unknown">${state.phase === 'feedback' ? card.year : 'ROK: ????'}</span>
          </div>
          <div class="specimen-box">
            <div class="specimen-glyphs ${card.specimenClass}">${card.glyphs}</div>
            <div class="specimen-sample ${card.specimenClass}">${card.sample}</div>
          </div>
          <div class="card-identity">
            ${identityHtml}
          </div>
        </article>
      </div>
      ${feedbackHtml}
    </section>
  `;
}

function buildTimelineMarkup() {
  const canPlace = state.phase === 'playing';
  let itemsHtml = '';

  for (let i = 0; i <= state.placed.length; i += 1) {
    if (canPlace) {
      const left = i > 0 ? state.placed[i - 1] : null;
      const right = i < state.placed.length ? state.placed[i] : null;
      const rangeLabel = formatRange(left, right);
      const isSelected = i === state.selectedSlot;

      itemsHtml += `
        <button
          type="button"
          class="timeline-slot ${isSelected ? 'is-selected' : ''}"
          data-slot="${i}"
          aria-label="Vložiť ${rangeLabel}"
        >
          <span class="slot-plus">+</span>
          <span class="slot-range">${rangeLabel}</span>
        </button>
      `;
    }

    if (i < state.placed.length) {
      const card = state.placed[i];
      let recentClass = '';
      let tagHtml = '<span class="placed-tag anchor">KOTVA</span>';

      if (card.status === 'correct') {
        tagHtml = '<span class="placed-tag ok">OK</span>';
        if (card.isRecent) recentClass = 'is-recent-ok';
      } else if (card.status === 'wrong') {
        tagHtml = '<span class="placed-tag wrong">CHYBA</span>';
        if (card.isRecent) recentClass = 'is-recent-wrong';
      } else {
        recentClass = 'is-anchor';
      }

      itemsHtml += `
        <article class="placed-card ${recentClass}">
          <div class="placed-year">
            <span>${card.year}</span>
            ${tagHtml}
          </div>
          <div class="placed-specimen ${card.specimenClass}">${card.glyphs}</div>
          <div class="placed-footer">
            <div class="placed-name">${card.name}</div>
            <div class="placed-cat">${card.category}</div>
          </div>
        </article>
      `;
    }
  }

  return itemsHtml;
}

function renderTimelineOnly() {
  const trackEl = rootEl?.querySelector('#chrono-track');
  if (!trackEl) return;
  trackEl.innerHTML = buildTimelineMarkup();
  bindSlotListeners();

  const activeSlot = trackEl.querySelector('.timeline-slot.is-selected');
  if (activeSlot) {
    activeSlot.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function bindDragAndDrop() {
  const cardEl = rootEl?.querySelector('#active-card');
  if (!cardEl || state.phase !== 'playing') return;

  cardEl.addEventListener('dragstart', (e) => {
    cardEl.classList.add('is-dragging');
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', state.currentCard?.id || 'card');
    }
  });

  cardEl.addEventListener('dragend', () => {
    cardEl.classList.remove('is-dragging');
    rootEl?.querySelectorAll('.timeline-slot.is-drag-over').forEach((el) => {
      el.classList.remove('is-drag-over');
    });
  });
}

function bindSlotListeners() {
  rootEl?.querySelectorAll('.timeline-slot').forEach((btn) => {
    const idx = Number(btn.dataset.slot);

    btn.addEventListener('click', () => {
      placeAtSlot(idx);
    });

    btn.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      btn.classList.add('is-drag-over');
    });

    btn.addEventListener('dragleave', () => {
      btn.classList.remove('is-drag-over');
    });

    btn.addEventListener('drop', (e) => {
      e.preventDefault();
      btn.classList.remove('is-drag-over');
      placeAtSlot(idx);
    });
  });
}

function render() {
  if (!rootEl) return;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>01 / CHRONO // AXIS</h2>
        <p>Vkladaj historické míľniky písma na správne miesto časovej osi podľa ich konštrukcie.</p>
      </div>

      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">SKÓRE<strong>${state.score}</strong></div>
          <div class="hud-item">SÉRIA<strong>${state.streak}</strong></div>
          <div class="hud-item">POKUSY${renderLives()}</div>
        </div>
        <button
          type="button"
          class="btn btn-toggle ${state.blindMode ? 'is-on' : ''}"
          id="btn-blind"
          title="Skryje názov písma a autora – zostane iba vizuálny vzorník"
        >
          ${state.blindMode ? 'NASLEPO: ZAP' : 'NASLEPO: VYP'}
        </button>
        <button type="button" class="btn" id="btn-reset">Reštart</button>
      </div>
    </div>

    ${renderWorkbench()}

    <section class="timeline-section">
      <div class="timeline-label-row">
        <span>← STARŠIE (15. STOROČIE)</span>
        <span>ČASOVÁ OS (${state.placed.length} NA OSI)</span>
        <span>NOVŠIE (21. STOROČIE) →</span>
      </div>
      <div class="timeline-track-wrapper">
        <div class="timeline-track" id="chrono-track">
          ${buildTimelineMarkup()}
        </div>
      </div>
    </section>
  `;

  rootEl.querySelector('#btn-blind')?.addEventListener('click', toggleBlindMode);
  rootEl.querySelector('#btn-reset')?.addEventListener('click', startNewRound);
  rootEl.querySelector('#btn-next')?.addEventListener('click', nextStep);
  rootEl.querySelector('#btn-restart')?.addEventListener('click', startNewRound);

  bindDragAndDrop();
  bindSlotListeners();
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;

  keyHandler = (e) => handleKeyDown(e);
  window.addEventListener('keydown', keyHandler);

  startNewRound();
}

export function unmount() {
  if (keyHandler) {
    window.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
  rootEl = null;
  context = null;
}
