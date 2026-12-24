/* ---------- Languages ---------- */
const SQ = {{json.sq}};
const TITLES = {{json.titles}};
const WORDS = {
  en: ["institutions", "ministries", "municipalities", "hospitals", "schools", "businesses"],
  sq: ["institucionet", "ministritë", "komunat", "spitalet", "shkollat", "bizneset"]
};
const ARIA_SQ = { "Main": "Kryesore", "Menu": "Menyja", "Close": "Mbyll", "Language": "Gjuha", "Quote list": "Lista e ofertës", "Search products": "Kërkoni produkte", "Team at work": "Ekipi në punë", "Kind of building": "Lloji i ndërtesës" };
const $ = id => document.getElementById(id);
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const texts = [...document.querySelectorAll("[data-i18n]")].map(el => [el, el.innerHTML, SQ[el.dataset.i18n]]);
const hints = [...document.querySelectorAll("[data-i18n-ph]")].map(el => [el, el.placeholder, SQ[el.dataset.i18nPh]]);
const ariaLabels = [...document.querySelectorAll("[aria-label]")].map(el => [el, el.getAttribute("aria-label")]).filter(([, en]) => en in ARIA_SQ);
let lang = "en", ready = false;

function setLang(l) {
  lang = l;
  const sq = l === "sq";
  texts.forEach(([el, en, al]) => { el.innerHTML = sq ? al : en; });
  hints.forEach(([el, en, al]) => { el.placeholder = sq ? al : en; });
  ariaLabels.forEach(([el, en]) => el.setAttribute("aria-label", sq ? ARIA_SQ[en] : en));
  document.documentElement.lang = l;
  document.title = TITLES[l];
  document.querySelectorAll(".lang button").forEach(b => { b.classList.toggle("on", b.dataset.lang === l); b.setAttribute("aria-pressed", b.dataset.lang === l); });
  document.querySelectorAll(".profile-link").forEach(a => { a.href = `company-profile-${l}.pdf`; });
  word = 0; $("rotator").textContent = WORDS[l][0];
  if (ready) { renderTown(); wizRender(); renderPlan(); renderFilters(); renderCatalogue(); renderBasket(); restSections(); }
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem("site-lang", lang); } catch (e) {}
}));

/* ---------- Headline word ---------- */
let word = 0;
if (!reduced) setInterval(() => {
  if (document.hidden || $("rotator").getBoundingClientRect().bottom < 0) return; // not visible, nothing to do
  $("rotator").classList.add("out");
  setTimeout(() => { word = (word + 1) % WORDS[lang].length; $("rotator").textContent = WORDS[lang][word]; $("rotator").classList.remove("out"); }, 300);
}, 2800);

/* ---------- Header ---------- */
const navLinks = $("navLinks"), menuToggle = $("menuToggle");
const setMenu = open => { navLinks.classList.toggle("open", open); menuToggle.setAttribute("aria-expanded", open); };
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("click", e => { if (!e.target.closest(".header")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && navLinks.classList.contains("open")) { setMenu(false); menuToggle.focus(); } });
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const id = e.target.id === "top" ? "solutions" : e.target.id;
  navLinks.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main > section[id]").forEach(s => spy.observe(s));

/* ---------- Building: light up the part that is being explained ---------- */
const stage = $("stage"), storySteps = [...document.querySelectorAll(".step")], pins = [...document.querySelectorAll(".pin")];
const narrow = window.matchMedia("(max-width: 960px)");
let shown = null;
function show(key) {
  if (key === shown) return;
  shown = key; stage.dataset.on = key;
  storySteps.forEach(s => s.classList.toggle("on", s.dataset.step === key));
  pins.forEach(p => { p.classList.toggle("on", p.dataset.go === key); p.setAttribute("aria-current", p.dataset.go === key); });
}
function track() {
  // The step crossing this line is the current one; on phones the line sits below the pinned building
  const line = innerHeight * (narrow.matches ? .78 : .55);
  const now = storySteps.find(s => { const r = s.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
  if (now) show(now.dataset.step);
  else show(storySteps[0].getBoundingClientRect().top > line ? "" : storySteps[storySteps.length - 1].dataset.step);
}
new IntersectionObserver(([e]) => stage.classList.toggle("live", e.isIntersecting)).observe(stage);
window.addEventListener("scroll", track, { passive: true });
window.addEventListener("resize", track);
track();
function goToStep(key) {
  const step = $("step-" + key), r = step.getBoundingClientRect(), head = document.querySelector(".header").offsetHeight;
  const offset = narrow.matches ? head + stage.offsetHeight : head + Math.max(0, (innerHeight - head - r.height) / 2);
  window.scrollTo({ top: scrollY + r.top - offset, behavior: reduced ? "auto" : "smooth" });
}
pins.forEach(p => p.addEventListener("click", () => goToStep(p.dataset.go)));
document.querySelectorAll('a[href="#solutions"], a[href^="#step-"]').forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); goToStep(a.hash === "#solutions" ? "work" : a.hash.slice(6)); history.replaceState(null, "", a.hash);
}));

/* Offer links tick what the visitor was reading about */
document.querySelectorAll("[data-need]").forEach(a => a.addEventListener("click", () => {
  a.dataset.need.split(" ").forEach(k => { document.querySelector(`#wizard input[data-key="${k}"]`).checked = true; });
}));

