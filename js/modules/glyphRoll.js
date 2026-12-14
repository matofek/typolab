/**
 * MODUL 05: GLYPH // ROLL 4.0
 * Vektorovo ostrá fullscreen fyzikálna typografická hra (3 kapitoly: Znak → Slovo → Sadzba).
 *
 * Opravy v3.1:
 * - Priechod cez najtenšie vlasové ťahy bez falošného obrysu:
 *     * Reálny variabilný font (wght → 900) + pri držaní [SPACE] sa koliesko plynulo zmenší
 *       (optický „micro-squeeze“ z polomeru 4.6 na 2.5, kolízny polomer až na 1.25),
 *       takže hladko prejde aj 3 px vlasovým ťahom Bodoni / Playfair, zatiaľ čo pätky ostávajú ako britva.
 * - Matematická auto-kalibrácia Kerningu (Kapitola 2) a Prekladu (Kapitola 3):
 *     * Po načítaní reálnych fontov motor zmeria presný prienik SDF oboch znakov a dynamicky nastaví
 *       minimum kerningu/prekladu tak, aby sa znaky zaručene spojili dostatočne širokým mostom.
 *     * Znaky v slove (A V, T o, W A) zdieľajú jednu spoločnú základňu (baseline).
 * - Minimalistické otočné koliesko (knob):
 *     * Odstránený vonkajší obrys aj ryska.
 *     * Malá červená bodka pri obvode je menšia než vnútorná stredová bodka.
 */

