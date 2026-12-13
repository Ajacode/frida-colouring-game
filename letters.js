// Writing pages: where each letter starts, and the first direction to go.
// The letters themselves come from the app's cursive font (KidCursive): the page draws them as dots along
// the middle of the pen line, so words keep the font's own joins. This file only says where the pencil goes down.
//
// Letter units: the font size is 100. The baseline is y = 0 and up is negative: capitals reach about -110,
// small letters -50. x = 0 is the letter's left edge. Each start is [x, y, direction]:
//   direction in degrees: 0 = right, 90 = down, 180 = left, 270 = up (in between is fine, 110 = down and a bit left).
//   null = a dot (the dot on the i): no arrow.
// Several starts = the pencil lifts, in this order; the page numbers them 1, 2, 3.
// The point only needs to be close: the page moves it onto the letter's line.
// Sources: an English pre-cursive tracing sheet (start dots and first arrows) and the French
// "L'écriture à l'école maternelle, la forme des lettres" (eduscol, 2015): capitals traced from the top,
// round letters start near the top right and turn left, the dot and the bar come after the letter.
const LETTER_STARTS = {
  // Capitals
  A: [[44, -110, 110], [44, -110, 70], [22, -34, 0]],   // two strokes down from the point, then the bar
  B: [[20, -106, 90], [20, -106, 0]],
  C: [[82, -96, 200]],
  D: [[20, -106, 90], [20, -106, 0]],
  E: [[20, -106, 90], [20, -106, 0], [20, -57, 0], [20, -4, 0]],
  F: [[20, -106, 90], [20, -106, 0], [20, -55, 0]],
  G: [[82, -95, 200]],
  H: [[20, -108, 90], [86, -108, 90], [20, -58, 0]],
  I: [[20, -108, 90]],
  J: [[60, -108, 90]],
  K: [[20, -108, 90], [75, -107, 135]],
  L: [[20, -108, 90]],
  M: [[20, -108, 90], [20, -108, 66]],
  N: [[20, -108, 90], [20, -108, 60], [87, -108, 90]],
  O: [[52, -110, 185]],
  P: [[20, -107, 90], [20, -107, 0]],
  Q: [[55, -110, 185], [57, -20, 55]],
  R: [[20, -107, 90], [20, -107, 0]],
  S: [[68, -97, 200]],
  T: [[5, -106, 0], [42, -104, 90]],
  U: [[20, -108, 90]],
  V: [[7, -107, 71]],
  W: [[7, -107, 75]],
  X: [[10, -107, 58], [73, -107, 122]],
  Y: [[5, -107, 61], [70, -107, 118]],
  Z: [[8, -106, 0]],
  // Small letters
  a: [[40, -47, 195]],
  b: [[14, -109, 90]],
  c: [[45, -42, 200]],
  d: [[40, -46, 195]],
  e: [[17, -23, 330]],
  f: [[40, -103, 200], [3, -46, 0]],
  g: [[40, -46, 195]],
  h: [[14, -109, 90]],
  i: [[13, -50, 90], [13, -73, null]],
  j: [[13, -50, 90], [13, -73, null]],
  k: [[14, -109, 90], [44, -49, 145]],
  l: [[14, -109, 90]],
  m: [[14, -49, 90]],
  n: [[13, -49, 90]],
  o: [[34, -50, 190]],
  p: [[14, -49, 90]],
  q: [[40, -46, 195]],
  r: [[14, -50, 90]],
  s: [[38, -42, 200]],
  t: [[16, -71, 90], [2, -46, 0]],
  u: [[13, -49, 90]],
  v: [[6, -49, 69]],
  w: [[6, -49, 72]],
  x: [[7, -49, 50], [46, -49, 128]],
  y: [[13, -49, 90]],
  z: [[8, -48, 0]],
};
