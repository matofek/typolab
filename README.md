# TYPO // LAB (v3)

Modulárna edukačná webová aplikácia v švajčiarskej typografickej estetike (archívny papier `#F3F1EC`, tlačiarenská čerň `#181817`, rumelková `#D13223`) pre výučbu typografie, histórie písma, proporcií a predtlačovej korektúry.

## Herné moduly
1. **01 CHRONO // AXIS** (`js/modules/chrono.js`) — Vizuálna chronológia vývoja písma s taktilnými kartami, podporou Drag & Drop, klikania na sloty, klávesnice a režimom *Naslepo*.
2. **02 SPEC // MATRIX** (`js/modules/matrix.js`) — Proporcie písma (`Condensed / Normal / Extended`, `Monolinear / Medium / Dynamic`, `Low / Standard / High x-height`) vykreslené v **reálnych optických fontoch** so živým meraním `CAP`, `X-HEIGHT %`, `BASELINE` a `DESC` cez Canvas API.
3. **03 IMPRIMATUR // PRESS** (`js/modules/press.js`) — Akčná predtlačová korektúra proti zostupujúcemu tlačovému valcu (5 reálnych tlačových artefaktov: vizitka, plagát, knižná strana, navigačná tabuľa, tiráž).
4. **04 TYPE // DECK** (`js/modules/deck.js`) — Taktická kartová hra inšpirovaná *Balatro / Slay the Spire* (5 eskalujúcich klientov až po Final Bossa, funkčné synergie, antivzory a ateliérové vylepšenia medzi kolami).
5. **05 PILCROW // GRID** (`js/modules/pilcrow.js`) — Priestorový logický hlavolam na sadzobnej mriežke (6 matematicky overených levelov: kerningové mosty, rieky v bloku, rez Condensed, pevné medzery).

## Spustenie
Aplikácia používa natívne ES6 moduly (`type="module"`), preto vyžaduje HTTP server (GitHub Pages alebo lokálne):

```bash
python3 -m http.server 8080
```
