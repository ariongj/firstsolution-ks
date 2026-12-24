// Small isometric drawing kit. x runs down to the right, y down to the left, z up.
const C = Math.cos(Math.PI / 6);
const f = n => +n.toFixed(1);
export function iso(U, OX, OY) {
  const P = (x, y, z = 0) => [f(OX + (x - y) * C * U), f(OY + (x + y) * 0.5 * U - z * U)];
  const pts = list => list.map(p => P(...p).join(",")).join(" ");
  const poly = (cls, ...list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
  const line = (cls, ...list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
  // A box shows its left face (towards y), right face (towards x) and top
  const box = (x, y, z, w, d, h, c) =>
    poly(`${c}-l`, [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]) +
    poly(`${c}-r`, [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]) +
    poly(`${c}-t`, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]);
  // Rectangles drawn on a face: on the left face at depth y, on the right face at x, or flat at height z
  const onL = (cls, x, y, z, w, h) => poly(cls, [x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]);
  const onR = (cls, x, y, z, d, h) => poly(cls, [x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]);
  const flat = (cls, x, y, z, w, d) => poly(cls, [x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]);
  const dot = (cls, x, y, z, r) => { const [a, b] = P(x, y, z); return `<circle class="${cls}" cx="${a}" cy="${b}" r="${r}"/>`; };
  // Many small faces as one shape, which keeps the page light: L = on the left side, R = on the right side
  const L = (x, y, z, w, h) => [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]];
  const R = (x, y, z, d, h) => [[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]];
  const many = (cls, faces) => `<path class="${cls}" d="${faces.map(q => "M" + q.map(p => P(...p).join(" ")).join("L") + "z").join("")}"/>`;
  return { L, R, many, P, poly, line, box, onL, onR, flat, dot };
}
export const g = (cls, ...parts) => `<g class="${cls}">${parts.join("")}</g>`;
