// The papers a client receives at each step of a contract. Shown above "What you receive".
const range = n => [...Array(n).keys()];
const lines = (x, y, widths, gap = 11) => widths.map((w, i) => `<rect class="d-line" x="${x}" y="${y + i * gap}" width="${w}" height="4" rx="2"/>`).join("");
const sheet = art => `<svg class="paper" viewBox="0 0 240 150" aria-hidden="true"><rect class="d-back" x="62" y="22" width="124" height="150" rx="5" transform="rotate(4 124 90)"/><path class="d-sheet" d="M57 14h108l20 20v140H57a5 5 0 0 1-5-5V19a5 5 0 0 1 5-5z"/><path class="d-fold" d="M165 14v15a5 5 0 0 0 5 5h15z"/><rect class="d-head" x="68" y="30" width="46" height="7" rx="2"/>${art}</svg>`;
const tick = (x, y) => `<path class="d-tick" d="m${x} ${y} 4 4 7-8"/>`;
const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 3, 1];
export const papers = {
  // Site report: a floor plan with the points where equipment goes
  report: sheet(`<path class="d-plan" d="M69 50h99v62H69zM69 82h38M107 50v22M107 92v20M138 50v36h30"/><circle class="d-dot" cx="88" cy="66" r="5"/><circle class="d-dot" cx="122" cy="100" r="5"/><circle class="d-dot" cx="153" cy="68" r="5"/>${lines(69, 124, [84, 60])}`),
  // Offer: every line of the specification answered
  offer: sheet(range(5).map(i => `<rect class="d-line" x="69" y="${52 + i * 17}" width="${[58, 46, 64, 52, 40][i]}" height="4" rx="2"/>${tick(154, 53 + i * 17)}<path class="d-rule" d="M69 ${62 + i * 17}h99"/>`).join("")),
  // Delivery: serial numbers for the inventory
  delivery: sheet((x => `<g class="d-bar">${bars.map((w, i) => { const r = `<rect x="${x}" y="50" width="${w}" height="30"/>`; x += w + 1.8; return r; }).join("")}</g>`)(69) + range(4).map(i => `<rect class="d-line" x="69" y="${92 + i * 14}" width="24" height="4" rx="2"/><rect class="d-head" x="102" y="${92 + i * 14}" width="${[60, 54, 62, 56][i]}" height="4" rx="2"/>`).join("")),
  // Handover: signature and seal
  handover: sheet(`${lines(69, 52, [98, 88, 94, 60])}<path class="d-sign" d="M70 124c8-20 16-22 14-8s-6 10 4 0 12-10 11-2 6 4 12-3 6 6 14 0"/><path class="d-rule" d="M69 132h56"/><path class="d-ribbon" d="m140 116-7 28 13-7 13 7-7-28z"/><circle class="d-seal" cx="146" cy="110" r="17"/><path class="d-star" d="m138 110 6 6 11-12"/>`)
};
