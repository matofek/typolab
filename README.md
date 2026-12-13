# TYPO // LAB (v4 — Prototypová aréna)

Modulárna edukačná webová aplikácia v švajčiarskej estetike (archívny papier `#F3F1EC`, tlačiarenská čerň `#181817`, rumelková `#D13223`).

## Moduly 01–04 (Klasika & Stratégia)
- **01 CHRONO // AXIS** — Vizuálna chronológia písma s Drag & Drop kartami.
- **02 SPEC // MATRIX** — Proporcie reálnych fontov so živým Canvas meraním metrík.
- **03 IMPRIMATUR // PRESS** — Akčná korektúra proti zostupujúcemu tlačovému valcu.
- **04 TYPE // DECK** — Taktická kartová hra (synergie a uzávierky).

## Moduly 05–08 (Nové 60 FPS fyzikálne prototypy)
- **05 GLYPH // ROLL** (`js/modules/glyphRoll.js`) — Obrovské svetlé písmeno na tmavom pozadí, tmavá gulička s gravitáciou a otáčanie písmena okolo osi guličky (Distance Field kolízie nad reálnymi fontami + Bold Boost + režim Hmla/Zoom).
- **06 AXIS // JUMP** (`js/modules/axisJump.js`) — Plošinovka s 4 osami variabilného písma (`x-height`, `Width`, `Weight`, `Italic`) prepínanými naživo klávesmi `1–4`.
- **07 SERIF // SHIFT** (`js/modules/serifShift.js`) — Prepínanie celého levelu medzi `Groteskom` (Wall-Jump + odolnosť voči halácii), `Antikvou` (pätkové rímsy + dolné doťahy) a `Didotom` (vlasové ťahy v svetle miznú).
- **08 COUNTER // FLIP** (`js/modules/counterFlip.js`) — Figúra ↔ pozadie plošinovka s prevracaním do vnútra písma (`F`/`Shift`) a prepínaním apertúry (`E`).
