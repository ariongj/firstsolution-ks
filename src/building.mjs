// Draws the cutaway office building as an isometric SVG. Colours come from CSS classes in style.css.
// x runs down to the right, y down to the left, z up. Items carry the class of the topic they explain:
// k-work, k-net, k-srv, k-pow, k-sec. The page dims every topic except the one being read.
const U = 33, C = Math.cos(Math.PI / 6), W = 11, D = 8, GAP = 6.1, OX = 306, OY = 470;
const P = (x, y, z = 0) => [OX + (x - y) * C * U, OY + (x + y) * 0.5 * U - z * U];
const f = n => +n.toFixed(1);
const pts = list => list.map(p => P(...p).map(f).join(",")).join(" ");
const poly = (cls, ...list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const line = (cls, ...list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const box = (x, y, z, w, d, h, c) =>
  poly(`${c}-l`, [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]) +
  poly(`${c}-r`, [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]) +
  poly(`${c}-t`, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]);
const g = (cls, ...parts) => `<g class="${cls}">${parts.join("")}</g>`;
const dot = (cls, x, y, z, r) => { const [a, b] = P(x, y, z); return `<circle class="${cls}" cx="${f(a)}" cy="${f(b)}" r="${r}"/>`; };

const person = (x, y, z, c = "a") => { const [a, b] = P(x, y, z); return `<g class="person ${c}"><path d="M${f(a - 5.5)} ${f(b)}v-13a5.5 5.5 0 0 1 11 0v13z"/><circle cx="${f(a)}" cy="${f(b - 24)}" r="4.8"/></g>`; };
const desk = (x, y, z, who) => g("k-work",
  box(x + 0.05, y + 0.1, z, 0.12, 0.8, 0.72, "wood"), box(x + 1.7, y + 0.1, z, 0.12, 0.8, 0.72, "wood"), box(x, y, z + 0.72, 1.9, 1, 0.09, "desk"),
  box(x + 0.35, y + 0.42, z + 0.81, 1.15, 0.07, 0.72, "mon"), poly("screen", [x + 0.42, y + 0.5, z + 0.9], [x + 1.43, y + 0.5, z + 0.9], [x + 1.43, y + 0.5, z + 1.46], [x + 0.42, y + 0.5, z + 1.46]),
  who ? person(x + 0.95, y + 1.55, z, who) : "");
const rack = (x, y, z) => g("k-srv", box(x, y, z, 1, 1.1, 2.5, "rack"),
  ...[0, 1, 2, 3, 4, 5].map(i => poly("unit", [x + 0.1, y + 1.11, z + 0.2 + i * 0.37], [x + 0.9, y + 1.11, z + 0.2 + i * 0.37], [x + 0.9, y + 1.11, z + 0.47 + i * 0.37], [x + 0.1, y + 1.11, z + 0.47 + i * 0.37]) + dot(`led l${(i + Math.round(x)) % 3}`, x + 0.24, y + 1.12, z + 0.335 + i * 0.37, 1.7)));
const cabinet = z => g("k-net", box(10, 0.35, z, 0.75, 0.75, 1.5, "rack"), ...[0, 1, 2].map(i => poly("unit", [10.07, 1.11, z + 0.45 + i * 0.32], [10.68, 1.11, z + 0.45 + i * 0.32], [10.68, 1.11, z + 0.65 + i * 0.32], [10.07, 1.11, z + 0.65 + i * 0.32])));
const wifi = (x, y, z) => { const [a, b] = P(x, y, z + 1.9), [sx, sy] = P(x, y, z); return `<g class="k-net wifi"><ellipse class="shade" cx="${f(sx)}" cy="${f(sy)}" rx="12" ry="6"/><ellipse class="wave" cx="${f(a)}" cy="${f(b)}" rx="22" ry="11"/><ellipse class="wave w2" cx="${f(a)}" cy="${f(b)}" rx="22" ry="11"/><ellipse class="ap" cx="${f(a)}" cy="${f(b)}" rx="13" ry="6.5"/><circle class="ap-led" cx="${f(a)}" cy="${f(b)}" r="2"/></g>`; };
const ups = (x, y, z) => { const [a, b] = P(x + 0.42, y + 0.95, z + 0.62); return g("k-pow", box(x, y, z, 0.85, 0.95, 1.25, "ups"), `<path class="bolt" transform="translate(${f(a)} ${f(b)})" d="M2-10-6 2h5l-2 9 8-12H0z"/>`); };
const table = (x, y, z) => g("k-work", person(x + 0.5, y - 0.2, z, "b"), person(x + 1.8, y - 0.2, z), box(x + 0.9, y + 0.5, z, 0.5, 0.5, 0.66, "wood"), box(x, y, z + 0.66, 2.4, 1.5, 0.1, "desk"), box(x + 0.4, y + 0.55, z + 0.76, 0.6, 0.42, 0.04, "mon"), box(x + 1.45, y + 0.55, z + 0.76, 0.6, 0.42, 0.04, "mon"));
const printer = (x, y, z) => g("k-work", box(x, y, z, 0.8, 0.8, 0.8, "wood"), box(x + 0.05, y + 0.05, z + 0.8, 0.7, 0.7, 0.35, "desk"));
const plant = (x, y, z) => { const [a, b] = P(x, y, z); return `<g class="plant"><path class="leaf" d="M${f(a)} ${f(b - 8)}c-12-4-12-18-7-24 5 4 7 9 7 14 0-7 3-14 8-17 5 8 3 23-8 27z"/><path class="pot" d="M${f(a - 5)} ${f(b - 9)}h10l-1.500 9h-7z"/></g>`; };

function floor(z, windows, content, under = "") {
  const wins = [];
  for (let i = 0; i < 4; i++) { const x = 0.7 + i * 2.55; if (windows[0][i]) wins.push(poly(`win ${windows[0][i]}`, [x, 0, z + 0.85], [x + 1.75, 0, z + 0.85], [x + 1.75, 0, z + 2.05], [x, 0, z + 2.05])); }
  for (let i = 0; i < 3; i++) { const y = 0.7 + i * 2.45; if (windows[1][i]) wins.push(poly(`win ${windows[1][i]}`, [0, y, z + 0.85], [0, y + 1.65, z + 0.85], [0, y + 1.65, z + 2.05], [0, y, z + 2.05])); }
  return `<g class="floor">${under}${box(-0.25, -0.25, z - 0.4, W + 0.25, D + 0.25, 0.4, "slab")}${box(-0.25, -0.25, z, 0.25, D + 0.25, 2.6, "wall")}${box(0, -0.25, z, W, 0.25, 2.6, "wall")}${wins.join("")}
${g("k-sec", line("guard", [-0.25, D + 0.1, z], [W + 0.1, D + 0.1, z], [W + 0.1, -0.25, z]))}${content}</g>`;
}
// Cables run on the floor from the cabinet in the right corner to the desks
const cable = (z, ...path) => { const p = path.map(([x, y]) => [x, y, z]); return line("cable", ...p) + line("cable-flow", ...p); };
const power = (z, ...path) => { const p = path.map(([x, y]) => [x, y, z]); return line("mains", ...p) + line("mains-flow", ...p); };
const riser = (z, n) => g("k-net", line("cable", [10.4, 0.7, z], [10.4, 0.7, z + n]), line("cable-flow", [10.4, 0.7, z], [10.4, 0.7, z + n])) + g("k-pow", line("mains", [10.8, 0.9, z], [10.8, 0.9, z + n]), line("mains-flow", [10.8, 0.9, z], [10.8, 0.9, z + n]));

const z0 = 0, z1 = GAP, z2 = GAP * 2;
const ground = floor(z0, [["on", "", "", ""], ["on", "on", "off"]],
  g("k-net", cable(z0, [10.2, 1.2], [10.2, 5.8], [3.7, 5.8])) + g("k-pow", power(z0, [9.3, 2.6], [9.3, 5.4], [4.4, 5.4])) +
  cabinet(z0) + rack(4.3, 3.9, z0) + rack(5.55, 3.9, z0) + rack(6.8, 3.9, z0) + ups(8, 1.6, z0) + ups(9, 1.6, z0) +
  plant(0.7, 5, z0) + desk(1.7, 5.6, z0, "b") + person(6.2, 6.6, z0, "a") +
  g("k-sec", line("uplink", [10.4, 1.2, z0], [10.4, 6.1, z0], [15, 6.1, z0]), box(9.7, 5.4, z0, 1.5, 1.3, 0.55, "fw"), (() => { const [a, b] = P(10.45, 6.05, z0 + 1.7); return `<path class="shield" transform="translate(${f(a)} ${f(b)})" d="M0-25 20-17v13C20 9 11 18 0 23-11 18-20 9-20-4v-13z"/><path class="tick" transform="translate(${f(a)} ${f(b)})" d="m-8-2 6 6L9-8"/>`; })()));
const middle = floor(z1, [["on", "off", "on", "on"], ["off", "on", "on"]],
  g("k-net", cable(z1, [10.2, 1.2], [10.2, 3.1], [1.6, 3.1]), cable(z1, [10.2, 3.1], [10.2, 6.9], [7.2, 6.9])) + g("k-pow", power(z1, [10.8, 1.2], [10.8, 3.5], [1.2, 3.5])) +
  cabinet(z1) + desk(1.3, 1.5, z1, "a") + desk(4.2, 1.5, z1, "b") + desk(7.1, 1.5, z1) + printer(0.6, 4.2, z1) + table(3.4, 5.1, z1) + desk(7.6, 5.2, z1, "a") + plant(0.7, 7.3, z1) + wifi(9.3, 3.9, z1),
  riser(z0 + 1.5, GAP - 1.9));
const upper = floor(z2, [["on", "on", "off", "on"], ["on", "off", "on"]],
  g("k-net", cable(z2, [10.2, 1.2], [10.2, 3.1], [1.6, 3.1]), cable(z2, [10.2, 3.1], [10.2, 6.6], [1.6, 6.6])) + g("k-pow", power(z2, [10.8, 1.2], [10.8, 7], [1.2, 7])) +
  cabinet(z2) + desk(1.3, 1.5, z2, "b") + desk(4.2, 1.5, z2) + desk(7.1, 1.5, z2, "a") + desk(1.3, 5, z2, "a") + desk(4.2, 5, z2, "b") + desk(7.1, 5, z2, "a") + wifi(9.3, 4.1, z2),
  riser(z1 + 1.5, GAP - 1.9));

const VB = [22, -66, 630, 882];
export const ratio = VB[2] + " / " + VB[3];
export const buildingSVG = `<svg class="building" viewBox="${VB.join(" ")}" aria-hidden="true">${ground}${middle}${upper}</svg>`.replace(/1\.500/g, "1.5");
// Where the numbered pins sit, in % of the drawing
export const pins = Object.fromEntries(Object.entries({ work: [2.2, 6, z2 + 2.3], net: [9.3, 3.9, z1 + 3], srv: [4.2, 5, z0 + 2.7], pow: [8.7, 2, z0 + 2.6], sec: [12.3, 5.9, z0 + 1.2] })
  .map(([k, p]) => { const [x, y] = P(...p); return [k, [f((x - VB[0]) / VB[2] * 100), f((y - VB[1]) / VB[3] * 100)]]; }));
