// The town: six kinds of building. Each is a <g data-b="…">; its windows light up when it is chosen.
// The names match TOWN in app.js.
import { iso, g } from "./iso.mjs";
const { P, L, R, many, box, onL, onR, flat, line, poly } = iso(18, 470, 118);
const range = n => [...Array(n).keys()];
// Rows of windows on the two visible sides of a box
const wins = (x, y, z, w, d, rows, nl, nr, h = .62, gap = 1.15, z0 = .5) => many("b-win", range(rows).flatMap(r => [
  ...range(nl).map(i => L(x + i * w / nl + w / nl * .2, y + d + .01, z + z0 + r * gap, w / nl * .6, h)),
  ...range(nr).map(i => R(x + w + .01, y + i * d / nr + d / nr * .2, z + z0 + r * gap, d / nr * .6, h))]));
const tree = (x, y, s = 1) => { const [a, b] = P(x, y); return `<ellipse class="b-shade" cx="${a}" cy="${b}" rx="${8 * s}" ry="${4 * s}"/><path class="b-trunk" d="M${a - 1.5} ${b}v${-9 * s}h3V${b}z"/><circle class="b-tree" cx="${a}" cy="${b - 16 * s}" r="${9 * s}"/>`; };
const lot = (x, y, w, d) => box(x, y, -.25, w, d, .25, "b-lot");
const gable = (x, y, z, w, d, h) => poly("b-roof-r", [x + w, y, z], [x + w, y + d, z], [x + w / 2, y + d, z + h], [x + w / 2, y, z + h]) + poly("b-wall-l", [x, y + d, z], [x + w, y + d, z], [x + w / 2, y + d, z + h]);
const door = (x, y, w = .8, h = 1) => onL("b-door", x, y, 0, w, h);

const ministry = g("bld", lot(-1, -1, 9, 7), box(0, 0, 0, 7, 3.6, 3.2, "b-wall"), wins(0, 0, 0, 7, 3.6, 2, 0, 3, .8, 1.4),
  box(-.2, -.2, 3.2, 7.4, 4, .3, "b-trim"), box(2.6, .9, 3.5, 1.9, 1.9, .7, "b-wall"), (() => { const [a, b] = P(3.55, 1.85, 4.2); return `<path class="b-dome" d="M${a - 23} ${b}a23 25 0 0 1 46 0 23 11 0 0 1-46 0z"/><path class="b-pole" d="M${a} ${b - 24}v-17"/><path class="b-flag" d="M${a} ${b - 41}h15l-4 4 4 4H${a}z"/>`; })(),
  box(.4, 3.6, 0, 6.2, 1.3, .35, "b-trim"), range(6).map(i => box(.7 + i * 1.08, 4.35, .35, .34, .34, 2.3, "b-trim")).join(""), many("b-win", range(5).map(i => L(1.1 + i * 1.08, 3.61, .7, .55, 1.5))), box(.3, 3.6, 2.65, 6.4, 1.4, .3, "b-trim"), poly("b-wall-l", [.3, 5, 2.95], [6.7, 5, 2.95], [3.5, 5, 4]), poly("b-roof-r", [6.7, 3.6, 2.95], [6.7, 5, 2.95], [3.5, 5, 4], [3.5, 3.6, 4]));
const school = g("bld", lot(-1, -1, 10, 7), box(0, 0, 0, 8, 2.6, 2.4, "b-wall"), wins(0, 0, 0, 8, 2.6, 2, 7, 2, .6, 1.05, .45), box(-.15, -.15, 2.4, 8.3, 2.9, .22, "b-trim"),
  box(2.9, 2.6, 0, 2.2, .9, 2.7, "b-wall"), gable(2.75, 2.5, 2.7, 2.5, 1.15, .9), door(3.55, 3.51, .9, 1.15), dotClock(4, 3.66, 3.05, 6),
  flat("b-court", 5.6, 3.6, 0, 2.7, 1.9), line("b-lines", [5.6, 4.55, 0], [8.3, 4.55, 0]), line("b-lines", [5.6, 3.6, 0], [8.3, 3.6, 0], [8.3, 5.5, 0], [5.6, 5.5, 0], [5.6, 3.6, 0]), tree(.3, 4.9), tree(1.9, 5.2, .85));
