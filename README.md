# IT company website (concept)

A ready-made bilingual website (English and Albanian) for a company that sells IT equipment, networks and support to institutions and businesses in Kosovo. It ships under the neutral name "Your Company"; a buyer's name, logo, contacts and colours come from one file.

## Rebrand it for a buyer

1. Edit `brand.json`: name, legal name, contacts, address, tagline, years of experience and three colours.
2. Replace `src/logo-mark.svg` with the buyer's logo mark (an SVG with a `viewBox`; use `currentColor` so it works on light and dark).
3. Set `"concept": false`. This removes the "Concept website" note, lets search engines index the site and adds company details for Google.
4. Build:

```sh
npm install
npx playwright install chromium   # first time only, needed for the PDFs
npm run build:pdf
```

The finished site is in `dist/`. Upload that folder to any web host. `npm run build` skips the PDFs and needs no installation.

Button and text colours are adjusted automatically so they stay readable with the buyer's colours. The PDF build stops with an error if a long name or address no longer fits the page.

## What is included

- **Building walk-through:** an illustrated office building that lights up desks, network, servers, power and security as the visitor scrolls, each explained in plain language
- **Town of six buildings** (ministry, municipality, school, hospital, public enterprise, company): what matters in each, and an example that loads into the planner
- **Planner:** people and floors in, equipment list out, with the reason for every number and one button to add it all to the quote list
- **Catalogue** with 14 product lines, filters and search, and a **quote list** saved in the visitor's browser
- **Offer request** in three steps, filled in from whatever the visitor was looking at
- How a contract runs for institutions, with the documents they receive at each step
- About, common questions, contact with a map that loads on request
- Two-page company profile PDF in both languages, 404 page, favicon, web manifest, sitemap

## Where things are

| File | What it holds |
|---|---|
| `brand.json` | Name, contacts, colours |
| `src/index.html` | Page structure and English texts |
| `src/sq.json` | Albanian texts (the build stops if one is missing) |
| `src/app.js` | Products, building examples, planner rules and all behaviour |
| `src/building.mjs` | The building drawing |
| `src/town.mjs` | The town, and the building in the planner |
| `src/products.mjs` | Product drawings |
| `src/papers.mjs` | The papers in the contract steps |
| `src/iso.mjs` | Small drawing kit the town and products share |
| `src/style.css` | Styles |
| `src/profile.mjs` | Company profile PDF |

## Before a buyer goes live

- **Texts:** all copy is sample content. The buyer must confirm every claim, above all tender experience, warranty terms, client types and response times. The planner's rules are common rules of thumb (`planItems` in `src/app.js`); the buyer's engineers should approve them.
- **Vendor names and logos:** HP, Dell, Lenovo, Cisco, Microsoft, Check Point, APC, TP-Link and Omada are trademarks of their owners. Keep only the vendors the buyer really supplies, and follow each vendor's partner rules for logo use.
- **Photo:** the team photo in About is loaded from Unsplash. Replace it with the buyer's own team.
- **Offer request:** by default it opens the visitor's email app with the request filled in. To deliver requests straight to an inbox, create a form at a service such as Formspree and put its `https://` address in `formEndpoint` in `brand.json`. The site sends JSON with `name`, `email`, `subject` and `message`.

## Publish the demo

The live demo is the `gh-pages` branch, which holds the contents of `dist/`:

```sh
git push origin "$(git commit-tree HEAD:dist -p origin/gh-pages -m 'Publish site'):refs/heads/gh-pages"
```