/* ---------- Offer wizard (opens the visitor's email app) ---------- */
const MSG = {
  en: { count: n => `Step ${n} of 3`, e1: "Please choose one option.", e2: "Please select at least one item.", e3: "Please enter your name and a valid email address.",
        who: "Organization", needs: "Needs", size: "Users / devices", time: "Timeline",
        name: "Name", company: "Institution / company", email: "Email", phone: "Phone", list: "Quote list", subject: "Offer request",
        mail: "Your email app should now be open with the request filled in. Press send there to finish. Nothing opened? Copy the request and email it to {{email}}.",
        sent: "Thank you! We have received your request and will reply within one business day.",
        fail: "The request could not be sent. Please copy it and email it to {{email}}.", busy: "Sending…", copy: "Copy request", copied: "Copied" },
  sq: { count: n => `Hapi ${n} nga 3`, e1: "Ju lutem zgjidhni një opsion.", e2: "Ju lutem zgjidhni të paktën një.", e3: "Ju lutem shkruani emrin dhe një email të vlefshëm.",
        who: "Organizata", needs: "Nevojat", size: "Përdorues / pajisje", time: "Afati",
        name: "Emri", company: "Institucioni / kompania", email: "Email", phone: "Telefoni", list: "Lista e ofertës", subject: "Kërkesë për ofertë",
        mail: "Aplikacioni juaj i email-it duhet të jetë hapur me kërkesën të plotësuar. Shtypni dërgo atje për ta përfunduar. Nuk u hap asgjë? Kopjojeni kërkesën dhe dërgojeni në {{email}}.",
        sent: "Faleminderit! E kemi marrë kërkesën tuaj dhe do t'ju përgjigjemi brenda një dite pune.",
        fail: "Kërkesa nuk mund të dërgohej. Ju lutem kopjojeni dhe dërgojeni në {{email}}.", busy: "Duke dërguar…", copy: "Kopjo kërkesën", copied: "U kopjua" }
};
const wiz = $("wizard"), steps = [...wiz.querySelectorAll("fieldset.wstep")];
const wizBack = $("wizBack"), wizNext = $("wizNext"), wizSend = $("wizSend");
const wizErr = $("wizErr"), wizSum = $("wizSum");
const formOk = $("formOk"), formOkMsg = $("formOkMsg"), wizCopy = $("wizCopy");
let step = 0, outcome = "";
// outcome: "" (nothing sent yet), "mail" (email app opened), "sent" or "fail" (online form)
function showOutcome(o) {
  outcome = o; formOk.classList.toggle("show", !!o); wizCopy.hidden = o === "sent";
  if (o) { formOkMsg.textContent = MSG[lang][o]; wizCopy.textContent = MSG[lang].copy; }
}
const labelOf = input => input.nextElementSibling.textContent.trim();
const checked = name => [...wiz.querySelectorAll(`input[name="${name}"]:checked`)];
function wizRender() {
  steps.forEach((s, i) => s.classList.toggle("active", i === step));
  $("wizBar").style.width = ((step + 1) / steps.length * 100) + "%";
  $("wizCount").textContent = MSG[lang].count(step + 1);
  wizBack.hidden = step === 0; wizNext.hidden = step === steps.length - 1; wizSend.hidden = step !== steps.length - 1;
  wizErr.textContent = "";
  if (outcome) showOutcome(outcome);
  if (step === steps.length - 1) {
    const m = MSG[lang];
    wizSum.innerHTML = `<span><b>${m.who}:</b> ${checked("org").map(labelOf).join("")}</span><span><b>${m.needs}:</b> ${checked("needs").map(labelOf).join(", ")}</span><span><b>${m.size}:</b> ${checked("size").map(labelOf).join("")} · <b>${m.time}:</b> ${checked("timeline").map(labelOf).join("")}</span>` +
      (basketLines().length ? `<span><b>${CT[lang].items}:</b> ${basketLines().join(", ")}</span>` : "");
  }
}
function wizError() {
  if (step === 0 && !checked("org").length) return MSG[lang].e1;
  if (step === 1 && !checked("needs").length) return MSG[lang].e2;
  if (step === 2) {
    const name = $("f-name"), email = $("f-email");
    const bad = [name, email].filter(f => { const no = !f.value.trim() || !f.checkValidity(); f.setAttribute("aria-invalid", no); return no; });
    if (bad.length) { bad[0].focus(); return MSG[lang].e3; }
  }
  return "";
}
function go(delta) {
  if (delta > 0) { const e = wizError(); if (e) { wizErr.textContent = e; return; } }
  step = Math.min(Math.max(step + delta, 0), steps.length - 1);
  showOutcome(""); wizRender();
  if (wiz.getBoundingClientRect().top < 0) wiz.scrollIntoView({ behavior: "smooth", block: "start" });
}
wizNext.addEventListener("click", () => go(1));
wizBack.addEventListener("click", () => go(-1));
// Continue automatically after a tap or click, but not while choosing with the arrow keys
let pointer = false;
wiz.addEventListener("pointerdown", () => { pointer = true; }); wiz.addEventListener("keydown", () => { pointer = false; });
wiz.querySelectorAll('input[name="org"]').forEach(r => r.addEventListener("change", () => { if (pointer) setTimeout(() => { if (step === 0) go(1); }, 280); }));
const val = id => $(id).value.trim();
function requestText() {
  const m = MSG[lang], pick = name => checked(name).map(labelOf).join(", ");
  return {
    subject: `${m.subject}: ${pick("org")}${val("f-company") ? " — " + val("f-company") : ""}`,
    body: [
      `${m.name}: ${val("f-name")}`, `${m.company}: ${val("f-company") || "-"}`, `${m.email}: ${val("f-email")}`, `${m.phone}: ${val("f-phone") || "-"}`,
      `${m.who}: ${pick("org")}`, `${m.needs}: ${pick("needs")}`, `${m.size}: ${pick("size")}`, `${m.time}: ${pick("timeline")}`,
      ...(basketLines().length ? ["", `${m.list}:`, ...basketLines().map(l => "- " + l)] : []),
      ...(val("f-msg") ? ["", val("f-msg")] : [])
    ].join("\n")
  };
}
const formEndpoint = {{json.formEndpoint}}; // empty = open the visitor's email app
wiz.addEventListener("submit", async e => {
  e.preventDefault();
  if (step < steps.length - 1) { go(1); return; } // Enter pressed on an earlier step
  const err = wizError(); wizErr.textContent = err; if (err) return;
  const { subject, body } = requestText();
  if (!formEndpoint) {
    window.location.href = `mailto:{{email}}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
    showOutcome("mail"); return;
  }
  const label = wizSend.querySelector("span"), text = label.textContent;
  wizSend.disabled = true; label.textContent = MSG[lang].busy; showOutcome("");
  try {
    const res = await fetch(formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name: val("f-name"), email: val("f-email"), subject, message: body }) });
    if (!res.ok) throw new Error(res.status);
    basket = {}; saveBasket(); renderBasket(); renderCatalogue(); showOutcome("sent");
  } catch (x) { showOutcome("fail"); }
  wizSend.disabled = outcome === "sent"; label.textContent = text;
});
wizCopy.addEventListener("click", async () => {
  const { subject, body } = requestText(), text = subject + "\n\n" + body;
  try { await navigator.clipboard.writeText(text); } catch (x) {
    const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
  }
  wizCopy.textContent = MSG[lang].copied;
});


/* ---------- Catalogue preview + quote list ---------- */
const CT = {
  en: { add: "Add to quote", added: "In quote list", more: "Show all products", less: "Show fewer",
        empty: "No products match your search.", reset: "Show all products", qtyOf: "Quantity:", toast: "Added to your quote list", items: "Items", remove: "Remove",
        qEmpty: "Your quote list is empty. Add products from the catalogue to request a quote.", browse: "Browse the catalogue",
        sub: n => `${n} ${n === 1 ? "item" : "items"}` },
  sq: { add: "Shto në ofertë", added: "Në listë", more: "Shfaq të gjitha produktet", less: "Shfaq më pak",
        empty: "Asnjë produkt nuk përputhet me kërkimin.", reset: "Shfaq të gjitha produktet", qtyOf: "Sasia:", toast: "U shtua në listën e ofertës", items: "Artikujt", remove: "Hiq",
        qEmpty: "Lista juaj e ofertës është bosh. Shtoni produkte nga katalogu për të kërkuar ofertë.", browse: "Shfletoni katalogun",
        sub: n => `${n} ${n === 1 ? "artikull" : "artikuj"}` }
};
const CATS = [
  { k: "all", en: "All", sq: "Të gjitha" },
  { k: "laptops", en: "Laptops", sq: "Laptopë" },
  { k: "desktops", en: "Desktops", sq: "Desktopë" },
  { k: "servers", en: "Servers", sq: "Serverë" },
  { k: "network", en: "Networking", sq: "Rrjete" },
  { k: "power", en: "Power & UPS", sq: "Energji & UPS" },
  { k: "security", en: "Security", sq: "Siguri" }
];
const PRODUCTS = [
  { id: "hp-elitebook", name: "HP EliteBook series", brand: "HP", cat: "laptops", ill: "laptop-a", logo: "hp", need: "computers",
    en: ['14" and 16" business laptops', "Intel Core Ultra or AMD Ryzen", "Official HP warranty"],
    sq: ['Laptopë biznesi 14" dhe 16"', "Intel Core Ultra ose AMD Ryzen", "Garanci zyrtare HP"] },
  { id: "dell-pro-laptop", name: "Dell Pro laptops", brand: "Dell", cat: "laptops", ill: "laptop-b", logo: "dell", need: "computers",
    en: ["Business laptops for every role", "Built for daily mobile work", "Official Dell warranty"],
    sq: ["Laptopë biznesi për çdo rol", "Të ndërtuar për punë të përditshme në lëvizje", "Garanci zyrtare Dell"] },
  { id: "lenovo-thinkpad", name: "Lenovo ThinkPad series", brand: "Lenovo", cat: "laptops", ill: "laptop-c", logo: "lenovo", need: "computers",
    en: ["Durable ThinkPad design and keyboard", "T, E and X1 series", "Official Lenovo warranty"],
    sq: ["Dizajn dhe tastierë ThinkPad e qëndrueshme", "Seritë T, E dhe X1", "Garanci zyrtare Lenovo"] },
  { id: "hp-elite-desktop", name: "HP Elite desktops", brand: "HP", cat: "desktops", ill: "desktop-a", logo: "hp", need: "computers",
    en: ["Mini, small form factor and tower", "Easy to manage across fleets", "Official HP warranty"],
    sq: ["Mini, format i vogël dhe tower", "Menaxhim i lehtë i flotës së pajisjeve", "Garanci zyrtare HP"] },
  { id: "dell-pro-desktop", name: "Dell Pro desktops", brand: "Dell", cat: "desktops", ill: "desktop-b", logo: "dell", need: "computers",
    en: ["Micro, small form factor and tower", "Reliable everyday office PCs", "Official Dell warranty"],
    sq: ["Micro, format i vogël dhe tower", "Kompjuterë të besueshëm për zyrë", "Garanci zyrtare Dell"] },
  { id: "lenovo-thinkcentre", name: "Lenovo ThinkCentre & ThinkStation", brand: "Lenovo", cat: "desktops", ill: "desktop-c", logo: "lenovo", need: "computers",
    en: ["Office desktops and pro workstations", "For CAD, design and data work", "Official Lenovo warranty"],
    sq: ["Desktopë zyre dhe stacione pune profesionale", "Për CAD, dizajn dhe punë me të dhëna", "Garanci zyrtare Lenovo"] },
  { id: "dell-poweredge", name: "Dell PowerEdge servers", brand: "Dell", cat: "servers", ill: "server-a", logo: "dell", need: "servers",
    en: ["Rack and tower servers", "Virtualization, databases and files", "Official Dell warranty"],
    sq: ["Serverë rack dhe tower", "Virtualizim, baza të dhënash dhe skedarë", "Garanci zyrtare Dell"] },
  { id: "lenovo-thinksystem", name: "Lenovo ThinkSystem servers", brand: "Lenovo", cat: "servers", ill: "server-b", logo: "lenovo", need: "servers",
    en: ["Rack and tower servers", "Storage for growing data", "Official Lenovo warranty"],
    sq: ["Serverë rack dhe tower", "Ruajtje për të dhëna në rritje", "Garanci zyrtare Lenovo"] },
  { id: "cisco-catalyst", name: "Cisco Catalyst switches", brand: "Cisco", cat: "network", ill: "switch-a", logo: "cisco", need: "network",
    en: ["Access and core switching", "PoE for phones, cameras and Wi-Fi", "Enterprise-grade reliability"],
    sq: ["Switching për qasje dhe bërthamë", "PoE për telefona, kamera dhe Wi-Fi", "Besueshmëri e nivelit të ndërmarrjeve"] },
  { id: "omada-ap", name: "Omada Wi-Fi access points", brand: "Omada", cat: "network", ill: "ap", logo: "omadacloud", need: "network",
    en: ["Wi-Fi 6, 6E and 7 access points", "Ceiling, wall and outdoor models", "Central cloud management"],
    sq: ["Access point Wi-Fi 6, 6E dhe 7", "Modele për tavan, mur dhe ambient të jashtëm", "Menaxhim qendror në cloud"] },
  { id: "tplink-omada-switch", name: "TP-Link Omada switches & gateways", brand: "TP-Link", cat: "network", ill: "switch-b", logo: "tplink", need: "network",
    en: ["Managed PoE switches", "VPN gateways and routers", "One Omada controller for all"],
    sq: ["Switch PoE të menaxhueshëm", "Gateway dhe router VPN", "Një kontrollues Omada për të gjitha"] },
  { id: "apc-smart-ups", name: "APC Smart-UPS", brand: "APC", cat: "power", ill: "ups", logo: "apc", need: "ups",
    en: ["Line-interactive and online UPS", "Rack and tower models", "For servers and network rooms"],
    sq: ["UPS line-interactive dhe online", "Modele rack dhe tower", "Për serverë dhe dhoma rrjeti"] },
  { id: "checkpoint-quantum", name: "Check Point Quantum firewalls", brand: "Check Point", cat: "security", ill: "firewall", logo: "checkpoint", need: "security",
    en: ["Next-generation firewalls", "Threat prevention and VPN", "From branch office to data center"],
    sq: ["Firewall të gjeneratës së re", "Parandalim kërcënimesh dhe VPN", "Nga zyra e degës te qendra e të dhënave"] },
  { id: "microsoft-licensing", name: "Microsoft 365 & Windows", brand: "Microsoft", cat: "security", ill: "software", logo: "ms", need: "licensing",
    en: ["Microsoft 365 business plans", "Windows and Windows Server", "Official volume licensing"],
    sq: ["Planet Microsoft 365 për biznes", "Windows dhe Windows Server", "Licencim zyrtar me volum"] }
];
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const esc = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function logoHTML(p) {
  if (p.logo === "apc") return "APC";
  if (p.logo === "checkpoint") return "Check Point";
  if (p.logo === "ms") return '<span class="ms"><i></i><i></i><i></i><i></i></span>Microsoft';
  const cls = p.logo === "lenovo" || p.logo === "omadacloud" ? ' class="w3"' : p.logo === "cisco" ? ' class="w2"' : "";
  return `<svg${cls} aria-label="${esc(p.brand)}"><use href="#logo-${p.logo}"/></svg>`;
}
let basket = {};
try { basket = JSON.parse(localStorage.getItem("site-quote") || "{}") || {}; } catch (e) { basket = {}; }
Object.keys(basket).forEach(id => { if (!byId[id] || !(basket[id] > 0)) delete basket[id]; });
const saveBasket = () => { try { localStorage.setItem("site-quote", JSON.stringify(basket)); } catch (e) {} };
function basketLines() { return Object.entries(basket).map(([id, q]) => `${q} × ${byId[id].name}`); }

let catFilter = "all", catQuery = "", catAll = false;
const catGrid = $("catGrid"), catFilters = $("catFilters"), catMore = $("catMore");
const plain = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); // "servere" also finds "serverë"
function matches(p) {
  if (catFilter !== "all" && p.cat !== catFilter) return false;
  if (!catQuery) return true;
  const cat = CATS.find(c => c.k === p.cat);
  const hay = plain([p.name, p.brand, cat.en, cat.sq, ...p.en, ...p.sq].join(" "));
  return plain(catQuery).split(/\s+/).every(w => hay.includes(w));
}
function renderFilters() {
  catFilters.innerHTML = CATS.map(c => {
    const n = c.k === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.k).length;
    return `<button type="button" class="${c.k === catFilter ? "on" : ""}" data-cat="${c.k}" aria-pressed="${c.k === catFilter}">${c[lang]}<span class="ct">${n}</span></button>`;
  }).join("");
}
function renderCatalogue() {
  const t = CT[lang], list = PRODUCTS.filter(matches);
  const limited = catFilter === "all" && !catQuery && !catAll;
  const shown = limited ? list.slice(0, 8) : list;
  catGrid.innerHTML = shown.length ? shown.map(p => {
    const inB = !!basket[p.id];
    return `<article class="product">
      <div class="vis"><span class="brandmark">${logoHTML(p)}</span><svg class="ill" aria-hidden="true"><use href="#ill-${p.ill}"/></svg></div>
      <div class="body"><h3>${esc(p.name)}</h3><ul>${p[lang].map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <button type="button" class="add${inB ? " added" : ""}" data-id="${p.id}"><svg><use href="#${inB ? "check" : "i-plus"}"/></svg>${inB ? t.added : t.add}</button></div>
    </article>`;
  }).join("") : `<div class="empty"><p>${t.empty}</p><button type="button" class="btn btn-light" id="catReset">${t.reset}</button></div>`;
  catMore.hidden = !(catFilter === "all" && !catQuery && list.length > 8);
  catMore.textContent = catAll ? t.less : t.more;
}
catFilters.addEventListener("click", e => {
  const b = e.target.closest("button[data-cat]"); if (!b) return;
  catFilter = b.dataset.cat; renderFilters(); renderCatalogue();
  catFilters.querySelector(".on").focus({ preventScroll: true });
});
$("catSearch").addEventListener("input", e => { catQuery = e.target.value.trim(); renderCatalogue(); });
catMore.addEventListener("click", () => {
  catAll = !catAll; renderCatalogue();
  if (!catAll) $("catalogue").scrollIntoView();
});

const qbtn = $("qbtn"), qcount = $("qcount"), dlist = $("dlist"), dfoot = $("dfoot");
function renderBasket() {
  const t = CT[lang], ids = Object.keys(basket), total = ids.reduce((a, id) => a + basket[id], 0);
  qcount.textContent = total; qcount.classList.toggle("zero", total === 0);
  $("drawerSub").textContent = t.sub(total);
  dfoot.hidden = total === 0;
  dlist.innerHTML = total === 0
    ? `<div class="dempty"><svg><use href="#i-list"/></svg><p>${t.qEmpty}</p><a href="#catalogue" class="btn btn-dark" data-close>${t.browse}</a></div>`
    : ids.map(id => { const p = byId[id]; return `<div class="ditem"><span class="mini"><svg><use href="#ill-${p.ill}"/></svg></span>
        <div><b>${esc(p.name)}</b><small>${CATS.find(c => c.k === p.cat)[lang]}</small><button type="button" class="rm" data-act="rm" data-id="${id}">${t.remove}</button></div>
        <div class="qty"><button type="button" data-act="dec" data-id="${id}" aria-label="− ${esc(p.name)}">−</button><input type="number" min="1" max="9999" inputmode="numeric" value="${basket[id]}" data-id="${id}" aria-label="${t.qtyOf} ${esc(p.name)}"><button type="button" data-act="inc" data-id="${id}" aria-label="+ ${esc(p.name)}">+</button></div></div>`; }).join("");
  if (ready && step === steps.length - 1) wizRender();
}
let toastTimer;
function toast(msg) {
  const el = $("toast"); $("toastMsg").textContent = msg;
  el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}
catGrid.addEventListener("click", e => {
  if (e.target.closest("#catReset")) {
    const box = $("catSearch"); box.value = catQuery = ""; catFilter = "all"; renderFilters(); renderCatalogue(); box.focus({ preventScroll: true }); return;
  }
  const b = e.target.closest(".add"); if (!b) return;
  const id = b.dataset.id;
  if (basket[id]) { openDrawer(); return; }
  basket[id] = 1; saveBasket(); renderBasket(); renderCatalogue();
  catGrid.querySelector(`.add[data-id="${id}"]`).focus({ preventScroll: true }); // the button was redrawn
  qbtn.classList.remove("bump"); void qbtn.offsetWidth; qbtn.classList.add("bump");
  toast(CT[lang].toast);
});
dlist.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) { e.preventDefault(); closeDrawer(); $("catalogue").scrollIntoView(); return; }
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id, act = b.dataset.act;
  if (act === "inc") basket[id] = Math.min(basket[id] + 1, 9999);
  if (act === "dec") basket[id] = basket[id] - 1;
  if (act === "rm" || basket[id] <= 0) delete basket[id];
  saveBasket(); renderBasket(); renderCatalogue();
  (dlist.querySelector(`[data-act="${act}"][data-id="${id}"]`) || $("drawerClose")).focus(); // keep keyboard focus after the redraw
});
dlist.addEventListener("change", e => {
  const f = e.target.closest(".qty input"); if (!f) return;
  basket[f.dataset.id] = Math.min(Math.max(Math.round(+f.value) || 1, 1), 9999);
  saveBasket(); renderBasket(); renderCatalogue();
});

let lastFocus = null;
const behind = document.querySelectorAll("body > :not(.drawer, .drawer-bg, script)");
function openDrawer() {
  lastFocus = document.activeElement; document.body.classList.add("drawer-open");
  behind.forEach(el => { el.inert = true; }); // keyboard and screen readers stay in the drawer
  $("toast").classList.remove("show");
  setTimeout(() => $("drawerClose").focus(), 60);
}
function closeDrawer() {
  document.body.classList.remove("drawer-open"); behind.forEach(el => { el.inert = false; });
  (lastFocus && lastFocus.isConnected && lastFocus !== document.body ? lastFocus : qbtn).focus({ preventScroll: true });
}
qbtn.addEventListener("click", openDrawer);
$("toastView").addEventListener("click", openDrawer);
$("drawerClose").addEventListener("click", closeDrawer);
$("drawerBg").addEventListener("click", closeDrawer);
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("drawer-open")) closeDrawer(); });
$("qClear").addEventListener("click", () => { basket = {}; saveBasket(); renderBasket(); renderCatalogue(); $("drawerClose").focus(); });
$("qRequest").addEventListener("click", () => {
  Object.keys(basket).forEach(id => { document.querySelector(`#wizard input[data-key="${byId[id].need}"]`).checked = true; });
  const total = Object.values(basket).reduce((a, q) => a + q, 0); // match "users or devices" to the list
  wiz.querySelectorAll('input[name="size"]')[[10, 50, 200, Infinity].findIndex(max => total <= max)].checked = true;
  closeDrawer();
  step = 0; showOutcome(""); wizRender();
  $("offer").scrollIntoView();
});



/* ---------- Town: choose a building, see what matters there, load it into the planner ---------- */
// org = the matching answer in the offer form; people, floors, kind, servers = the example for the planner
const TOWN = [
  { k: "ministry", org: "Ministry / agency", people: 300, floors: 5, kind: "mix", servers: true,
    en: ["Ministry", "Many departments, strict rules and documents that must stay private.", ["Separate networks for staff, guests and public counters", "Servers in your own building, with a daily backup", "Paperwork ready for inspection and audit"]],
    sq: ["Ministri", "Shumë departamente, rregulla të rrepta dhe dokumente që duhet të mbeten private.", ["Rrjete të ndara për stafin, vizitorët dhe sportelet", "Serverë në ndërtesën tuaj, me kopje rezervë çdo ditë", "Dokumentacion gati për inspektim dhe auditim"]] },
  { k: "municipality", org: "Municipality", people: 120, floors: 3, kind: "desktop", servers: true,
    en: ["Municipality", "Citizens are waiting at the counter, so the counter has to work.", ["Counter computers and printers that are ready every morning", "Backup power for the network and the servers", "One network for the main building and the smaller offices"]],
    sq: ["Komunë", "Qytetarët presin në sportel, prandaj sporteli duhet të punojë.", ["Kompjuterë dhe printerë në sportele, gati çdo mëngjes", "Energji rezervë për rrjetin dhe serverët", "Një rrjet për ndërtesën kryesore dhe zyrat më të vogla"]] },
  { k: "school", org: "Education", people: 80, floors: 2, kind: "desktop", servers: false,
    en: ["School", "Whole classes go online in the same minute.", ["Wi-Fi sized for full classrooms", "Computer rooms that are quick to reset between lessons", "Safe internet access for pupils"]],
    sq: ["Shkollë", "Klasa të tëra lidhen në internet në të njëjtën minutë.", ["Wi-Fi i llogaritur për klasa plot", "Kabinete kompjuterësh që rikthehen shpejt mes orëve", "Qasje e sigurt në internet për nxënësit"]] },
  { k: "hospital", org: "Healthcare", people: 250, floors: 6, kind: "mix", servers: true,
    en: ["Hospital", "Work goes on day and night, so the systems cannot stop.", ["A second firewall that takes over if the first one fails", "Backup power for the network and the servers", "Patient records kept apart from the guest Wi-Fi"]],
    sq: ["Spital", "Puna vazhdon ditë e natë, prandaj sistemet nuk duhet të ndalen.", ["Një firewall i dytë që vazhdon punën nëse i pari ndalet", "Energji rezervë për rrjetin dhe serverët", "Të dhënat e pacientëve të ndara nga Wi-Fi i vizitorëve"]] },
  { k: "enterprise", org: "Public enterprise", people: 90, floors: 2, kind: "laptop", servers: true,
    en: ["Public enterprise", "Offices, workshops and sites that have to work as one.", ["Secure links between all your sites", "Network and Wi-Fi in halls and yards, not only in offices", "Laptops for the teams who work in the field"]],
    sq: ["Ndërmarrje publike", "Zyra, punëtori dhe pika pune që duhet të funksionojnë si një.", ["Lidhje të sigurta mes të gjitha pikave tuaja", "Rrjet dhe Wi-Fi në salla e oborre, jo vetëm në zyra", "Laptopë për ekipet që punojnë në terren"]] },
  { k: "business", org: "Business", people: 140, floors: 7, kind: "laptop", servers: false,
    en: ["Company", "You hire, move and grow, and the technology has to keep up.", ["Laptops ready on a new colleague's first day", "Email and files in Microsoft 365, without servers of your own", "A network you can extend floor by floor"]],
    sq: ["Kompani", "Punësoni, zhvendoseni dhe rriteni, dhe teknologjia duhet t'ju ndjekë.", ["Laptopë gati në ditën e parë të kolegut të ri", "Email dhe skedarë në Microsoft 365, pa serverë tuajt", "Rrjet që mund ta zgjeroni kat pas kati"]] }
];
const TT = { en: (p, f) => `Example: ${p} people on ${f} floors`, sq: (p, f) => `Shembull: ${p} persona në ${f} kate` };
let place = TOWN[0];
$("townPick").innerHTML = TOWN.map(t => `<button type="button" data-k="${t.k}"></button>`).join("");
function renderTown() {
  const [, line, points] = place[lang];
  $("townPick").querySelectorAll("button").forEach((b, i) => { b.textContent = TOWN[i][lang][0]; b.classList.toggle("on", TOWN[i] === place); b.setAttribute("aria-pressed", TOWN[i] === place); });
  $("town").querySelectorAll("[data-b]").forEach(g => g.classList.toggle("on", g.dataset.b === place.k));
  $("townText").innerHTML = `<h3>${line}</h3><ul>${points.map(x => `<li><svg aria-hidden="true"><use href="#check"/></svg><span>${x}</span></li>`).join("")}</ul><p>${TT[lang](place.people, place.floors)}</p>`;
}
const pickPlace = k => { place = TOWN.find(t => t.k === k); renderTown(); };
$("townPick").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pickPlace(b.dataset.k); });
$("town").addEventListener("click", e => { const g = e.target.closest("[data-b]"); if (g) pickPlace(g.dataset.b); });
const chooseOrg = () => { wiz.querySelector(`input[name="org"][value="${place.org}"]`).checked = true; };
$("townPlan").addEventListener("click", () => {
  $("planPeople").value = place.people; $("planRange").value = toSlider(place.people); $("planFloors").value = place.floors;
  document.querySelector(`input[name="kind"][value="${place.kind}"]`).checked = true; $("planServers").checked = place.servers; $("planLicences").checked = true;
  chooseOrg(); renderPlan(); $("planner").scrollIntoView();
});
$("townOffer").addEventListener("click", chooseOrg);

