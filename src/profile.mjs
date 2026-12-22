// Two-page A4 company profile. {{tokens}} are filled by build.mjs.
const T = {
  en: {
    doc: "Company Profile", kicker: "Hardware · Networks · Support", title: "The trusted IT partner for institutions,", title2: "from specification to support.",
    lead: "{{name}} plans, supplies and supports workplace hardware, networks and server rooms for public institutions and businesses across Kosovo, with manufacturer warranty on every device.",
    stats: [["{{years}}+", "Years of experience"], ["9", "Technology brands"], ["3", "Core service areas"], ["100%", "Warrantied equipment"]],
    aboutH: "About us", about: ["{{name}} is a team of engineers and procurement specialists who help organizations buy the right technology once, instead of twice.", "We begin with how your people work, then choose the equipment. Every delivery is configured, tested and documented before we hand it over."],
    ceoH: "A word from our director", ceo: "Most IT problems we are called to fix began as a purchase nobody had time to plan. So we slow down at the start: we ask questions, visit the site and put the answers in writing.",
    quote: "Plan it once. Rely on it for years.", sign: "Director, {{legal}}", solH: "Solutions",
    sols: [["Workplaces and servers", "Laptops, workstations, servers and backup.", ["HP", "Dell", "Lenovo"]], ["Network and Wi-Fi", "Cabling, switching and managed Wi-Fi.", ["Cisco", "TP-Link", "Omada"]], ["Backup power", "UPS systems sized for your real load.", ["APC"]], ["Security and licences", "Software licensing and firewalls.", ["Microsoft", "Check Point"]]],
    whyH: "Why institutions choose us",
    why: [["Public tender experience", "Complete, compliant offers, delivered exactly to the technical specification."], ["Trusted global brands", "Traceable equipment with official manufacturer warranty."], ["Security & data protection", "Firewalls, licensing and secure configuration for sensitive public data."], ["On-time delivery", "Clear timelines and coordinated installation, even for multi-site rollouts."], ["Transparent documentation", "Delivery notes, warranty certificates and handover reports, ready for audits."], ["Support for the full contract", "On-site and remote support throughout the warranty and beyond."]],
    procH: "How we work", proc: [["Needs & specification", "We assess your setup and help define requirements and budget."], ["Offer & tender", "A complete, compliant offer with the right hardware and software."], ["Delivery & setup", "We supply, install and configure with minimal disruption."], ["Long-term support", "Maintenance, warranty service and future upgrades."]],
    brandsH: "Technology we supply", serveH: "Who we serve", serve: ["Ministries & government agencies", "Municipalities", "Public enterprises", "Education", "Healthcare", "Banking & finance", "International organizations & NGOs", "Businesses & system integrators"],
    addrL: "Address", addr: "{{address.en}}", phoneL: "Phone", emailL: "Email", page: "Page"
  },
  sq: {
    doc: "Profili i kompanisë", kicker: "Pajisje · Rrjete · Mbështetje", title: "Partneri i besuar IT për institucionet,", title2: "nga specifikimi deri te mbështetja.",
    lead: "{{name}} planifikon, furnizon dhe mirëmban pajisje pune, rrjete dhe dhoma serverësh për institucione publike dhe biznese në mbarë Kosovën, me garanci nga prodhuesi për çdo pajisje.",
    stats: [["{{years}}+", "Vjet përvojë"], ["9", "Marka teknologjike"], ["3", "Fusha kryesore"], ["100%", "Pajisje me garanci"]],
    aboutH: "Rreth nesh", about: ["{{name}} është një ekip inxhinierësh dhe specialistësh prokurimi që i ndihmon organizatat ta blejnë teknologjinë e duhur një herë, jo dy.", "Fillojmë nga mënyra si punojnë njerëzit tuaj, pastaj zgjedhim pajisjet. Çdo dorëzim konfigurohet, testohet dhe dokumentohet para se ta dorëzojmë."],
    ceoH: "Një fjalë nga drejtori ynë", ceo: "Shumica e problemeve IT që na thërrasin t’i zgjidhim kanë nisur si një blerje që askush nuk pati kohë ta planifikonte. Prandaj në fillim nuk nxitohemi: bëjmë pyetje, vizitojmë vendin dhe i shkruajmë përgjigjet.",
    quote: "Planifikojeni një herë. Mbështetuni në të me vite.", sign: "Drejtori, {{legal}}", solH: "Zgjidhjet",
    sols: [["Vendet e punës dhe serverët", "Laptopë, stacione pune, serverë dhe ruajtje.", ["HP", "Dell", "Lenovo"]], ["Rrjeti dhe Wi-Fi", "Kabllim, switching dhe Wi-Fi i menaxhuar.", ["Cisco", "TP-Link", "Omada"]], ["Energjia rezervë", "Sisteme UPS sipas ngarkesës reale.", ["APC"]], ["Siguria dhe licencat", "Licencim softueri dhe firewall.", ["Microsoft", "Check Point"]]],
    whyH: "Pse na zgjedhin institucionet",
    why: [["Përvojë në tenderë publikë", "Oferta të plota, të dorëzuara saktësisht sipas specifikave teknike."], ["Marka globale të besuara", "Pajisje të gjurmueshme me garanci zyrtare nga prodhuesi."], ["Siguri e të dhënave", "Firewall, licencim dhe konfigurim i sigurt për të dhëna të ndjeshme publike."], ["Dorëzim në kohë", "Afate të qarta dhe instalim i koordinuar, edhe në shumë lokacione."], ["Dokumentacion transparent", "Fletëdërgesa, garanci dhe raporte dorëzimi, gati për auditim."], ["Mbështetje e plotë", "Mbështetje në vend dhe në distancë gjatë garancisë dhe më tej."]],
    procH: "Si punojmë", proc: [["Nevojat dhe specifikimi", "Vlerësojmë gjendjen dhe ndihmojmë në përcaktimin e kërkesave."], ["Oferta dhe tenderi", "Ofertë e plotë me pajisjet dhe softuerin e duhur."], ["Dorëzim dhe instalim", "Furnizojmë, instalojmë dhe konfigurojmë me ndërprerje minimale."], ["Mbështetje afatgjatë", "Mirëmbajtje, shërbim garancie dhe përmirësime."]],
    brandsH: "Teknologjia që furnizojmë", serveH: "Kë shërbejmë", serve: ["Ministri dhe agjenci qeveritare", "Komuna", "Ndërmarrje publike", "Arsim", "Shëndetësi", "Banka dhe financa", "Organizata ndërkombëtare dhe OJQ", "Biznese dhe integrues sistemesh"],
    addrL: "Adresa", addr: "{{address.sq}}", phoneL: "Telefoni", emailL: "Email", page: "Faqja"
  }
};

