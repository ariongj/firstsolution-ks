// Builds the website into dist/ from brand.json + src/.
//   node build.mjs         site only (no dependencies)
//   node build.mjs --pdf   site + company profile PDFs (needs Playwright, see README)
//   node build.mjs other-brand.json   use another brand file
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profileHTML } from "./src/profile.mjs";
import { buildingSVG, pins, ratio } from "./src/building.mjs";
import { productSymbols } from "./src/products.mjs";
import { townSVG, darkOffice, storey, storeyGround, storeyRoof } from "./src/town.mjs";
import { papers } from "./src/papers.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const read = f => readFileSync(join(root, f), "utf8");
const brandFile = process.argv.find(a => a.endsWith(".json")) ?? "brand.json";
const brand = JSON.parse(read(brandFile));

/* ---------- colour helpers ---------- */
const toRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const toHex = c => "#" + c.map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const x = toRgb(a), y = toRgb(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
const lum = h => { const [r, g, b] = toRgb(h).map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
// Darken or lighten a colour until it is readable (WCAG AA) on the given background
const readable = (color, bg, toward) => { let c = color; for (let t = 0; contrast(c, bg) < 4.6 && t < 1; t += 0.02) c = mix(color, toward, t); return c; };
const hsl = h => {
  const [r, g, b] = toRgb(h).map(v => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const hue = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [hue * 60, d / (1 - Math.abs(2 * l - 1)), l];
};
const fromHsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12; return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return toHex([f(0), f(8), f(4)]); };

const { primary, accent, dark } = brand.colors;
for (const [k, v] of Object.entries(brand.colors)) if (!/^#[0-9a-f]{6}$/i.test(v)) throw new Error(`brand.json: colors.${k} must look like #0f8f72, got "${v}"`);
if (contrast(dark, "#ffffff") < 12) throw new Error("brand.json: colors.dark is too light; pick a near-black shade");
const c = {
  primary, accent, primaryLight: mix(primary, "#ffffff", 0.18), accentSoft: mix(accent, "#ffffff", 0.35),
  night950: mix(dark, "#000000", 0.35), night900: dark, night800: mix(dark, primary, 0.14), night700: mix(dark, primary, 0.28), night600: mix(dark, primary, 0.5),
  fillA: readable(primary, "#ffffff", "#000000"), fillB: readable(mix(primary, accent, 0.4), "#ffffff", "#000000"),
  soft: mix("#ffffff", primary, 0.06), deep: mix(dark, primary, 0.42),
  // building: floors and walls, light to dark
  b1: mix(primary, "#ffffff", 0.87), b2: mix(primary, "#ffffff", 0.77), b3: mix(primary, "#ffffff", 0.69), b4: mix(primary, "#ffffff", 0.5), b5: mix(primary, "#ffffff", 0.38)
};
c.accent = readable(accent, c.deep, "#ffffff");
c.accentDark = mix(c.accent, "#000000", 0.16);
c.onAccent = readable(c.night900, c.accent, "#000000");
c.primaryText = readable(primary, mix("#ffffff", primary, 0.12), "#000000");
// Neutral greys keep their lightness but lean toward the brand hue
const [hue] = hsl(primary);
const tint = hex => { const [, s, l] = hsl("#" + hex); return fromHsl(hue, s * 0.35, l); };

/* ---------- values available to the templates ---------- */
const logo = read(brand.logo).match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);
if (!logo) throw new Error(`${brand.logo} must be an SVG with a viewBox`);
const html = v => String(v).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
const themeVars = `  /* Generated from brand.json */
${Object.entries({ "night-950": c.night950, "night-900": c.night900, "night-800": c.night800, "night-700": c.night700, "night-600": c.night600, deep: c.deep, primary: c.primary, "primary-fill": c.fillA, "primary-text": c.primaryText, accent: c.accent, "accent-soft": c.accentSoft, "accent-dark": c.accentDark, "on-accent": c.onAccent, b1: c.b1, b2: c.b2, b3: c.b3, b4: c.b4, b5: c.b5 }).map(([k, v]) => `  --${k}: ${v};`).join("\n")}`;
const conceptText = { en: "Concept website. Company details, figures and product lines are sample content.", sq: "Faqe koncept. Të dhënat e kompanisë, shifrat dhe produktet janë përmbajtje shembull." };
const jsonLd = {
  "@context": "https://schema.org", "@type": "LocalBusiness", name: brand.legal, description: brand.description, url: brand.url,
  email: brand.email, telephone: brand.phone, address: brand.address.en
};
const headExtra = brand.concept
  ? '  <meta name="robots" content="noindex">\n'
  : `  <link rel="canonical" href="${html(brand.url)}">\n  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>\n`;

const raw = {
  themeVars, headExtra, "mark.viewBox": logo[1], "mark.inner": logo[2].trim(),
  mapQuery: encodeURIComponent(brand.map), tel: brand.phone.replace("(0)", "").replace(/[^+\d]/g, ""),
  conceptNote: brand.concept ? `      <span class="concept-note"><span lang="en">${conceptText.en}</span><span lang="sq">${conceptText.sq}</span></span>\n` : "",
  building: buildingSVG, buildingRatio: ratio, products: productSymbols, town: townSVG, darkOffice
};
// Values used as JavaScript data rather than as HTML
const json = {
  titles: { en: `${brand.name} — ${brand.tagline.en}`, sq: `${brand.name} — ${brand.tagline.sq}` },
  formEndpoint: brand.formEndpoint ?? "", storey: { floor: storey, ground: storeyGround, roof: storeyRoof },
  get sq() { return Object.fromEntries(Object.entries(JSON.parse(read("src/sq.json"))).map(([k, v]) => [k, fill(v)])); }
};
if (json.formEndpoint && !json.formEndpoint.startsWith("https://")) throw new Error("brand.json: formEndpoint must be empty or start with https://");
function value(key) {
  if (key in raw) return raw[key];
  const [group, name] = key.split(".");
  if (group === "paper") return papers[name];
  if (group === "pin") return pins[name][key.split(".")[2]];
  if (group === "c" && c[name]) return c[name];
  if (group === "rgb" && c[name]) return toRgb(c[name]).join(",");
  if (group === "t") return tint(name);
  const v = key.split(".").reduce((o, k) => o?.[k], brand);
  if (v === undefined) throw new Error(`Missing in brand.json: ${key}`);
  return html(v);
}
const fill = (text, escape = v => v) => text.replace(/\{\{([\w.]+)\}\}/g, (_, k) => k.startsWith("json.") ? JSON.stringify(json[k.slice(5)]).replace(/</g, "\\u003c") : escape(value(k)));
// Inside <script>, values also sit in JS strings, so quotes and backslashes need escaping
const jsSafe = v => v.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
const render = page => page.split(/(<script>[\s\S]*?<\/script>)/).map(part => part.startsWith("<script>") ? fill(part, jsSafe) : fill(part)).join("");

/* ---------- write dist/ ---------- */
const out = (f, data) => writeFileSync(join(root, "dist", f), data);
mkdirSync(join(root, "dist"), { recursive: true });
const page = read("src/index.html").replace("{{file.css}}", () => read("src/style.css")).replace("{{file.js}}", () => read("src/app.js"));
// Every English text needs an Albanian one, and the other way round
const keys = new Set([...page.matchAll(/data-i18n(?:-ph)?="([^"]+)"/g)].map(m => m[1])), sqKeys = Object.keys(JSON.parse(read("src/sq.json")));
const missing = [...keys].filter(k => !sqKeys.includes(k)), unused = sqKeys.filter(k => !keys.has(k));
if (missing.length || unused.length) throw new Error(`src/sq.json: missing ${missing.join(", ") || "none"}; unused ${unused.join(", ") || "none"}`);
out("index.html", render(page));
out("404.html", render(read("src/404.html")));
const [vx, vy, vw, vh] = logo[1].split(/[\s,]+/).map(Number), scale = 26 / Math.max(vw, vh);
out("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="${c.night900}"/><g color="${c.accent}" transform="translate(${20 - (vx + vw / 2) * scale} ${20 - (vy + vh / 2) * scale}) scale(${scale})">${raw["mark.inner"]}</g></svg>\n`);
out("site.webmanifest", JSON.stringify({ name: brand.legal, short_name: brand.name, description: brand.description, start_url: "./", display: "standalone", background_color: c.night900, theme_color: c.night900, icons: [{ src: "favicon.svg", sizes: "any", type: "image/svg+xml" }] }, null, 2) + "\n");
const site = brand.url.replace(/\/?$/, "/");
out("robots.txt", brand.concept ? "User-agent: *\nAllow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${html(site)}</loc></url>\n</urlset>\n`);
console.log(`Built dist/ for "${brand.name}"${brand.concept ? " (concept mode: hidden from search engines, sample-content note on)" : ""}`);

if (process.argv.includes("--pdf")) {
  const { chromium } = await import("playwright").catch(() => { throw new Error("PDFs need Playwright: npm install && npx playwright install chromium"); });
  const symbols = read("src/index.html").match(/<symbol id="(?:logo-[a-z]+|shield)"[\s\S]*?<\/symbol>/g).join("\n");
  const browser = await chromium.launch();
  for (const lang of ["en", "sq"]) {
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
    await page.setContent(fill(profileHTML(lang, symbols, brand.concept ? conceptText[lang] : "")), { waitUntil: "networkidle" });
    // A longer name or address must never push content off the page unnoticed
    const clipped = await page.evaluate(() => [...document.querySelectorAll(".page")].some(p => p.querySelector(".foot").getBoundingClientRect().bottom > p.getBoundingClientRect().bottom + 1 || p.querySelector(".content").scrollHeight > p.querySelector(".content").clientHeight + 1));
    if (clipped) throw new Error(`Profile (${lang}) does not fit its pages; shorten the texts in brand.json or src/profile.mjs`);
    await page.pdf({ path: join(root, "dist", `company-profile-${lang}.pdf`), printBackground: true, preferCSSPageSize: true });
    console.log(`Built dist/company-profile-${lang}.pdf`);
  }
  await browser.close();
}
