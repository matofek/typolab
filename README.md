# TYPO // LAB

Modulárna edukačná webová aplikácia pre výučbu typografie, histórie písma a konštrukcie znakov.

## Štruktúra
- `index.html` – hlavný skelet a horná lišta
- `css/style.css` – švajčiarska typografická mriežka a farebná paleta (bez `#ffffff` a `#000000`)
- `js/app.js` – jadro a register herných modulov
- `js/store.js` – lokálne ukladanie skóre a sérií (`localStorage`)
- `js/modules/chrono.js` – Modul 01: **CHRONO // AXIS** (vizuálna chronológia písma)

## Spustenie
Aplikácia používa natívne ES6 moduly (`type="module"`), preto vyžaduje HTTP server (napr. GitHub Pages alebo lokálne):

```bash
python3 -m http.server 8080
```

## Pridanie nového modulu
1. Vytvor nový súbor v `js/modules/<nazov>.js`, ktorý exportuje funkcie `mount(container, context)` a `unmount()`.
2. Zaregistruj modul v poli `MODULES` v `js/app.js`.
