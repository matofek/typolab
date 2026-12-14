/**
 * MODUL 05: GLYPH // ROLL 3.0
 * Vektorovo ostrá fullscreen fyzikálna typografická hra.
 *
 * Novinky v3.0:
 * - 13-úrovňová knižnica variácií (3 kapitoly: Znak → Slovo → Sadzba). Každá nová kampaň
 *   namieša čerstvú 5-kolovú zostavu písiem, znakov, anatomických názvov a diagnostických tagov.
 * - 100 % autentické variabilné písma:
 *     * Bold [SPACE] = reálna os wght (napr. 450 → 900) — ostré pätky ostávajú ako britva!
 *     * Extended [E] = reálna os wdth (100 % → 125–148 %) na variabilných fontoch (Roboto Flex, Archivo) — bez deformácie!
 * - Gulička ako otočné koliesko (knob) s červenou bodkou pri obvode a reálnou fyzikou odvaľovania.
 * - Znížený, pokojný architektonický kontrast (#2D2C2A / #B8B3A8) a plynulejšia rotácia proti kinetóze.
 */

const MASK_N = 400;
const HALF_N = MASK_N / 2;
const BALL_R = 5.8;

const CHALLENGE_POOL = {
  // POOL A1: KAPITOLA 1 — OBJAVOVANIE ANATÓMIE
  ch1_discover: [
    {
      id: 'ch1-s-robotoflex',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Otvorené oblúky a chrbát',
      fontName: 'Roboto Flex (Variable)',
      category: 'Variabilný neogrotesk (wght + wdth)',
      mode: 'single',
      anatomyBlind: false,
      abilities: { extended: true, bold: true, kerning: false, leading: false },
      hazardCount: 0,
      zoom: 3.65,
      brief: 'Skúmaj fragment písma otáčaním [← →]. Toto variabilné písmo má pravú os šírky — podrž [E] Extended, aby si zachytil okrový bonus mimo obrys.',
      slots: [
        {
          char: 'S', fontSize: 300, fontFamily: '"Roboto Flex", sans-serif',
          baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 148,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: 0.0, ry: 0.86 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'CHRBÁT (SPINE)', rx: 0.0, ry: 0.50 },
        { id: 'a2', slot: 0, label: 'HORNÉ ZAKONČENIE', rx: 0.55, ry: 0.16 },
        { id: 'a3', slot: 0, label: 'DOLNÉ ZAKONČENIE', rx: -0.56, ry: 0.84 }
      ],
      tags: [
        { id: 'sans', label: 'Bezpätkové (Grotesk)', correct: true },
        { id: 'mono', label: 'Monolineárny ťah', correct: true },
        { id: 'varw', label: 'Variabilná šírka (wdth)', correct: true },
        { id: 'hairserif', label: 'Vlasové pätky', correct: false },
        { id: 'dyn', label: 'Extrémny kontrast', correct: false },
        { id: 'oblique', label: 'Kaligrafická šikmá os', correct: false }
      ]
    },
    {
      id: 'ch1-a-archivo',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Klenba, oko a ostroha',
      fontName: 'Archivo (Variable)',
      category: 'Americký grotesk (wght + wdth)',
      mode: 'single',
      anatomyBlind: false,
      abilities: { extended: true, bold: true, kerning: false, leading: false },
      hazardCount: 1,
      zoom: 3.70,
      brief: 'Dvojposchodová minuskula v grotesku. Podrž [E] pre optické rozšírenie na os wdth 125 % a získaj okrový bonus mimo normálnej šírky.',
      slots: [
        {
          char: 'a', fontSize: 325, fontFamily: '"Archivo", sans-serif',
          baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 125,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.35, ry: 0.78 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'KLENBA / RAMENO (ARCH)', rx: 0.05, ry: 0.14 },
        { id: 'a2', slot: 0, label: 'BRUŠKO (BOWL)', rx: -0.58, ry: 0.72 },
        { id: 'a3', slot: 0, label: 'OSTROHA (SPUR)', rx: 0.65, ry: 0.90 }
      ],
      tags: [
        { id: 'sans', label: 'Bezpätkové (Grotesk)', correct: true },
        { id: 'doublea', label: 'Dvojposchodová minuskula', correct: true },
        { id: 'mono', label: 'Takmer rovnomerný ťah', correct: true },
        { id: 'hairserif', label: 'Klasicistické vlasové pätky', correct: false },
        { id: 'dyn', label: 'Vysoký dynamický kontrast', correct: false },
        { id: 'geom', label: 'Jednoposchodová geometria', correct: false }
      ]
    },
    {
      id: 'ch1-g-garamond',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Dvojposchodové „g“ a uško',
      fontName: 'EB Garamond (Variable)',
      category: 'Renesančná antikva (wght)',
      mode: 'single',
      anatomyBlind: false,
      abilities: { extended: false, bold: true, kerning: false, leading: false },
      hazardCount: 1,
      zoom: 3.75,
      brief: 'Klasická antikva bez osi Extended — namiesto toho využi pravý variabilný [SPACE] Bold (wght 450→800), ktorý zosilní krk a otvorí cestu k okrovým bonusom.',
      slots: [
        {
          char: 'g', fontSize: 300, fontFamily: '"EB Garamond", Georgia, serif',
          baseWght: 450, boldWght: 800, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: 0.0, ry: 0.88 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'SLUČKA (LOOP)', rx: -0.35, ry: 0.86 },
        { id: 'a2', slot: 0, label: 'HORNÉ OKO (BOWL)', rx: -0.35, ry: 0.34 },
        { id: 'a3', slot: 0, label: 'UŠKO (EAR)', rx: 0.62, ry: 0.14 }
      ],
      tags: [
        { id: 'ren', label: 'Renesančná antikva', correct: true },
        { id: 'med', label: 'Stredný kaligrafický kontrast', correct: true },
        { id: 'double', label: 'Dvojposchodová kresba', correct: true },
        { id: 'sans', label: 'Bezpätkové (Grotesk)', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false },
        { id: 'slab', label: 'Egyptienkové pätky', correct: false }
      ]
    }
  ],

  // POOL A2: KAPITOLA 1 — HĽADANIE ANATÓMIE NASLEPO
  ch1_blind: [
    {
      id: 'ch1-R-bodoni',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Vlasové pätky a kontrast Didone',
      fontName: 'Bodoni Moda (Variable)',
      category: 'Klasicistická antikva (wght 450→900)',
      mode: 'single',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.75,
      brief: 'Skutočný variabilný Bodoni: podrž [SPACE] pre plynulý prechod wght 450→900 — pätky ostanú ostré ako britva! Nájdi anatomické časti naslepo.',
      slots: [
        {
          char: 'R', fontSize: 300, fontFamily: '"Bodoni Moda", serif',
          baseWght: 450, boldWght: 900, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.45, ry: 0.72 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'VLASOVÁ PÄTKA (SERIF)', rx: -0.62, ry: 0.94 },
        { id: 'a2', slot: 0, label: 'BRUŠKO (BOWL)', rx: 0.42, ry: 0.28 },
        { id: 'a3', slot: 0, label: 'NOHA / CHVOST (LEG)', rx: 0.65, ry: 0.90 }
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
    {
      id: 'ch1-Q-playfair',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Kruhový ťah a chvost verzálky',
      fontName: 'Playfair Display (Variable)',
      category: 'Moderná titulková antikva (wght)',
      mode: 'single',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.70,
      brief: 'Tenký vrchol a spodok oválu vyžaduje [SPACE] Variable Bold (wght 450→900). Nájdi chvost a zvislé drieky tieňovania naslepo.',
      slots: [
        {
          char: 'Q', fontSize: 275, fontFamily: '"Playfair Display", serif',
          baseWght: 450, boldWght: 900, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.78, ry: 0.45 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'ĽAVÝ OBLÚK (BOWL)', rx: -0.82, ry: 0.40 },
        { id: 'a2', slot: 0, label: 'PRAVÝ OBLÚK (BOWL)', rx: 0.82, ry: 0.40 },
        { id: 'a3', slot: 0, label: 'CHVOST (TAIL)', rx: 0.58, ry: 0.92 }
      ],
      tags: [
        { id: 'trans', label: 'Titulková antikva', correct: true },
        { id: 'dyn', label: 'Vysoký kontrast ťahov', correct: true },
        { id: 'vert', label: 'Zvislá os tieňovania', correct: true },
        { id: 'mono', label: 'Monolineárny ťah', correct: false },
        { id: 'sans', label: 'Bezpätkové písmo', correct: false },
        { id: 'slab', label: 'Hranaté blokové pätky', correct: false }
      ]
    },
    {
      id: 'ch1-k-fraunces',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Horný doťah, rameno a noha',
      fontName: 'Fraunces (Variable)',
      category: 'Organická antikva (wght 450→900)',
      mode: 'single',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.75,
      brief: 'Expresívna organická antikva s guľôčkovými a mäkkými zakončeniami. Preskúmaj horný doťah, diagonálne rameno a nohu.',
      slots: [
        {
          char: 'k', fontSize: 300, fontFamily: '"Fraunces", Georgia, serif',
          baseWght: 450, boldWght: 900, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.50, ry: 0.65 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'HORNÝ DOŤAH (ASCENDER)', rx: -0.55, ry: 0.12 },
        { id: 'a2', slot: 0, label: 'RAMENO (ARM)', rx: 0.52, ry: 0.42 },
        { id: 'a3', slot: 0, label: 'NOHA (LEG)', rx: 0.65, ry: 0.90 }
      ],
      tags: [
        { id: 'org', label: 'Organická / mäkká antikva', correct: true },
        { id: 'bracket', label: 'Pätky s plynulým nábehom', correct: true },
        { id: 'med', label: 'Stredný až vyšší kontrast', correct: true },
        { id: 'hairserif', label: 'Vlasové pätky bez nábehu', correct: false },
        { id: 'sans', label: 'Bezpätkový grotesk', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false }
      ]
    },
    {
      id: 'ch1-amp-cormorant',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Kríženie slučiek ampersandu',
      fontName: 'Cormorant Garamond (Variable)',
      category: 'Display renesančná antikva (wght)',
      mode: 'single',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.70,
      brief: 'Kaligrafický ampersand (ligatúra „Et“). Pomocou [SPACE] Variable Bold prejdi cez jemné kríženie ťahov do oboch slučiek.',
      slots: [
        {
          char: '&', fontSize: 295, fontFamily: '"Cormorant Garamond", Georgia, serif',
          baseWght: 500, boldWght: 700, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.35, ry: 0.78 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'HORNÁ SLUČKA (UPPER BOWL)', rx: -0.15, ry: 0.16 },
        { id: 'a2', slot: 0, label: 'KRÍŽENIE ŤAHOV (JUNCTION)', rx: 0.05, ry: 0.56 },
        { id: 'a3', slot: 0, label: 'KONCOVÝ CHVOST (TERMINAL)', rx: 0.68, ry: 0.62 }
      ],
      tags: [
        { id: 'lig', label: 'Ligatúra „Et“ (Ampersand)', correct: true },
        { id: 'dyn', label: 'Výrazný display kontrast', correct: true },
        { id: 'oblique', label: 'Kaligrafický šikmý ráz', correct: true },
        { id: 'sans', label: 'Geometrický grotesk', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false },
        { id: 'slab', label: 'Egyptienka (Slab Serif)', correct: false }
      ]
    }
  ],

  // POOL B: KAPITOLA 2 — SLOVO & KERNING (Alt + ←/→ s 10s odpočtom)
  ch2_kerning: [
    {
      id: 'ch2-AV-playfair',
      chapter: 'KAPITOLA 02 · SLOVO',
      title: 'Kerningový most: šikmý pár AV',
      fontName: 'Playfair Display (Variable)',
      category: 'Optický kerning šikmých verzálok',
      mode: 'word',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: true, leading: false },
      hazardCount: 2,
      zoom: 3.10,
      kernMin: -180,
      kernMax: 40,
      kernScalePx: 0.50,
      brief: 'Stiahni KERNING do mínusu cez [Alt + ←] (alebo Q / −20), kým sa ramená A a V nespoja! Máš 10 s prejsť do druhého písmena skôr, než odskočia späť.',
      slots: [
        { char: 'A', fontSize: 275, fontFamily: '"Playfair Display", serif', baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: -112, baseY: 0 },
        { char: 'V', fontSize: 275, fontFamily: '"Playfair Display", serif', baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: 112, baseY: 0 }
      ],
      spawnAnchor: { slot: 0, rx: -0.42, ry: 0.88 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'VRCHOL „A“ (APEX)', rx: 0.0, ry: 0.12 },
        { id: 'a2', slot: 1, label: 'SPODNÝ HROT „V“ (VERTEX)', rx: 0.0, ry: 0.88 },
        { id: 'a3', slot: 1, label: 'PRAVÉ RAMENO „V“', rx: 0.50, ry: 0.16 }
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
    {
      id: 'ch2-To-garamond',
      chapter: 'KAPITOLA 02 · SLOVO',
      title: 'Previslý kerning pod ramenom: To',
      fontName: 'EB Garamond (Variable)',
      category: 'Kerning verzálky a minuskuly',
      mode: 'word',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: true, leading: false },
      hazardCount: 2,
      zoom: 3.15,
      kernMin: -180,
      kernMax: 40,
      kernScalePx: 0.50,
      brief: 'Pod pravým ramenom verzálky T vzniká optická diera. Zasuň minuskulu pod rameno cez [Alt + ←] (Q / −20) a využi 10 s okno na prechod!',
      slots: [
        { char: 'T', fontSize: 280, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: -95, baseY: 0 },
        { char: 'o', fontSize: 280, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: 95, baseY: 36 }
      ],
      spawnAnchor: { slot: 0, rx: 0.0, ry: 0.86 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'HORNÉ RAMENO „T“ (ARM)', rx: -0.60, ry: 0.14 },
        { id: 'a2', slot: 1, label: 'ĽAVÝ OBLÚK „o“', rx: -0.78, ry: 0.50 },
        { id: 'a3', slot: 1, label: 'PRAVÝ OBLÚK „o“', rx: 0.78, ry: 0.50 }
      ],
      tags: [
        { id: 'overhang', label: 'Previslý kerning (To)', correct: true },
        { id: 'ren', label: 'Renesančná antikva', correct: true },
        { id: 'oblique', label: 'Šikmá os tieňovania na „o“', correct: true },
        { id: 'sans', label: 'Bezpätkový grotesk', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false },
        { id: 'hairserif', label: 'Vlasové pätky bez nábehu', correct: false }
      ]
    },
    {
      id: 'ch2-WA-robotoflex',
      chapter: 'KAPITOLA 02 · SLOVO',
      title: 'Široký pár a variabilná šírka: WA',
      fontName: 'Roboto Flex (Variable)',
      category: 'Kerning + variabilný wdth grotesk',
      mode: 'word',
      anatomyBlind: true,
      abilities: { extended: true, bold: true, kerning: true, leading: false },
      hazardCount: 2,
      zoom: 2.95,
      kernMin: -180,
      kernMax: 40,
      kernScalePx: 0.52,
      brief: 'Kombinuj záporný KERNING [Alt + ←] a pravé [E] Extended (os wdth), aby si premostil šikmú medzeru medzi W a A!',
      slots: [
        { char: 'W', fontSize: 255, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 132, baseX: -128, baseY: 0 },
        { char: 'A', fontSize: 255, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 132, baseX: 128, baseY: 0 }
      ],
      spawnAnchor: { slot: 0, rx: -0.58, ry: 0.25 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'STREDNÝ VRCHOL „W“', rx: 0.0, ry: 0.24 },
        { id: 'a2', slot: 1, label: 'PRIEČKA „A“ (CROSSBAR)', rx: 0.0, ry: 0.66 },
        { id: 'a3', slot: 1, label: 'PRAVÁ NOHA „A“', rx: 0.58, ry: 0.88 }
      ],
      tags: [
        { id: 'kernpair', label: 'Šikmý kerningový pár (WA)', correct: true },
        { id: 'sans', label: 'Bezpätkový neogrotesk', correct: true },
        { id: 'mono', label: 'Monolineárny ťah', correct: true },
        { id: 'dyn', label: 'Extrémny kontrast ťahov', correct: false },
        { id: 'hairserif', label: 'Vlasové pätky', correct: false },
        { id: 'ren', label: 'Renesančná antikva', correct: false }
      ]
    }
  ],

  // POOL C: KAPITOLA 3 — SADZBA & PREKLAD / LEADING (Alt + ↑/↓ s 10s odpočtom)
  ch3_leading: [
    {
      id: 'ch3-pH-playfair',
      chapter: 'KAPITOLA 03 · SADZBA',
      title: 'Kolízia riadkov · Preklad (p / H)',
      fontName: 'Playfair Display (Variable)',
      category: 'Dvojriadková sadzba · Leading',
      mode: 'block',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: false, leading: true },
      hazardCount: 2,
      zoom: 3.00,
      leadMin: -150,
      leadMax: 40,
      leadScalePx: 0.58,
      brief: 'Dva riadky nad sebou. Zníž PREKLAD RIADKOV cez [Alt + ↑] (Q / −20), kým dolný doťah „p“ nenarazí na spodný riadok „H“! Máš 10 s prejsť dole.',
      slots: [
        { char: 'p', fontSize: 235, fontFamily: '"Playfair Display", serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: 0, baseY: -124 },
        { char: 'H', fontSize: 235, fontFamily: '"Playfair Display", serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: 0, baseY: 124 }
      ],
      spawnAnchor: { slot: 0, rx: 0.35, ry: 0.36 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'DOLNÝ DOŤAH (DESCENDER)', rx: -0.45, ry: 0.90 },
        { id: 'a2', slot: 1, label: 'PRIEČKA „H“ (CROSSBAR)', rx: 0.0, ry: 0.52 },
        { id: 'a3', slot: 1, label: 'PRAVÁ DOLNÁ PÄTKA', rx: 0.62, ry: 0.92 }
      ],
      tags: [
        { id: 'leading', label: 'Kolízia doťahov pri nízkom preklade', correct: true },
        { id: 'trans', label: 'Titulková antikva', correct: true },
        { id: 'dyn', label: 'Vysoký kontrast ťahov', correct: true },
        { id: 'sans', label: 'Bezpätkové písmo', correct: false },
        { id: 'kernpair', label: 'Horizontálny kerning', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false }
      ]
    },
    {
      id: 'ch3-gd-garamond',
      chapter: 'KAPITOLA 03 · SADZBA',
      title: 'Slučka a horný doťah · Preklad (g / d)',
      fontName: 'EB Garamond (Variable)',
      category: 'Knižná sadzba · Tesné riadkovanie',
      mode: 'block',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, kerning: false, leading: true },
      hazardCount: 2,
      zoom: 3.05,
      leadMin: -150,
      leadMax: 40,
      leadScalePx: 0.58,
      brief: 'V knižnej sadzbe s príliš tesným riadkovaním narážajú dolné doťahy do horných. Stiahni PREKLAD cez [Alt + ↑] (Q / −20) a prejdi zo slučky „g“ do doťahu „d“.',
      slots: [
        { char: 'g', fontSize: 235, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: -12, baseY: -122 },
        { char: 'd', fontSize: 235, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: -12, baseY: 122 }
      ],
      spawnAnchor: { slot: 0, rx: -0.25, ry: 0.34 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'DOLNÁ SLUČKA „g“ (LOOP)', rx: 0.0, ry: 0.88 },
        { id: 'a2', slot: 1, label: 'HORNÝ DOŤAH „d“ (ASCENDER)', rx: 0.45, ry: 0.14 },
        { id: 'a3', slot: 1, label: 'BRUŠKO „d“ (BOWL)', rx: -0.55, ry: 0.72 }
      ],
      tags: [
        { id: 'leading', label: 'Kolízia doťahov (Descender ↔ Ascender)', correct: true },
        { id: 'ren', label: 'Renesančná antikva', correct: true },
        { id: 'med', label: 'Stredný kaligrafický kontrast', correct: true },
        { id: 'sans', label: 'Bezpätkový grotesk', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false },
        { id: 'kernpair', label: 'Horizontálny kerningový pár', correct: false }
      ]
    },
    {
      id: 'ch3-yb-robotoflex',
      chapter: 'KAPITOLA 03 · SADZBA',
      title: 'Bezpätková sadzba · Preklad (y / b)',
      fontName: 'Roboto Flex (Variable)',
      category: 'Dvojriadkový grotesk · Leading + wdth',
      mode: 'block',
      anatomyBlind: true,
      abilities: { extended: true, bold: true, kerning: false, leading: true },
      hazardCount: 2,
      zoom: 2.95,
      leadMin: -150,
      leadMax: 40,
      leadScalePx: 0.58,
      brief: 'Stiahni PREKLAD RIADKOV cez [Alt + ↑] (Q / −20) a spoj chvost „y“ s horným doťahom „b“. Nezabudni ani na okrový bonus cez pravé [E] Extended!',
      slots: [
        { char: 'y', fontSize: 235, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 138, baseX: 0, baseY: -120 },
        { char: 'b', fontSize: 235, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 138, baseX: 0, baseY: 120 }
      ],
      spawnAnchor: { slot: 0, rx: -0.45, ry: 0.25 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'CHVOST „y“ (DESCENDER)', rx: -0.25, ry: 0.88 },
        { id: 'a2', slot: 1, label: 'HORNÝ DOŤAH „b“ (ASCENDER)', rx: -0.52, ry: 0.14 },
        { id: 'a3', slot: 1, label: 'BRUŠKO „b“ (BOWL)', rx: 0.58, ry: 0.70 }
      ],
      tags: [
        { id: 'leading', label: 'Tesný preklad riadkov (Leading)', correct: true },
        { id: 'sans', label: 'Bezpätkový neogrotesk', correct: true },
        { id: 'mono', label: 'Monolineárny ťah', correct: true },
        { id: 'hairserif', label: 'Vlasové pätky', correct: false },
        { id: 'dyn', label: 'Extrémny kontrast ťahov', correct: false },
        { id: 'ren', label: 'Renesančná antikva', correct: false }
      ]
    }
  ]
};

