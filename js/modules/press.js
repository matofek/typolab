/**
 * MODUL 03: IMPRIMATUR // PRESS
 * Akčná predtlačová korektúra proti zostupujúcemu tlačovému valcu.
 * Hráč musí priamo na sadzobnom hárku odhaliť a opraviť typografické chyby,
 * skôr než ich valec zalisuje do makulatúry. Falošné kliknutia zrýchľujú valec.
 */

const PRESS_LEVELS = [
  {
    id: 'lvl-card',
    levelNum: 1,
    title: 'LVL 01 · Vizitka architektonického štúdia',
    format: '90 × 50 mm · Ofset 350 g',
    durationSec: 28,
    darkSign: false,
    items: {
      name: { isError: false, cleanText: 'Ing. arch. Marek Kováč' },
      studio: {
        isError: true,
        badText: '"ATELIÉR SEVER"',
        fixedText: '„ATELIÉR SEVER“',
        prompt: 'Názov štúdia používa rovné strojopisné (anglické) úvodzovky.',
        options: [
          { label: 'Nahradiť slovenskými úvodzovkami „ATELIÉR SEVER“', correct: true },
          { label: 'Použiť francúzske šípky «ATELIÉR SEVER» s medzerami', correct: false },
          { label: 'Nechávať rovné úvodzovky, pri verzálkach je to správne', correct: false }
        ],
        explanation: 'Slovenská typografická norma vyžaduje dolné a horné úvodzovky „99–66“ (Alt+0132 / Alt+0147).'
      },
      hours: {
        isError: true,
        badText: 'Po-Pi: 09:00-17:00',
        fixedText: 'Po–Pi: 09:00–17:00',
        prompt: 'Časové a dňové rozsahy sú spojené krátkym spojovníkom (-).',
        options: [
          { label: 'Nahradiť pomlčkou bez medzier: Po–Pi: 09:00–17:00', correct: true },
          { label: 'Pridať medzery okolo spojovníka: Po - Pi', correct: false },
          { label: 'Vložiť dlhú em-pomlčku (—) s medzerami', correct: false }
        ],
        explanation: 'Rozsahy „od–do“ sa sádzajú en-pomlčkou (–) bez medzier, nikdy spojovníkom.'
      },
      address: {
        isError: true,
        badText: 'Hlavná 42 , 04001 Košice',
        fixedText: 'Hlavná 42, 040 01 Košice',
        prompt: 'Interpunkcia a PSČ majú chybnú prácu s medzerami.',
        options: [
          { label: 'Odstrániť medzeru pred čiarkou a rozdeliť PSČ 040 01', correct: true },
          { label: 'Zrušiť čiarku a spojiť celé PSČ bez medzery', correct: false },
          { label: 'Pridať dve medzery za PSČ pre lepšiu čitateľnosť', correct: false }
        ],
        explanation: 'Pred čiarkou sa medzera nikdy nepíše; PSČ sa v SR člení na trojčíslie a dvojčíslie s pevnou medzerou (040 01).'
      },
      web: { isError: false, cleanText: 'www.ateliersever.sk' }
    },
    renderSheet(getItemHtml) {
      return `
        <div class="artifact-card" style="max-width: 460px; margin: 14px auto; padding: 30px 32px; background: #F9F8F4; border: 1px solid #CFCBC2;">
          <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; color: #7F7D77; margin-bottom: 18px;">
            ${getItemHtml('studio')}
          </div>
          <div style="font-size: 22px; font-weight: 700; margin-bottom: 24px;">
            ${getItemHtml('name')}
          </div>
          <div style="font-size: 13.5px; line-height: 1.85; color: #4D4C48; border-top: 1px solid #CFCBC2; padding-top: 14px;">
            <div>${getItemHtml('address')}</div>
            <div>${getItemHtml('hours')}</div>
            <div style="font-family: var(--font-mono); font-size: 12px; margin-top: 4px;">${getItemHtml('web')}</div>
          </div>
        </div>
      `;
    }
  },
  {
    id: 'lvl-poster',
    levelNum: 2,
    title: 'LVL 02 · Výstavný plagát (Galéria)',
    format: 'Formát B1 · Sieťotlač',
    durationSec: 27,
    darkSign: false,
    items: {
      headline: {
        isError: true,
        badText: '<span class="typo-stretched">ARCHITEKTÚRA TICHA</span>',
        fixedText: 'ARCHITEKTÚRA TICHA',
        prompt: 'Titulok je mechanicky roztiahnutý do šírky (scaleX 138 %).',
        options: [
          { label: 'Vrátiť pomer 100 % (alebo použiť pravý rez Extended)', correct: true },
          { label: 'Stlačiť aj výšku písma na 70 %, nech sa to vyrovná', correct: false },
          { label: 'Nechávať deformáciu, pri plagátoch je to dovolené', correct: false }
        ],
        explanation: 'Mechanické naťahovanie ničí optické pomery zvislých a vodorovných ťahov. Ak chceš široký nápis, siahni po pravom reze Extended.'
      },
      dates: {
        isError: true,
        badText: '12.5.-30.6.2026',
        fixedText: '12. 5. – 30. 6. 2026',
        prompt: 'Dátumový rozsah má nalepené čísla a spojovník namiesto pomlčky.',
        options: [
          { label: 'Vložiť medzery za bodkami a pomlčku: 12. 5. – 30. 6. 2026', correct: true },
          { label: 'Odstrániť bodky a nahradiť lomkami: 12/5-30/6/2026', correct: false },
          { label: 'Stačí pridať medzery okolo spojovníka: 12.5. - 30.6.', correct: false }
        ],
        explanation: 'Za radovou číslovkou (bodkou) patrí medzera; keď rozsah spája viacslovné dátumy, pomlčka dostáva medzery.'
      },
      price: {
        isError: true,
        badText: 'Vstupné: 5€ (zľava 50%)',
        fixedText: 'Vstupné: 5 € (zľava 50 %)',
        prompt: 'Symboly meny (€) a percent (%) sú nalepené priamo na číslicu.',
        options: [
          { label: 'Oddeliť pevnou medzerou: 5 € a 50 %', correct: true },
          { label: 'Medzeru dať len pred €, pri % sa nikdy nepíše', correct: false },
          { label: 'Presunúť € pred číslicu bez medzery: €5', correct: false }
        ],
        explanation: 'V slovenčine sa € aj % (keď znamenajú „päťdesiat percent“, nie prídavné meno „50% zľava“) oddeľujú pevnou medzerou.'
      },
      venue: { isError: false, cleanText: 'Výstavná sieň · Košice' }
    },
    renderSheet(getItemHtml) {
      return `
        <div class="artifact-card" style="padding: 28px 30px; background: #EAE7DF;">
          <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em; color: #D13223; margin-bottom: 12px;">
            ${getItemHtml('venue')}
          </div>
          <div style="font-size: 32px; font-weight: 700; line-height: 1.1; margin-bottom: 26px; overflow: hidden;">
            ${getItemHtml('headline')}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 16px; border-top: 2px solid #181817; padding-top: 14px; font-family: var(--font-mono); font-size: 13px;">
            <div>${getItemHtml('dates')}</div>
            <div>${getItemHtml('price')}</div>
          </div>
        </div>
      `;
    }
  },
  {
    id: 'lvl-book',
    levelNum: 3,
    title: 'LVL 03 · Knižná sadzba (Beletria)',
    format: '130 × 200 mm · Munken Pure',
    durationSec: 26,
    darkSign: false,
    items: {
      chapter: { isError: false, cleanText: 'KAPITOLA IV.' },
      prep: {
        isError: true,
        badText: 'Ráno kráčal popri rieke a<br>hľadal tiché miesto v<br>starom parku.',
        fixedText: 'Ráno kráčal popri rieke<br>a hľadal tiché miesto<br>v starom parku.',
        prompt: 'Na konci dvoch riadkov zostali visieť jednoznakové spojky/predložky („a“, „v“).',
        options: [
          { label: 'Zviazať ich pevnou medzerou (&nbsp;) s nasledujúcim slovom', correct: true },
          { label: 'Rozstrkať celý riadok o +40 tracking, aby spadli samy', correct: false },
          { label: 'Vložiť tvrdý Enter (Shift+Enter) za každé druhé slovo', correct: false }
        ],
        explanation: 'Neslabičné predložky a jednoznakové spojky (v, s, z, k, u, o, a, i) na konci riadku rušia tok čítania – v InDesigne ich rieši GREP s pevnou medzerou.'
      },
      rivers: {
        isError: true,
        badText: '<div class="typo-rivers">Úzky stĺpec do bloku bez delenia slov vytvára v texte biele diery.</div>',
        fixedText: '<div style="text-align: left; max-width: 34ch; line-height: 1.5;">Úzky stĺpec bez delenia slov sa sádže na zástavku vľavo pre vyrovnaný rytmus.</div>',
        prompt: 'V úzkom bloku bez delenia slov vznikli výrazné „rieky“ (biele medzery).',
        options: [
          { label: 'Prepnúť na zarovnanie doľava (alebo zapnúť delenie slov + H&J)', correct: true },
          { label: 'Zarovnať celý odsek na stred', correct: false },
          { label: 'Zväčšiť medzery medzi písmenami (tracking +120)', correct: false }
        ],
        explanation: 'Zarovnanie do bloku funguje len pri dostatočnej šírke riadku a správnom delení slov. Inak vznikajú neestetické biele rieky.'
      },
      excl: {
        isError: true,
        badText: '„To nemyslíte vážne !“ vykríkol...',
        fixedText: '„To nemyslíte vážne!“ vykríkol…',
        prompt: 'Pred výkričníkom je medzera a tri bodky sú vysádzané tromi samostatnými bodkami.',
        options: [
          { label: 'Zrušiť medzeru pred ! a použiť výpustku (…) ', correct: true },
          { label: 'Pridať medzeru aj pred úvodzovku pre symetriu', correct: false },
          { label: 'Nahradiť výkričník dvoma výkričníkmi bez medzery', correct: false }
        ],
        explanation: 'Pred ! ? : ; sa v slovenčine medzera nepíše (na rozdiel od francúzštiny) a trojbodka má vlastný glyf výpustky (…).'
      }
    },
    renderSheet(getItemHtml) {
      return `
        <div class="artifact-card" style="max-width: 480px; margin: 0 auto; font-family: 'EB Garamond', Georgia, serif; font-size: 17px; line-height: 1.55; padding: 28px 34px; background: #F9F8F4;">
          <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; color: #7F7D77; margin-bottom: 16px;">
            ${getItemHtml('chapter')}
          </div>
          <div style="margin-bottom: 16px;">
            ${getItemHtml('prep')}
          </div>
          <div style="margin-bottom: 16px;">
            ${getItemHtml('rivers')}
          </div>
          <div>
            ${getItemHtml('excl')}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'lvl-sign',
    levelNum: 4,
    title: 'LVL 04 · Orientačná tabuľa (Železničná stanica)',
    format: 'Podsvietený lightbox · Čítanie z 15 m',
    durationSec: 25,
    darkSign: true,
    items: {
      platform: {
        isError: true,
        badText: '<span class="typo-didot-sign" style="font-size: 28px;">Nástupište 2 · Odchody</span>',
        fixedText: '<span style="font-family: Inter, sans-serif; font-weight: 600; font-size: 26px;">Nástupište 2 · Odchody</span>',
        prompt: 'Podsvietená tabuľa používa klasicistickú antikvu s vlasovými ťahmi.',
        options: [
          { label: 'Vymeniť za monolineárny grotesk s vysokou x-height', correct: true },
          { label: 'Zmeniť len farbu písma na tenkú žltú', correct: false },
          { label: 'Ponechať Didot, pôsobí reprezentatívnejšie', correct: false }
        ],
        explanation: 'Pri podsvietení dochádza k svetelnej halácii, ktorá vlasové ťahy z 15 metrov úplne pohltí.'
      },
      direction: {
        isError: true,
        badText: '<span class="typo-compressed" style="font-size: 22px; font-weight: 600;">KOŠICE — BRATISLAVA HL. ST.</span>',
        fixedText: '<span style="font-size: 20px; font-weight: 600; letter-spacing: 0.03em;">Košice – Bratislava hl. st.</span>',
        prompt: 'Smerovka je násilne stlačená (scaleX 62 %) a celá vo verzálkach.',
        options: [
          { label: 'Vrátiť prirodzenú šírku a použiť minuskuly s vysokou x-height', correct: true },
          { label: 'Ešte viac stlačiť na 50 %, nech zostane viac okraja', correct: false },
          { label: 'Pridať hrubý vonkajší obrys (stroke) na stlačené písmo', correct: false }
        ],
        explanation: 'Pri pohľade z uhla perspektíva stlačené písmo ešte viac zúži. Minuskuly sa navyše čítajú z diaľky rýchlejšie vďaka siluete slov.'
      },
      dim: {
        isError: true,
        badText: 'Batožina max. 55x40x20cm',
        fixedText: 'Batožina max. 55 × 40 × 20 cm',
        prompt: 'Rozmery používajú písmeno „x“ namiesto znaku násobenia a chýba medzera pred jednotkou.',
        options: [
          { label: 'Použiť znak × s medzerami a oddeliť jednotku cm', correct: true },
          { label: 'Nahradiť x hviezdičkou * bez medzier', correct: false },
          { label: 'Písmeno x je v informačných systémoch štandard', correct: false }
        ],
        explanation: 'Pre rozmery patrí matematický znak krát (×) a pred fyzikálnu jednotku (cm, mm, kg) vždy pevná medzera.'
      },
      exit: { isError: false, cleanText: '← Podchod / Východ' }
    },
    renderSheet(getItemHtml) {
      return `
        <div class="artifact-card is-dark-sign" style="padding: 28px 30px;">
          <div style="margin-bottom: 18px;">
            ${getItemHtml('platform')}
          </div>
          <div style="border-top: 1px solid rgba(234,231,223,0.25); padding-top: 16px; margin-bottom: 18px;">
            ${getItemHtml('direction')}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; font-family: var(--font-mono); font-size: 13px; color: #CFCBC2;">
            <div>${getItemHtml('dim')}</div>
            <div style="color: #F3F1EC; font-weight: 600;">${getItemHtml('exit')}</div>
          </div>
        </div>
      `;
    }
  },
  {
    id: 'lvl-colophon',
    levelNum: 5,
    title: 'LVL 05 · Tiráž publikácie (Final Check)',
    format: 'Katalóg výstavy · Tlačová uzávierka',
    durationSec: 25,
    darkSign: false,
    items: {
      title: { isError: false, cleanText: 'NOVÁ VLNA VÝCHODNÉHO DIZAJNU' },
      size: {
        isError: true,
        badText: 'Formát: 170x240mm · Náklad: 500ks',
        fixedText: 'Formát: 170 × 240 mm · Náklad: 500 ks',
        prompt: 'Chýba typografický znak × a medzery pred jednotkami mm a ks.',
        options: [
          { label: 'Opraviť na 170 × 240 mm a 500 ks s pevnými medzerami', correct: true },
          { label: 'Medzeru pridať len pri mm, skratka ks sa lepí', correct: false },
          { label: 'Vymeniť × za pomlčku 170–240 mm', correct: false }
        ],
        explanation: 'Jednotky a počtové skratky (mm, ks, g) sa od číslice oddeľujú pevnou medzerou, rozmery spája znak ×.'
      },
      years: {
        isError: true,
        badText: 'Katalóg mapuje tvorbu rokov 1995-2026.',
        fixedText: 'Katalóg mapuje tvorbu rokov 1995–2026.',
        prompt: 'Časové rozpätie rokov je oddelené krátkym spojovníkom.',
        options: [
          { label: 'Použiť en-pomlčku bez medzier: 1995–2026', correct: true },
          { label: 'Pridať medzery okolo spojovníka: 1995 - 2026', correct: false },
          { label: 'Nahradiť lomkou 1995/2026', correct: false }
        ],
        explanation: 'Číselný rozsah rokov vždy vyžaduje en-pomlčku (–) bez medzier.'
      },
      quote: {
        isError: true,
        badText: 'Edícia "ŠUP Košice" , 1.vydanie',
        fixedText: 'Edícia „ŠUP Košice“, 1. vydanie',
        prompt: 'Strojopisné úvodzovky, medzera pred čiarkou a zlepená radová číslovka.',
        options: [
          { label: 'Slovenské úvodzovky, odstrániť medzeru pred čiarkou a doplniť po 1.', correct: true },
          { label: 'Ponechať 1.vydanie bez medzery, ide o tiráž', correct: false },
          { label: 'Nahradiť úvodzovky apostrofmi', correct: false }
        ],
        explanation: 'Tiráž je vizitkou sadzača – radová číslovka „1. vydanie“ musí mať za bodkou pevnú medzeru a správne úvodzovky.'
      },
      copy: {
        isError: true,
        badText: '©2026 Vydavateľstvo · Vytlačené v SR',
        fixedText: '© 2026 Vydavateľstvo · Vytlačené v SR',
        prompt: 'Znak copyrightu © je nalepený priamo na rok bez medzery.',
        options: [
          { label: 'Oddeliť znak © od roku pevnou medzerou: © 2026', correct: true },
          { label: 'Presunúť © až za rok bez medzery: 2026©', correct: false },
          { label: 'Nahradiť znak © písmenom (c)', correct: false }
        ],
        explanation: 'Symbol © sa od letopočtu oddeľuje pevnou medzerou (© 2026).'
      }
    },
    renderSheet(getItemHtml) {
      return `
        <div class="artifact-card" style="max-width: 520px; margin: 0 auto; font-size: 13.5px; line-height: 1.9; padding: 26px 30px;">
          <div style="font-weight: 700; letter-spacing: 0.04em; border-bottom: 1px solid #181817; padding-bottom: 10px; margin-bottom: 14px;">
            ${getItemHtml('title')}
          </div>
          <div>${getItemHtml('quote')}</div>
          <div>${getItemHtml('years')}</div>
          <div>${getItemHtml('size')}</div>
          <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid #CFCBC2; font-family: var(--font-mono); font-size: 12px; color: #4D4C48;">
            ${getItemHtml('copy')}
          </div>
        </div>
      `;
    }
  }
];

const MAX_MAKULATURA = 3;

let rootEl = null;
let context = null;
let rafId = null;
let lastTs = 0;

let state = {
  phase: 'playing', // 'playing' | 'level_end' | 'game_over' | 'victory'
  levelIdx: 0,
  lives: MAX_MAKULATURA,
  score: 0,
  streak: 0,
  maxStreak: 0,
  fastMode: false,
  paused: false,
  rollerPct: 0,
  selectedKey: null,
  itemStatus: {}, // key -> 'pending' | 'fixed' | 'missed'
  logs: []
};

function getLevel() {
  return PRESS_LEVELS[state.levelIdx];
}

function getErrorKeys(level) {
  return Object.keys(level.items).filter((k) => level.items[k].isError);
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function startLoop() {
  stopLoop();
  lastTs = performance.now();
  const tick = (now) => {
    const dt = (now - lastTs) / 1000;
    lastTs = now;

    if (state.phase === 'playing' && !state.paused && !state.selectedKey) {
      const level = getLevel();
      const speedMult = state.fastMode ? 1.45 : 1;
      state.rollerPct += (dt / level.durationSec) * 100 * speedMult;
      updateRollerVisuals();
      checkRollerCrushes();

      if (state.rollerPct >= 100) {
        state.rollerPct = 100;
        finishLevel(false);
        return;
      }
    }

    if (state.phase === 'playing') {
      rafId = requestAnimationFrame(tick);
    }
  };
  rafId = requestAnimationFrame(tick);
}

function updateRollerVisuals() {
  const veil = rootEl?.querySelector('#press-roller-veil');
  const bar = rootEl?.querySelector('#press-roller-bar');
  const pctLabel = rootEl?.querySelector('#press-roller-pct');
  const clamped = Math.min(100, Math.max(0, state.rollerPct));

  if (veil) veil.style.height = `${clamped}%`;
  if (bar) bar.style.top = `${clamped}%`;
  if (pctLabel) pctLabel.textContent = `VALEC ${Math.round(clamped)} %`;
}

function checkRollerCrushes() {
  const stage = rootEl?.querySelector('#press-sheet-stage');
  if (!stage) return;
  const stageRect = stage.getBoundingClientRect();
  const rollerY = stageRect.top + (stageRect.height * state.rollerPct) / 100;
  const level = getLevel();

  let changed = false;
  getErrorKeys(level).forEach((key) => {
    if (state.itemStatus[key] !== 'pending') return;
    const el = stage.querySelector(`[data-item-key="${key}"]`);
    if (!el) return;
    const elRect = el.getBoundingClientRect();
    // Ak spodok prvku prešiel pod tlačový valec -> chyba bola zalisovaná do tlače!
    if (rollerY >= elRect.bottom - 2) {
      state.itemStatus[key] = 'missed';
      state.lives -= 1;
      state.streak = 0;
      state.logs.unshift({
        type: 'miss',
        text: `Zalisovaná chyba: ${level.items[key].prompt}`
      });
      changed = true;
    }
  });

  if (changed) {
    if (state.lives <= 0) {
      state.lives = 0;
      state.phase = 'game_over';
      stopLoop();
      saveGlobalStats();
    }
    render();
  }
}

function saveGlobalStats() {
  if (context && context.store) {
    context.store.recordScore('press', state.score, state.maxStreak);
    if (typeof context.onStatsChange === 'function') {
      context.onStatsChange();
    }
  }
}

function initLevel(idx, resetGame = false) {
  stopLoop();
  if (resetGame) {
    state.lives = MAX_MAKULATURA;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
  }

  state.levelIdx = idx;
  state.phase = 'playing';
  state.rollerPct = 0;
  state.selectedKey = null;
  state.paused = false;
  state.logs = [];
  state.itemStatus = {};

  const level = getLevel();
  Object.keys(level.items).forEach((k) => {
    state.itemStatus[k] = 'pending';
  });

  render();
  startLoop();
}

function finishLevel(allFixedEarly) {
  stopLoop();
  const level = getLevel();
  const errorKeys = getErrorKeys(level);
  const missedNow = errorKeys.filter((k) => state.itemStatus[k] === 'pending');

  missedNow.forEach((k) => {
    state.itemStatus[k] = 'missed';
    state.lives = Math.max(0, state.lives - 1);
    state.streak = 0;
    state.logs.unshift({
      type: 'miss',
      text: `Nepostihnutá chyba: ${level.items[k].prompt}`
    });
  });

  if (allFixedEarly) {
    const timeBonus = Math.round((100 - state.rollerPct) * 2.5);
    state.score += 120 + timeBonus;
  }

  if (state.lives <= 0) {
    state.phase = 'game_over';
    saveGlobalStats();
  } else if (state.levelIdx + 1 >= PRESS_LEVELS.length) {
    state.phase = 'victory';
    saveGlobalStats();
  } else {
    state.phase = 'level_end';
  }

  render();
}

function handleItemClick(key) {
  if (state.phase !== 'playing') return;
  const level = getLevel();
  const item = level.items[key];
  if (!item) return;

  if (!item.isError) {
    // Falošný poplach — čistý riadok!
    state.rollerPct = Math.min(96, state.rollerPct + 7);
    state.score = Math.max(0, state.score - 25);
    state.streak = 0;
    state.logs.unshift({
      type: 'warn',
      text: 'Falošný zásah do čistej sadzby! Valec poskočil o +7 % (−25 b).'
    });
    render();
    const el = rootEl?.querySelector(`[data-item-key="${key}"]`);
    el?.classList.add('is-false-flash');
    return;
  }

  if (state.itemStatus[key] !== 'pending') return;
  state.selectedKey = key;
  render();
}

function handleFixChoice(optionIdx) {
  if (!state.selectedKey || state.phase !== 'playing') return;
  const level = getLevel();
  const key = state.selectedKey;
  const item = level.items[key];
  const chosen = item.options[optionIdx];

  if (chosen && chosen.correct) {
    state.itemStatus[key] = 'fixed';
    state.selectedKey = null;
    state.streak += 1;
    if (state.streak > state.maxStreak) state.maxStreak = state.streak;
    state.score += 100 + state.streak * 20;
    state.logs.unshift({
      type: 'ok',
      text: `Opravené: ${item.explanation}`
    });

    const remainingErrors = getErrorKeys(level).filter((k) => state.itemStatus[k] === 'pending');
    if (remainingErrors.length === 0) {
      finishLevel(true);
      return;
    }
  } else {
    state.streak = 0;
    state.rollerPct = Math.min(96, state.rollerPct + 9);
    state.score = Math.max(0, state.score - 30);
    state.logs.unshift({
      type: 'warn',
      text: 'Nesprávna korektúra! Valec zrýchlil o +9 % — skús iné riešenie.'
    });
  }

  render();
}

function renderLives() {
  let html = '';
  for (let i = 0; i < MAX_MAKULATURA; i += 1) {
    html += `<span class="hud-lives-dot ${i >= state.lives ? 'is-lost' : ''}"></span>`;
  }
  return html;
}

function renderSheetItem(level, key) {
  const item = level.items[key];
  const st = state.itemStatus[key];
  const isSelected = state.selectedKey === key;

  let cls = 'press-item';
  let content = item.isError ? item.badText : item.cleanText;
  let badge = '';

  if (st === 'fixed') {
    cls += ' is-fixed';
    content = item.fixedText;
    badge = '<span class="press-badge-inline ok">OK</span>';
  } else if (st === 'missed') {
    cls += ' is-missed';
    badge = '<span class="press-badge-inline miss">CHYBA</span>';
  } else if (isSelected) {
    cls += ' is-selected';
  }

  return `<span class="${cls}" data-item-key="${key}" role="button" tabindex="0">${content}${badge}</span>`;
}

function renderInspector(level) {
  if (state.phase === 'level_end') {
    return `
      <div class="feedback-panel is-correct" style="min-height: auto;">
        <div>
          <div class="feedback-status">IMPRIMATUR UDELENÉ</div>
          <h3 class="feedback-headline">Hárok pripravený do tlače</h3>
          <p class="feedback-note">Všetky kľúčové chyby na hárku sú vyriešené. Ďalší level zvyšuje tempo tlačového valca.</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-press-next-lvl">Ďalší hárok (LVL 0${state.levelIdx + 2})</button>
        </div>
      </div>
    `;
  }

  if (state.phase === 'game_over' || state.phase === 'victory') {
    const isWin = state.phase === 'victory';
    return `
      <div class="feedback-panel ${isWin ? 'is-correct' : 'is-wrong'}" style="min-height: auto;">
        <div>
          <div class="feedback-status">${isWin ? 'NÁKLAD SCHVÁLENÝ' : 'MAKULATÚRA · STOP TLAČI'}</div>
          <h3 class="feedback-headline">${isWin ? 'Prežil si všetkých 5 tlačových hárkov!' : 'Minuli sa ti hárky makulatúry'}</h3>
          <p class="feedback-note">
            Dosiahnuté skóre: <strong>${state.score}</strong> · Najdlhšia séria čistých opráv: <strong>${state.maxStreak}</strong>.
          </p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-press-restart-all">Spustiť novú zmenu</button>
        </div>
      </div>
    `;
  }

  if (state.selectedKey) {
    const item = level.items[state.selectedKey];
    const btns = item.options.map((opt, idx) => `
      <button type="button" class="press-fix-btn" data-fix-idx="${idx}">
        <strong>${idx + 1}.</strong> ${opt.label}
      </button>
    `).join('');

    return `
      <div class="press-inspector">
        <div class="feedback-status" style="color: var(--swiss-red);">VALEC POZASTAVENÝ · KOREKTÚRA</div>
        <h3 class="feedback-headline" style="font-size: 18px; margin-top: 6px;">${item.prompt}</h3>
        <div class="press-fix-list">${btns}</div>
        <div style="margin-top: 12px;">
          <button type="button" class="btn" id="btn-press-cancel">Zrušiť výber</button>
        </div>
      </div>
    `;
  }

  const totalErr = getErrorKeys(level).length;
  const fixedErr = getErrorKeys(level).filter((k) => state.itemStatus[k] === 'fixed').length;

  return `
    <div class="press-inspector">
      <div class="feedback-status">KOREKTORSKÝ PULT</div>
      <h3 class="feedback-headline" style="font-size: 18px; margin-top: 6px;">
        Opravené chyby: ${fixedErr} / ${totalErr}
      </h3>
      <p class="feedback-note" style="font-size: 14px;">
        Sleduj hárok vľavo a klikni na chybný typografický prvok skôr, než cez neho prejde červený tlačový valec. Pozor — klik na čistú sadzbu posunie valec vpred!
      </p>
    </div>
  `;
}

function render() {
  if (!rootEl) return;
  const level = getLevel();
  const totalErr = getErrorKeys(level).length;
  const fixedErr = getErrorKeys(level).filter((k) => state.itemStatus[k] === 'fixed').length;

  let stampHtml = '';
  if (state.phase === 'level_end' || state.phase === 'victory') {
    stampHtml = '<div class="press-stamp is-ok">IMPRIMATUR</div>';
  } else if (state.phase === 'game_over') {
    stampHtml = '<div class="press-stamp is-fail">MAKULATÚRA</div>';
  }

  const logHtml = state.logs.slice(0, 4).map((l) => `
    <li class="press-log-item ${l.type}">${l.text}</li>
  `).join('') || '<li class="press-log-item">Zatiaľ žiadne zásahy na tomto hárku.</li>';

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>03 / IMPRIMATUR // PRESS</h2>
        <p>Predtlačová korektúra proti času. Zachyť chyby na hárku skôr, než ich valec zalisuje do nákladu.</p>
      </div>

      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">LVL<strong>0${level.levelNum}/05</strong></div>
          <div class="hud-item">SKÓRE<strong>${state.score}</strong></div>
          <div class="hud-item">HÁRKY${renderLives()}</div>
        </div>
        <button type="button" class="btn btn-toggle ${state.paused ? 'is-on' : ''}" id="btn-press-pause">
          ${state.paused ? 'POKRAČOVAŤ' : 'PAUZA'}
        </button>
        <button type="button" class="btn btn-toggle ${state.fastMode ? 'is-on' : ''}" id="btn-press-speed">
          ${state.fastMode ? 'RÝCHLOSŤ: 1.5×' : 'RÝCHLOSŤ: 1×'}
        </button>
        <button type="button" class="btn" id="btn-press-reset">Reštart</button>
      </div>
    </div>

    <section class="press-layout">
      <div class="press-machine">
        <div class="press-sheet-bar">
          <span>${level.title}</span>
          <span>${level.format} · CHYBY: ${fixedErr}/${totalErr}</span>
        </div>

        <div class="press-sheet-stage" id="press-sheet-stage">
          <div class="press-roller-veil" id="press-roller-veil" style="height: ${Math.min(100, state.rollerPct)}%;"></div>
          <div class="press-roller-bar" id="press-roller-bar" style="top: ${Math.min(100, state.rollerPct)}%;">
            <span class="press-roller-tag" id="press-roller-pct">VALEC ${Math.round(state.rollerPct)} %</span>
          </div>

          ${level.renderSheet((k) => renderSheetItem(level, k))}
          ${stampHtml}
        </div>
      </div>

      <aside class="press-sidebar">
        ${renderInspector(level)}

        <div class="press-log">
          <div class="feedback-status">ZÁZNAM KOREKTÚR</div>
          <ul class="press-log-list">${logHtml}</ul>
        </div>
      </aside>
    </section>
  `;

  rootEl.querySelectorAll('[data-item-key]').forEach((el) => {
    el.addEventListener('click', () => handleItemClick(el.dataset.itemKey));
  });

  rootEl.querySelectorAll('[data-fix-idx]').forEach((btn) => {
    btn.addEventListener('click', () => handleFixChoice(Number(btn.dataset.fixIdx)));
  });

  rootEl.querySelector('#btn-press-cancel')?.addEventListener('click', () => {
    state.selectedKey = null;
    render();
  });

  rootEl.querySelector('#btn-press-pause')?.addEventListener('click', () => {
    state.paused = !state.paused;
    render();
  });

  rootEl.querySelector('#btn-press-speed')?.addEventListener('click', () => {
    state.fastMode = !state.fastMode;
    render();
  });

  rootEl.querySelector('#btn-press-reset')?.addEventListener('click', () => initLevel(0, true));
  rootEl.querySelector('#btn-press-restart-all')?.addEventListener('click', () => initLevel(0, true));
  rootEl.querySelector('#btn-press-next-lvl')?.addEventListener('click', () => initLevel(state.levelIdx + 1, false));
}

export function mount(container, ctx) {
  rootEl = container;
  context = ctx;
  initLevel(0, true);
}

export function unmount() {
  stopLoop();
  rootEl = null;
  context = null;
}
