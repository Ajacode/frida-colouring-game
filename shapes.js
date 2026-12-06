// =====================================================================
// Frida Land: the shapes of the Shapes tool (stamps) in the Colouring activity
// =====================================================================
// index.html loads this file. Add or change shapes here; no game code to touch.
//
// Each shape has:
//   id     short code, in English, no spaces. Don't change it once used.
//   name   shown when you hover the button (and read by screen readers)
//   path   the outline, drawn in a 100 x 100 box: (0, 0) is the top left corner,
//          (100, 100) the bottom right. Keep the shape centred and as wide as the box:
//          the size slider sets the box's width.
//          It uses SVG path letters, the same ones as P() in index.html:
//            M x y   move the pen to x, y (no line)       L x y   straight line to x, y
//            H x     straight line across to x            V y     straight line down/up to y
//            C x1 y1 x2 y2 x y   curve to x, y (bent towards the two helper points)
//            A rx ry 0 big sweep x y   part of a circle (or oval) to x, y
//            Z       close the shape (always end with Z)
//
// To add a shape, copy a line and change it. For example a lightning bolt:
//   { id: 'bolt', name: 'Lightning bolt', path: 'M60 0L20 55H48L38 100L82 40H54L66 0Z' },
// The order here is the order of the buttons.
//
// Later, when the app becomes an installable app (PWA): add "shapes.js" to the list
// of files kept for offline use, next to "index.html" and "palettes.js".

const SHAPES = [
  { id: 'circle',    name: 'Circle',     path: 'M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z' },
  { id: 'oval',      name: 'Oval',       path: 'M50 20A50 30 0 1 1 50 80A50 30 0 1 1 50 20Z' },
  { id: 'square',    name: 'Square',     path: 'M0 0H100V100H0Z' },
  { id: 'rectangle', name: 'Rectangle',  path: 'M0 22H100V78H0Z' },
  { id: 'triangle',  name: 'Triangle',   path: 'M50 6.7L100 93.3H0Z' },
  { id: 'diamond',   name: 'Diamond',    path: 'M50 0L84 50L50 100L16 50Z' },
  { id: 'pentagon',  name: 'Pentagon',   path: 'M50 4.8L97.6 39.3L79.4 95.2L20.6 95.2L2.4 39.3Z' },
  { id: 'hexagon',   name: 'Hexagon',    path: 'M100 50L75 93.3L25 93.3L0 50L25 6.7L75 6.7Z' },
  { id: 'star',      name: 'Star',       path: 'M50 4.8L62.3 37.8L97.6 39.3L70 61.3L79.4 95.2L50 75.8L20.6 95.2L30 61.3L2.4 39.3L37.7 37.8Z' },
  { id: 'heart',     name: 'Heart',      path: 'M50 94C20 72 0 54 0 31C0 15 12 5 27 5C38 5 46 12 50 22C54 12 62 5 73 5C88 5 100 15 100 31C100 54 80 72 50 94Z' },
  { id: 'moon',      name: 'Crescent moon', path: 'M53.8 0.1A50 50 0 1 0 94 73.8A42 42 0 1 1 53.8 0.1Z' },
  { id: 'semicircle', name: 'Semicircle', path: 'M0 75A50 50 0 0 1 100 75Z' },
];