// Palety (Jemný anti-kinetózny kontrast vs Stredný kontrast)
const PALETTES = {
  calm: {
    name: 'JEMNÝ',
    bg: '#2D2C2A',
    glyph: '#B8B3A8',
    wheelBody: '#2A2927',
    wheelRim: '#585650',
    wheelHub: '#B8B3A8',
    accentRed: '#C83B2B',
    accentOchre: '#C99636',
    guideCap: 'rgba(216, 212, 202, 0.14)',
    guideBase: 'rgba(216, 212, 202, 0.24)',
    guideX: 'rgba(200, 59, 43, 0.42)',
    axisCenter: 'rgba(216, 212, 202, 0.06)'
  },
  medium: {
    name: 'STREDNÝ',
    bg: '#201F1E',
    glyph: '#DAD6CC',
    wheelBody: '#1F1E1D',
    wheelRim: '#5A5852',
    wheelHub: '#DAD6CC',
    accentRed: '#D13223',
    accentOchre: '#D99B26',
    guideCap: 'rgba(243, 241, 236, 0.16)',
    guideBase: 'rgba(243, 241, 236, 0.30)',
    guideX: 'rgba(209, 50, 35, 0.48)',
    axisCenter: 'rgba(243, 241, 236, 0.07)'
  }
};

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
  campaign: [],
  levelIdx: 0,
  phase: 'loading',
  paletteKey: 'calm',
  isPseudoFs: false,
  diagCollapsed: false,
  theta: 0,
  omega: 0,
  zoomCur: 3.65,
  zoomTarget: 3.65,
  extAmount: 0.0,
  boldAmount: 0.0,
  boldEnergy: 100,

  kernEm: 0,
  kernTimer: 0,
  leadEm: 0,
  leadTimer: 0,

  slots: [],
  ball: { x: 0, y: 0, vx: 0, vy: 0, ownerIdx: 0, invuln: 0, safeX: 0, safeY: 0, spinAngle: 0, spinOmega: 0 },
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

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRandomCampaign() {
  const disc = shuffle(CHALLENGE_POOL.ch1_discover);
  const blind = shuffle(CHALLENGE_POOL.ch1_blind);
  const kern = shuffle(CHALLENGE_POOL.ch2_kerning);
  const lead = shuffle(CHALLENGE_POOL.ch3_leading);

  const picked = [
    disc[0],
    blind[0],
    blind[1],
    kern[0],
    lead[0]
  ];

  return picked.map((lvl, idx) => ({
    ...lvl,
    roundNum: idx + 1,
    tags: shuffle(lvl.tags)
  }));
}