/* ---------- Planner: people and floors in, equipment list out ---------- */
const PT = {
  en: {
    title: (p, f) => `For ${p} ${p === 1 ? "person" : "people"} on ${f} ${f === 1 ? "floor" : "floors"}`,
    laptop: "Laptops", desktop: "Desktop computers", ap: "Wi-Fi access points", sw: "Network switches", fw: "Firewalls", srv: "Servers", ups: "UPS units", lic: "Microsoft 365 licences",
    pc: "One for each person", pcHalf: "One for half of your people",
    apWhy: "One for every 25 people, and at least one on each floor", swWhy: "48 sockets each, with room to grow, and at least one per floor",
    fw1: "Checks everything between your network and the internet", fw2: "A second one takes over if the first one fails",
    srvWhy: n => n === 1 ? "Enough for shared files and programs at this size" : "They share the work, so one can stop without stopping you",
    upsWhy: s => s ? "One for each floor's network cabinet and one for the servers" : "One for each floor's network cabinet", licWhy: "Email, Office and updates for each person", done: "The list is in your quote list"
  },
  sq: {
    title: (p, f) => `Për ${p} ${p === 1 ? "person" : "persona"} në ${f} ${f === 1 ? "kat" : "kate"}`,
    laptop: "Laptopë", desktop: "Kompjuterë desktop", ap: "Pika qasjeje Wi-Fi", sw: "Switch-a rrjeti", fw: "Firewall", srv: "Serverë", ups: "Pajisje UPS", lic: "Licenca Microsoft 365",
    pc: "Një për çdo person", pcHalf: "Një për gjysmën e njerëzve tuaj",
    apWhy: "Një për çdo 25 persona dhe së paku një në çdo kat", swWhy: "Me nga 48 porta, me hapësirë për rritje, së paku një për kat",
    fw1: "Kontrollon gjithçka mes rrjetit tuaj dhe internetit", fw2: "I dyti vazhdon punën nëse i pari ndalet",
    srvWhy: n => n === 1 ? "Mjafton për skedarë dhe programe të përbashkëta në këtë madhësi" : "E ndajnë punën, prandaj njëri mund të ndalet pa ju ndalur juve",
    upsWhy: s => s ? "Një për kabinetin e rrjetit në çdo kat dhe një për serverët" : "Një për kabinetin e rrjetit në çdo kat", licWhy: "Email, Office dhe përditësime për çdo person", done: "Lista u shtua në listën e ofertës"
  }
};
const PEOPLE_MAX = 2000;
const clamp = (v, lo, hi) => Math.min(Math.max(Math.round(+v) || lo, lo), hi);
// The slider is logarithmic, so small offices get as much room on it as large ones
const fromSlider = v => { const n = Math.exp(v / 100 * Math.log(PEOPLE_MAX)); return Math.round(n < 30 ? n : n < 200 ? Math.round(n / 5) * 5 : Math.round(n / 50) * 50); };
const toSlider = n => Math.log(n) / Math.log(PEOPLE_MAX) * 100;
function planItems() {
  const t = PT[lang], people = clamp($("planPeople").value, 1, PEOPLE_MAX), floors = +$("planFloors").value;
  const kind = document.querySelector('input[name="kind"]:checked').value, servers = $("planServers").checked;
  const laptops = kind === "laptop" ? people : kind === "mix" ? Math.ceil(people / 2) : 0, desktops = people - laptops;
  const aps = Math.max(floors, Math.ceil(people / 25)), printers = Math.ceil(people / 20);
  const switches = Math.max(floors, Math.ceil((people + aps + printers) * 1.2 / 48));
  const firewalls = people > 100 ? 2 : 1, srv = people <= 50 ? 1 : people <= 200 ? 2 : Math.ceil(people / 100) + 1;
  const small = people <= 50;
  return { people, floors, list: [
    laptops && ["hp-elitebook", laptops, t.laptop, desktops ? t.pcHalf : t.pc],
    desktops && ["dell-pro-desktop", desktops, t.desktop, laptops ? t.pcHalf : t.pc],
    ["omada-ap", aps, t.ap, t.apWhy],
    [small ? "tplink-omada-switch" : "cisco-catalyst", switches, t.sw, t.swWhy],
    ["checkpoint-quantum", firewalls, t.fw, firewalls === 2 ? t.fw2 : t.fw1],
    servers && ["dell-poweredge", srv, t.srv, t.srvWhy(srv)],
    ["apc-smart-ups", floors + (servers ? 1 : 0), t.ups, t.upsWhy(servers)],
    $("planLicences").checked && ["microsoft-licensing", people, t.lic, t.licWhy]
  ].filter(Boolean) };
}
function renderPlan() {
  const { people, floors, list } = planItems();
  drawPlan(people, floors);
  $("planFloorsOut").textContent = floors;
  $("planTitle").textContent = PT[lang].title(people, floors);
  $("planList").innerHTML = list.map(([id, n, name, why]) =>
    `<div class="plan-item"><span class="q">${n}</span><svg aria-hidden="true"><use href="#ill-${byId[id].ill}"/></svg><div><b>${name}</b><small>${why}</small></div></div>`).join("");
}
/* The building next to the questions: one storey per floor, more lit windows for more people */
const STOREY = {{json.storey}};
function drawPlan(people, floors) {
  const up = 21.6, total = floors * 9, share = Math.min(1, people / 3 / total); // one lit window for about three people
  let i = 0;
  const storeys = Array.from({ length: floors }, (_, f) => `<g transform="translate(0 ${-f * up})">${STOREY.floor.replace(/b-win/g, m => (++i * .618) % 1 < share ? "b-win on" : m)}</g>`).join("");
  const h = 165 + floors * up;
  $("planArt").setAttribute("viewBox", `330 ${236 - h} 270 ${h}`);
  $("planArt").innerHTML = STOREY.ground + storeys + `<g transform="translate(0 ${-floors * up})">${STOREY.roof}</g>`;
}
$("planRange").addEventListener("input", e => { $("planPeople").value = fromSlider(+e.target.value); renderPlan(); });
$("planPeople").addEventListener("input", () => { $("planRange").value = toSlider(clamp($("planPeople").value, 1, PEOPLE_MAX)); renderPlan(); });
$("planPeople").addEventListener("change", e => { e.target.value = clamp(e.target.value, 1, PEOPLE_MAX); renderPlan(); });
$("planForm").addEventListener("input", renderPlan);
$("planForm").addEventListener("submit", e => e.preventDefault());
$("planAdd").addEventListener("click", () => {
  planItems().list.forEach(([id, n]) => { basket[id] = n; }); // replaces earlier numbers, so planning again never doubles them
  saveBasket(); renderBasket(); renderCatalogue(); openDrawer();
});
$("planRange").value = toSlider(+$("planPeople").value);

