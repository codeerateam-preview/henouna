# هنونة · Henouna

Restaurant landing page: Egyptian country cooking, Arabic first (RTL) with a full
English version (LTR), a full priced menu, a photo gallery and live opening hours.

Plain HTML, CSS and JavaScript. No framework, no bundler, no build step, no
runtime dependencies. Drop the folder on any static host and it works.

**All content is placeholder.** The phone number, address, e-mail, prices and the
story are written for the demo and must be replaced with the client's real
details before the site goes live. Nothing on the page claims a rating, a review
count or a customer number, because there is nothing real behind it.

- Live preview: <https://codeerateam-preview.github.io/henouna/>
- English: <https://codeerateam-preview.github.io/henouna/?lang=en>

## What works

- **Arabic and English** with a real RTL/LTR switch: direction, fonts, numerals
  (Arabic-Indic in Arabic, Latin in English), page title and meta description all
  follow the language. The choice is saved and mirrored in `?lang=`, so a link
  can open in either language.
- **The menu** is built from one data file: 12 sections, ~80 items, bilingual
  names, optional notes and "new"/"special" badges. A sticky section index scrolls
  with you and highlights the section you are reading.
- **Opening hours** are computed live in Africa/Cairo, including the shift that
  closes after midnight and the different Friday hours, and shown as open/closed
  with the next opening or closing time.
- **Gallery** with a keyboard-accessible lightbox.
- **Motion** is CSS plus two `IntersectionObserver`s and one scroll listener; it
  all switches off under `prefers-reduced-motion`.
- **Structured data**: static JSON-LD `Restaurant` + full `Menu`, so crawlers read
  the menu and prices without running JavaScript.

## Files

```
.
├── index.html        the page (semantic sections, static JSON-LD)
├── styles.css        all styling, one file, tokens at the top
├── content.js        every word, price and image reference
├── hours.js          opening-hours logic (no DOM, unit-tested)
├── app.js            rendering, language, menu index, lightbox, hours badge
├── schema.js         regenerates the JSON-LD block from content.js
├── hours.test.js     hours + content tests (node hours.test.js)
├── README.md
├── CREDITS.md        where every image and font comes from
├── robots.txt
├── sitemap.xml
├── .nojekyll         tells GitHub Pages to serve the files as they are
└── img/              hero, story, visit and dish images
```

## Editing the content

Everything a client would want to change lives in `content.js`:

| What | Where |
|---|---|
| Phone, WhatsApp, e-mail, address, map link | `contact` |
| Opening hours and the timezone | `hours.schedule`, `hours.tz` |
| Menu sections, items, prices, badges | `menu.sections` |
| The six "most famous dishes" | `featured` |
| Gallery photos and captions | `gallery` |
| Headlines, story, labels, footer | `i18n.ar` and `i18n.en` |

Both dictionaries must keep the same keys; `node hours.test.js` fails if they
drift apart, or if a menu item is missing a price or an English name.

After changing the menu, regenerate the structured data and paste it over the
existing `<script type="application/ld+json">` block in `index.html`:

```bash
node schema.js > /tmp/schema.html
```

## Run locally

The page uses plain `<script>` tags, not ES modules, so it also opens from disk.
A local server is still nicer:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Tests

```bash
node hours.test.js     # 14 checks: after-midnight shifts, Friday hours, menu data
```

## Deploy

Any static host. On GitHub Pages: repository **Settings → Pages → Source: Deploy
from a branch → `main` / root**. The site then lives at
`https://<account>.github.io/<repo>/`. Update the canonical, `og:url` and
`sitemap.xml` URLs if the repository or domain changes.

## Placeholders to replace before going live

1. Phone `01012345678`, WhatsApp `201012345678`, e-mail `info@henouna.com`.
2. Address "شارع الهرم، الجيزة" and the Google Maps link (`contact.mapsUrl`).
3. All menu prices and the "service charge" line in `menu.tax`.
4. The story in `i18n.ar.story` / `i18n.en.story` — it is written for the demo.
5. Social links: there are none, on purpose. Add the client's real accounts in
   the visit section rather than shipping dead icons.
