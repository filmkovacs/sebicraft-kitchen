# SebiCraft Kitchen

Háromnyelvű (magyar, angol, olasz) receptes webapp Sebinek. Telefonra tehető (PWA), internet nélkül is működik, és nincs regisztráció: minden a telefonon tárolódik.

**Cím:** https://filmkovacs.github.io/sebicraft-kitchen/

## Mi van benne
- 94 recept 7 kategóriában: 70 azonnal, 24 titkos recept, ami 2026. december 28-tól minden hétfőn hármasával nyílik meg.
- Öt választható világ: Kocka, Varázs, Roller, E-motor, Gép.
- Keresés, szűrők (idő, sütő, „Mi ne legyen benne?”), adagszámláló, főző mód időzítővel, bevásárlólista, kedvencek, saját receptek, rangok és jelvények, nyomtatás QR-kóddal.

## Fájlok
- `index.html`, `app.css`, `app.js` (működés), `art.js` (pixeles rajzok és világok)
- `data/ing.js` (hozzávalók szótára három nyelven), `data/r-*.js` (receptek kategóriánként)
- `sw.js` (offline működés), `manifest.webmanifest`, `icons/`, `vendor/qrcode.js` (MIT licenc)

## Új recept hozzáadása
Másold le egy meglévő receptet a megfelelő `data/r-*.js` fájlban. A hozzávalók kulcsa a `data/ing.js`-ben legyen. Egy lépésben a `{10}` 10 perces időzítőt jelent. A `w:3` a 3. héten nyíló titkos recept.

**Kiadás előtt emeld a `VERSION` értékét az `sw.js`-ben**, különben a telefon a régi változatot mutatja.

## Tesztelés
A dátumfüggő részek a `?nap=ÉÉÉÉ-HH-NN` paraméterrel próbálhatók ki, például `?nap=2027-01-05`.