/* ---------- Map: Google's code is heavy, so it loads only when asked for ---------- */
$("mapShow").addEventListener("click", () => {
  const frame = document.createElement("iframe");
  frame.src = $("map").dataset.src; frame.title = $("map").dataset.title; frame.referrerPolicy = "no-referrer-when-downgrade";
  $("map").replaceChildren(frame); frame.focus({ preventScroll: true });
});

/* ---------- Load photos only when they come near the screen ---------- */
const photos = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  // Ask for the size this screen needs, in steps so browsers can reuse cached copies
  const box = e.target.getBoundingClientRect(), need = Math.max(box.width, box.height * 1.5) * Math.min(devicePixelRatio, 2);
  const src = e.target.dataset.img.replace(/w=\d+/, "w=" + [480, 720, 960, 1200, 1600].find((w, i, all) => w >= need || i === all.length - 1));
  e.target.style.setProperty("--img", `url('${src}')`); photos.unobserve(e.target);
}), { rootMargin: "700px 0px" });
document.querySelectorAll("[data-img]").forEach(el => photos.observe(el));

/* ---------- Let sections rest while they are far from the screen (see "rest" in style.css) ---------- */
let restTimer, lastWidth = innerWidth;
function restSections() {
  document.documentElement.classList.remove("rest"); clearTimeout(restTimer); // draw everything once, so heights are real
  restTimer = setTimeout(() => document.fonts.ready.then(() => requestAnimationFrame(() => setTimeout(() => document.documentElement.classList.add("rest"), 50))), 150);
}
window.addEventListener("resize", () => { if (innerWidth !== lastWidth) { lastWidth = innerWidth; restSections(); } });

/* ---------- Start: saved language first, otherwise the browser's ---------- */
$("year").textContent = new Date().getFullYear();
let saved = null;
try { saved = localStorage.getItem("site-lang"); } catch (e) {}
ready = true;
setLang(saved === "sq" || saved === "en" ? saved : (navigator.language || "").toLowerCase().startsWith("sq") ? "sq" : "en");