const WORLD_SPAN = 420;
const WORLD_HALF = WORLD_SPAN / 2;
const MASK_N = 560;
const PX_PER_UNIT = MASK_N / WORLD_SPAN;
const BALL_R_NORMAL = 4.6;
const BALL_R_VISUAL_SQUEEZE = 2.15;
const BALL_R_PHYS_SQUEEZE = 0.50;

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
      abilities: { extended: true, bold: true, italic: false, kerning: false, leading: false },
      hazardCount: 0,
      zoom: 3.65,
      brief: 'Skúmaj fragment písma otáčaním [← →]. Toto variabilné písmo má pravú os šírky — podrž [E] Extended, aby si zachytil okrový bonus mimo obrys.',
      slots: [
        {
          char: 'S', fontSize: 315, fontFamily: '"Roboto Flex", sans-serif',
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
      category: 'Americký grotesk (wght + wdth + oblique)',
      mode: 'single',
      anatomyBlind: false,
      abilities: { extended: true, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 1,
      zoom: 3.70,
      brief: 'Dvojposchodová minuskula v grotesku. Podrž [E] pre optické rozšírenie na os wdth 125 % a získaj okrový bonus mimo normálnej šírky.',
      slots: [
        {
          char: 'a', fontSize: 335, fontFamily: '"Archivo", sans-serif',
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
      title: 'Dvojposchodové „g“ vs. kurzíva',
      fontName: 'EB Garamond (Variable)',
      category: 'Renesančná antikva (Roman ↔ Pravý Italic)',
      mode: 'single',
      anatomyBlind: false,
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 1,
      zoom: 3.75,
      brief: 'Klasická antikva. Podrž [SPACE] pre variabilný Bold (wght 450→800) a zúženie kolieska — hladko prejdeš úzkym krkom aj do uška.',
      slots: [
        {
          char: 'g', fontSize: 315, fontFamily: '"EB Garamond", Georgia, serif',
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
    },
    {
      id: 'ch1-a-garamond',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Dvojposchodové vs. kurzívové „a“',
      fontName: 'EB Garamond (Variable)',
      category: 'Renesančná antikva (Roman ↔ Pravý Italic)',
      mode: 'single',
      anatomyBlind: false,
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 1,
      zoom: 3.70,
      brief: 'Sleduj čiarkovaný obrys kurzívy na pozadí — pravá renesančná kurzíva mení celú konštrukciu „a“ z dvojposchodovej na jednoposchodovú! Prepni [I] v mieste prekryvu.',
      slots: [
        {
          char: 'a', fontSize: 335, fontFamily: '"EB Garamond", Georgia, serif',
          baseWght: 450, boldWght: 800, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.35, ry: 0.76 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'KVAPKA / ZAKONČENIE (TERMINAL)', rx: -0.35, ry: 0.16 },
        { id: 'a2', slot: 0, label: 'BRUŠKO (BOWL)', rx: -0.58, ry: 0.72 },
        { id: 'a3', slot: 0, label: 'PÄTKA DRIEKU (SERIF)', rx: 0.65, ry: 0.88 }
      ],
      tags: [
        { id: 'ren', label: 'Renesančná antikva', correct: true },
        { id: 'trueital', label: 'Pravá kurzíva mení tvar znaku', correct: true },
        { id: 'med', label: 'Stredný kaligrafický kontrast', correct: true },
        { id: 'sans', label: 'Bezpätkový grotesk', correct: false },
        { id: 'obliqueonly', label: 'Len mechanický sklon (Slant)', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false }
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
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.75,
      brief: 'Skutočný variabilný Bodoni: podrž [SPACE] pre plynulý wght 450→900 a stiahnutie kolieska, aby si prešiel cez vlasový ťah bez deformácie pätiek.',
      slots: [
        {
          char: 'R', fontSize: 315, fontFamily: '"Bodoni Moda", serif',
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
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.70,
      brief: 'Tenký vrchol a spodok oválu vyžaduje [SPACE] (Variable Bold + zúženie kolieska). Nájdi chvost a zvislé oblúky naslepo.',
      slots: [
        {
          char: 'Q', fontSize: 290, fontFamily: '"Playfair Display", serif',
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
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.75,
      brief: 'Expresívna organická antikva s mäkkými zakončeniami. Preskúmaj horný doťah, diagonálne rameno a nohu.',
      slots: [
        {
          char: 'k', fontSize: 315, fontFamily: '"Fraunces", Georgia, serif',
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
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 2,
      zoom: 3.70,
      brief: 'Kaligrafický ampersand (ligatúra „Et“). Pomocou [SPACE] prejdi cez jemné kríženie ťahov do oboch slučiek.',
      slots: [
        {
          char: '&', fontSize: 310, fontFamily: '"Cormorant Garamond", Georgia, serif',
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
    },
    {
      id: 'ch1-f-playfair',
      chapter: 'KAPITOLA 01 · ZNAK',
      title: 'Kurzívový dolný doťah „f“',
      fontName: 'Playfair Display (Variable)',
      category: 'Titulková antikva (Roman ↔ Pravý Italic)',
      mode: 'single',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: false },
      hazardCount: 1,
      zoom: 3.60,
      brief: 'Všimni si čiarkovaný obrys kurzívy pod účařím! Kým stojaté „f“ končí pätkou na základni, pravá kurzíva klesá hlboko do dolného doťahu. Prepni [I] v mieste prekryvu.',
      slots: [
        {
          char: 'f', fontSize: 280, fontFamily: '"Playfair Display", serif',
          baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 100,
          baseX: 0, baseY: 0
        }
      ],
      spawnAnchor: { slot: 0, rx: -0.10, ry: 0.72 },
      anatomyTargets: [
        { id: 'a1', slot: 0, label: 'KVAPKOVITÝ HÁČIK (HOOK)', rx: 0.48, ry: 0.12 },
        { id: 'a2', slot: 0, label: 'PRIEČKA (CROSSBAR)', rx: 0.15, ry: 0.42 },
        { id: 'a3', slot: 0, label: 'SPODNÁ PÄTKA (FOOT SERIF)', rx: -0.25, ry: 0.90 }
      ],
      tags: [
        { id: 'trueital', label: 'Kurzívové „f“ má dolný doťah', correct: true },
        { id: 'trans', label: 'Titulková antikva', correct: true },
        { id: 'dyn', label: 'Vysoký kontrast ťahov', correct: true },
        { id: 'sans', label: 'Bezpätkový grotesk', correct: false },
        { id: 'mono', label: 'Monolineárny ťah', correct: false },
        { id: 'obliqueonly', label: 'Len mechanický sklon (Oblique)', correct: false }
      ]
    }
  ],

  // POOL B: KAPITOLA 2 — SLOVO & KERNING (auto-kalibrovaný prienik + zdieľaná základňa!)
  ch2_kerning: [
    {
      id: 'ch2-AV-playfair',
      chapter: 'KAPITOLA 02 · SLOVO',
      title: 'Kerningový most: šikmý pár AV',
      fontName: 'Playfair Display (Variable)',
      category: 'Optický kerning šikmých verzálok',
      mode: 'word',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, italic: true, kerning: true, leading: false },
      hazardCount: 2,
      zoom: 3.10,
      kernScalePx: 0.50,
      brief: 'Stiahni KERNING do mínusu cez [Alt + ←] (alebo Q / −20), kým sa ramená A a V pevne nespoja! Máš 10 s prejsť do druhého písmena skôr, než odskočia späť.',
      slots: [
        { char: 'A', fontSize: 280, fontFamily: '"Playfair Display", serif', baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: -110, baseY: 0 },
        { char: 'V', fontSize: 280, fontFamily: '"Playfair Display", serif', baseWght: 500, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: 110, baseY: 0 }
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
      abilities: { extended: false, bold: true, italic: true, kerning: true, leading: false },
      hazardCount: 2,
      zoom: 3.15,
      kernScalePx: 0.50,
      brief: 'Pod ramenom verzálky T vzniká optická diera. Zasuň „o“ pod T cez [Alt + ←] (Q / −20), kým sa driek a oblúk nespoja, a využi 10 s okno na prechod!',
      slots: [
        { char: 'T', fontSize: 285, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: -94, baseY: 0 },
        { char: 'o', fontSize: 285, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: 94, baseY: 0 }
      ],
      spawnAnchor: { slot: 0, rx: 0.0, ry: 0.84 },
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
      abilities: { extended: true, bold: true, italic: false, kerning: true, leading: false },
      hazardCount: 2,
      zoom: 2.95,
      kernScalePx: 0.52,
      brief: 'Stiahni záporný KERNING [Alt + ←] (alebo Q / −20), aby sa šikmé ramená W a A spojili do mosta, a použi aj pravé [E] Extended!',
      slots: [
        { char: 'W', fontSize: 260, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 132, baseX: -124, baseY: 0 },
        { char: 'A', fontSize: 260, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 132, baseX: 124, baseY: 0 }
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

  // POOL C: KAPITOLA 3 — SADZBA & PREKLAD / LEADING (auto-kalibrovaný vertikálny prienik!)
  ch3_leading: [
    {
      id: 'ch3-pH-playfair',
      chapter: 'KAPITOLA 03 · SADZBA',
      title: 'Kolízia riadkov · Preklad (p / H)',
      fontName: 'Playfair Display (Variable)',
      category: 'Dvojriadková sadzba · Leading',
      mode: 'block',
      anatomyBlind: true,
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: true },
      hazardCount: 2,
      zoom: 3.00,
      leadScalePx: 0.55,
      brief: 'Dva riadky nad sebou. Zníž PREKLAD RIADKOV cez [Alt + ↑] (Q / −20), kým dolný doťah „p“ nenarazí na spodný riadok „H“! Máš 10 s prejsť dole.',
      slots: [
        { char: 'p', fontSize: 240, fontFamily: '"Playfair Display", serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: 0, baseY: -124 },
        { char: 'H', fontSize: 240, fontFamily: '"Playfair Display", serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 100, baseX: 0, baseY: 124 }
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
      abilities: { extended: false, bold: true, italic: true, kerning: false, leading: true },
      hazardCount: 2,
      zoom: 3.05,
      leadScalePx: 0.55,
      brief: 'V knižnej sadzbe s príliš tesným riadkovaním narážajú dolné doťahy do horných. Stiahni PREKLAD cez [Alt + ↑] (Q / −20) a prejdi zo slučky „g“ do doťahu „d“.',
      slots: [
        { char: 'g', fontSize: 245, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: -12, baseY: -122 },
        { char: 'd', fontSize: 245, fontFamily: '"EB Garamond", Georgia, serif', baseWght: 500, boldWght: 800, baseWdth: 100, extWdth: 100, baseX: -12, baseY: 122 }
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
      abilities: { extended: true, bold: true, italic: false, kerning: false, leading: true },
      hazardCount: 2,
      zoom: 2.95,
      leadScalePx: 0.55,
      brief: 'Stiahni PREKLAD RIADKOV cez [Alt + ↑] (Q / −20) a spoj chvost „y“ s horným doťahom „b“. Nezabudni ani na okrový bonus cez pravé [E] Extended!',
      slots: [
        { char: 'y', fontSize: 245, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 138, baseX: 0, baseY: -120 },
        { char: 'b', fontSize: 245, fontFamily: '"Roboto Flex", sans-serif', baseWght: 550, boldWght: 900, baseWdth: 100, extWdth: 138, baseX: 0, baseY: 120 }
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

// Praktické bleskové mikro-otázky pre tyrkysové bonusové guličky (?)
// 1 gulička = 1 otázka (3–4 s rozhodnutie v rohovom paneli, bez trestu za omyl)
const QUIZ_BANK = {
  single: [
    {
      q: 'Sádzaš príbalový leták lieku (6 pt, savý papier). Ktorú vlastnosť písma uprednostníš?',
      options: [
        'Vysoká x-height + monolineárny ťah',
        'Nízka x-height + extrémny kontrast Didone',
        'Úzky rez Condensed so šikmou osou'
      ],
      correct: 0,
      why: 'Vysoká x-height zväčší vnútorné tvary a monolineárny ťah sa na savom papieri nerozpije.'
    },
    {
      q: 'Prečo sa klasicistická antikva (Bodoni / Didot) nehodí na podsvietenú tabuľu na stanici?',
      options: [
        'Svetelná halácia pohltí jej tenké vlasové ťahy',
        'Nemá slovenské znaky s diakritikou',
        'Pätky sa na diaľku čítajú pomalšie než bezpätkové verzálky'
      ],
      correct: 0,
      why: 'Silné podsvietenie rozširuje svetlo okolo písma a vlasové ťahy z diaľky miznú.'
    },
    {
      q: 'Čo je „overshoot“ (optické prevýšenie) pri oblých znakoch ako O, S alebo a?',
      options: [
        'Mierny presah oblúka nad hornú líniu a pod účařie',
        'Chyba pri exporte PDF bez orezových značiek',
        'Príliš široký tracking v nadpise'
      ],
      correct: 0,
      why: 'Bez 1–3 % presahu by oblé a špicaté znaky opticky pôsobili menšie než rovné H.'
    },
    {
      q: 'Potrebuješ zmestiť dlhý názov do úzkeho stĺpca tabuľky. Čo je profesionálny postup?',
      options: [
        'Zvoliť pravý optický rez Condensed',
        'Stlačiť normálny font cez horizontálnu mierku na 75 %',
        'Znížiť tracking na −80 tisícin em'
      ],
      correct: 0,
      why: 'Mechanické scaleX deformuje pomery zvislých a vodorovných ťahov; Condensed je opticky prekreslený.'
    },
    {
      q: 'Ako najrýchlejšie odlíšiš renesančnú antikvu (Garamond) od klasicistickej (Bodoni)?',
      options: [
        'Podľa šikmej osi tieňovania a nábehových pätiek',
        'Podľa toho, že renesančná nemá kurzívu',
        'Renesančná má vždy extrémne vlasové vodorovné ťahy'
      ],
      correct: 0,
      why: 'Renesančná antikva vychádza zo širokého pera (šikmá os, mierny kontrast, nábehové pätky).'
    },
    {
      q: 'Prečo mávajú písma určené na dlhú knižnú beletriu skôr nižšiu až strednú x-height?',
      options: [
        'Dlhšie horné a dolné doťahy uľahčujú čítanie siluet celých slov',
        'Šetria tlačiarenskú farbu na nenatieranom papieri',
        'Aby sa zmestilo menej znakov na stranu'
      ],
      correct: 0,
      why: 'Mozog pri dlhom čítaní neslabikuje znaky, ale skenuje charakteristické obrysy slov.'
    },
    {
      q: 'Ktorá časť písma sa volá „apertúra“ (napr. pri c, e, s, a)?',
      options: [
        'Otvor prepájajúci vnútorný tvar znaku s vonkajším priestorom',
        'Vzdialenosť medzi dvoma susednými riadkami textu',
        'Dĺžka pätky pod spodným driekom'
      ],
      correct: 0,
      why: 'Otvorená apertúra (humanistické písma) zabraňuje zámene znakov c/e/o pri malom stupni.'
    },
    {
      q: 'Aký je hlavný prínos variabilného fontu (OpenType 1.8) oproti falošnému obrysu (Stroke)?',
      options: [
        'Plynulo mení osi wght/wdth pri zachovaní čistých proporcií a ostrých pätiek',
        'Automaticky dopĺňa chýbajúcu slovenskú diakritiku',
        'Znižuje rozlíšenie tlače na 150 DPI'
      ],
      correct: 0,
      why: 'Variabilný font interpoluje autorom navrhnuté obrysy, kým umelý stroke zaobľuje a ničí pätky.'
    }
  ],
  word: [
    {
      q: 'Akou klávesovou skratkou v Adobe InDesign / Illustrator ručne doladíš kerning medzi dvoma znakmi?',
      options: [
        'Alt / Option + šípka vľavo alebo vpravo',
        'Ctrl / Cmd + Shift + Enter',
        'Shift + Medzerník'
      ],
      correct: 0,
      why: 'Alt/Option + ←/→ upravuje medzeru presne v krokoch tisícin em priamo medzi kurzorom.'
    },
    {
      q: 'Máš 72 pt titulok zo samých verzálok (napr. „VÝSTAVA“). Ktorý kerning v InDesigne zafunguje spoľahlivejšie pri display písme?',
      options: [
        'Optical alebo ručné optické doladenie šikmých párov',
        'Vypnúť kerning na 0, verzálky sa nekernujú',
        'Pridať záporný tracking −60 na celé slovo'
      ],
      correct: 0,
      why: 'Šikmé dvojice (VA, AV, TA) vytvárajú veľké biele diery, ktoré treba opticky vyrovnať.'
    },
    {
      q: 'Aký je presný rozdiel medzi kerningom a trackingom?',
      options: [
        'Kerning rieši konkrétnu dvojicu znakov, tracking celý označený rozsah',
        'Kerning je zvislý preklad, tracking vodorovný',
        'Tracking sa používa iba pri pätkových písmach'
      ],
      correct: 0,
      why: 'Kerning = lokálna optická korekcia páru; tracking = plošné zúženie/rozstrkanie slova či odseku.'
    },
    {
      q: 'Ako správne vysádzaš rozsah rokov v slovenskej typografii?',
      options: [
        'En-pomlčkou bez medzier: 1995–2026',
        'Spojovníkom bez medzier: 1995-2026',
        'Spojovníkom s medzerami: 1995 - 2026'
      ],
      correct: 0,
      why: 'Číselný rozsah „od–do“ vyžaduje en-pomlčku (–) bez medzier; spojovník spája len slová.'
    },
    {
      q: 'Prečo pri verzálkach (CAPS) často jemne zvyšujeme tracking (+15 až +40)?',
      options: [
        'Verzálky sú navrhnuté na kontakt s minuskulami a vedľa seba pôsobia príliš tesne',
        'Aby sa zabránilo kolízii horných doťahov',
        'Je to povinné len pre fonty bez pätiek'
      ],
      correct: 0,
      why: 'Jemné rozstrkanie verzálok vyrovná rytmus a zlepší čitateľnosť titulkov i medzititulkov.'
    }
  ],
  block: [
    {
      q: 'Čo sa stane pri príliš nízkom preklade riadkov (napr. 10 pt písmo / 10 pt preklad)?',
      options: [
        'Dolné doťahy (p, g, y) kolidujú s hornými doťahmi (b, d, h) ďalšieho riadku',
        'V texte vzniknú zvislé biele rieky',
        'Zväčšia sa medziznakové medzery'
      ],
      correct: 0,
      why: 'Bez dostatočného prekladu (zvyčajne 120–140 % stupňa) riadky narážajú do seba a oko stráca stopu.'
    },
    {
      q: 'Ako v Adobe InDesigne systematicky vyriešiš jednoznakové predložky (v, s, z, k, a) na konci riadku?',
      options: [
        'Pevnou medzerou (&nbsp;) cez GREP štýl alebo hromadné nahradenie',
        'Ručným vkladaním tvrdého Enteru pred každú predložku',
        'Zarovnaním odseku na stred'
      ],
      correct: 0,
      why: 'Pevná medzera automaticky stiahne predložku na nový riadok aj pri neskoršej zmene šírky stĺpca.'
    },
    {
      q: 'V úzkom stĺpci (28 znakov na riadok) zarovnanom do bloku vznikajú biele „rieky“. Čo urobíš?',
      options: [
        'Prepneš na zástavku vľavo (alebo upravíš delenie slov a šírku stĺpca)',
        'Zvýšiš tracking na +100, aby sa diery stratili',
        'Stlačíš font horizontálne na 80 %'
      ],
      correct: 0,
      why: 'Úzky stĺpec bez delenia slov nevie rovnomerne rozložiť medzery — zástavka vľavo drží čistý rytmus.'
    },
    {
      q: 'Ktoré znamienka sa v slovenskej sadzbe oddeľujú pevnou medzerou od čísla?',
      options: [
        'Jednotky a znaky ako 5 €, 50 %, 20 mm, © 2026',
        'Čiarka a výkričník na konci vety',
        'Žiadne — čísla a jednotky sa píšu spolu'
      ],
      correct: 0,
      why: 'Fyzikálne jednotky, meny aj znak © sa viažu k číslu pevnou medzerou, pred interpunkciu medzera nepatrí.'
    },
    {
      q: 'Aké je bezpečné rozpätie glyfového škálovania v InDesigne (Justification) pri sadzbe do bloku?',
      options: [
        'Približne 98 % – 102 % (opticky nepostrehnuteľná korekcia)',
        '75 % – 125 %, nech sa riadok vždy presne vyplní',
        'Vypnúť delenie slov a nastaviť škálovanie na 140 %'
      ],
      correct: 0,
      why: 'Jemné 2 % tolerancie pomôžu vyrovnať šedú farbu sadzby bez viditeľného deformovania tvaru písmen.'
    }
  ]
};

const PALETTES = {
  calm: {
    name: 'JEMNÝ',
    bg: '#2D2C2A',
    glyph: '#B8B3A8',
    wheelBody: '#2A2927',
    wheelHub: '#B8B3A8',
    accentRed: '#C83B2B',
    accentOchre: '#C99636',
    accentQuiz: '#2E8A7D',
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
    wheelHub: '#DAD6CC',
    accentRed: '#D13223',
    accentOchre: '#D99B26',
    accentQuiz: '#38A897',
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
let orientHandler = null;
let visHandler = null;
let wakeLockSentinel = null;
let loadToken = 0;

// Multi-touch Pinch stav na plátne (Kerning / Preklad dvomi prstami)
const activePointers = new Map();
let pinchLastDist = null;
let pinchAccum = 0;

const keys = { left: false, right: false, bold: false, extended: false };

let state = {
  campaign: [],
  levelIdx: 0,
  phase: 'loading',
  paletteKey: 'calm',
  isPseudoFs: false,
  isTouchDevice: false,
  hapticsOn: true,
  tiltEnabled: false,
  tiltMode: 'labyrinth', // 'labyrinth' (360° gravitačný labyrint, nulová kinetóza) | 'wheel' (volant)
  tiltCalibrated: false,
  tiltRawX: 0,
  tiltRawY: 0,
  tiltZeroX: 0,
  tiltZeroY: 0,
  tiltX: 0, // filtrovaný náklon v stupňoch (-45..+45)
  tiltY: 0,
  diagCollapsed: false,
  theta: 0,
  omega: 0,
  zoomCur: 3.65,
  zoomTarget: 3.65,
  extAmount: 0.0,
  boldAmount: 0.0,
  boldEnergy: 100,
  isItalic: false,
  showGhost: true,

  kernEm: 0,
  kernMin: -220,
  kernMax: 40,
  kernTimer: 0,
  leadEm: 0,
  leadMin: -220,
  leadMax: 40,
  leadTimer: 0,

  slots: [],
  ball: { x: 0, y: 0, vx: 0, vy: 0, ownerIdx: 0, invuln: 0, safeX: 0, safeY: 0, spinAngle: 0, spinOmega: 0 },
  redOrbs: [],
  ochreOrbs: [],
  quizOrbs: [],
  hazards: [],
  activeQuiz: null,
  usedQuizIds: new Set(),
  collectedKeys: new Set(),
  spawnWorld: { x: 0, y: 0, ownerIdx: 0 },
  shellMounted: false,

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

function getCurrentPhysRadius() {
  return BALL_R_NORMAL + (BALL_R_PHYS_SQUEEZE - BALL_R_NORMAL) * state.boldAmount;
}

function getCurrentVisualRadius() {
  return BALL_R_NORMAL + (BALL_R_VISUAL_SQUEEZE - BALL_R_NORMAL) * state.boldAmount;
}

function formatStretchKeyword(pct) {
  if (pct >= 140) return 'extra-expanded';
  if (pct >= 120) return 'expanded';
  if (pct >= 108) return 'semi-expanded';
  return 'normal';
}

function applyVariableFont(ctx, slot, wght, wdthPct, usePercentStretch = true, isItalic = false) {
  const w = Math.round(wght);
  const pct = Math.round(wdthPct);
  const stylePrefix = isItalic ? 'italic ' : '';
  if (slot.extWdth > 100 && pct > 100) {
    if (usePercentStretch) {
      ctx.font = `${stylePrefix}${w} ${pct}% ${slot.fontSize}px ${slot.fontFamily}`;
      if ('fontStretch' in ctx) ctx.fontStretch = `${pct}%`;
    } else {
      const kw = formatStretchKeyword(pct);
      ctx.font = `${stylePrefix}${kw} ${w} ${slot.fontSize}px ${slot.fontFamily}`;
      if ('fontStretch' in ctx) ctx.fontStretch = kw;
    }
  } else {
    ctx.font = `${stylePrefix}${w} ${slot.fontSize}px ${slot.fontFamily}`;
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
    if (lvl.abilities.italic) {
      tasks.push(document.fonts.load(`italic ${s.baseWght} ${s.fontSize}px ${s.fontFamily}`, sample).catch(() => {}));
      tasks.push(document.fonts.load(`italic ${s.boldWght} ${s.fontSize}px ${s.fontFamily}`, sample).catch(() => {}));
    }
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
  const invScale = 1 / (3.0 * PX_PER_UNIT);
  for (let i = 0; i < N * N; i += 1) {
    d[i] = d[i] >= INF * 0.5 ? 0 : d[i] * invScale;
  }
  return d;
}

function dilateBinaryMask1px(bin, N) {
  const out = new Uint8Array(N * N);
  for (let y = 1; y < N - 1; y += 1) {
    const row = y * N;
    for (let x = 1; x < N - 1; x += 1) {
      const i = row + x;
      if (
        bin[i] ||
        bin[i - 1] || bin[i + 1] ||
        bin[i - N] || bin[i + N] ||
        bin[i - N - 1] || bin[i - N + 1] ||
        bin[i + N - 1] || bin[i + N + 1]
      ) {
        out[i] = 1;
      }
    }
  }
  return out;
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
  const x = (lx + WORLD_HALF) * PX_PER_UNIT;
  const y = (ly + WORLD_HALF) * PX_PER_UNIT;
  if (x < 1 || y < 1 || x >= MASK_N - 2 || y >= MASK_N - 2) {
    const dx = Math.max(0, 1 - x, x - (MASK_N - 2)) / PX_PER_UNIT;
    const dy = Math.max(0, 1 - y, y - (MASK_N - 2)) / PX_PER_UNIT;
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

function buildSlotRuntime(slotDef, sharedBaselineOffset = null, supportItalic = false) {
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
  const baselineOffset = sharedBaselineOffset !== null ? sharedBaselineOffset : (asc - desc) / 2;

  const bakeVariant = (wght, wdthPct, isHairlinePass = false, isItalic = false) => {
    const c = document.createElement('canvas');
    c.width = MASK_N;
    c.height = MASK_N;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, MASK_N, MASK_N);

    ctx.save();
    ctx.scale(PX_PER_UNIT, PX_PER_UNIT);
    applyVariableFont(ctx, slotDef, wght, wdthPct, wdthInfo.usePercent, isItalic);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#FFF';
    ctx.fillText(slotDef.char, WORLD_HALF, WORLD_HALF + baselineOffset);
    ctx.restore();

    const data = ctx.getImageData(0, 0, MASK_N, MASK_N).data;
    const threshold = isHairlinePass ? 28 : 56;
    const bin = new Uint8Array(MASK_N * MASK_N);
    let minX = MASK_N;
    let maxX = 0;
    let minY = MASK_N;
    let maxY = 0;
    for (let y = 0; y < MASK_N; y += 1) {
      for (let x = 0; x < MASK_N; x += 1) {
        const idx = y * MASK_N + x;
        if (data[idx * 4] > threshold) {
          bin[idx] = 1;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Pri stlačenom [SPACE] (Bold + Priechod) mierna 1px neviditeľná fyzikálna dilatácia spojí aj 0.5px vlasové ťahy Bodoni
    const physBin = isHairlinePass ? dilateBinaryMask1px(bin, MASK_N) : bin;

    return {
      sdf: computeSignedDistanceField(physBin, MASK_N),
      bbox: {
        minX: minX / PX_PER_UNIT - WORLD_HALF,
        maxX: maxX / PX_PER_UNIT - WORLD_HALF,
        minY: minY / PX_PER_UNIT - WORLD_HALF,
        maxY: maxY / PX_PER_UNIT - WORLD_HALF
      }
    };
  };

  const vReg = bakeVariant(slotDef.baseWght, 100, false, false);
  const vBold = bakeVariant(slotDef.boldWght, 100, true, false);
  const vExt = wdthInfo.supported ? bakeVariant(slotDef.baseWght, slotDef.extWdth, false, false) : null;
  const vBoldExt = wdthInfo.supported ? bakeVariant(slotDef.boldWght, slotDef.extWdth, true, false) : null;

  const vItalReg = supportItalic ? bakeVariant(slotDef.baseWght, 100, false, true) : null;
  const vItalBold = supportItalic ? bakeVariant(slotDef.boldWght, 100, true, true) : null;
  const vItalExt = (supportItalic && wdthInfo.supported) ? bakeVariant(slotDef.baseWght, slotDef.extWdth, false, true) : null;
  const vItalBoldExt = (supportItalic && wdthInfo.supported) ? bakeVariant(slotDef.boldWght, slotDef.extWdth, true, true) : null;

  return {
    ...slotDef,
    wdthSupported: wdthInfo.supported,
    italicSupported: supportItalic,
    usePercentStretch: wdthInfo.usePercent,
    sdfReg: vReg.sdf,
    sdfBold: vBold.sdf,
    sdfExt: vExt ? vExt.sdf : vReg.sdf,
    sdfBoldExt: vBoldExt ? vBoldExt.sdf : vBold.sdf,
    sdfItalReg: vItalReg ? vItalReg.sdf : vReg.sdf,
    sdfItalBold: vItalBold ? vItalBold.sdf : vBold.sdf,
    sdfItalExt: vItalExt ? vItalExt.sdf : (vItalReg ? vItalReg.sdf : vReg.sdf),
    sdfItalBoldExt: vItalBoldExt ? vItalBoldExt.sdf : (vItalBold ? vItalBold.sdf : vBold.sdf),
    bbox: vReg.bbox,
    bboxExt: vExt ? vExt.bbox : vReg.bbox,
    bboxBold: vBold.bbox,
    bboxItal: vItalReg ? vItalReg.bbox : vReg.bbox,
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

/**
 * Auto-kalibrácia minimálneho Kerningu / Prekladu:
 * Zmeria reálne SDF oboch znakov a nájde presný posun, pri ktorom sa spoja dostatočne širokým
 * priechodom (>= BALL_R_NORMAL + 1.5 px), aby sa gulička vždy zaručene dostala z jedného znaku do druhého!
 */
function calibrateBridgeRange(lvl, slots) {
  if (slots.length < 2) return;
  const s0 = slots[0];
  const s1 = slots[1];
  const targetOverlapDepth = BALL_R_NORMAL + 1.5;

  if (lvl.abilities.kerning) {
    let requiredShift = 180;
    for (let shift = 20; shift <= 270; shift += 4) {
      const x0 = s0.baseX + shift / 2;
      const x1 = s1.baseX - shift / 2;
      const yMin = Math.max(s0.bbox.minY + s0.baseY, s1.bbox.minY + s1.baseY);
      const yMax = Math.min(s0.bbox.maxY + s0.baseY, s1.bbox.maxY + s1.baseY);
      const xMin = Math.max(s0.bbox.minX + x0, s1.bbox.minX + x1);
      const xMax = Math.min(s0.bbox.maxX + x0, s1.bbox.maxX + x1);

      let maxBridge = -100;
      if (xMax > xMin && yMax > yMin) {
        for (let y = yMin; y <= yMax; y += 3) {
          for (let x = xMin; x <= xMax; x += 3) {
            const d0 = sampleSDFGrid(s0.sdfReg, x - x0, y - s0.baseY);
            const d1 = sampleSDFGrid(s1.sdfReg, x - x1, y - s1.baseY);
            const bridge = Math.min(d0, d1);
            if (bridge > maxBridge) maxBridge = bridge;
          }
        }
      }
      if (maxBridge >= targetOverlapDepth) {
        requiredShift = shift + 16; // pridaj komfortnú rezervu pre hladký prechod
        break;
      }
    }
    const emNeeded = Math.ceil(requiredShift / lvl.kernScalePx / 20) * 20;
    state.kernMin = -Math.max(180, Math.min(520, emNeeded));
    state.kernMax = 40;
  }

  if (lvl.abilities.leading) {
    let requiredShiftY = 180;
    for (let shift = 20; shift <= 270; shift += 4) {
      const y0 = s0.baseY + shift / 2;
      const y1 = s1.baseY - shift / 2;
      const yMin = Math.max(s0.bbox.minY + y0, s1.bbox.minY + y1);
      const yMax = Math.min(s0.bbox.maxY + y0, s1.bbox.maxY + y1);
      const xMin = Math.max(s0.bbox.minX + s0.baseX, s1.bbox.minX + s1.baseX);
      const xMax = Math.min(s0.bbox.maxX + s0.baseX, s1.bbox.maxX + s1.baseX);

      let maxBridge = -100;
      if (xMax > xMin && yMax > yMin) {
        for (let y = yMin; y <= yMax; y += 3) {
          for (let x = xMin; x <= xMax; x += 3) {
            const d0 = sampleSDFGrid(s0.sdfReg, x - s0.baseX, y - y0);
            const d1 = sampleSDFGrid(s1.sdfReg, x - s1.baseX, y - y1);
            const bridge = Math.min(d0, d1);
            if (bridge > maxBridge) maxBridge = bridge;
          }
        }
      }
      if (maxBridge >= targetOverlapDepth) {
        requiredShiftY = shift + 16;
        break;
      }
    }
    const emNeeded = Math.ceil(requiredShiftY / lvl.leadScalePx / 20) * 20;
    state.leadMin = -Math.max(160, Math.min(480, emNeeded));
    state.leadMax = 40;
  }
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
      if (d >= BALL_R_NORMAL + 1.4) {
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
  // Priorita okrových bonusov:
  // 1) Ak font podporuje pravý Italic (a nemá wdth), schovaj bonus priamo do zóny KURZÍVY (viditeľnej v čiarkovanom obryse!).
  // 2) Ak font podporuje wdth (Roboto Flex / Archivo), schovaj bonus do zóny EXTENDED.
  // 3) Inak do zóny VARIABLE BOLD.
  const mode = slot.wdthSupported ? 'extended' : (slot.italicSupported ? 'italic' : 'bold');
  const targetSDF = mode === 'extended' ? slot.sdfExt : (mode === 'italic' ? slot.sdfItalReg : slot.sdfBold);
  const targetBBox = mode === 'extended' ? slot.bboxExt : (mode === 'italic' ? slot.bboxItal : slot.bboxBold);
  const minOutsideReg = mode === 'extended' ? -12.0 : (mode === 'italic' ? -8.5 : -4.5);

  const candidates = [];
  for (let y = Math.floor(targetBBox.minY) + 10; y <= Math.ceil(targetBBox.maxY) - 10; y += 4) {
    for (let x = Math.floor(targetBBox.minX) + 6; x <= Math.ceil(targetBBox.maxX) - 6; x += 4) {
      const dReg = sampleSDFGrid(slot.sdfReg, x, y);
      if (dReg > minOutsideReg) continue;
      if (mode === 'extended' || mode === 'italic') {
        const dBold = sampleSDFGrid(slot.sdfBold, x, y);
        if (dBold > -4.0) continue;
      }
      const dTarget = sampleSDFGrid(targetSDF, x, y);
      const minClearance = mode === 'bold' ? BALL_R_PHYS_SQUEEZE + 1.5 : BALL_R_NORMAL + 0.8;
      if (dTarget >= minClearance) {
        const tooClose = avoidPoints.some((p) => Math.hypot(p.lx - x, p.ly - y) < 46);
        if (!tooClose) {
          candidates.push({ lx: x, ly: y, score: -dReg * 1.4 + dTarget });
        }
      }
    }
  }

  if (candidates.length === 0) return [];
  candidates.sort((a, b) => b.score - a.score);
  const picked = [candidates[0]];
  for (let i = 1; i < candidates.length && picked.length < 2; i += 1) {
    if (Math.hypot(candidates[i].lx - picked[0].lx, candidates[i].ly - picked[0].ly) > 90) {
      picked.push(candidates[i]);
    }
  }
  return picked.map((p, i) => ({
    id: `och-${i}`,
    slotIdx: 0,
    lx: p.lx,
    ly: p.ly,
    requires: mode,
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
      if (d >= BALL_R_NORMAL + 4.5) {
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

function pickQuizQuestionsForMode(mode, count) {
  const pool = QUIZ_BANK[mode] || QUIZ_BANK.single;
  const fresh = shuffle(pool.filter((item) => !state.usedQuizIds.has(item.q)));
  const fallback = shuffle(pool);
  const combined = [...fresh, ...fallback];
  const chosen = [];
  const seen = new Set();
  for (let i = 0; i < combined.length && chosen.length < count; i += 1) {
    if (!seen.has(combined[i].q)) {
      seen.add(combined[i].q);
      chosen.push(combined[i]);
      state.usedQuizIds.add(combined[i].q);
    }
  }
  return chosen;
}

function findQuizOrbsInSlots(lvl, slots, spawnPt, redOrbs, hazards) {
  const count = 1;
  const questions = pickQuizQuestionsForMode(lvl.mode, count);
  const useBold = lvl.abilities.bold;
  const out = [];

  for (let qIdx = 0; qIdx < questions.length; qIdx += 1) {
    const sIdx = slots.length > 1 ? (qIdx % slots.length) : 0;
    const sl = slots[sIdx];
    const sdf = useBold ? sl.sdfBold : sl.sdfReg;
    const { minX, maxX, minY, maxY } = sl.bbox;

    const avoid = [
      ...(sIdx === lvl.spawnAnchor.slot ? [spawnPt] : []),
      ...redOrbs.filter((r) => r.slotIdx === sIdx),
      ...hazards.filter((h) => h.slotIdx === sIdx),
      ...out.filter((o) => o.slotIdx === sIdx)
    ];

    let best = null;
    let bestScore = -1e9;
    for (let y = Math.floor(minY) + 12; y <= Math.ceil(maxY) - 12; y += 6) {
      for (let x = Math.floor(minX) + 12; x <= Math.ceil(maxX) - 12; x += 6) {
        const d = sampleSDFGrid(sdf, x, y);
        if (d < BALL_R_NORMAL + 2.5) continue;
        let minDist = 1e9;
        for (let k = 0; k < avoid.length; k += 1) {
          const dist = Math.hypot(avoid[k].lx - x, avoid[k].ly - y);
          if (dist < minDist) minDist = dist;
        }
        if (minDist < 42) continue;
        const score = minDist + d * 2.2;
        if (score > bestScore) {
          bestScore = score;
          best = { lx: x, ly: y };
        }
      }
    }

    if (best) {
      // Premiešame poradie odpovedí, aby správna nebola vždy prvá!
      const rawQ = questions[qIdx];
      const indexedOpts = rawQ.options.map((text, origIdx) => ({ text, isCorrect: origIdx === rawQ.correct }));
      const shuffledOpts = shuffle(indexedOpts);
      out.push({
        id: `quiz-${sIdx}-${qIdx}`,
        slotIdx: sIdx,
        lx: best.lx,
        ly: best.ly,
        taken: false,
        answered: false,
        question: rawQ.q,
        options: shuffledOpts,
        why: rawQ.why
      });
    }
  }
  return out;
}

// ===========================================================================
// MOBILNÝ ENGINE: HAPTIKA, WAKE LOCK, NÁKLON (LABYRINT / VOLANT) A PINCH
// ===========================================================================

function haptic(pattern) {
  if (!state.hapticsOn) return;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Niektoré prehliadače blokujú vibrácie pred prvým gestom
    }
  }
}

async function requestWakeLock() {
  if (!('wakeLock' in navigator) || wakeLockSentinel) return;
  try {
    wakeLockSentinel = await navigator.wakeLock.request('screen');
    wakeLockSentinel.addEventListener('release', () => {
      wakeLockSentinel = null;
    });
  } catch {
    wakeLockSentinel = null;
  }
}

function releaseWakeLock() {
  if (wakeLockSentinel) {
    wakeLockSentinel.release().catch(() => {});
    wakeLockSentinel = null;
  }
}

function getScreenAngle() {
  if (window.screen?.orientation && typeof window.screen.orientation.angle === 'number') {
    return window.screen.orientation.angle;
  }
  if (typeof window.orientation === 'number') {
    return window.orientation;
  }
  return 0;
}

function mapOrientationToScreen(beta, gamma) {
  const a = ((getScreenAngle() % 360) + 360) % 360;
  if (a === 90) return { x: beta, y: -gamma };
  if (a === 270) return { x: -beta, y: gamma };
  if (a === 180) return { x: -gamma, y: -beta };
  return { x: gamma, y: beta };
}

function calibrateTilt() {
  state.tiltZeroX = state.tiltRawX;
  state.tiltZeroY = state.tiltRawY;
  state.tiltCalibrated = true;
  state.tiltX = 0;
  state.tiltY = 0;
  haptic([10, 20, 10]);
  showToast('NULOVÁ POLOHA NÁKLONU NAKALIBROVANÁ', 1.8);
}

function onDeviceOrientation(e) {
  if (!state.tiltEnabled) return;
  if (e.beta === null || e.gamma === null) return;
  const mapped = mapOrientationToScreen(e.beta, e.gamma);
  state.tiltRawX = mapped.x;
  state.tiltRawY = mapped.y;

  if (!state.tiltCalibrated) {
    state.tiltZeroX = mapped.x;
    state.tiltZeroY = mapped.y;
    state.tiltCalibrated = true;
  }

  let dx = mapped.x - state.tiltZeroX;
  let dy = mapped.y - state.tiltZeroY;
  dx = Math.max(-45, Math.min(45, dx));
  dy = Math.max(-45, Math.min(45, dy));

  // Jemný dolnopriepustný filter proti šumu senzora
  state.tiltX += (dx - state.tiltX) * 0.28;
  state.tiltY += (dy - state.tiltY) * 0.28;
}

async function toggleTilt() {
  if (state.tiltEnabled) {
    state.tiltEnabled = false;
    state.tiltX = 0;
    state.tiltY = 0;
    if (orientHandler) {
      window.removeEventListener('deviceorientation', orientHandler);
      orientHandler = null;
    }
    showToast('OVLÁDANIE NÁKLONOM VYPNUTÉ', 1.8);
    syncLevelUI();
    return;
  }

  if (typeof window.DeviceOrientationEvent === 'undefined') {
    showToast('TOTO ZARIADENIE NEPODPORUJE SENZOR NÁKLONU', 2.4);
    return;
  }

  // iOS 13+ vyžaduje explicitnú žiadosť o povolenie po kliknutí používateľa
  if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const perm = await window.DeviceOrientationEvent.requestPermission();
      if (perm !== 'granted') {
        showToast('PRÍSTUP K SENZOROM ZAMIETNUTÝ', 2.4);
        return;
      }
    } catch {
      showToast('NEPODARILO SA POVOLIŤ SENZOR NÁKLONU', 2.4);
      return;
    }
  }

  state.tiltEnabled = true;
  state.tiltCalibrated = false;
  state.tiltX = 0;
  state.tiltY = 0;
  orientHandler = (e) => onDeviceOrientation(e);
  window.addEventListener('deviceorientation', orientHandler, true);
  requestWakeLock();
  haptic([12, 24, 18]);

  const modeLabel = state.tiltMode === 'labyrinth' ? 'LABYRINT 360°' : 'VOLANT';
  showToast(`NÁKLON AKTÍVNY (${modeLabel}) · DRŽ TELEFÓN POHODLNE`, 2.8);
  syncLevelUI();
}

function toggleTiltMode() {
  state.tiltMode = state.tiltMode === 'labyrinth' ? 'wheel' : 'labyrinth';
  if (state.tiltEnabled) calibrateTilt();
  haptic([10]);
  const msg = state.tiltMode === 'labyrinth'
    ? 'REŽIM LABYRINT 360° · PÍSMENO STOJÍ, NAKLÁŇAŠ GRAVITÁCIU'
    : 'REŽIM VOLANT · NAKLÁŇANIE OTÁČA CELÝM PÍSMENOM';
  showToast(msg, 2.5);
  syncLevelUI();
}

function bindCanvasPinchGestures(canvas) {
  if (!canvas) return;

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      pinchLastDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchAccum = 0;
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2 && state.phase === 'playing' && !state.activeQuiz) {
      const lvl = getLevel();
      if (!lvl || (!lvl.abilities.kerning && !lvl.abilities.leading)) return;

      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (pinchLastDist !== null) {
        pinchAccum += (dist - pinchLastDist);
        const STEP_PX = 18;
        while (pinchAccum <= -STEP_PX) {
          pinchAccum += STEP_PX;
          if (lvl.abilities.kerning) adjustKerning(-20);
          else if (lvl.abilities.leading) adjustLeading(-20);
        }
        while (pinchAccum >= STEP_PX) {
          pinchAccum -= STEP_PX;
          if (lvl.abilities.kerning) adjustKerning(20);
          else if (lvl.abilities.leading) adjustLeading(20);
        }
      }
      pinchLastDist = dist;
    }
  });

  const endPtr = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) {
      pinchLastDist = null;
      pinchAccum = 0;
    }
  };
  canvas.addEventListener('pointerup', endPtr);
  canvas.addEventListener('pointercancel', endPtr);
  canvas.addEventListener('pointerleave', endPtr);
}

function showToast(text, duration = 2.4) {
  state.toast = text;
  state.toastTimer = duration;
}

function orbKey(lvlId, kind, itemId) {
  return `${lvlId}:${kind}:${itemId}`;
}

function startNewCampaign() {
  state.usedQuizIds = new Set();
  state.collectedKeys = new Set();
  state.campaign = buildRandomCampaign();
  loadLevel(0, true);
}

function resetBallToSpawn() {
  if (state.phase !== 'playing' || state.slots.length === 0) return;
  const sp = state.spawnWorld;
  state.isItalic = false;
  state.extAmount = 0;
  state.boldAmount = 0;
  state.kernEm = 0;
  state.kernTimer = 0;
  state.leadEm = 0;
  state.leadTimer = 0;
  state.theta = 0;
  state.omega = 0;
  state.slots.forEach((sl) => {
    sl.curX = sl.baseX;
    sl.curY = sl.baseY;
  });
  state.ball = {
    x: sp.x,
    y: sp.y,
    vx: 0,
    vy: 0,
    ownerIdx: sp.ownerIdx,
    invuln: 0,
    safeX: sp.x,
    safeY: sp.y,
    spinAngle: 0,
    spinOmega: 0
  };
  showToast('KOLIESKO VRÁTENÉ NA ŠTART (POZBIERANÉ BODY ZOSTÁVAJÚ)', 2.0);
  syncLevelUI();
}

async function loadLevel(idx, resetScore = false) {
  loadToken += 1;
  const myToken = loadToken;

  if (resetScore) {
    state.score = 0;
    state.collectedKeys = new Set();
  }
  state.levelIdx = idx;
  state.phase = 'loading';
  state.diagCollapsed = false;
  state.activeQuiz = null;
  state.slots = [];

  const lvl = getLevel();
  syncLevelUI();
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
  state.isItalic = false;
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

  // V režime SLOVO (word) oba znaky zdieľajú jednu spoločnú základňu (baseline), aby T a o sedeli typograficky presne!
  let sharedBaseline = null;
  if (lvl.mode === 'word' && lvl.slots.length > 1) {
    const probe = document.createElement('canvas');
    probe.width = 64;
    probe.height = 64;
    const pCtx = probe.getContext('2d');
    const s0 = lvl.slots[0];
    applyVariableFont(pCtx, s0, s0.baseWght, 100, true);
    const mPair = pCtx.measureText(lvl.slots.map((s) => s.char).join('') + 'H');
    const asc = mPair.actualBoundingBoxAscent || s0.fontSize * 0.72;
    const desc = mPair.actualBoundingBoxDescent || s0.fontSize * 0.12;
    sharedBaseline = (asc - desc) / 2;
  }

  state.slots = lvl.slots.map((s) => buildSlotRuntime(s, sharedBaseline, Boolean(lvl.abilities.italic)));
  calibrateBridgeRange(lvl, state.slots);

  const useBold = lvl.abilities.bold;
  const spawnSlot = state.slots[lvl.spawnAnchor.slot];
  const sp = snapInsideSlot(spawnSlot, lvl.spawnAnchor.rx, lvl.spawnAnchor.ry, false);
  const bx = spawnSlot.curX + sp.lx;
  const by = spawnSlot.curY + sp.ly;
  state.spawnWorld = { x: bx, y: by, ownerIdx: lvl.spawnAnchor.slot };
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
    const key = orbKey(lvl.id, 'red', t.id);
    return {
      id: t.id,
      key,
      slotIdx: t.slot,
      lx: snapped.lx,
      ly: snapped.ly,
      label: t.label,
      taken: state.collectedKeys.has(key),
      revealTimer: 0
    };
  });

  const primarySlot = state.slots[0];
  const avoid0 = [sp, ...state.redOrbs.filter((r) => r.slotIdx === 0)];
  state.ochreOrbs = findVariableBonusOrbs(primarySlot, avoid0).map((o) => {
    const key = orbKey(lvl.id, 'och', o.id);
    return { ...o, key, taken: state.collectedKeys.has(key) };
  });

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

  state.quizOrbs = findQuizOrbsInSlots(lvl, state.slots, sp, state.redOrbs, state.hazards).map((q) => {
    const key = orbKey(lvl.id, 'quiz', q.id);
    const done = state.collectedKeys.has(key);
    return { ...q, key, taken: done, answered: done };
  });

  // Ak už hráč tento level v rámci aktuálnej kampane vyriešil, nedovolíme duplicitné bodovanie
  if (state.collectedKeys.has(orbKey(lvl.id, 'diag', 'solved'))) {
    state.phase = state.levelIdx + 1 >= state.campaign.length ? 'all_won' : 'won';
    state.zoomTarget = lvl.mode === 'single' ? 1.05 : 0.88;
    state.zoomCur = state.zoomTarget;
  }

  syncLevelUI();
  resizeCanvas();
}

function adjustKerning(deltaEm) {
  const lvl = getLevel();
  if (state.phase !== 'playing' || !lvl.abilities.kerning) return;
  const next = Math.max(state.kernMin, Math.min(state.kernMax, state.kernEm + deltaEm));
  if (next === state.kernEm) return;
  state.kernEm = next;
  state.kernTimer = state.kernEm !== 0 ? 10.0 : 0;
  haptic([8]);
}

function adjustLeading(deltaEm) {
  const lvl = getLevel();
  if (state.phase !== 'playing' || !lvl.abilities.leading) return;
  const next = Math.max(state.leadMin, Math.min(state.leadMax, state.leadEm + deltaEm));
  if (next === state.leadEm) return;
  state.leadEm = next;
  state.leadTimer = state.leadEm !== 0 ? 10.0 : 0;
  haptic([8]);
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

function sampleWorldSDF(wx, wy, bAmt = state.boldAmount, eAmt = state.extAmount, ital = state.isItalic) {
  let bestD = -1e6;
  let bestIdx = state.ball.ownerIdx;

  for (let i = 0; i < state.slots.length; i += 1) {
    const sl = state.slots[i];
    const lx = wx - sl.curX;
    const ly = wy - sl.curY;
    const useItal = ital && sl.italicSupported;
    const sReg = useItal ? sl.sdfItalReg : sl.sdfReg;
    const sBold = useItal ? sl.sdfItalBold : sl.sdfBold;
    const d00 = sampleSDFGrid(sReg, lx, ly);
    const d10 = sampleSDFGrid(sBold, lx, ly);

    let d;
    if (sl.wdthSupported && eAmt > 0.001) {
      const sExt = useItal ? sl.sdfItalExt : sl.sdfExt;
      const sBoldExt = useItal ? sl.sdfItalBoldExt : sl.sdfBoldExt;
      const d01 = sampleSDFGrid(sExt, lx, ly);
      const d11 = sampleSDFGrid(sBoldExt, lx, ly);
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

function toggleItalic() {
  setItalic(!state.isItalic);
}

function setItalic(nextItal) {
  const lvl = getLevel();
  if (state.phase !== 'playing' || !lvl?.abilities.italic || state.activeQuiz) return;
  if (state.isItalic === nextItal) return;
  const b = state.ball;
  const physR = getCurrentPhysRadius();

  // Overíme, či je koliesko v prekryve s druhou podobou písma (čiarkovaný obrys)
  const check = sampleWorldSDF(b.x, b.y, state.boldAmount, state.extAmount, nextItal);
  if (check.d >= physR * 0.75) {
    state.isItalic = nextItal;
    b.safeX = b.x;
    b.safeY = b.y;
    haptic([10, 20, 10]);
    showToast(nextItal ? 'KURZÍVA AKTÍVNA (REGULAR ČIARKOVANE)' : 'REGULAR AKTÍVNY (KURZÍVA ČIARKOVANE)', 2.0);
    syncLevelUI();
    return;
  }

  // Ak sme tesne pri hrane prekryvu (do 18 jednotiek), jemne skĺzneme dovnútra
  let bestPt = null;
  let bestDist = 1e9;
  for (let rad = 4; rad <= 18; rad += 4) {
    for (let a = 0; a < 16; a += 1) {
      const ang = (a / 16) * Math.PI * 2;
      const tx = b.x + Math.cos(ang) * rad;
      const ty = b.y + Math.sin(ang) * rad;
      const res = sampleWorldSDF(tx, ty, state.boldAmount, state.extAmount, nextItal);
      if (res.d >= physR && rad < bestDist) {
        bestDist = rad;
        bestPt = { x: tx, y: ty };
      }
    }
    if (bestPt) break;
  }

  if (bestPt) {
    state.isItalic = nextItal;
    b.x = bestPt.x;
    b.y = bestPt.y;
    b.safeX = bestPt.x;
    b.safeY = bestPt.y;
    b.vx *= 0.4;
    b.vy *= 0.4;
    haptic([10, 20, 10]);
    showToast(nextItal ? 'KURZÍVA AKTÍVNA (REGULAR ČIARKOVANE)' : 'REGULAR AKTÍVNY (KURZÍVA ČIARKOVANE)', 2.0);
    syncLevelUI();
  } else {
    showToast('PRESUŇ SA DO PREKRYVU S ČIARKOVANÝM OBRYSOM [I]', 2.2);
  }
}

function stepPhysics(dt) {
  const lvl = getLevel();
  state.zoomCur += (state.zoomTarget - state.zoomCur) * Math.min(1, dt * 4.0);
  if (state.toastTimer > 0) state.toastTimer = Math.max(0, state.toastTimer - dt);

  if (state.phase !== 'playing' || state.slots.length === 0 || state.activeQuiz) return;

  state.elapsed += dt;
  updateSlotPositions(dt);

  let targetOmega = (keys.right ? 1.68 : 0) + (keys.left ? -1.68 : 0);
  const usingLabyrinth = state.tiltEnabled && state.tiltMode === 'labyrinth' && targetOmega === 0;

  if (state.tiltEnabled && state.tiltMode === 'wheel' && targetOmega === 0) {
    // Režim VOLANT: nakláňanie mobilu doľava/doprava otáča písmom okolo kolieska
    const deadX = Math.abs(state.tiltX) < 2.2 ? 0 : (state.tiltX - Math.sign(state.tiltX) * 2.2);
    targetOmega = Math.max(-2.2, Math.min(2.2, deadX * 0.095));
  }

  if (usingLabyrinth) {
    // Režim LABYRINT 360°: písmeno sa pokojne zrovná na 0° (nulová kinetóza!)
    const normTheta = Math.atan2(Math.sin(state.theta), Math.cos(state.theta));
    state.theta -= normTheta * Math.min(1, dt * 4.5);
    state.omega = 0;
  } else {
    state.omega += (targetOmega - state.omega) * Math.min(1, dt * 8.5);
    state.theta += state.omega * dt;
  }

  // Variabilné Extended (wdth)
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

  // Variabilné Bold (wght) + plynulý micro-squeeze kolieska pre prechod vlasovými ťahmi!
  const wantBold = lvl.abilities.bold && keys.bold && state.boldEnergy > 2;
  if (wantBold) {
    state.boldAmount += (1 - state.boldAmount) * Math.min(1, dt * 9.5);
    state.boldEnergy = Math.max(0, state.boldEnergy - dt * 22);
  } else {
    const nextBold = state.boldAmount + (0 - state.boldAmount) * Math.min(1, dt * 8.0);
    const nextPhysR = BALL_R_NORMAL + (BALL_R_PHYS_SQUEEZE - BALL_R_NORMAL) * nextBold;
    const dAtNext = sampleWorldSDF(state.ball.x, state.ball.y, nextBold, state.extAmount).d;
    // Ak je koliesko uprostred vlasového ťahu, počká s roztiahnutím, kým vyjde do širšieho priestoru!
    if (dAtNext >= nextPhysR - 0.3 || nextBold >= state.boldAmount) {
      state.boldAmount = nextBold;
    }
    state.boldEnergy = Math.min(100, state.boldEnergy + dt * 26);
  }

  const physR = getCurrentPhysRadius();
  const visR = getCurrentVisualRadius();
  const b = state.ball;
  if (b.invuln > 0) b.invuln = Math.max(0, b.invuln - dt);

  const G = 420;
  let gx = Math.sin(state.theta) * G;
  let gy = Math.cos(state.theta) * G;

  if (usingLabyrinth) {
    // Priamy 360° gravitačný vektor z náklonu telefónu v ruke (po odčítaní nulového uhla)
    const dead = 2.0;
    const mag = Math.hypot(state.tiltX, state.tiltY);
    if (mag > dead) {
      const normMag = Math.min(1, (mag - dead) / 22.0);
      const scale = (normMag * G * 1.18) / mag;
      gx = state.tiltX * scale;
      gy = state.tiltY * scale;
    } else {
      gx = 0;
      gy = 0;
    }
  }

  const substeps = 10;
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
      if (res.d >= physR) break;

      const eps = Math.max(0.62, Math.min(1.1, physR * 0.45));
      const nxRaw = sampleWorldSDF(b.x + eps, b.y).d - sampleWorldSDF(b.x - eps, b.y).d;
      const nyRaw = sampleWorldSDF(b.x, b.y + eps).d - sampleWorldSDF(b.x, b.y - eps).d;
      const len = Math.hypot(nxRaw, nyRaw);

      if (len > 0.14) {
        const nx = nxRaw / len;
        const ny = nyRaw / len;
        const pen = physR - res.d;
        b.x += nx * Math.min(pen * 0.78, 1.8);
        b.y += ny * Math.min(pen * 0.78, 1.8);

        if (iter === 0) {
          touchedWall = true;
          const tx = -ny;
          const ty = nx;
          const vt = b.vx * tx + b.vy * ty;
          const targetSpin = vt / visR;
          b.spinOmega += (targetSpin - b.spinOmega) * 0.45;

          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            b.vx -= (1 + 0.10) * vn * nx;
            b.vy -= (1 + 0.10) * vn * ny;
          }
        }
      } else {
        b.vx *= 0.92;
        b.vy *= 0.92;
        break;
      }
    }

    const finalCheck = sampleWorldSDF(b.x, b.y);
    if (finalCheck.d >= Math.min(physR * 0.72, 0.42)) {
      b.safeX = b.x;
      b.safeY = b.y;
    } else if (finalCheck.d < -0.35) {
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
    if (Math.hypot(b.x - ox, b.y - oy) < visR + 7.5) {
      orb.taken = true;
      orb.revealTimer = 4.5;
      if (!state.collectedKeys.has(orb.key)) {
        state.collectedKeys.add(orb.key);
        state.score += 100;
        haptic([14]);
        showToast(`OBJAVENÉ: ${orb.label} (+100 b)`, 2.5);
      }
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

  // 2. Zber okrových bonusových guličiek (Extended / Kurzíva / Variable Bold)
  state.ochreOrbs.forEach((orb) => {
    if (orb.taken) return;
    if (orb.requires === 'extended' && state.extAmount < 0.55) return;
    if (orb.requires === 'italic' && !state.isItalic) return;
    if (orb.requires === 'bold' && state.boldAmount < 0.55) return;
    const sl = state.slots[orb.slotIdx];
    const ox = sl.curX + orb.lx;
    const oy = sl.curY + orb.ly;
    if (Math.hypot(b.x - ox, b.y - oy) < visR + 5.8) {
      orb.taken = true;
      if (!state.collectedKeys.has(orb.key)) {
        state.collectedKeys.add(orb.key);
        state.score += 200;
        haptic([16, 32, 22]);
        const modeName = orb.requires === 'extended'
          ? 'VARIABLE EXTENDED'
          : (orb.requires === 'italic' ? 'PRAVÁ KURZÍVA' : 'VARIABLE BOLD');
        showToast(`BONUS ${modeName} ZACHYTENÝ! (+200 b)`, 2.4);
        updateHudReadouts();
      }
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
      if (dist < visR + 7.2 && speed > 95) {
        const nx = (b.x - hx) / (dist || 1);
        const ny = (b.y - hy) / (dist || 1);
        b.vx = nx * 155;
        b.vy = ny * 155;
        state.score = Math.max(0, state.score - 40);
        b.invuln = 1.4;
        haptic([48]);
        showToast('RIZIKOVÝ NÁRAZ! SPOMAĽ V ZÁKRUTE (−40 b)', 2.0);
        updateHudReadouts();
      }
    });
  }

  // 4. Zber tyrkysových bonusových kvízových guličiek (?)
  for (let i = 0; i < state.quizOrbs.length; i += 1) {
    const qOrb = state.quizOrbs[i];
    if (qOrb.taken) continue;
    const sl = state.slots[qOrb.slotIdx];
    const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
    const qx = sl.curX + qOrb.lx * wScale;
    const qy = sl.curY + qOrb.ly;
    if (Math.hypot(b.x - qx, b.y - qy) < visR + 7.5) {
      qOrb.taken = true;
      if (state.collectedKeys.has(qOrb.key)) continue;
      state.collectedKeys.add(qOrb.key);
      haptic([12, 24, 12]);
      state.activeQuiz = qOrb;
      keys.left = false;
      keys.right = false;
      keys.bold = false;
      keys.extended = false;
      updateHudReadouts();
      renderSidePanel();
      break;
    }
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
    ctx.fillText('NAČÍTAVAM VARIABILNÉ PÍSMO A KALIBRUJEM METRIKY…', W / 2, H / 2);
    ctx.restore();
    return;
  }

  const panelOpen = (Boolean(state.activeQuiz) || (canDiagnose() && !state.diagCollapsed)) && state.phase === 'playing';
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

  // 2a. Čiarkovaný vektorový obrys alternatívnej podoby (Kurzíva na pozadí Regularu a naopak!)
  if (state.showGhost) {
    state.slots.forEach((sl) => {
      if (!sl.italicSupported) return;
      const curWght = sl.baseWght + (sl.boldWght - sl.baseWght) * state.boldAmount;
      const curWdth = sl.wdthSupported ? 100 + (sl.extWdth - 100) * state.extAmount : 100;
      const ghostItalic = !state.isItalic;

      ctx.save();
      ctx.translate(sl.curX, sl.curY);
      applyVariableFont(ctx, sl, curWght, curWdth, sl.usePercentStretch, ghostItalic);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.strokeStyle = 'rgba(216, 212, 202, 0.34)';
      ctx.lineWidth = 1.25 / zoom;
      ctx.setLineDash([4.5 / zoom, 4.0 / zoom]);
      ctx.strokeText(sl.char, 0, sl.baselineOffset);
      ctx.restore();
    });
  }

  // 2b. Čistý vektorový render aktívneho autentického variabilného fontu (Regular alebo Kurzíva)
  state.slots.forEach((sl) => {
    const curWght = sl.baseWght + (sl.boldWght - sl.baseWght) * state.boldAmount;
    const curWdth = sl.wdthSupported ? 100 + (sl.extWdth - 100) * state.extAmount : 100;

    ctx.save();
    ctx.translate(sl.curX, sl.curY);
    applyVariableFont(ctx, sl, curWght, curWdth, sl.usePercentStretch, state.isItalic && sl.italicSupported);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pal.glyph;
    ctx.fillText(sl.char, 0, sl.baselineOffset);
    ctx.restore();
  });

  // 2c. Jemná vnútorná čiarkovaná linka alternatívnej podoby cez aktívny znak (aby bolo vidno zmenu konštrukcie vnútri!)
  if (state.showGhost) {
    state.slots.forEach((sl) => {
      if (!sl.italicSupported) return;
      const curWght = sl.baseWght + (sl.boldWght - sl.baseWght) * state.boldAmount;
      const curWdth = sl.wdthSupported ? 100 + (sl.extWdth - 100) * state.extAmount : 100;
      const ghostItalic = !state.isItalic;

      ctx.save();
      ctx.translate(sl.curX, sl.curY);
      applyVariableFont(ctx, sl, curWght, curWdth, sl.usePercentStretch, ghostItalic);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.strokeStyle = 'rgba(34, 33, 31, 0.24)';
      ctx.lineWidth = 1.05 / zoom;
      ctx.setLineDash([4.5 / zoom, 4.0 / zoom]);
      ctx.strokeText(sl.char, 0, sl.baselineOffset);
      ctx.restore();
    });
  }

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
    ctx.arc(ox, oy, 6.4 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = pal.accentOchre;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ox, oy, 3.2, 0, Math.PI * 2);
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
      ctx.arc(ox, oy, 6.8 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = pal.accentRed;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ox, oy, 3.4, 0, Math.PI * 2);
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

  // 4b. Tyrkysové bonusové kvízové guličky (?)
  state.quizOrbs.forEach((orb) => {
    if (orb.taken) return;
    const sl = state.slots[orb.slotIdx];
    const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
    const qx = sl.curX + orb.lx * wScale;
    const qy = sl.curY + orb.ly;
    const pulse = 1 + Math.sin(now * 1.4 + 0.8) * 0.11;

    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(isRevealed ? 0 : -state.theta);

    ctx.beginPath();
    ctx.arc(0, 0, 7.2 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = pal.accentQuiz;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = pal.accentQuiz;
    ctx.fill();

    ctx.fillStyle = '#F3F1EC';
    ctx.font = '700 7.2px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 0.5);
    ctx.restore();
  });

  // 5. Rizikové čierne guličky
  state.hazards.forEach((hz) => {
    const sl = state.slots[hz.slotIdx];
    const wScale = sl.wdthSupported ? 1 + ((sl.extWdth - 100) / 100) * state.extAmount : 1;
    const hx = sl.curX + hz.lx * wScale;
    const hy = sl.curY + hz.ly;

    ctx.save();
    ctx.beginPath();
    ctx.arc(hx, hy, 6.4, 0, Math.PI * 2);
    ctx.fillStyle = pal.bg;
    ctx.fill();
    ctx.strokeStyle = pal.accentRed;
    ctx.lineWidth = 1.1;
    ctx.setLineDash([2.2, 2]);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = pal.accentRed;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(hx - 2.3, hy - 2.3);
    ctx.lineTo(hx + 2.3, hy + 2.3);
    ctx.moveTo(hx + 2.3, hy - 2.3);
    ctx.lineTo(hx - 2.3, hy + 2.3);
    ctx.stroke();
    ctx.restore();
  });

  // 6. MINIMALISTICKÉ OTOČNÉ KOLIESKO (bez vonkajšieho obrysu; červená bodka menšia než stredová)
  const visR = getCurrentVisualRadius();
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.spinAngle);

  // Čisté tmavé telo kolieska — BEZ vonkajšieho obrysu
  ctx.beginPath();
  ctx.arc(0, 0, visR, 0, Math.PI * 2);
  ctx.fillStyle = pal.wheelBody;
  ctx.fill();

  // Vnútorný stredový bod (väčší)
  const hubR = visR * 0.25;
  ctx.beginPath();
  ctx.arc(0, 0, hubR, 0, Math.PI * 2);
  ctx.fillStyle = pal.wheelHub;
  ctx.fill();

  // Maličká červená bodka pri obvode (menšia než vnútorná stredová bodka!)
  const pipR = hubR * 0.62;
  ctx.beginPath();
  ctx.arc(visR * 0.64, 0, pipR, 0, Math.PI * 2);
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

  // 8. In-canvas HUD (vrátane SKÓRE a počtu guličiek — vždy viditeľné aj vo FULLSCREENE!)
  ctx.save();
  const deg = ((Math.round((state.theta * 180) / Math.PI) % 360) + 360) % 360;
  const sl0 = state.slots[0];
  const liveWght = Math.round(sl0.baseWght + (sl0.boldWght - sl0.baseWght) * state.boldAmount);
  const liveWdth = sl0.wdthSupported ? Math.round(100 + (sl0.extWdth - 100) * state.extAmount) : null;
  const redTaken = state.redOrbs.filter((o) => o.taken).length;
  const ochTaken = state.ochreOrbs.filter((o) => o.taken).length;
  const quizDone = state.quizOrbs.filter((o) => o.taken).length;

  // Kompaktná bodová lišta v ľavom hornom rohu plátna
  ctx.fillStyle = 'rgba(24, 24, 23, 0.76)';
  ctx.fillRect(14, 12, 318, 30);
  ctx.strokeStyle = 'rgba(216, 212, 202, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(14, 12, 318, 30);

  ctx.font = '700 12px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#F3F1EC';
  ctx.fillText(`SKÓRE ${String(state.score).padStart(4, '0')}`, 24, 31);

  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = pal.accentRed;
  ctx.fillText(`● ${redTaken}/${state.redOrbs.length}`, 128, 31);
  ctx.fillStyle = pal.accentOchre;
  ctx.fillText(`● ${ochTaken}/${state.ochreOrbs.length}`, 188, 31);
  ctx.fillStyle = pal.accentQuiz;
  ctx.fillText(`? ${quizDone}/${state.quizOrbs.length}`, 248, 31);

  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = 'rgba(216, 212, 202, 0.72)';
  const styleTag = sl0.italicSupported ? (state.isItalic ? ' · ITALIC' : ' · REGULAR') : '';
  const axisReadout = (liveWdth ? `WGHT ${liveWght} · WDTH ${liveWdth}%` : `WGHT ${liveWght}`) + styleTag;
  ctx.fillText(`${lvl.chapter}  ·  ${axisReadout}  ·  ${String(deg).padStart(3, '0')}°`, 18, 60);

  const listStartY = 82;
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
    ctx.fillText(`KERNING: ${state.kernEm} / 1000 EM (MIN ${state.kernMin})`, 18, microY);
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
    ctx.fillText(`PREKLAD: ${state.leadEm > 0 ? '+' : ''}${state.leadEm} (MIN ${state.leadMin})`, 18, microY);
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
    ctx.fillText('BOLD + PRIECHOD [SPACE]', barX, H - 78);
    ctx.fillStyle = 'rgba(216, 212, 202, 0.16)';
    ctx.fillRect(barX, H - 70, 146, 6);
    ctx.fillStyle = state.boldAmount > 0.2 ? pal.accentRed : '#B8B3A8';
    ctx.fillRect(barX, H - 70, Math.round(1.46 * state.boldEnergy), 6);
    barX += 166;
  }
  if (sl0.wdthSupported && lvl.abilities.extended) {
    ctx.fillStyle = state.extAmount > 0.2 ? pal.accentOchre : 'rgba(216, 212, 202, 0.72)';
    ctx.fillText(`EXTENDED WDTH [E]: ${liveWdth}%`, barX, H - 68);
    barX += 178;
  }
  if (sl0.italicSupported && lvl.abilities.italic) {
    ctx.fillStyle = state.isItalic ? pal.accentOchre : 'rgba(216, 212, 202, 0.72)';
    ctx.fillText(`REZ [I]: ${state.isItalic ? 'KURZÍVA' : 'REGULAR'}`, barX, H - 68);
  }

  // Jemný ukazovateľ náklonu (vodováha) pri zapnutom senzore
  if (state.tiltEnabled && state.phase === 'playing') {
    const bxHud = W - 44;
    const byHud = H - 96;
    const rHud = 20;
    ctx.save();
    ctx.beginPath();
    ctx.arc(bxHud, byHud, rHud, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(24, 24, 23, 0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(216, 212, 202, 0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Krížik stredu
    ctx.beginPath();
    ctx.moveTo(bxHud - 5, byHud);
    ctx.lineTo(bxHud + 5, byHud);
    ctx.moveTo(bxHud, byHud - 5);
    ctx.lineTo(bxHud, byHud + 5);
    ctx.strokeStyle = 'rgba(216, 212, 202, 0.24)';
    ctx.stroke();

    // Poloha bubliny náklonu
    const dxB = Math.max(-1, Math.min(1, state.tiltX / 24)) * (rHud - 5);
    const dyB = state.tiltMode === 'labyrinth'
      ? Math.max(-1, Math.min(1, state.tiltY / 24)) * (rHud - 5)
      : 0;
    ctx.beginPath();
    ctx.arc(bxHud + dxB, byHud + dyB, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = pal.accentRed;
    ctx.fill();
    ctx.restore();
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
    const diagKey = orbKey(lvl.id, 'diag', 'solved');
    if (!state.collectedKeys.has(diagKey)) {
      state.collectedKeys.add(diagKey);
      const bonus = Math.max(80, 250 - (state.diagTries - 1) * 50);
      state.score += bonus;
    }
    haptic([20, 35, 35]);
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
    haptic([42]);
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
    if (!state.tiltEnabled) releaseWakeLock();
    return;
  }
  if (state.isPseudoFs) {
    state.isPseudoFs = false;
    wrap.classList.remove('is-pseudo-fs');
    document.body.classList.remove('is-gr-pseudo-fs');
    if (!state.tiltEnabled) releaseWakeLock();
    requestAnimationFrame(resizeCanvas);
    return;
  }

  requestWakeLock();
  if (wrap.requestFullscreen) {
    wrap.requestFullscreen().catch(() => {
      state.isPseudoFs = true;
      wrap.classList.add('is-pseudo-fs');
      document.body.classList.add('is-gr-pseudo-fs');
      requestAnimationFrame(resizeCanvas);
    });
  } else {
    state.isPseudoFs = true;
    wrap.classList.add('is-pseudo-fs');
    document.body.classList.add('is-gr-pseudo-fs');
    requestAnimationFrame(resizeCanvas);
  }
}

function answerBonusQuiz(optionIdx) {
  const q = state.activeQuiz;
  if (!q) return;
  const chosen = q.options[optionIdx];
  q.answered = true;
  state.activeQuiz = null;

  if (chosen && chosen.isCorrect) {
    state.score += 150;
    state.boldEnergy = 100;
    haptic([18, 30, 28]);
    if (state.kernTimer > 0) state.kernTimer = Math.min(10.0, state.kernTimer + 4.0);
    if (state.leadTimer > 0) state.leadTimer = Math.min(10.0, state.leadTimer + 4.0);
    showToast(`SPRÁVNE (+150 b · 100 % BOLD): ${q.why}`, 3.8);
  } else {
    const rightOpt = q.options.find((o) => o.isCorrect);
    showToast(`BEZ TRESTU · SPRÁVNE: ${rightOpt ? rightOpt.text : q.why}`, 4.2);
  }

  updateHudReadouts();
  renderSidePanel();
}

function skipBonusQuiz() {
  if (!state.activeQuiz) return;
  state.activeQuiz.answered = true;
  state.activeQuiz = null;
  renderSidePanel();
}

function updateHudReadouts() {
  if (!rootEl) return;
  const redTaken = state.redOrbs.filter((o) => o.taken).length;
  const ochTaken = state.ochreOrbs.filter((o) => o.taken).length;
  const quizTaken = state.quizOrbs.filter((o) => o.taken).length;

  const scoreEl = rootEl.querySelector('#gr2-score');
  const redEl = rootEl.querySelector('#gr2-red');
  const ochEl = rootEl.querySelector('#gr2-och');
  const quizEl = rootEl.querySelector('#gr2-quiz');
  if (scoreEl) scoreEl.textContent = String(state.score);
  if (redEl) redEl.textContent = `${redTaken}/${state.redOrbs.length}`;
  if (ochEl) ochEl.textContent = `${ochTaken}/${state.ochreOrbs.length}`;
  if (quizEl) quizEl.textContent = `${quizTaken}/${state.quizOrbs.length}`;
}

function renderSidePanel() {
  const slot = rootEl?.querySelector('#gr-side-slot');
  if (!slot) return;
  const lvl = getLevel();

  if (state.phase === 'loading') {
    slot.innerHTML = '';
    return;
  }

  // Aktívna 1-otázková tyrkysová bonusová karta (priorita priamo v rohu, bez straty fullscreenu!)
  if (state.activeQuiz) {
    const q = state.activeQuiz;
    const optsHtml = q.options.map((opt, i) => `
      <button type="button" class="gr-side-tag gr-quiz-opt" data-quiz-idx="${i}">
        <strong>${i + 1}.</strong>
        <span>${opt.text}</span>
      </button>
    `).join('');

    slot.innerHTML = `
      <aside class="gr-corner-panel is-quiz">
        <div class="gr-corner-head">
          <span style="color: #4EC4B4;">? BONUSOVÁ OTÁZKA (+150 b)</span>
          <button type="button" class="gr-mini-close" id="btn-gr2-quiz-skip" title="Preskočiť [Esc]">×</button>
        </div>
        <div class="gr-quiz-question">${q.question}</div>
        <div class="gr-side-tag-list">${optsHtml}</div>
        <div class="gr-corner-sub" style="margin-top: 8px;">Klávesy 1–3 · Za chybu nie je trest</div>
      </aside>
    `;

    slot.querySelectorAll('[data-quiz-idx]').forEach((btn) => {
      btn.addEventListener('click', () => answerBonusQuiz(Number(btn.dataset.quizIdx)));
    });
    slot.querySelector('#btn-gr2-quiz-skip')?.addEventListener('click', skipBonusQuiz);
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

/**
 * Vytvorí hlavný DOM skelet (vrátane #gr-arena-wrap) PRESNE RAZ pri mount().
 * Pri prepínaní kôl sa #gr-arena-wrap NIKDY nenahrádza -> natívny FULLSCREEN nikdy nevypadne!
 */
function ensureShellMounted() {
  if (!rootEl || state.shellMounted) return;
  state.shellMounted = true;

  rootEl.innerHTML = `
    <div class="module-header">
      <div class="module-title-group">
        <h2>05 / GLYPH // ROLL 4.0</h2>
        <p id="gr-header-sub">Načítavam kampaň…</p>
      </div>
      <div class="module-controls">
        <div class="hud-strip">
          <div class="hud-item">● ČERVENÉ<strong id="gr2-red">0/3</strong></div>
          <div class="hud-item">● OKROVÉ<strong id="gr2-och">0/2</strong></div>
          <div class="hud-item">? KVÍZ<strong id="gr2-quiz">0/1</strong></div>
          <div class="hud-item">SKÓRE<strong id="gr2-score">0</strong></div>
        </div>
        <div class="segmented-bar" id="gr-lvl-tabs" role="group" aria-label="Kolá kampane"></div>
        <button type="button" class="btn" id="btn-gr2-shuffle" title="Namieša úplne novú 5-kolovú kombináciu písiem a úloh">NOVÁ ZOSTAVA ↻</button>
        <button type="button" class="btn" id="btn-gr2-fs">FULLSCREEN [F]</button>
      </div>
    </div>

    <div class="gr-arena-wrap" id="gr-arena-wrap" style="background-color: ${PALETTES[state.paletteKey].bg};">
      <canvas id="glyph-roll-canvas" class="gr-vector-canvas"></canvas>

      <div id="gr-side-slot"></div>

      <div class="gr-dock">
        <div class="gr-dock-left" id="gr-dock-left"></div>
        <div class="gr-dock-right">
          <button type="button" class="btn" id="btn-gr2-tilt" title="Zapne ovládanie náklonom telefónu">NÁKLON: VYP</button>
          <button type="button" class="btn" id="btn-gr2-tilt-mode" hidden title="Prepína režim Labyrint 360° a Volant">LABYRINT</button>
          <button type="button" class="btn" id="btn-gr2-calib" hidden title="Nastaví aktuálnu polohu telefónu ako nulu">◎ NULA</button>
          <button type="button" class="btn" id="btn-gr2-pal" title="Prepína jemný (proti kinetóze) a stredný kontrast">JEMNÝ</button>
          <button type="button" class="btn" id="btn-gr2-reset" title="Vrátiť koliesko na štart [Backspace]">↺</button>
          <button type="button" class="btn" id="btn-gr2-fs-inner" title="Fullscreen [F]">⛶</button>
        </div>
      </div>
    </div>

    <div class="press-inspector" style="margin-top: 14px;">
      <div class="feedback-status">ZADANIE KOLA · ČERVENÉ = ANATÓMIA · OKROVÉ = VARIABILNÝ BONUS · ? TYRKYSOVÉ = RÝCHLA OTÁZKA (+150 b)</div>
      <p class="feedback-note" id="gr-brief-text" style="font-size: 14px; margin-top: 6px;"></p>
    </div>
  `;

  rootEl.querySelector('#btn-gr2-shuffle')?.addEventListener('click', startNewCampaign);
  rootEl.querySelector('#btn-gr2-fs')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-fs-inner')?.addEventListener('click', toggleFullscreen);
  rootEl.querySelector('#btn-gr2-reset')?.addEventListener('click', resetBallToSpawn);
  rootEl.querySelector('#btn-gr2-pal')?.addEventListener('click', () => {
    state.paletteKey = state.paletteKey === 'calm' ? 'medium' : 'calm';
    syncLevelUI();
  });
  rootEl.querySelector('#btn-gr2-tilt')?.addEventListener('click', toggleTilt);
  rootEl.querySelector('#btn-gr2-tilt-mode')?.addEventListener('click', toggleTiltMode);
  rootEl.querySelector('#btn-gr2-calib')?.addEventListener('click', calibrateTilt);

  bindCanvasPinchGestures(rootEl.querySelector('#glyph-roll-canvas'));
}

function bindHoldBtn(el, keyName) {
  if (!el) return;
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[keyName] = true; });
  const off = () => { keys[keyName] = false; };
  el.addEventListener('pointerup', off);
  el.addEventListener('pointerleave', off);
  el.addEventListener('pointercancel', off);
}

/**
 * Aktualizuje iba vnútorné ovládacie prvky bez prestavby #gr-arena-wrap (zachováva Fullscreen!).
 */
function syncLevelUI() {
  if (!rootEl) return;
  ensureShellMounted();

  const lvl = getLevel();
  if (!lvl) return;

  const subEl = rootEl.querySelector('#gr-header-sub');
  if (subEl) subEl.textContent = `${lvl.chapter} · 0${state.levelIdx + 1} / ${lvl.title}`;

  const briefEl = rootEl.querySelector('#gr-brief-text');
  if (briefEl) briefEl.textContent = lvl.brief;

  const arenaEl = rootEl.querySelector('#gr-arena-wrap');
  if (arenaEl) arenaEl.style.backgroundColor = PALETTES[state.paletteKey].bg;

  const palBtn = rootEl.querySelector('#btn-gr2-pal');
  if (palBtn) palBtn.textContent = PALETTES[state.paletteKey].name;

  const tiltBtn = rootEl.querySelector('#btn-gr2-tilt');
  const tiltModeBtn = rootEl.querySelector('#btn-gr2-tilt-mode');
  const calibBtn = rootEl.querySelector('#btn-gr2-calib');
  if (tiltBtn) {
    tiltBtn.textContent = state.tiltEnabled ? 'NÁKLON: ZAP' : 'NÁKLON: VYP';
    tiltBtn.classList.toggle('btn-primary', state.tiltEnabled);
  }
  if (tiltModeBtn) {
    tiltModeBtn.hidden = !state.tiltEnabled;
    tiltModeBtn.textContent = state.tiltMode === 'labyrinth' ? 'LABYRINT 360°' : 'VOLANT';
  }
  if (calibBtn) {
    calibBtn.hidden = !state.tiltEnabled;
  }

  const tabsEl = rootEl.querySelector('#gr-lvl-tabs');
  if (tabsEl) {
    tabsEl.innerHTML = state.campaign.map((l, i) => `
      <button type="button" class="seg-btn ${i === state.levelIdx ? 'is-active' : ''}" data-gr2-lvl="${i}">
        0${i + 1}
      </button>
    `).join('');
    tabsEl.querySelectorAll('[data-gr2-lvl]').forEach((b) => {
      b.addEventListener('click', () => loadLevel(Number(b.dataset.gr2Lvl), false));
    });
  }

  const sl0 = state.slots[0];
  const showExtendedBtn = lvl.abilities.extended && (!sl0 || sl0.wdthSupported);
  const kernControls = lvl.abilities.kerning
    ? `
      <div class="gr-micro-group">
        <span class="gr-micro-lbl">${state.isTouchDevice ? 'KERNING [PINCH]' : 'KERNING [ALT+←/→]'}</span>
        <button type="button" class="btn" id="btn-gr2-k-minus">−20</button>
        <button type="button" class="btn" id="btn-gr2-k-plus">+20</button>
      </div>
    `
    : '';
  const leadControls = lvl.abilities.leading
    ? `
      <div class="gr-micro-group">
        <span class="gr-micro-lbl">${state.isTouchDevice ? 'PREKLAD [PINCH]' : 'PREKLAD [ALT+↑/↓]'}</span>
        <button type="button" class="btn" id="btn-gr2-l-minus">−20</button>
        <button type="button" class="btn" id="btn-gr2-l-plus">+20</button>
      </div>
    `
    : '';

  const dockLeft = rootEl.querySelector('#gr-dock-left');
  if (dockLeft) {
    dockLeft.innerHTML = `
      <button type="button" class="btn" id="btn-gr2-rot-l">← DOĽAVA</button>
      <button type="button" class="btn" id="btn-gr2-rot-r">DOPRAVA →</button>
      ${showExtendedBtn ? '<button type="button" class="btn" id="btn-gr2-ext">EXTENDED WDTH [E]</button>' : ''}
      ${lvl.abilities.italic ? `<button type="button" class="btn ${state.isItalic ? 'btn-primary' : ''}" id="btn-gr2-ital">${state.isItalic ? 'KURZÍVA [I / R]' : 'REGULAR [I]'}</button>` : ''}
      ${lvl.abilities.bold ? '<button type="button" class="btn" id="btn-gr2-bold">BOLD + PRIECHOD [SPACE]</button>' : ''}
      ${kernControls}
      ${leadControls}
    `;

    bindHoldBtn(dockLeft.querySelector('#btn-gr2-rot-l'), 'left');
    bindHoldBtn(dockLeft.querySelector('#btn-gr2-rot-r'), 'right');
    bindHoldBtn(dockLeft.querySelector('#btn-gr2-ext'), 'extended');
    bindHoldBtn(dockLeft.querySelector('#btn-gr2-bold'), 'bold');
    dockLeft.querySelector('#btn-gr2-ital')?.addEventListener('click', toggleItalic);
    dockLeft.querySelector('#btn-gr2-k-minus')?.addEventListener('click', () => adjustKerning(-20));
    dockLeft.querySelector('#btn-gr2-k-plus')?.addEventListener('click', () => adjustKerning(20));
    dockLeft.querySelector('#btn-gr2-l-minus')?.addEventListener('click', () => adjustLeading(-20));
    dockLeft.querySelector('#btn-gr2-l-plus')?.addEventListener('click', () => adjustLeading(20));
  }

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
  state.shellMounted = false;
  state.activeQuiz = null;
  state.isTouchDevice = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window);
  state.tiltEnabled = false;
  state.tiltCalibrated = false;
  keys.left = false;
  keys.right = false;
  keys.bold = false;
  keys.extended = false;

  kd = (e) => {
    const lvl = getLevel();
    if (!lvl) return;

    // Rýchle odpovedanie klávesmi 1–3 pri otvorenej kvízovej guličke (?)
    if (state.activeQuiz) {
      if (e.key === '1') { e.preventDefault(); answerBonusQuiz(0); return; }
      if (e.key === '2') { e.preventDefault(); answerBonusQuiz(1); return; }
      if (e.key === '3') { e.preventDefault(); answerBonusQuiz(2); return; }
      if (e.key === 'Escape') { e.preventDefault(); skipBonusQuiz(); return; }
      return;
    }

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
    else if (e.key === 'i' || e.key === 'I') { e.preventDefault(); toggleItalic(); }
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
    else if (e.key === 'Backspace' || (e.shiftKey && (e.key === 'r' || e.key === 'R'))) {
      e.preventDefault();
      resetBallToSpawn();
    }
    else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      if (lvl.abilities.italic && state.isItalic) {
        setItalic(false);
      } else if (lvl.abilities.italic) {
        showToast('UŽ SI V REGULAR · KURZÍVU ZAPNEŠ CEZ [I] · ŠTART = [BACKSPACE]', 2.2);
      } else {
        resetBallToSpawn();
      }
    }
  };

  ku = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    else if (e.key === ' ') keys.bold = false;
    else if (e.key === 'e' || e.key === 'E') keys.extended = false;
  };

  resizeHandler = () => {
    resizeCanvas();
    if (state.tiltEnabled) state.tiltCalibrated = false;
  };
  fsHandler = () => requestAnimationFrame(resizeCanvas);
  visHandler = () => {
    if (document.visibilityState === 'visible' && (state.tiltEnabled || document.fullscreenElement || state.isPseudoFs)) {
      requestWakeLock();
    }
  };

  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);
  window.addEventListener('resize', resizeHandler);
  window.addEventListener('orientationchange', resizeHandler);
  document.addEventListener('fullscreenchange', fsHandler);
  document.addEventListener('visibilitychange', visHandler);

  ensureShellMounted();
  startLoop();
  startNewCampaign();
}

export function unmount() {
  stopLoop();
  loadToken += 1;
  state.shellMounted = false;
  state.activeQuiz = null;
  if (kd) window.removeEventListener('keydown', kd);
  if (ku) window.removeEventListener('keyup', ku);
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler);
    window.removeEventListener('orientationchange', resizeHandler);
  }
  if (fsHandler) document.removeEventListener('fullscreenchange', fsHandler);
  if (visHandler) document.removeEventListener('visibilitychange', visHandler);
  if (orientHandler) window.removeEventListener('deviceorientation', orientHandler, true);
  activePointers.clear();
  releaseWakeLock();
  document.body.classList.remove('is-gr-pseudo-fs');
  if (document.fullscreenElement) document.exitFullscreen?.();
  kd = null;
  ku = null;
  resizeHandler = null;
  fsHandler = null;
  visHandler = null;
  orientHandler = null;
  rootEl = null;
  context = null;
}
