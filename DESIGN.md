# DESIGN.md – Krém Pizzéria

Source: https://beta.strixdevelopment.net/krem-pizzeria/ (WordPress 7.1.5 + Elementor 4.2.2, theme `krem-pizzeria`), captured 2026-12-02 at 1920×1080 (full page) via Firecrawl, plus theme CSS (`themes/krem-pizzeria/style.css`) and Elementor post CSS (posts 34, 36, 92, 403, 426, 463, 473, 520).
Implementation: Astro static site, tokens in `src/styles/global.css`.

## Tokens

| Role | Value | Evidence |
|---|---|---|
| Page background | `#0A0A0A` | theme CSS, screenshot |
| Alt section background | `#0E1619` | `.Authentic-block-main` |
| Card background | `#0D0D0D`, border `rgba(255,255,255,.1)`, shadow `0 4px 24px rgba(0,174,238,.1)` | `.etm-card-dark` |
| Primary / accent | `#00AEEE`; button/eyebrow `#09BDFF` | Elementor kit + theme CSS |
| Soft accent fill | `#00AEEE1A` | icon circles |
| Body muted text | `#8D99A7` | theme CSS |
| Subtitle text | template `#45505C` → implemented `#6B7785` (contrast) | **changed** |
| Lunch soup accent | gold ≈ `#F2C230` | screenshot estimate |
| Radius | cards 6px, map/images 20px, gallery 10px, buttons 100px | theme CSS |

Typography
- Body/UI: Outfit 400–700 (base 18px).
- Section headings: Cormorant Garamond 600, 48px / 74px; 40×4px `#09BDFF` rules left/right (centered) or left only.
- Category headings & lunch tables: Montserrat 600.
- Hero titles: HollieScript Pro 120px / 122px in the template (commercial, self-hosted by Strix). Implemented with Damion as the free fallback until a licence is available.

## Layout

- Container 1440px with 80px side padding (content 1280px).
- Header: absolute, 25px from top; logo 156px; glass pill nav (white 10% fill, 20% border, 10px blur); CTA pill 64px high.
- Hero: 820px, background video/image with dark overlay; badge pill, script H1, 20px lead, two buttons (primary + outline), mouse scroll cue at bottom 50px.
- Home section order: Hero → Heti ebédajánlat → Különlegességeink (4 cards, dish cut-outs overlap the card top by 120px) → Kiemelt ajánlataink (alternating image/text rows, doodle background) → Rólunk split (text on `#0E1619` / photo) → Étlap preview (two columns, 95px round thumbnails, dotted price leaders) → Galéria (4-column grid, 40px gap) → Kapcsolat band with map → oven video band (630px) → footer.
- Footer: brand + opening-hours card, menu, GDPR links, socials.

## Deliberate differences from the template

- Fake testimonials (template placeholders) removed; block renders only when real reviews are added.
- Placeholder étlap content (“Gombakrémleves 2990 Ft” ×20) replaced by the real menu from krempizza.hu.
- Newsletter form removed (no backend); social links instead.
- English feature texts on the Hungarian page replaced with Hungarian content from the current site.
- Google Maps is click-to-load (no third-party cookies); GTranslate removed.
- Lunch page reworked from a day/dish/price table to the restaurant's real format: daily soup + weekly main course list.

## Unresolved

- HollieScript Pro webfont licence.
- Mobile layout of the template was not captured; responsive behaviour is my own implementation.
- Hover/animation states beyond the card hover and button hover were not inspected.