const hospital = g("bld", lot(-1, -1, 9.5, 8), box(0, 0, 0, 3.4, 3.4, 5.6, "b-wall"), wins(0, 0, 0, 3.4, 3.4, 4, 3, 3, .65, 1.25), box(-.12, -.12, 5.6, 3.64, 3.64, .22, "b-trim"), flat("b-pad", .6, .6, 5.83, 2.2, 2.2), line("b-h", [1.2, 1, 5.84], [1.2, 2.4, 5.84]), line("b-h", [2.2, 1, 5.84], [2.2, 2.4, 5.84]), line("b-h", [1.2, 1.7, 5.84], [2.2, 1.7, 5.84]),
  box(3.4, 0, 0, 4, 3.4, 2.8, "b-wall"), wins(3.4, 0, 0, 4, 3.4, 2, 4, 3, .65, 1.2), box(3.3, -.12, 2.8, 4.2, 3.64, .22, "b-trim"), box(.7, 3.4, 0, 2, 1, 1.25, "b-trim"), onL("b-door", 1.1, 4.41, 0, 1.2, .95),
  (() => { const [a, b] = P(5.4, 3.41, 3.75); return `<path class="b-cross" d="M${a - 5} ${b - 15}h10v10h10v10H${a + 5}v10H${a - 5}V${b + 5}h-10V${b - 5}h10z"/>`; })(), box(4.6, 5, 0, 1.9, .95, .85, "b-car"), onL("b-cross", 5.3, 5.96, .28, .5, .3), onR("b-win", 6.51, 5.12, .4, .7, .32), tree(7.6, 4.6, .8));
const municipality = g("bld", lot(-1, -1, 8.5, 7), box(0, 0, 0, 6.4, 3.4, 2.7, "b-wall"), wins(0, 0, 0, 6.4, 3.4, 2, 0, 3, .7, 1.2), many("b-win", range(2).flatMap(r => [0, 1, 4, 5].map(i => L(.25 + i * 1.02, 3.41, .5 + r * 1.2, .62, .7)))), box(-.15, -.15, 2.7, 6.7, 3.7, .24, "b-trim"),
  box(2.25, 1.7, 0, 1.9, 1.9, 5, "b-wall"), door(2.75, 3.61, .9, 1.3), onL("b-win", 2.75, 3.61, 1.9, .9, .9), dotClock(3.2, 3.62, 4.1, 9), dotClock(4.16, 2.65, 4.1, 9), box(2.1, 1.55, 5, 2.2, 2.2, .2, "b-trim"), poly("b-roof-l", [2.1, 3.75, 5.2], [4.3, 3.75, 5.2], [3.2, 2.65, 6.9]), poly("b-roof-r", [4.3, 1.55, 5.2], [4.3, 3.75, 5.2], [3.2, 2.65, 6.9]), tree(.4, 5, .9), tree(5.6, 5, .9));
const company = g("bld", lot(-1, -1, 7.5, 7), box(0, 0, 0, 3.9, 3.7, 7.4, "b-glass"), many("b-win", range(7).flatMap(r => [L(.18, 3.71, .32 + r, 3.54, .66), R(3.91, .18, .32 + r, 3.34, .66)])), range(3).map(i => line("b-mull", [.18 + 1.18 * (i ? i : .0001), 3.72, .3], [.18 + 1.18 * (i ? i : .0001), 3.72, 7])).slice(1).join(""), range(2).map(i => line("b-mull", [3.92, 1.29 + i * 1.12, .3], [3.92, 1.29 + i * 1.12, 7])).join(""), box(1, 1, 7.4, 1.3, 1.1, .5, "b-trim"), box(3.9, .8, 0, 1.6, 2.4, 1.5, "b-wall"), onR("b-win", 5.51, 1, .3, 2, .8), door(1.4, 3.73, 1.1, 1), tree(4.8, 4.7), tree(.2, 5, .8));
function dotClock(x, y, z, r) { const [a, b] = P(x, y, z); return `<circle class="b-clock" cx="${a}" cy="${b}" r="${r}"/><path class="b-hand" d="M${a} ${b}v${-r * .62}M${a} ${b}l${r * .45} ${r * .2}"/>`; }

