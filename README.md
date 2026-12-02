# krempizza.hu – új weboldal (Astro + Vercel)

Statikus weboldal a Krém Pizzériának. Design: Strix Development template (`beta.strixdevelopment.net/krem-pizzeria`), tartalom: a régi krempizza.hu.

## Indítás helyben

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # kész oldal a dist/ mappában
```

## Heti ebédmenü frissítése (hetente)

Egyetlen fájl: `src/data/heti-menu.json`

- `hetfo`: a hét hétfője (ÉÉÉÉ-HH-NN). Ebből jelöli az oldal a mai levest.
- `datum`: ahogy a héten kiírjuk, pl. `"12.07. – 12.11."`
- `ar`: a menü ára forintban (szám, pl. `3190`)
- `levesek`: 5 sor, naponta egy leves
- `foetelek`: az egész héten választható főételek (`megj` = apró szöveg alatta, nem kötelező)

Mentés → commit → a Vercel magától frissíti az oldalt (kb. 1 perc).

## Étlap módosítása

`src/data/etlap.json` – kategóriák és tételek. Egy tétel:

```json
{ "name": "MARGHERITA", "price": 2890, "desc": "magyar leírás", "descEn": "angol leírás", "image": "/img/etlap/voros-pizzak-margherita.webp" }
```

Kép nem kötelező. Új kép: 240×240 px, webp, a `public/img/etlap/` mappába.
A letölthető PDF étlap: `public/etlap.pdf` (cseréld le, ha új étlap készül).

## Egyéb tartalmak

| Mit | Hol |
|---|---|
| Telefon, e-mail, cím, nyitvatartás, Wolt link | `src/data/site.json` |
| Főoldali „Különlegességeink” és „Kiemelt ajánlataink” | `src/data/kiemelt.json` |
| Főoldali étlap-ízelítő (mely kategóriák, hány tétel) | `src/data/kiemelt.json` → `fooldalEtlap` |
| Vendégvélemények (üres = a blokk nem látszik) | `src/data/kiemelt.json` → `velemenyek` |
| Galéria | `src/data/galeria.json` + `public/img/gallery/` |
| Jogi oldalak | `src/legal/*.md` |

Vélemény formátuma (csak valódi, pl. Google-értékelésből, a vendég hozzájárulásával):
`{ "nev": "Anna", "szoveg": "…", "forras": "Google", "csillag": 5 }`

## Betűtípus

A template címsor-betűje a **HollieScript Pro** (fizetős). Amíg nincs hozzá webes licenc, a szabad **Damion** fut helyette.
Ha megvan a licenc és a fájl: tedd a `public/fonts/HollieScriptPro.woff2` helyre, és add hozzá a `src/styles/global.css` elejére:

```css
@font-face { font-family: "HollieScriptPro"; src: url("/fonts/HollieScriptPro.woff2") format("woff2"); font-display: swap; }
```

## Átállás a régi WordPress oldalról

A régi URL-ek 301-es átirányítása a `vercel.json`-ban van (`/heti-napi-menu/` → `/ebedajanlat/`, `/krem-pizzeria-etlap/` → `/etlap/`, régi PDF-ek).
A domain átállítása után a Google Search Console-ban küldd be a `https://krempizza.hu/sitemap.xml` oldaltérképet.

Az oldal nem használ sütit és követőkódot (a betűtípusok helyben vannak, a Google Térkép csak kattintásra töltődik be), ezért nem kell cookie-banner.