function getLevel() {
  return state.campaign[state.levelIdx] || state.campaign[0];
}

function formatStretchKeyword(pct) {
  if (pct >= 140) return 'extra-expanded';
  if (pct >= 120) return 'expanded';
  if (pct >= 108) return 'semi-expanded';
  return 'normal';
}

function applyVariableFont(ctx, slot, wght, wdthPct, usePercentStretch = true) {
  const w = Math.round(wght);
  const pct = Math.round(wdthPct);
  if (slot.extWdth > 100 && pct > 100) {
    if (usePercentStretch) {
      ctx.font = `${w} ${pct}% ${slot.fontSize}px ${slot.fontFamily}`;
      if ('fontStretch' in ctx) ctx.fontStretch = `${pct}%`;
    } else {
      const kw = formatStretchKeyword(pct);
      ctx.font = `${kw} ${w} ${slot.fontSize}px ${slot.fontFamily}`;
      if ('fontStretch' in ctx) ctx.fontStretch = kw;
    }
  } else {
    ctx.font = `${w} ${slot.fontSize}px ${slot.fontFamily}`;
    if ('fontStretch' in ctx) ctx.fontStretch = 'normal';
  }
}

async function ensureLevelFontsLoaded(lvl) {
  if (!document.fonts || typeof document.fonts.load !== 'function') return;
  const tasks = [];
  lvl.slots.forEach((s) => {
    const sample = `${s.char}Hxpg`;
    tasks.push(document.fonts.load(`${s.baseWght} ${s.fontSize}px ${s.fontFamily}`, sample).catch(() => {}));
    tasks.push(document.fonts.load(`${s.boldWght} ${s.fontSize}px ${s.fontFamily}`, sample).catch(() => {}));
    if (s.extWdth > 100) {
      tasks.push(document.fonts.load(`${s.baseWght} ${s.extWdth}% ${s.fontSize}px ${s.fontFamily}`, sample).catch(() => {}));
      tasks.push(document.fonts.load(`expanded ${s.baseWght} ${s.fontSize}px ${s.fontFamily}`, sample).catch(() => {}));
    }
  });
  tasks.push(document.fonts.load('600 12px "IBM Plex Mono"', '0123456789').catch(() => {}));
  await Promise.all(tasks);
  await document.fonts.ready;
}