const LOGOS = ["hp", "dell", "lenovo w3", "cisco w2"].map(l => { const [id, cls = ""] = l.split(" "); return `<span class="lg"><svg class="${cls}"><use href="#logo-${id}"/></svg></span>`; }).join("")
  + '<span class="lg">Microsoft</span><span class="lg">Check Point</span><span class="lg">APC</span><span class="lg"><svg><use href="#logo-tplink"/></svg>TP-Link</span><span class="lg"><svg class="w3"><use href="#logo-omadacloud"/></svg></span>';

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; }
body { font-family: "Red Hat Text", Arial, sans-serif; color: {{c.night900}}; -webkit-print-color-adjust: exact; print-color-adjust: exact; font-size: 9.6pt; line-height: 1.5; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; break-after: page; display: flex; flex-direction: column; }
.page:last-child { break-after: auto; }
h1, h2, h3, p { margin: 0; } h1, h2, h3, .h, .wm, .stats b, blockquote, .lg { font-family: "Red Hat Display", Arial, sans-serif; } h1, h2, h3 { letter-spacing: -0.02em; line-height: 1.15; }
.hero { color: #fff; padding: 14mm 16mm 11mm; background: {{c.deep}}; }
.top { display: flex; justify-content: space-between; align-items: center; }
.brand { display: flex; align-items: center; gap: 3mm; } .brand svg { width: 12mm; height: 10mm; color: {{c.accent}}; } .mini .brand svg { color: {{c.primary}}; }
.wm { font-weight: 800; line-height: 1.05; font-size: 12.5pt; letter-spacing: -0.02em; } .wm span { display: block; }
.doc { font-size: 10pt; font-weight: 700; color: {{c.accent}}; }
.kicker { margin-top: 11mm; font-size: 9.5pt; font-weight: 700; color: {{c.accent}}; }
.hero h1 { font-size: 24pt; font-weight: 900; margin-top: 3mm; } .hero h1 em { font-style: normal; color: {{c.accent}}; display: block; }
.lead { margin-top: 4mm; color: {{t.c6d3e8}}; font-size: 10.2pt; max-width: 160mm; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-top: 8mm; }
.stats > div { background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); border-radius: 4mm; padding: 3.4mm 4mm; }
.stats b { display: block; font-size: 18pt; font-weight: 900; line-height: 1.1; } .stats span { color: {{t.c6d3e8}}; font-size: 8.4pt; font-weight: 600; }
.content { padding: 9mm 16mm 0; flex: 1; min-height: 0; }
.h { font-size: 13pt; font-weight: 800; margin-bottom: 3.5mm; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
.about p { color: {{t.34445f}}; margin-bottom: 3mm; }
.ceo { margin-top: 5mm; background: {{c.deep}}; color: #fff; border-radius: 4mm; padding: 5.5mm 6mm; }
.ceo h3 { font-size: 9.5pt; color: {{c.accent}}; margin-bottom: 2mm; } .ceo .ceo-t { color: {{t.c6d3e8}}; font-size: 9pt; margin: 0; }
.ceo blockquote { margin: 3.5mm 0 0; font-size: 12.5pt; font-weight: 800; line-height: 1.3; } .ceo small { display: block; margin-top: 2mm; color: {{t.b3c2da}}; font-weight: 600; }
.sol { display: grid; gap: 2.8mm; } .sol > div { border: 1px solid {{t.e3e9f2}}; border-radius: 3.5mm; padding: 3.2mm 4.5mm; }
.sol h3 { font-size: 11pt; margin-bottom: 1mm; } .sol p { color: {{t.55657d}}; font-size: 9pt; }
.tags { display: flex; gap: 1.5mm; margin-top: 2mm; } .tags span { font-size: 7.8pt; font-weight: 700; padding: .8mm 2.6mm; border-radius: 10mm; background: rgba({{rgb.primary}},.1); color: {{c.primaryText}}; }
.why { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5mm; } .why > div { background: {{c.soft}}; border-radius: 3.5mm; padding: 4.5mm; }
.why h3 { font-size: 10.2pt; margin-bottom: 1.4mm; } .why p { color: {{t.55657d}}; font-size: 8.8pt; }
.proc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5mm; } .proc .n { width: 9mm; height: 9mm; border-radius: 50%; background: {{c.fillA}}; color: #fff; font-weight: 800; display: grid; place-items: center; margin-bottom: 3mm; }
.proc h3 { font-size: 9.8pt; margin-bottom: 1mm; } .proc p { color: {{t.55657d}}; font-size: 8.6pt; }
.logos { display: flex; flex-wrap: wrap; align-items: center; gap: 4mm 8mm; color: {{t.34445f}}; }
.lg { display: inline-flex; align-items: center; gap: 1.5mm; font-weight: 800; font-size: 11pt; letter-spacing: -0.02em; } .lg svg { width: 8mm; height: 8mm; fill: currentColor; } .lg svg.w2 { width: 13mm; height: 7mm; } .lg svg.w3 { width: 21mm; height: 7mm; }
.serve { display: flex; flex-wrap: wrap; gap: 2mm; } .serve span { border: 1px solid {{t.d5ddeb}}; border-radius: 10mm; padding: 1.4mm 3.4mm; font-weight: 600; font-size: 8.6pt; }
.sp { margin-top: 10mm; }
.foot { background: {{c.deep}}; color: #fff; padding: 6mm 16mm 5mm; font-size: 8.8pt; } .foot > div { display: grid; grid-template-columns: 1.5fr 1fr 1.2fr auto; gap: 6mm; font-weight: 600; align-items: end; }
.foot b { display: block; color: {{c.accent}}; font-size: 8pt; font-weight: 600; } .foot small { font-size: 8pt; color: {{t.b3c2da}}; } .foot .note { margin-top: 3mm; font-size: 7.6pt; color: {{t.b3c2da}}; }
.mini { padding: 11mm 16mm 0; }  .mini .doc { color: {{c.primaryText}}; }`;

const amp = s => s.replace(/&/g, "&amp;");
export function profileHTML(lang, symbols, note) {
  const t = T[lang], brand = '<div class="brand"><svg viewBox="{{mark.viewBox}}">{{mark.inner}}</svg><div class="wm"><span>{{wordmark.0}}</span><span>{{wordmark.1}}</span></div></div>';
  const foot = n => `<div class="foot"><div><span><b>${t.addrL}</b>${t.addr}</span><span><b>${t.phoneL}</b>{{phone}}</span><span><b>${t.emailL}</b>{{email}}</span><small>${t.page} ${n} / 2</small></div>${note ? `<p class="note">${note}</p>` : ""}</div>`;
  const cards = list => list.map(([h, d]) => `<div><h3>${amp(h)}</h3><p>${amp(d)}</p></div>`).join("");
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>{{legal}} — ${t.doc}</title><link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@700;800;900&family=Red+Hat+Text:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>
<svg width="0" height="0" style="position:absolute">${symbols}</svg>
<section class="page"><div class="hero"><div class="top">${brand}<div class="doc">${t.doc}</div></div><div class="kicker">${t.kicker}</div><h1>${t.title} <em>${t.title2}</em></h1><p class="lead">${t.lead}</p><div class="stats">${t.stats.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div></div>
<div class="content"><div class="cols"><div class="about"><div class="h">${t.aboutH}</div>${t.about.map(x => `<p>${x}</p>`).join("")}<div class="ceo"><h3>${t.ceoH}</h3><p class="ceo-t">${t.ceo}</p><blockquote>${t.quote}</blockquote><small>${t.sign}</small></div></div>
<div><div class="h">${t.solH}</div><div class="sol">${t.sols.map(([h, d, tags]) => `<div><h3>${amp(h)}</h3><p>${d}</p><div class="tags">${tags.map(x => `<span>${x}</span>`).join("")}</div></div>`).join("")}</div></div></div></div>${foot(1)}</section>
<section class="page"><div class="mini top">${brand}<div class="doc">${t.doc}</div></div><div class="content"><div class="h">${t.whyH}</div><div class="why">${cards(t.why)}</div>
<div class="sp"><div class="h">${t.procH}</div><div class="proc">${t.proc.map(([h, d], i) => `<div><div class="n">${i + 1}</div><h3>${amp(h)}</h3><p>${d}</p></div>`).join("")}</div></div>
<div class="sp"><div class="h">${t.brandsH}</div><div class="logos">${LOGOS}</div></div>
<div class="sp"><div class="h">${t.serveH}</div><div class="serve">${t.serve.map(x => `<span>${amp(x)}</span>`).join("")}</div></div></div>${foot(2)}</section></body></html>`;
}
