// Product drawings for the catalogue, planner and quote list, one <symbol> each.
// PRODUCTS in app.js picks one by name with "ill".
import { iso } from "./iso.mjs";
const { P, box, onL, onR, flat, dot, line, poly } = iso(30, 100, 62);
const range = n => [...Array(n).keys()];
const shadow = (x, y, w, d) => flat("p-sh", x, y, 0, w, d);

// Open laptop: keyboard deck on the desk, screen standing at the back edge, facing left
const laptop = (x, y, body, extra = "") => shadow(x - .1, y - .1, 2.5, 2.1) + box(x, y, 0, 2.3, 1.6, .1, body) + flat("p-key", x + .2, y + .25, .101, 1.9, .7) + flat("p-pad", x + .75, y + 1.08, .101, .8, .4)
  + box(x, y - .1, .1, 2.3, .1, 1.5, body) + onL("p-on", x + .1, y + .01, .22, 2.1, 1.28) + onL("p-glow", x + .3, y + .015, .95, 1, .12) + onL("p-glow", x + .3, y + .015, .7, 1.5, .12) + extra;
const monitor = (x, y, w = 2.2, h = 1.35, z = .5) => box(x + w / 2 - .4, y - .1, 0, .8, .6, .06, "p-si") + box(x + w / 2 - .08, y + .1, .06, .16, .1, z, "p-si") + box(x, y, z, w, .12, h, "p-dk") + onL("p-on", x + .08, y + .13, z + .08, w - .16, h - .16) + onL("p-glow", x + .3, y + .135, z + h - .45, w * .4, .13) + onL("p-glow", x + .3, y + .135, z + h - .72, w * .6, .13);
const keyboard = (x, y) => box(x, y, 0, 1.5, .5, .07, "p-si") + flat("p-key", x + .08, y + .07, .075, 1.34, .36);
const tower = (x, y, w, d, h) => box(x, y, 0, w, d, h, "p-dk") + range(4).map(i => onL("p-vent", x + .12, y + d + .01, .25 + i * .16, w - .24, .07)).join("") + dot("p-led", x + w / 2, y + d + .01, h - .25, 2.2);
const unit = (x, y, z, w, d, h, leds) => box(x, y, z, w, d, h, "p-dk") + range(4).map(i => onL("p-bay", x + .55 + i * (w - .75) / 4, y + d + .01, z + h * .2, (w - .75) / 4 - .07, h * .6)).join("") + dot("p-led", x + .2, y + d + .01, z + h * .65, 2) + dot(leds ? "p-ok" : "p-led", x + .2, y + d + .01, z + h * .32, 2);
const net = (x, y, z, w, d, n) => box(x, y, z, w, d, .42, "p-dk") + range(n).map(i => onL("p-port", x + .5 + i * (w - .65) / n, y + d + .01, z + .23, (w - .65) / n - .05, .12) + onL("p-port", x + .5 + i * (w - .65) / n, y + d + .01, z + .07, (w - .65) / n - .05, .12)).join("") + dot("p-ok", x + .2, y + d + .01, z + .28, 1.8) + dot("p-led", x + .34, y + d + .01, z + .28, 1.8);
const wire = (cls, x, y, z, dx) => { const [a, b] = P(x, y, z); return `<path class="${cls}" d="M${a} ${b}c-3 ${14} ${dx} 10 ${dx} 24"/>`; };

