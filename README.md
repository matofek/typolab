# TYPO // LAB

Modulárna edukačná webová aplikácia pre výučbu typografie, histórie písma, konštrukcie a proporcií.

## Moduly
- **01 CHRONO // AXIS** (`js/modules/chrono.js`) — Vizuálna chronológia vývoja písma s taktilnými kartami, podporou Drag & Drop, klikaním na sloty aj klávesnicou + režimom *Naslepo*.
- **02 SPEC // MATRIX** (`js/modules/matrix.js`) — Proporcie písma (`Condensed / Normal / Extended`, `Monolinear / Medium / Dynamic`, `Low / Standard / High x-height`) s vlastným parametrickým SVG generátorom vzorníka `H d o p` v režimoch *Vizuálna kalibrácia*, *Funkčný brief* a *Mix*.

## Štruktúra
- `index.html` – hlavný skelet a navigácia modulov
- `css/style.css` – švajčiarska mriežka + taktilný kartový systém (archívny papier `#F3F1EC`, tlačiarenská čerň `#181817`, rumelková `#D13223`)
- `js/app.js` – jadro a register herných modulov
- `js/store.js` – lokálne ukladanie skóre a sérií (`localStorage`)

## Spustenie
Aplikácia používa natívne ES6 moduly (`type="module"`), preto vyžaduje HTTP server (GitHub Pages alebo lokálne):

```bash
python3 -m http.server 8080
```
