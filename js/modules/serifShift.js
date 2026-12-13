/**
 * MODUL 07: SERIF // SHIFT
 * Plošinovka s prepínaním 3 typografických dimenzií v reálnom čase:
 * [1] GROTESK (Monolinear) -> hladké steny umožňujú WALL-JUMP; priečky prežijú ostrú HALÁCIU (svetlo).
 * [2] ANTIKVA (Serif)      -> na driekoch vyrastú záchytné PÄTKOVÉ RÍMSY + spodné doťahy otvoria mosty.
 * [3] DIDOT (Dynamic)      -> vlasové priečky v svetelnej zóne ZMIZNÚ (halácia) a vieš nimi prepadnúť dole!
 */

const W_C = 920;
const H_C = 460;

const SERIF_LEVELS = [
  {
    id: 1,
    name: '01 / PÄTKY A HALÁCIA',
    takeaway: 'Pätky v antikve tvoria vizuálnu a fyzickú oporu; vlasové ťahy Didotu v ostrom podsvietení (halácii) zanikajú, kým monolineárny grotesk drží.',
    hint: 'Vylez hore na vysoký driek cez [2] Antikva (pätkové rímsy), prejdi svetelný pás v [1] Grotesk a na pravej strane prepadni cez svetlo v [3] Didot k cieľu!',
    spawn: { x: 54, y: 350 },
    goal: { x: 760, y: 358 },
    initDim: 'grotesk',
    lightZones: [{ x: 375, w: 300 }],
    solids: [
      { x: 20, y: 394, w: 290, h: 66 },
      { x: 675, y: 394, w: 225, h: 66 }
    ],
    stems: [
      // Vysoký driek s pätkovými rímsami (v Antikve z nich vylezieš ako po rebríku)
      { x: 248, y: 150, w: 36, h: 244, ledges: [315, 232, 150] }
    ],
    hairlines: [
      // Horný mostík cez zónu svetla: v Grotesku a Antikve je pevný, v Didote v zóne svetla ZMIZNE!
      { x: 284, y: 150, w: 460, h: 18, sunlit: true },
      // Stredná podlaha, cez ktorú prepadneš v Didote k cieľu
      { x: 650, y: 268, w: 220, h: 18, sunlit: true }
    ],
    descenders: []
  },
  {
    id: 2,
    name: '02 / GROTESKOVÝ KOMÍN & SKOK V LETE',
    takeaway: 'Monolineárny grotesk poskytuje rovnomerné, spoľahlivé hrany pre navigáciu aj pod silným podsvietením; Didot patrí mimo zón s haláciou.',
    hint: 'Vyskoč komínom cez Wall-Jump v [1] Grotesk (skáč od steny k stene), prepadni svetelnou strechou v [3] Didot a EŠTE VO VZDUCHU prepni na [1] Grotesk, aby si pristál na spodnom moste!',
    spawn: { x: 118, y: 350 },
    goal: { x: 830, y: 306 },
    initDim: 'grotesk',
    lightZones: [{ x: 380, w: 340 }],
    solids: [
      { x: 40, y: 394, w: 220, h: 66 },
      { x: 240, y: 145, w: 145, h: 24 },
      { x: 745, y: 344, w: 150, h: 116 }
    ],
    stems: [
      // Úzky zvislý komín pre Grotesk Wall-Jump
      { x: 70, y: 130, w: 28, h: 264, ledges: [] },
      { x: 196, y: 145, w: 28, h: 249, ledges: [] }
    ],
    hairlines: [
      // Horná svetelná strecha — v Didote ňou prepadneš
      { x: 385, y: 145, w: 250, h: 18, sunlit: true },
      // Spodný svetelný most — musíš prepnúť na Grotesk skôr, než naň dopadneš!
      { x: 410, y: 344, w: 335, h: 20, sunlit: true }
    ],
    descenders: []
  },
  {
    id: 3,
    name: '03 / PODZEMNÉ DOŤAHY ANTIKVY',
    takeaway: 'Renesančné a klasické knižné písma majú výrazné dolné doťahy (p, g, y), ktoré štruktúrujú spodnú líniu sadzby.',
    hint: 'Prepadni cez svetlo v [3] Didot, prepni na [2] Antikva pre prejdenie po dolných doťahoch „p“ a „g“, a nakoniec vylez hore na cieľ!',
    spawn: { x: 64, y: 170 },
    goal: { x: 836, y: 172 },
    initDim: 'didot',
    lightZones: [{ x: 165, w: 210 }],
    solids: [
      { x: 20, y: 210, w: 145, h: 24 },
      { x: 755, y: 210, w: 145, h: 250 }
    ],
    stems: [
      { x: 715, y: 210, w: 34, h: 200, ledges: [350, 280, 210] }
    ],
    hairlines: [
      { x: 165, y: 210, w: 205, h: 18, sunlit: true }
    ],
    descenders: [
      // Zobrazia sa a sú pevné len v [2] ANTIKVA
      { x: 175, y: 374, w: 155, h: 20, glyph: 'p' },
      { x: 375, y: 374, w: 155, h: 20, glyph: 'g' },
      { x: 565, y: 374, w: 150, h: 20, glyph: 'y' }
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
  dim: 'grotesk', // 'grotesk' | 'antikva' | 'didot'
  flash: 0,
  player: { x: 60, y: 300, w: 22, h: 26, vx: 0, vy: 0, onGround: false, coyote: 0, wallDir: 0 },
  score: 0
};

function getLevel() {
  return SERIF_LEVELS[state.levelIdx];
}

function setDim(nextDim) {
  if (state.phase !== 'playing' || state.dim === nextDim) return;
  state.dim = nextDim;
  state.flash = 0.25;
  updateDimButtons();
}

function cycleDim(delta) {
  const order = ['grotesk', 'antikva', 'didot'];
  const i = order.indexOf(state.dim);
  setDim(order[(i + delta + 3) % 3]);
}

function loadLevel(idx, resetScore = false) {
  if (resetScore) state.score = 0;
  state.levelIdx = idx;
  state.phase = 'playing';
  const lvl = getLevel();
  state.dim = lvl.initDim;
  state.flash = 0;
  state.player = {
    x: lvl.spawn.x,
    y: lvl.spawn.y,
    w: 22,
    h: 26,
    vx: 0,
    vy: 0,
    onGround: false,
    coyote: 0,
    wallDir: 0
  };
  renderShell();
}

function buildColliders(lvl) {
  const rects = [];
  lvl.solids.forEach((s) => rects.push({ ...s, kind: 'solid' }));
  lvl.stems.forEach((st) => {
    rects.push({ x: st.x, y: st.y, w: st.w, h: st.h, kind: 'stem' });
    if (state.dim === 'antikva' && st.ledges) {
      st.ledges.forEach((ly) => {
        // Široké pätkové rímsy na oboch stranách drieku
        rects.push({ x: st.x - 34, y: ly, w: st.w + 68, h: 12, kind: 'serifLedge' });
      });
    }
  });
  lvl.hairlines.forEach((hl) => {
    // V dimenzii Didot pod svetlom (halácia) vlasová priečka zmizne!
    const vanished = state.dim === 'didot' && hl.sunlit;
    if (!vanished) {
      rects.push({ x: hl.x, y: hl.y, w: hl.w, h: hl.h, kind: 'hairline' });
    }
  });
  if (state.dim === 'antikva') {
    lvl.descenders.forEach((d) => {
      rects.push({ x: d.x, y: d.y, w: d.w, h: d.h, kind: 'descender', glyph: d.glyph });
    });
  }
  return rects;
}

function stepPhysics(dt) {
  if (state.phase !== 'playing') return;
  if (state.flash > 0) state.flash = Math.max(0, state.flash - dt);

  const lvl = getLevel();
  const rects = buildColliders(lvl);
  const p = state.player;

  const targetVx = (input.left ? -280 : 0) + (input.right ? 280 : 0);
  p.vx += (targetVx - p.vx) * Math.min(1, dt * (p.onGround ? 24 : 13));

  if (input.jumpQueued > 0) input.jumpQueued = Math.max(0, input.jumpQueued - dt);
  if (p.onGround) p.coyote = 0.11;
  else p.coyote = Math.max(0, p.coyote - dt);

  // Skok zo zeme alebo Wall-Jump v dimenzii GROTESK!
  if (input.jumpQueued > 0) {
    if (p.coyote > 0) {
      p.vy = -595;
      p.onGround = false;
      p.coyote = 0;
      input.jumpQueued = 0;
    } else if (state.dim === 'grotesk' && p.wallDir !== 0) {
      p.vy = -565;
      p.vx = -p.wallDir * 330;
      p.wallDir = 0;
      input.jumpQueued = 0;
    }
  }

  p.vy += 1480 * dt;
  // Wall-slide trenie v Grotesku
  if (state.dim === 'grotesk' && !p.onGround && p.wallDir !== 0 && p.vy > 130) {
    p.vy = 130;
  }
  if (p.vy > 820) p.vy = 820;

  // X kolízie + detekcia steny
  p.x += p.vx * dt;
  p.x = Math.max(8, Math.min(W_C - p.w - 8, p.x));
  p.wallDir = 0;
  rects.forEach((r) => {
    if (p.x < r.x + r.w && p.x + p.w > r.x && p.y < r.y + r.h && p.y + p.h > r.y) {
      if (p.vx > 0) {
        p.x = r.x - p.w;
        if (r.kind === 'stem') p.wallDir = 1;
      } else if (p.vx < 0) {
        p.x = r.x + r.w;
        if (r.kind === 'stem') p.wallDir = -1;
      }
      p.vx = 0;
    }
  });

  // Extra wall check pri stlačení šípky k stene
  if (state.dim === 'grotesk' && p.wallDir === 0) {
    rects.forEach((r) => {
      if (r.kind !== 'stem') return;
      if (p.y + p.h > r.y + 4 && p.y < r.y + r.h - 4) {
        if (Math.abs((p.x + p.w) - r.x) < 4) p.wallDir = 1;
        else if (Math.abs(p.x - (r.x + r.w)) < 4) p.wallDir = -1;
      }
    });
  }

  // Y kolízie
  p.y += p.vy * dt;
  p.onGround = false;
  rects.forEach((r) => {
    if (p.x < r.x + r.w && p.x + p.w > r.x && p.y < r.y + r.h && p.y + p.h > r.y) {
      if (p.vy >= 0) {
        p.y = r.y - p.h;
        p.vy = 0;
        p.onGround = true;
      } else {
        p.y = r.y + r.h;
        p.vy = 0;
      }
    }
  });

  // Pád -> respawn
  if (p.y > H_C + 30) {
    p.x = lvl.spawn.x;
    p.y = lvl.spawn.y;
    p.vx = 0;
    p.vy = 0;
  }

  // Cieľ
  if (Math.hypot((p.x + p.w / 2) - lvl.goal.x, (p.y + p.h / 2) - lvl.goal.y) < 28) {
    state.score += 250;
    if (state.levelIdx + 1 >= SERIF_LEVELS.length) {
      state.phase = 'all_won';
      if (context && context.store) {
        context.store.recordScore('serifShift', state.score, SERIF_LEVELS.length);
        context.onStatsChange?.();
      }
    } else {
      state.phase = 'won';
    }
    renderShell();
  }
}

function drawFrame() {
  const canvas = rootEl?.querySelector('#serif-shift-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const lvl = getLevel();

  // Jemne tónované pozadie podľa aktívnej dimenzie
  const bgMap = { grotesk: '#F3F1EC', antikva: '#F4EFE4', didot: '#F8F7F4' };
  ctx.fillStyle = bgMap[state.dim];
  ctx.fillRect(0, 0, W_C, H_C);

  // Svetelné zóny (HALÁCIA)
  lvl.lightZones.forEach((lz) => {
    const grad = ctx.createLinearGradient(lz.x, 0, lz.x, H_C);
    grad.addColorStop(0, 'rgba(229, 179, 58, 0.34)');
    grad.addColorStop(1, 'rgba(229, 179, 58, 0.08)');
    ctx.fillStyle = grad;
    ctx.fillRect(lz.x, 0, lz.w, H_C);

    ctx.font = '600 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#9A5B13';
    ctx.fillText('☀ HALÁCIA (OSTRÉ PODSVIETENIE)', lz.x + 10, 22);
  });

  // Solídy
  lvl.solids.forEach((s) => {
    ctx.fillStyle = '#EAE7DF';
    ctx.fillRect(s.x, s.y, s.w, s.h);
    ctx.strokeStyle = '#181817';
    ctx.lineWidth = 2;
    ctx.strokeRect(s.x, s.y, s.w, s.h);
  });

  // Zvislé drieky + pätky v Antikve
  lvl.stems.forEach((st) => {
    ctx.fillStyle = '#181817';
    ctx.fillRect(st.x, st.y, st.w, st.h);

    if (state.dim === 'grotesk') {
      ctx.fillStyle = 'rgba(209, 50, 35, 0.55)';
      ctx.fillRect(st.x - 2, st.y, 2, st.h);
      ctx.fillRect(st.x + st.w, st.y, 2, st.h);
    }

    if (state.dim === 'antikva' && st.ledges) {
      st.ledges.forEach((ly) => {
        ctx.fillStyle = '#181817';
        ctx.fillRect(st.x - 34, ly, st.w + 68, 12);
        ctx.fillStyle = '#1E6B47';
        ctx.fillRect(st.x - 34, ly, st.w + 68, 3);
      });
    } else if (st.ledges) {
      // Jemný náznak, kde by v Antikve vyrástli pätky
      ctx.save();
      ctx.strokeStyle = 'rgba(24, 24, 23, 0.18)';
      ctx.setLineDash([3, 3]);
      st.ledges.forEach((ly) => {
        ctx.strokeRect(st.x - 34, ly, st.w + 68, 12);
      });
      ctx.restore();
    }
  });

  // Vlasové priečky (v Didote pod svetlom zmiznú!)
  lvl.hairlines.forEach((hl) => {
    const vanished = state.dim === 'didot' && hl.sunlit;
    if (vanished) {
      ctx.save();
      ctx.strokeStyle = 'rgba(209, 50, 35, 0.55)';
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(hl.x, hl.y, hl.w, 6);
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#D13223';
      ctx.fillText('VLASOVÝ ŤAH ZANIKOL (PREPADÁŠ)', hl.x + 12, hl.y - 6);
      ctx.restore();
    } else {
      const visualH = state.dim === 'grotesk' ? hl.h : 12;
      ctx.fillStyle = '#181817';
      ctx.fillRect(hl.x, hl.y, hl.w, visualH);
    }
  });

  // Dolné doťahy (aktívne len v Antikve)
  lvl.descenders.forEach((d) => {
    if (state.dim === 'antikva') {
      ctx.fillStyle = '#181817';
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.fillStyle = '#1E6B47';
      ctx.fillRect(d.x, d.y, d.w, 4);
      ctx.font = 'italic 700 14px "EB Garamond", serif';
      ctx.fillStyle = '#F3F1EC';
      ctx.fillText(`doťah „${d.glyph}“`, d.x + 12, d.y + 15);
    } else {
      ctx.save();
      ctx.strokeStyle = 'rgba(24, 24, 23, 0.22)';
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(d.x, d.y, d.w, d.h);
      ctx.restore();
    }
  });

  // Cieľ
  ctx.fillStyle = '#D13223';
  ctx.fillRect(lvl.goal.x - 2, lvl.goal.y - 26, 3, 56);
  ctx.fillRect(lvl.goal.x + 1, lvl.goal.y - 26, 38, 20);
  ctx.fillStyle = '#F9F8F4';
  ctx.font = '700 10px "IBM Plex Mono", monospace';
  ctx.fillText('OK', lvl.goal.x + 12, lvl.goal.y - 12);

  // Hráč
  const p = state.player;
  ctx.fillStyle = '#D13223';
  ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillStyle = '#F9F8F4';
  const charMap = { grotesk: 'G', antikva: 'A', didot: 'D' };
  ctx.font = '700 15px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(charMap[state.dim], p.x + p.w / 2, p.y + 18);
  ctx.textAlign = 'left';

  if (state.flash > 0) {
    ctx.fillStyle = `rgba(24, 24, 23, ${state.flash * 0.28})`;
    ctx.fillRect(0, 0, W_C, H_C);
  }
}

function updateDimButtons() {
  if (!rootEl) return;
  rootEl.querySelectorAll('[data-dim]').forEach((btn) => {
    btn.classList.toggle('is-on', btn.dataset.dim === state.dim);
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
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
}

function renderShell() {
  if (!rootEl) return;
  const lvl = getLevel();
  const lvlTabs = SERIF_LEVELS.map((l, i) => `
    <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-sf-lvl="${i}">0${l.id}</button>
  `).join('');

  const bottomHtml = (state.phase === 'won' || state.phase === 'all_won')
    ? `
      <div class="feedback-panel is-correct" style="min-height: auto; margin-top: 16px;">
        <div>
          <div class="feedback-status">${state.phase === 'all_won' ? 'VŠETKY DIMENZIE OVLÁDNUTÉ' : 'LEVEL DOKONČENÝ'}</div>
          <h3 class="feedback-headline">${lvl.name}</h3>
          <p class="feedback-note">${lvl.takeaway}</p>
        </div>
        <div class="feedback-actions">
          <button type="button" class="btn btn-primary" id="btn-sf-next">
            ${state.phase === 'all_won' ? 'Hrať odznova [Enter]' : 'Ďalší level [Enter]'}
          </button>
        </div>
      </div>
    `
    : `
      <div class="axis-controls-bar" style="grid-template-columns: repeat(3, 1fr);">
        <button type="button" class="btn btn-toggle" data-dim="grotesk">[1] GROTESK · WALL-JUMP + ODLOLNÝ VOČI SVETLU</button>
        <button type="button" class="btn btn-toggle" data-dim="antikva">[2] ANTIKVA · PÄTKOVÉ RÍMSY + DOLNÉ DOŤAHY</button>
        <button type="button" class="btn btn-toggle" data-dim="didot">[3] DIDOT · VLASOVÉ ŤAHY V SVETLE ZMIZNÚ</button>
      </div>
      <div class="press-inspector" style="margin-top: 12px;">
        <div class="feedback-status">${lvl.name} · POHYB: ← → + MEDZERNÍK · PREPÍNANIE: 1 / 2 / 3</div>
        <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${lvl.hint}</p>
      </div>
    `;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>07 / SERIF // SHIFT</h2>
        <p>Prepínaj celý level medzi Groteskom, Antikvou a Didotom – každá kategória písma mení fyziku prostredia.</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">SKÓRE<strong>${state.score}</strong></div>
        </div>
        <div class="segmented-bar">${lvlTabs}</div>
        <button type="button" class="btn" id="btn-sf-reset">Reštart [R]</button>
      </div>
    </div>

    <div class="game-canvas-card">
      <canvas id="serif-shift-canvas" class="game-canvas" width="${W_C}" height="${H_C}"></canvas>
    </div>

    ${bottomHtml}
  `;

  updateDimButtons();
  rootEl.querySelectorAll('[data-sf-lvl]').forEach((b) => {
    b.addEventListener('click', () => loadLevel(Number(b.dataset.sfLvl), false));
  });
  rootEl.querySelectorAll('[data-dim]').forEach((b) => {
    b.addEventListener('click', () => setDim(b.dataset.dim));
  });
  rootEl.querySelector('#btn-sf-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-sf-next')?.addEventListener('click', () => {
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
    else if (e.key === '1') setDim('grotesk');
    else if (e.key === '2') setDim('antikva');
    else if (e.key === '3') setDim('didot');
    else if (e.key === 'q' || e.key === 'Q') cycleDim(-1);
    else if (e.key === 'e' || e.key === 'E') cycleDim(1);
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