const tank = (x, y, z, r, h) => { const [a, b] = P(x, y, z), rx = r * 22, ry = r * 12.7, t = b - h * 18; return `<path class="b-wall-r" d="M${a - rx} ${t}V${b}a${rx} ${ry} 0 0 0 ${2 * rx} 0V${t}z"/><path class="b-wall-l" d="M${a - rx} ${t}V${b}a${rx} ${ry} 0 0 0 ${rx} ${ry}V${t}z"/><ellipse class="b-wall-t" cx="${a}" cy="${t}" rx="${rx}" ry="${ry}"/>`; };
const enterprise = g("bld", lot(-1, -1, 9.5, 7), tank(6.6, 1, 0, 1.15, 3.6), box(0, 0, 0, 5, 3.2, 1.9, "b-wall"),
  range(3).map(i => poly("b-glass-r", [(i + 1) * 5 / 3, 0, 1.9], [(i + 1) * 5 / 3, 3.2, 1.9], [i * 5 / 3 + .5, 3.2, 2.9], [i * 5 / 3 + .5, 0, 2.9]) + poly("b-wall-l", [i * 5 / 3, 3.2, 1.9], [(i + 1) * 5 / 3, 3.2, 1.9], [i * 5 / 3 + .5, 3.2, 2.9])).join(""),
  wins(0, 0, 0, 5, 3.2, 1, 0, 3, .75, 1, .6), many("b-win", [L(.35, 3.21, .75, 1.1, .7), L(3.5, 3.21, .75, 1.1, .7)]), onL("b-door", 1.9, 3.21, 0, 1.2, 1.35),
  range(3).map(i => poly("b-solar", [.4 + i * 1.5, 5.4, .15], [1.7 + i * 1.5, 5.4, .15], [1.7 + i * 1.5, 4.5, .85], [.4 + i * 1.5, 4.5, .85])).join(""), box(5.8, 3.9, 0, 1.6, .85, .8, "b-car"), onR("b-door", 7.41, 4, .35, .65, .32), tree(7.6, 5.4, .8));

// Place each building by moving its own drawing across the map
const at = (key, x, y, art) => { const [a, b] = P(x, y), [a0, b0] = P(0, 0); return `<g data-b="${key}" transform="translate(${(a - a0).toFixed(1)} ${(b - b0).toFixed(1)})">${art}</g>`; };
const road = (...p) => line("b-road", ...p) + line("b-mark", ...p);
export const townSVG = `<svg class="town" id="town" viewBox="50 28 1052 640" aria-hidden="true">${flat("b-ground", -3.6, -3.6, -.3, 40, 26.4)}
${road([10, -3.4, -.3], [10, 22.6, -.3])}${road([22.8, -3.4, -.3], [22.8, 22.6, -.3])}${road([-3.4, 8.6, -.3], [36.2, 8.6, -.3])}
${at("ministry", 0, 0, ministry)}${at("business", 13.2, -.4, company)}${at("enterprise", 25.8, -.2, enterprise)}${at("municipality", 0, 12.4, municipality)}${at("hospital", 12.6, 12, hospital)}${at("school", 25.6, 12.2, school)}
${tree(34.7, 10.4)}${tree(20.6, 10.7, .8)}${tree(8.2, 20.8)}${tree(24.8, 21, .9)}${tree(20.8, 6.3, .8)}</svg>`;
// The same office tower alone, with the lights off, for the "page not found" page
export const darkOffice = `<svg class="office" viewBox="340 -70 250 330" aria-hidden="true">${company}</svg>`;

// One storey of the planner's building. app.js stacks as many as there are floors and lights the windows.
export const storey = box(0, 0, 0, 5.4, 4.6, 1.2, "b-glass") + range(5).map(i => onL("b-win", .16 + i * 1.03, 4.61, .3, .86, .66)).join("") + range(4).map(i => onR("b-win", 5.41, .16 + i * 1.09, .3, .9, .66)).join("");
export const storeyGround = flat("b-plot", -1.5, -1.5, 0, 8.6, 7.8) + tree(-.6, 5.6, .9) + tree(6.5, 5.2);
export const storeyRoof = flat("b-roof", 0, 0, 0, 5.4, 4.6) + box(1.6, 1.4, 0, 1.6, 1.4, .5, "b-trim");
