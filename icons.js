// The app's own icons (DESIGN.md section 6). Original drawings, no emoji.
// Each one is drawn on a 24 x 24 grid with lines only: the CSS gives them the ink colour,
// round ends and the line thickness, so they all match the Back arrow.
// Each entry is what goes inside <svg viewBox="0 0 24 24">.
// To use one: put data-icon="<name>" on a button in index.html; the code draws it inside.
const ICONS = {
  // ← Back: every screen, top left
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  home: '<path d="M4 11.5L12 4.5l8 7"/><path d="M6.5 9.5V19.5h11V9.5"/><path d="M10 19.5v-5h4v5"/>',
  // Undo: an arrow that turns back on itself
  undo: '<path d="M9 5 4 10l5 5"/><path d="M4 10h10.25a4.75 4.75 0 0 1 0 9.5H10"/>',
  // Start again: a bin with its lid
  bin: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10.5 11v5M13.5 11v5"/>',
  // Keep: a picture with a hill and a sun
  keep: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 16.5l5-5 4.5 4.5 2.5-2.5 5 5"/><circle cx="15.5" cy="9" r="1.6"/>',

  // Pop-ups: close and done
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  // Listen: a speaker with two sound waves (reads the artist's fact aloud)
  speak: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',

  // The toolbox button, under the picture
  toolbox: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M3 13.5h7M14 13.5h7M10 12.5h4v3h-4z"/>',
};

// The tools: solid ink shapes (like the artists' little drawings), shown on the tool sheets.
// Same 24 x 24 grid. Lines inside them are drawn in white ("#fff") or as thick strokes.
const TOOL_ICONS = {
  // Fill: a paint pot tipping, with a drop falling out
  fill: '<g transform="rotate(50 9 12)"><path d="M5.6 8h9.8l-1 9.6a1.8 1.8 0 0 1-1.8 1.6H8.4a1.8 1.8 0 0 1-1.8-1.6z"/><path d="M7.4 8a3.1 3.1 0 0 1 6.2 0" fill="none" stroke-width="2"/></g><path d="M19.5 13.8c1.5 1.9 2.3 3.2 2.3 4.2a2.3 2.3 0 0 1-4.6 0c0-1 .8-2.3 2.3-4.2z"/>',
  // Brush: handle, metal band, then a soft pointed tip
  brush: '<path d="M20.2 3.8l-7 7" fill="none" stroke-width="2.6"/><path d="M10.2 9.4l4.4 4.4-1.7 1.7-4.4-4.4z"/><path d="M8.4 12.2l3.4 3.4c-.6 3.3-3.4 5.6-8 5.6.2-4.6 2.3-7.8 4.6-9z"/>',
  // Eraser: a block lying on its side, with its band, on the line it rubs
  erase: '<path d="M9 19 3.9 13.9a1.8 1.8 0 0 1 0-2.5l8.4-8.4a1.8 1.8 0 0 1 2.5 0l5.3 5.3a1.8 1.8 0 0 1 0 2.5L11.6 19z"/><path d="M7.9 7.4l8.7 8.7" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M9 21.2h11" fill="none" stroke-width="2"/>',
};
