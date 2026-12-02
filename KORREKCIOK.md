# Javítások és döntések az átvett tartalomban

A tartalom a régi krempizza.hu-ról jött. Árak és tételek változatlanok. Ezeket javítottam vagy döntöttem el.

## Nyitvatartás

A régi oldalon két változat szerepel. Az alábbit használtam, mert ez van a Kapcsolat oldalon, az étlap fejlécében és külső listázókon (nyitva.hu, mtaki.hu) is:

- H–Cs: 11:30–21:30 (konyha 20:45)
- P–Szo: 11:30–22:00 (konyha 21:30)
- V: 11:30–21:30 (konyha 20:45)

A másik változat (21:45 / 22:30) a főoldal láblécében volt. Ha az a jó (pl. nyári nyitvatartás), egy helyen kell átírni: `src/data/site.json`.

## Hibák a régi oldalon

- Az „Asztalfoglalás” gomb hiányos számot hívott (`+3620554488`). Javítva: +36 20 55 44 888.
- A főoldalon 2 990 Ft-os ebédár szerepelt, a heti menüképen 3 190 Ft. A 3 190 Ft maradt.
- Az étlapon a GORGONZOLÁS GNOCCHI és a GNOCCHI SORRENTINA a gombás strozzapreti fotóját mutatta, ezért ezek most kép nélkül jelennek meg.
- Az adatvédelmi tájékoztatóból hiányoztak a törvények évszámai. Pótolva: 2001. évi CVIII., 2008. évi XLVIII., 2011. évi CXII.; a sütiszabályzatban: „201 évi” → 2001. évi.

## Helyesírás (étlap)

| Eredeti | Javítva |
|---|---|
| prámai sonka | pármai sonka |
| piritott | pirított |
| arrugula | arugula |
| Calabra Spinata (angol leírás) | Calabra Spianata |
| fried chanterelle mushrooms (csiperkéhez) | fried champignon mushrooms |
| parmesan, basil, parmesan | parmesan, basil |
| fior di lattte | fior di latte |
| RAGU BOLOGNASE | RAGU BOLOGNESE |
| foghagyma | fokhagyma |
| King prowns | king prawns |
| parmesam / parmazán | parmesan / parmezán |
| paracicsom | paradicsom |
| smoaked | smoked |
| PUMPIN GNOCCHI / pumpkin seads | pumpkin gnocchi / pumpkin seeds |
| buttter | butter |
| koktélparadicson | koktélparadicsom |
| wallnuts | walnuts |
| ball prepper | bell pepper |
| GOAT CHESSE | GOAT CHEESE |
| sárgrakrém / pastrycream | sárgakrém / pastry cream |
| GNOCCI | GNOCCHI |
| JAGERMAISTER | JÄGERMEISTER |
| PINOT GRIGIIO | PINOT GRIGIO |
| TRULLi | TRULLI |
| BWT vízszénsavas víz | BWT szénsavas víz |
| aszaltparadicsom / füstöltsajt | aszalt paradicsom / füstölt sajt |
| szervízdíj, feltűntetett, izlését | szervizdíj, feltüntetett, ízlését |
| kíváló mínőségű | kiváló minőségű |

Ezen felül vesszők körüli szóközöket rendeztem, és a PDF-ből bemásolt „ﬁ / ﬂ” ligatúrakaraktereket normál betűkre cseréltem.

## Heti menü (11.30. – 12.04.)

A levesneveket egybeírtam a helyesírási szabály szerint: Édesburgonya-krémleves, Karfiolleves, Zöldborsókrémleves, Szicíliai csirkeraguleves.