function detectWidthAxisSupport(slot) {
  if (slot.extWdth <= 100) return { supported: false, usePercent: true };
  const c = document.createElement('canvas');
  c.width = 400;
  c.height = 100;
  const ctx = c.getContext('2d');

  applyVariableFont(ctx, slot, slot.baseWght, 100, true);
  const wBase = ctx.measureText(slot.char).width;

  applyVariableFont(ctx, slot, slot.baseWght, slot.extWdth, true);
  const wPct = ctx.measureText(slot.char).width;
  if (wPct > wBase * 1.07) return { supported: true, usePercent: true };

  applyVariableFont(ctx, slot, slot.baseWght, slot.extWdth, false);
  const wKw = ctx.measureText(slot.char).width;
  if (wKw > wBase * 1.07) return { supported: true, usePercent: false };

  return { supported: false, usePercent: true };
}

function computeUnsignedChamfer(bin, N, targetVal) {
  const INF = 1e6;
  const d = new Float32Array(N * N);
  for (let i = 0; i < N * N; i += 1) d[i] = bin[i] === targetVal ? INF : 0;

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
  const wdthInfo = detectWidthAxisSupport(slotDef);

  const probe = document.createElement('canvas');
  probe.width = 64;
  probe.height = 64;
  const pCtx = probe.getContext('2d');
  applyVariableFont(pCtx, slotDef, slotDef.baseWght, 100, wdthInfo.usePercent);
  const mChar = pCtx.measureText(slotDef.char);
  const mCap = pCtx.measureText('H');
  const mX = pCtx.measureText('x');
  const mDesc = pCtx.measureText('pg');
  const asc = mChar.actualBoundingBoxAscent || slotDef.fontSize * 0.72;
  const desc = mChar.actualBoundingBoxDescent || slotDef.fontSize * 0.12;
  const baselineOffset = (asc - desc) / 2;

  const bakeVariant = (wght, wdthPct) => {
    const c = document.createElement('canvas');
    c.width = MASK_N;
    c.height = MASK_N;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, MASK_N, MASK_N);

    applyVariableFont(ctx, slotDef, wght, wdthPct, wdthInfo.usePercent);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#FFF';
    ctx.fillText(slotDef.char, HALF_N, HALF_N + baselineOffset);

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
      bbox: {
        minX: minX - HALF_N,
        maxX: maxX - HALF_N,
        minY: minY - HALF_N,
        maxY: maxY - HALF_N
      }
    };
  };

  const vReg = bakeVariant(slotDef.baseWght, 100);
  const vBold = bakeVariant(slotDef.boldWght, 100);
  const vExt = wdthInfo.supported ? bakeVariant(slotDef.baseWght, slotDef.extWdth) : null;
  const vBoldExt = wdthInfo.supported ? bakeVariant(slotDef.boldWght, slotDef.extWdth) : null;

  return {
    ...slotDef,
    wdthSupported: wdthInfo.supported,
    usePercentStretch: wdthInfo.usePercent,
    sdfReg: vReg.sdf,
    sdfBold: vBold.sdf,
    sdfExt: vExt ? vExt.sdf : vReg.sdf,
    sdfBoldExt: vBoldExt ? vBoldExt.sdf : vBold.sdf,
    bbox: vReg.bbox,
    bboxExt: vExt ? vExt.bbox : vReg.bbox,
    bboxBold: vBold.bbox,
    baselineOffset,
    metrics: {
      baselineY: baselineOffset,
      capY: baselineOffset - (mCap.actualBoundingBoxAscent || slotDef.fontSize * 0.72),
      xY: baselineOffset - (mX.actualBoundingBoxAscent || slotDef.fontSize * 0.50),
      descY: baselineOffset + (mDesc.actualBoundingBoxDescent || slotDef.fontSize * 0.22)
    },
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
      if (d >= BALL_R + 2.0) {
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

function findVariableBonusOrbs(slot, avoidPoints) {
  const useExtMode = slot.wdthSupported;
  const targetSDF = useExtMode ? slot.sdfExt : slot.sdfBold;
  const targetBBox = useExtMode ? slot.bboxExt : slot.bboxBold;
  const minOutsideReg = useExtMode ? -12.0 : -4.5;

  const candidates = [];
  for (let y = Math.floor(targetBBox.minY) + 10; y <= Math.ceil(targetBBox.maxY) - 10; y += 4) {
    for (let x = Math.floor(targetBBox.minX) + 6; x <= Math.ceil(targetBBox.maxX) - 6; x += 4) {
      const dReg = sampleSDFGrid(slot.sdfReg, x, y);
      if (dReg > minOutsideReg) continue;
      if (useExtMode) {
        const dBold = sampleSDFGrid(slot.sdfBold, x, y);
        if (dBold > -5.0) continue;
      }
      const dTarget = sampleSDFGrid(targetSDF, x, y);
      if (dTarget >= BALL_R + 1.2) {
        const tooClose = avoidPoints.some((p) => Math.hypot(p.lx - x, p.ly - y) < 48);
        if (!tooClose) {
          candidates.push({ lx: x, ly: y, score: -dReg * 1.5 + dTarget });
        }
      }
    }
  }

  if (candidates.length === 0) return [];
  candidates.sort((a, b) => b.score - a.score);
  const picked = [candidates[0]];
  for (let i = 1; i < candidates.length && picked.length < 2; i += 1) {
    if (Math.hypot(candidates[i].lx - picked[0].lx, candidates[i].ly - picked[0].ly) > 95) {
      picked.push(candidates[i]);
    }
  }
  return picked.map((p, i) => ({
    id: `och-${i}`,
    slotIdx: 0,
    lx: p.lx,
    ly: p.ly,
    requires: useExtMode ? 'extended' : 'bold',
    taken: false
  }));
}

function findHazardsInSlot(slot, count, avoidPoints, useBold) {
  if (count <= 0) return [];
  const sdf = useBold ? slot.sdfBold : slot.sdfReg;
  const { minX, maxX, minY, maxY } = slot.bbox;
  const cands = [];
  for (let y = Math.floor(minY) + 14; y <= Math.ceil(maxY) - 14; y += 7) {
    for (let x = Math.floor(minX) + 14; x <= Math.ceil(maxX) - 14; x += 7) {
      const d = sampleSDFGrid(sdf, x, y);
      if (d >= BALL_R + 5.0) {
        const safeDist = avoidPoints.every((p) => Math.hypot(p.lx - x, p.ly - y) > 56);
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

function showToast(text, duration = 2.4) {
  state.toast = text;
  state.toastTimer = duration;
}

function startNewCampaign() {
  state.campaign = buildRandomCampaign();
  loadLevel(0, true);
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

  await ensureLevelFontsLoaded(lvl);
  if (myToken !== loadToken || !rootEl) return;

  state.phase = 'playing';
  state.theta = 0;
  state.omega = 0;
  state.zoomCur = lvl.zoom;
  state.zoomTarget = lvl.zoom;
  state.extAmount = 0.0;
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
    safeY: by,
    spinAngle: 0,
    spinOmega: 0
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

  const primarySlot = state.slots[0];
  const avoid0 = [sp, ...state.redOrbs.filter((r) => r.slotIdx === 0)];
  state.ochreOrbs = findVariableBonusOrbs(primarySlot, avoid0);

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

  const lerpRate = Math.min(1, dt * 8.5);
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

function sampleWorldSDF(wx, wy, bAmt = state.boldAmount, eAmt = state.extAmount) {
  let bestD = -1e6;
  let bestIdx = state.ball.ownerIdx;

  for (let i = 0; i < state.slots.length; i += 1) {
    const sl = state.slots[i];
    const lx = wx - sl.curX;
    const ly = wy - sl.curY;
    const d00 = sampleSDFGrid(sl.sdfReg, lx, ly);
    const d10 = sampleSDFGrid(sl.sdfBold, lx, ly);

    let d;
    if (sl.wdthSupported && eAmt > 0.001) {
      const d01 = sampleSDFGrid(sl.sdfExt, lx, ly);
      const d11 = sampleSDFGrid(sl.sdfBoldExt, lx, ly);
      const top = d00 + (d10 - d00) * bAmt;
      const bot = d01 + (d11 - d01) * bAmt;
      d = top + (bot - top) * eAmt;
    } else {
      d = d00 + (d10 - d00) * bAmt;
    }

    if (d > bestD) {
      bestD = d;
      bestIdx = i;
    }
  }
  return { d: bestD, ownerIdx: bestIdx };
}

function stepPhysics(dt) {
  const lvl = getLevel();
  state.zoomCur += (state.zoomTarget - state.zoomCur) * Math.min(1, dt * 4.0);
  if (state.toastTimer > 0) state.toastTimer = Math.max(0, state.toastTimer - dt);

  if (state.phase !== 'playing' || state.slots.length === 0) return;

  state.elapsed += dt;
  updateSlotPositions(dt);

  const targetOmega = (keys.right ? 1.68 : 0) + (keys.left ? -1.68 : 0);
  state.omega += (targetOmega - state.omega) * Math.min(1, dt * 8.5);
  state.theta += state.omega * dt;

  const hasAnyWdth = state.slots.some((s) => s.wdthSupported);
  const wantExt = hasAnyWdth && lvl.abilities.extended && keys.extended;
  const targetExt = wantExt ? 1.0 : 0.0;
  const prevExt = state.extAmount;
  state.extAmount += (targetExt - state.extAmount) * Math.min(1, dt * 7.5);
  if (Math.abs(state.extAmount - prevExt) > 1e-5) {
    const owner = state.slots[state.ball.ownerIdx];
    if (owner && owner.wdthSupported) {
      const wPrev = 1 + ((owner.extWdth - 100) / 100) * prevExt;
      const wNext = 1 + ((owner.extWdth - 100) / 100) * state.extAmount;
      const ratio = wNext / wPrev;
      state.ball.x = owner.curX + (state.ball.x - owner.curX) * ratio;
      state.ball.safeX = owner.curX + (state.ball.safeX - owner.curX) * ratio;
    }
  }

  const wantBold = lvl.abilities.bold && keys.bold && state.boldEnergy > 2;
  if (wantBold) {
    state.boldAmount += (1 - state.boldAmount) * Math.min(1, dt * 9.0);
    state.boldEnergy = Math.max(0, state.boldEnergy - dt * 24);
  } else {
    const nextBold = state.boldAmount + (0 - state.boldAmount) * Math.min(1, dt * 8.0);
    const dAtNext = sampleWorldSDF(state.ball.x, state.ball.y, nextBold, state.extAmount).d;
    if (dAtNext >= BALL_R - 0.5 || nextBold >= state.boldAmount) {
      state.boldAmount = nextBold;
    } else {
      state.boldAmount = Math.max(nextBold, state.boldAmount - dt * 0.35);
    }
    state.boldEnergy = Math.min(100, state.boldEnergy + dt * 24);
  }

  const b = state.ball;
  if (b.invuln > 0) b.invuln = Math.max(0, b.invuln - dt);

  const G = 420;
  const gx = Math.sin(state.theta) * G;
  const gy = Math.cos(state.theta) * G;

  const substeps = 8;
  const h = dt / substeps;
  let touchedWall = false;

  for (let s = 0; s < substeps; s += 1) {
    b.vx += gx * h;
    b.vy += gy * h;

    const damp = Math.pow(0.985, h * 60);
    b.vx *= damp;
    b.vy *= damp;

    const spd = Math.hypot(b.vx, b.vy);
    if (spd > 235) {
      b.vx = (b.vx / spd) * 235;
      b.vy = (b.vy / spd) * 235;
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
          touchedWall = true;
          const tx = -ny;
          const ty = nx;
          const vt = b.vx * tx + b.vy * ty;
          const targetSpin = vt / BALL_R;
          b.spinOmega += (targetSpin - b.spinOmega) * 0.45;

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

  if (!touchedWall) {
    b.spinOmega *= Math.pow(0.985, dt * 60);
  }
  b.spinAngle += b.spinOmega * dt;

  // 1. Zber červených anatomických uzlov
  const unlockedBefore = canDiagnose();
  const takenBefore = state.redOrbs.filter((o) => o.taken).length;
  state.redOrbs.forEach((orb) => {
    if (orb.revealTimer > 0) orb.revealTimer = Math.max(0, orb.revealTimer - dt);
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
    const ox = sl.curX + orb.lx * wScale;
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

  // 2. Zber okrových bonusových guličiek
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    if (orb.requires === 'extended' && state.extAmount < 0.55) return;
    if (orb.requires === 'bold' && state.boldAmount < 0.55) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    if (Math.hypot(b.x - ox, b.y - oy) < BALL_R + 5.5) {
      orb.taken = true;
      state.score += 200;
      const modeName = orb.requires === 'extended' ? 'VARIABLE EXTENDED' : 'VARIABLE BOLD';
      showToast(`BONUS ${modeName} ZACHYTENÝ! (+200 b)`, 2.4);
      updateHudReadouts();
    }
  });

  // 3. Rizikové čierne guličky
  if (b.invuln <= 0) {
    const speed = Math.hypot(b.vx, b.vy);
    state.hazards.forEach((hz) => {
      const sl = state.slots[hz.slotIdx];
      const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
      const hx = sl.curX + hz.lx * wScale;
      const hy = sl.curY + hz.ly;
      const dist = Math.hypot(b.x - hx, b.y - hy);
      if (dist < BALL_R + 7.5 && speed > 95) {
        const nx = (b.x - hx) / (dist || 1);
        const ny = (b.y - hy) / (dist || 1);
        b.vx = nx * 155;
        b.vy = ny * 155;
        state.score = Math.max(0, state.score - 40);
        b.invuln = 1.4;
        showToast('RIZIKOVÝ NÁRAZ! SPOMAĽ V ZÁKRUTE (−40 b)', 2.0);
        updateHudReadouts();
      }
    });
  }
}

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
  const pal = PALETTES[state.paletteKey] || PALETTES.calm;

  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  if (state.phase === 'loading' || state.slots.length === 0) {
    ctx.fillStyle = 'rgba(216, 212, 202, 0.72)';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NAČÍTAVAM VARIABILNÉ PÍSMO A VEKTOROVÉ METRIKY…', W / 2, H / 2);
    ctx.restore();
    return;
  }

  const panelOpen = canDiagnose() && !state.diagCollapsed && state.phase === 'playing';
  const camX = panelOpen && W > 760 ? W * 0.40 : W * 0.50;
  const isRevealed = state.phase === 'won' || state.phase === 'all_won';
  const camY = H * (isRevealed ? 0.50 : 0.52);

  ctx.save();
  ctx.strokeStyle = pal.axisCenter;
  ctx.setLineDash([4, 6]);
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
    ctx.font = `500 ${Math.max(4, 9.5 / zoom)}px "IBM Plex Mono", monospace`;

    ctx.strokeStyle = pal.guideCap;
    ctx.setLineDash([4 / zoom, 4 / zoom]);
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.capY);
    ctx.lineTo(xRight, sl.curY + m.capY);
    ctx.stroke();

    ctx.strokeStyle = pal.guideX;
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.xY);
    ctx.lineTo(xRight, sl.curY + m.xY);
    ctx.stroke();
    ctx.fillStyle = pal.guideX;
    ctx.fillText('X-HEIGHT', -170, sl.curY + m.xY - 4 / zoom);

    ctx.setLineDash([]);
    ctx.strokeStyle = pal.guideBase;
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.baselineY);
    ctx.lineTo(xRight, sl.curY + m.baselineY);
    ctx.stroke();
    ctx.fillStyle = pal.guideBase;
    ctx.fillText('BASELINE', -170, sl.curY + m.baselineY + 11 / zoom);

    ctx.setLineDash([3 / zoom, 5 / zoom]);
    ctx.strokeStyle = pal.guideCap;
    ctx.beginPath();
    ctx.moveTo(xLeft, sl.curY + m.descY);
    ctx.lineTo(xRight, sl.curY + m.descY);
    ctx.stroke();
    ctx.restore();
  });

  // 2. Čistý vektorový render autentického variabilného fontu (pravé osi wght a wdth)
  state.slots.forEach((sl) => {
    const curWght = sl.baseWght + (sl.boldWght - sl.baseWght) * state.boldAmount;
    const curWdth = sl.wdthSupported ? 100 + (sl.extWdth - 100) * state.extAmount : 100;

    ctx.save();
    ctx.translate(sl.curX, sl.curY);
    applyVariableFont(ctx, sl, curWght, curWdth, sl.usePercentStretch);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pal.glyph;
    ctx.fillText(sl.char, 0, sl.baselineOffset);
    ctx.restore();
  });

  const now = performance.now() * 0.004;

  // 3. Okrové bonusové guličky
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    const pulse = 1 + Math.sin(now * 1.2) * 0.12;

    ctx.save();
    ctx.beginPath();
    ctx.arc(ox, oy, 7.0 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = pal.accentOchre;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ox, oy, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = pal.accentOchre;
    ctx.fill();
    ctx.restore();
  });

  // 4. Červené povinné anatomické uzly
  state.redOrbs.forEach((orb) => {
    const sl = state.slots[orb.slotIdx];
    const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
    const ox = sl.curX + orb.lx * wScale;
    const oy = sl.curY + orb.ly;

    if (!orb.taken) {
      const pulse = 1 + Math.sin(now * 1.5) * 0.10;
      ctx.save();
      ctx.beginPath();
      ctx.arc(ox, oy, 7.4 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = pal.accentRed;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ox, oy, 3.7, 0, Math.PI * 2);
      ctx.fillStyle = pal.accentRed;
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
      ctx.fillStyle = '#242321';
      ctx.fillRect(-tw / 2 - pad, -fs - pad * 2.2, tw + pad * 2, fs + pad * 1.4);
      ctx.strokeStyle = '#3B8A63';
      ctx.lineWidth = 1 / zoom;
      ctx.strokeRect(-tw / 2 - pad, -fs - pad * 2.2, tw + pad * 2, fs + pad * 1.4);
      ctx.fillStyle = '#DFDBD2';
      ctx.textAlign = 'center';
      ctx.fillText(orb.label, 0, -pad * 1.3);
      ctx.restore();
    }
  });

  // 5. Rizikové čierne guličky
  state.hazards.forEach((hz) => {
    const sl = state.slots[hz.slotIdx];
    const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
    const hx = sl.curX + hz.lx * wScale;
    const hy = sl.curY + hz.ly;

    ctx.save();
    ctx.beginPath();
    ctx.arc(hx, hy, 7.0, 0, Math.PI * 2);
    ctx.fillStyle = pal.bg;
    ctx.fill();
    ctx.strokeStyle = pal.accentRed;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2.4, 2]);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = pal.accentRed;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx - 2.5, hy - 2.5);
    ctx.lineTo(hx + 2.5, hy + 2.5);
    ctx.moveTo(hx + 2.5, hy - 2.5);
    ctx.lineTo(hx - 2.5, hy + 2.5);
    ctx.stroke();
    ctx.restore();
  });

  // 6. Otočné koliesko (knob) s červenou bodkou pri obvode
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.spinAngle);

  if (b.invuln > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, BALL_R + 2.6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(200, 59, 43, 0.60)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(0, 0, BALL_R, 0, Math.PI * 2);
  ctx.fillStyle = pal.wheelBody;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, BALL_R - 0.55, 0, Math.PI * 2);
  ctx.strokeStyle = state.extAmount > 0.25 ? pal.accentOchre : pal.wheelRim;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 1.1, 0, Math.PI * 2);
  ctx.fillStyle = pal.wheelHub;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(1.5, 0);
  ctx.lineTo(BALL_R - 2.4, 0);
  ctx.strokeStyle = 'rgba(184, 179, 168, 0.35)';
  ctx.lineWidth = 0.7;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(BALL_R * 0.58, 0, 1.75, 0, Math.PI * 2);
  ctx.fillStyle = pal.accentRed;
  ctx.fill();

  ctx.restore();

  ctx.restore(); // koniec transformácie kamery

  // 7. Smerový kompas
  if (state.phase === 'playing') {
    let nearest = null;
    let minDist = 1e9;
    state.redOrbs.forEach((orb) => {
      if (orb.taken) return;
      const sl = state.slots[orb.slotIdx];
      const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
      const wx = sl.curX + orb.lx * wScale;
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
        ctx.fillStyle = pal.accentRed;
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(-5, -4.5);
        ctx.lineTo(-5, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // 8. In-canvas HUD
  ctx.save();
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  const deg = ((Math.round((state.theta * 180) / Math.PI) % 360) + 360) % 360;
  const sl0 = state.slots[0];
  const liveWght = Math.round(sl0.baseWght + (sl0.boldWght - sl0.baseWght) * state.boldAmount);
  const liveWdth = sl0.wdthSupported ? Math.round(100 + (sl0.extWdth - 100) * state.extAmount) : null;

  ctx.fillStyle = 'rgba(216, 212, 202, 0.74)';
  const axisReadout = liveWdth ? `WGHT ${liveWght} · WDTH ${liveWdth}%` : `WGHT ${liveWght}`;
  ctx.fillText(`${lvl.chapter}  ·  ${axisReadout}  ·  ${String(deg).padStart(3, '0')}°`, 18, 26);

  const listStartY = 48;
  state.redOrbs.forEach((orb, idx) => {
    const y = listStartY + idx * 18;
    const showName = orb.taken || lvl.anatomyBlind;
    ctx.fillStyle = orb.taken ? '#6BC193' : 'rgba(216, 212, 202, 0.88)';
    const mark = orb.taken ? '✓' : '●';
    const txt = showName ? orb.label : `NEZNÁMY UZEL 0${idx + 1}`;
    ctx.fillText(`${mark} ${txt}`, 18, y);
  });

  const microY = listStartY + state.redOrbs.length * 18 + 18;
  if (lvl.abilities.kerning) {
    ctx.fillStyle = state.kernEm < 0 ? pal.accentRed : 'rgba(216, 212, 202, 0.82)';
    ctx.fillText(`KERNING: ${state.kernEm} / 1000 EM`, 18, microY);
    if (state.kernTimer > 0) {
      ctx.fillStyle = pal.accentRed;
      ctx.fillText(`NÁVRAT O: ${state.kernTimer.toFixed(1)} s`, 18, microY + 18);
      ctx.fillStyle = 'rgba(216, 212, 202, 0.16)';
      ctx.fillRect(18, microY + 25, 140, 6);
      ctx.fillStyle = pal.accentRed;
      ctx.fillRect(18, microY + 25, Math.round(140 * (state.kernTimer / 10)), 6);
    }
  }
  if (lvl.abilities.leading) {
    ctx.fillStyle = state.leadEm < 0 ? pal.accentRed : 'rgba(216, 212, 202, 0.82)';
    ctx.fillText(`PREKLAD (LEADING): ${state.leadEm > 0 ? '+' : ''}${state.leadEm}`, 18, microY);
    if (state.leadTimer > 0) {
      ctx.fillStyle = pal.accentRed;
      ctx.fillText(`NÁVRAT O: ${state.leadTimer.toFixed(1)} s`, 18, microY + 18);
      ctx.fillStyle = 'rgba(216, 212, 202, 0.16)';
      ctx.fillRect(18, microY + 25, 140, 6);
      ctx.fillStyle = pal.accentRed;
      ctx.fillRect(18, microY + 25, Math.round(140 * (state.leadTimer / 10)), 6);
    }
  }

  let barX = 18;
  if (lvl.abilities.bold) {
    ctx.fillStyle = 'rgba(216, 212, 202, 0.72)';
    ctx.fillText('BOLD WGHT [SPACE]', barX, H - 78);
    ctx.fillStyle = 'rgba(216, 212, 202, 0.16)';
    ctx.fillRect(barX, H - 70, 124, 6);
    ctx.fillStyle = state.boldAmount > 0.2 ? pal.accentRed : '#B8B3A8';
    ctx.fillRect(barX, H - 70, Math.round(1.24 * state.boldEnergy), 6);
    barX += 144;
  }
  if (sl0.wdthSupported && lvl.abilities.extended) {
    ctx.fillStyle = state.extAmount > 0.2 ? pal.accentOchre : 'rgba(216, 212, 202, 0.72)';
    ctx.fillText(`EXTENDED WDTH [E]: ${liveWdth}%`, barX, H - 68);
  }

  if (state.toastTimer > 0 && state.toast) {
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    const tw = ctx.measureText(state.toast).width;
    ctx.fillStyle = 'rgba(34, 33, 31, 0.94)';
    ctx.fillRect(camX - tw / 2 - 14, 14, tw + 28, 26);
    ctx.strokeStyle = pal.accentRed;
    ctx.lineWidth = 1;
    ctx.strokeRect(camX - tw / 2 - 14, 14, tw + 28, 26);
    ctx.fillStyle = '#DFDBD2';
    ctx.textAlign = 'center';
    ctx.fillText(state.toast, camX, 31);
    ctx.textAlign = 'left';
  }

  ctx.restore();
  ctx.restore();
}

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
    if (state.levelIdx + 1 >= state.campaign.length) {
      state.phase = 'all_won';
      if (context && context.store) {
        context.store.recordScore('glyphRoll', state.score, state.campaign.length);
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
          <span style="color: #6BC193;">${isAll ? 'KAMPAŇ DOKONČENÁ!' : '3 Z 3 SEDIA · ODHALENÉ'}</span>
        </div>
        <div class="gr-corner-title">${glyphStr} — ${lvl.fontName}</div>
        <div class="gr-corner-sub">${lvl.category}</div>
        <button type="button" class="btn btn-primary" style="width: 100%; margin-top: 12px;" id="btn-gr2-next">
          ${isAll ? 'Nová náhodná kampaň [Enter]' : 'Ďalšie kolo [Enter]'}
        </button>
      </aside>
    `;
    slot.querySelector('#btn-gr2-next')?.addEventListener('click', () => {
      if (isAll) startNewCampaign();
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
  const sl0 = state.slots[0];
  const showExtendedBtn = lvl.abilities.extended && (!sl0 || sl0.wdthSupported);

  const lvlTabs = state.campaign.map((l, i) => `
    <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-gr2-lvl="${i}">
      0${i + 1}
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

  const palName = PALETTES[state.paletteKey].name;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>05 / GLYPH // ROLL 3.0</h2>
        <p>${lvl.chapter} · 0${state.levelIdx + 1} / ${lvl.title}</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">● ČERVENÉ<strong id="gr2-red">0/3</strong></div>
          <div class="hud-item">● OKROVÉ<strong id="gr2-och">0/2</strong></div>
          <div class="hud-item">SKÓRE<strong id="gr2-score">${state.score}</strong></div>
        </div>
        <div class="segmented-bar" role="group" aria-label="Kolá kampane">${lvlTabs}</div>
        <button type="button" class="btn" id="btn-gr2-shuffle" title="Namieša úplne novú 5-kolovú kombináciu písiem a úloh">NOVÁ ZOSTAVA ↻</button>
        <button type="button" class="btn" id="btn-gr2-fs">FULLSCREEN [F]</button>
      </div>
    </div>

    <div class="gr-arena-wrap ${state.isPseudoFs ? 'is-pseudo-fs' : ''}" id="gr-arena-wrap" style="background-color: ${PALETTES[state.paletteKey].bg};">
      <canvas id="glyph-roll-canvas" class="gr-vector-canvas"></canvas>

      <div id="gr-side-slot"></div>

      <div class="gr-dock">
        <div class="gr-dock-left">
          <button type="button" class="btn" id="btn-gr2-rot-l">← DOĽAVA</button>
          <button type="button" class="btn" id="btn-gr2-rot-r">DOPRAVA →</button>
          ${showExtendedBtn ? '<button type="button" class="btn" id="btn-gr2-ext">EXTENDED WDTH [E]</button>' : ''}
          ${lvl.abilities.bold ? '<button type="button" class="btn" id="btn-gr2-bold">BOLD WGHT [SPACE]</button>' : ''}
          ${kernControls}
          ${leadControls}
        </div>
        <div class="gr-dock-right">
          <button type="button" class="btn" id="btn-gr2-pal" title="Prepína jemný (proti kinetóze) a stredný kontrast">KONTRAST: ${palName}</button>
          <button type="button" class="btn" id="btn-gr2-reset">R</button>
          <button type="button" class="btn" id="btn-gr2-fs-inner">⛶</button>
        </div>
      </div>
    </div>

    <div class="press-inspector" style="margin-top: 14px;">
      <div class="feedback-status">ZADANIE KOLA · 100 % VARIABILNÉ FONTY (BEZ FALOŠNÉHO OBRYSU A DEFORMÁCIE)</div>
      <p class="feedback-note" style="font-size: 14px; margin-top: 6px;">${lvl.brief}</p>
    </div>
  `;

  rootEl.querySelectorAll('[data-gr2-lvl]').forEach((b) => {
    b.addEventListener('click', () => loadLevel(Number(b.dataset.gr2Lvl), false));
  });

  rootEl.querySelector('#btn-gr2-shuffle')?.addEventListener('click', startNewCampaign);
  rootEl.querySelector('#btn-gr2-fs')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-fs-inner')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-reset')?.addEventListener('click', () => loadLevel(state.levelIdx, false));
  rootEl.querySelector('#btn-gr2-pal')?.addEventListener('click', () => {
    state.paletteKey = state.paletteKey === 'calm' ? 'medium' : 'calm';
    renderUI();
    resizeCanvas();
  });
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
    if (!lvl) return;

    if (e.altKey) {
      if (e.key === 'ArrowLeft' && lvl.abilities.kerning) { e.preventDefault(); adjustKerning(-20); return; }
      if (e.key === 'ArrowRight' && lvl.abilities.kerning) { e.preventDefault(); adjustKerning(20); return; }
      if (e.key === 'ArrowUp' && lvl.abilities.leading) { e.preventDefault(); adjustLeading(-20); return; }
      if (e.key === 'ArrowDown' && lvl.abilities.leading) { e.preventDefault(); adjustLeading(20); return; }
    }

    if (state.phase === 'won' || state.phase === 'all_won') {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (state.phase === 'all_won') startNewCampaign();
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
  startNewCampaign();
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