const A = {
  "laptop-a": laptop(-.6, -.2, "p-si"),
  "laptop-b": laptop(-.9, -.4, "p-si", "") + box(1.75, .55, 0, .34, .55, .16, "p-dk") + box(-.2, 1.75, 0, 1.5, .35, .05, "p-ye"),
  "laptop-c": laptop(-.6, -.2, "p-dk", dot("p-red", .55, .4, .11, 2.4)),
  "desktop-a": shadow(-1, -.6, 3.4, 2.2) + monitor(-.9, -.5) + box(1.55, -.5, 0, .75, .75, .3, "p-dk") + dot("p-led", 1.7, .26, .15, 2) + keyboard(-.6, .75),
  "desktop-b": shadow(-1.3, -.6, 3.8, 2.2) + monitor(-1.2, -.4) + tower(1.35, -.6, .65, 1.25, 1.55) + keyboard(-.8, .8),
  "desktop-c": shadow(-1.6, -.8, 4.4, 2.4) + monitor(-1.7, -.5, 1.75, 1.15) + monitor(.1, -.5, 1.75, 1.15) + tower(2, -.7, .85, 1.5, 1.8) + keyboard(-.7, .8),
  "server-a": shadow(-1.3, -.9, 3.1, 2.3) + range(3).map(i => unit(-1.2, -.8, i * .55, 2.9, 2, .48, i % 2)).join(""),
  "server-b": shadow(-.9, -.9, 2.9, 2.2) + box(-.2, -.8, 0, 1.15, 1.9, 2, "p-dk") + range(5).map(i => onL("p-bay", -.05, 1.11, .3 + i * .24, .85, .17)).join("") + dot("p-ok", .1, 1.11, 1.75, 2.2) + dot("p-led", .3, 1.11, 1.75, 2.2),
  "switch-a": shadow(-1.6, -.4, 3.6, 1.5) + net(-1.5, -.3, 0, 3.4, 1.2, 12) + net(-1.5, -.3, .5, 3.4, 1.2, 12) + wire("p-w1", -.6, .91, .7, 10) + wire("p-w2", .1, .91, .7, 8) + wire("p-w1", 1, .91, .2, 6),
  "switch-b": shadow(-1.5, -.5, 3.4, 2.2) + net(-1.3, -.5, 0, 2.6, 1, 8) + box(-.4, 1, 0, 1.5, .9, .28, "p-si") + range(4).map(i => onL("p-port", -.15 + i * .28, 1.91, .08, .2, .13)).join("") + dot("p-ok", 1, 1.91, .15, 1.8),
  "ap": shadow(-.9, -.9, 2.4, 2.4) + (() => { const [a, b] = P(.3, .3, .35); return `<ellipse class="p-si-l" cx="${a}" cy="${b + 6}" rx="44" ry="24"/><ellipse class="p-si-t" cx="${a}" cy="${b}" rx="44" ry="24"/><ellipse class="p-ring" cx="${a}" cy="${b}" rx="27" ry="14.5"/><circle class="p-ok" cx="${a}" cy="${b}" r="3.5"/><path class="p-wave" d="M${a - 17} ${b - 40}a24 24 0 0 1 34 0M${a - 29} ${b - 52}a41 41 0 0 1 58 0"/>`; })(),
  "ups": shadow(-.6, -.8, 1.9, 2.1) + box(-.4, -.7, 0, 1.3, 1.8, 1.9, "p-dk") + onL("p-on", -.2, 1.11, 1.25, .9, .42) + onL("p-vent", -.2, 1.11, .25, .9, .07) + onL("p-vent", -.2, 1.11, .42, .9, .07) + (() => { const [a, b] = P(.25, 1.12, .92); return `<path class="p-bolt" transform="translate(${a} ${b})" d="M3-13-8 3h7l-3 12L7-2H0z"/>`; })(),
  "firewall": shadow(-1.5, -.4, 3.4, 1.7) + net(-1.4, -.3, 0, 3.1, 1.4, 6) + (() => { const [a, b] = P(.2, .3, 1.55); return `<path class="p-shield" transform="translate(${a} ${b})" d="M0-30 24-20v15C24 11 13 21 0 27-13 21-24 11-24-5v-15z"/><path class="p-tick" transform="translate(${a} ${b})" d="m-10-2 7 7L11-10"/>`; })(),
  "software": shadow(-1.1, -.3, 2.8, 1.9) + box(-1, -.5, .15, 2.4, .08, 1.6, "p-si") + onL("p-on", -.92, -.41, .23, 2.24, 1.44) + box(-.5, .45, .05, 2.3, .08, 1.5, "p-si") + onL("p-paper", -.42, .54, .13, 2.14, 1.34) + range(4).map(i => onL(["p-m1", "p-m2", "p-m3", "p-m4"][i], -.2 + (i % 2) * .5, .55, i < 2 ? .8 : .33, .42, .39)).join("") + range(3).map(i => onL("p-line", .95, .55, 1.05 - i * .28, .55 - i * .1, .08)).join("")
};
export const productSymbols = Object.entries(A).map(([k, v]) => `    <symbol id="ill-${k}" viewBox="0 -36 200 176">${v}</symbol>`).join("\n") + "\n";
export const productNames = Object.keys(A);
