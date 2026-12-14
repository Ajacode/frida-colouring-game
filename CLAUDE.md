# Frida's Colouring Book

A colouring app for Frida, Antoine's daughter. Antoine is learning to code as a hobby: explain each change in plain words, short and concrete, and say what to test.

## What the app is

- Main file: `index.html` (HTML, CSS and JavaScript together), plus small local data files next to it. No build step, no libraries, no internet needed.
- `palettes.js`: the colour palettes (Classic, then artists by date): id, name, short, era, country, fact, icon, colors, and `atmosphere` (the notebook's colours when that artist is chosen: cover, a1, a2, tape, dots; applied by `setAtmosphere` in `index.html`). Edit colours and facts there, not in `index.html`. White and black are added to every palette's swatches automatically. Default palette: `DEFAULT_PALETTE` in `index.html`; the choice is saved in localStorage as `fridaland-colouring-palette`. Artist icons are small original SVG drawings in `PAL_ICONS` (no photos, no copies of paintings).
- `icons.js`: the app's own icons (`ICONS`: Back, Undo, bin, Keep...), line drawings on a 24 x 24 grid. A button with `data-icon="<name>"` gets the drawing. No emoji in the interface (DESIGN.md section 6).
- `letters.js`: `LETTER_STARTS`, where each cursive letter (A–Z, a–z) starts and its first direction: `[x, y, degrees]` in letter units (font size 100, baseline 0, up is negative); `null` degrees means a dot (i, j). Writing pages (sets Letters and Words, items with `trace: true`) draw the `KidCursive` text as grey dots along its centre line (found at run time), with big black start dots, numbers and small arrows from this file. Fix a start there, not in `index.html`.
- `shapes.js`: the stamps of the Shapes tool: id, name, path (SVG path in a 100 x 100 box, centred, as wide as the box). Add shapes there, not in `index.html`.
- Colouring tools live in `TOOLS` in `index.html` (search "The toolbox tray"): the 🧰 button opens a tool pop-up (like the artist picker); Fill, Brush and Eraser close it when picked, Shapes keeps it open for its options. Every tool paints on the colour layer, takes one undo photo on finger-down, and calls `saveSoon()` when the finger lifts. Only the first finger draws (`pen`).
- Grown-ups settings (paper, cover, titles, names, tilt): the key button on Home opens them (search "Grown-ups settings"). Saved in localStorage as `fridaland-settings`, applied as classes on `<html>` and `<body>`. The key goes through the parent gate first.
- Parent gate: `askGrownUp(then)` in `index.html` (search "The parent gate") asks a sum in words ("What is seven plus five?") with three answers; the right one runs `then()`. Put every grown-up task behind it: settings, the Words sheet (the + card at the end of Words opens `wordBox`: the list of words with a bin each, and Add a word), later photo pages.
- Colouring (and tracing on Writing pages) is saved per picture in IndexedDB (database `fridaland` version 2, store `colouring`, keys `fridaland-colouring-<picture id>`).
- Keep (the picture-frame button): a copy of the picture (colour plus outlines, PNG) goes into the store `kept` (`{ item, name, at, blob }`), with a short animation (`playKeep`). A blank picture can't be kept. Kept pictures show in **My pictures** (`scrKept`, Home's third card, newest first). Tapping one opens it big (`viewBox`); its key asks the parent gate, then Save or share, Print, Remove.
- Two fonts are embedded as base64 in `@font-face` at the top (`KidRound` = Fredoka Bold, `KidCursive` = Playwrite France Moderne). Never print or rewrite those lines; they are huge. Edit around them.
- Runs on Linux Mint (Firefox/Chrome) and on a phone. It is an installable app (PWA) named **Coloveo** (name for now): `manifest.json` (name, colours, icons), `sw.js` (the offline helper) and `appicons/` (the icon, drawn by `appicons/make-icons.py`). The offline file list is `FILES` in `sw.js`: when a new file is needed, add it there and raise `VERSION` (`coloveo-1` → `coloveo-2`). Phones get a published change the second time they open the app. The offline helper only runs from a web address (GitHub Pages or a local server), not from `xdg-open index.html`.

## Design

- `DESIGN.md` holds the design rules (the "notebook" route: paper, colour blocks, sheets, ink). Read it before any change to screens, colours, fonts or layout, and follow its order of work (section 13).
- `mockups/` holds design mock-ups for reference. They are not part of the app and stay out of the offline file list.
- `IDEAS.md`: Antoine's ideas for later (artist stats, zoom, straight lines, crayon, texture fill, artist style). `PHOTO-TO-PAGE.md`: the plan for turning a photo of a drawing into a page. Both kept on this laptop only (in `.gitignore`, like DESIGN.md): they mention prices and the paid plan, and the repository is public.
- `tools/` holds test pages for grown-ups (e.g. `tools/photo-test.html`, the offline photo-to-page test). Kept on this laptop only (in `.gitignore`, like DESIGN.md): not part of the app, not published, not in the offline file list.

## Screens

- Four levels, each a `<div class="screen">`: Home "<Name> Land" (`scrHome`) → an activity's sets (`scrAct`) → a set's pictures (`scrSet`) → colouring (`scrColour`). Plus My pictures (`scrKept`), from Home's third card.
- Navigation code: search "Screens and navigation". `go(state)` moves forward and adds a browser-history step; every round Back button (`data-back`, a drawn arrow, no word) and the phone's back button call `history.back()`. The Home button (`data-home`, a drawn house, on a set's pictures and the colouring screen) rewinds the history to Home: each state carries its depth `d`, so it calls `history.go(-d)`.
- The app always opens on Home, behind the leather cover (`coverDesk`): a tap opens it and Home plays its opening (search "The cover, then Home's opening"). Only once per app start.
- The book's owner (search "The book's owner"): the first time the cover opens, a grown-up types the child's name and two words to trace (`ownerBox`). The name shows as "<Name> Land" on the cover and Home, and is the first Words card (id `w-me`); it can be changed in the grown-ups settings. Saved in localStorage: `fridaland-owner` (the name), `cb-words` (the other words). `FREE_WORDS` = 2 words besides the name; past that the Words sheet says more words come with the full book (no payment yet).
- Activities live in `ACTIVITIES` (just after `CATALOG`): `{ id, name, emblem, sets: [set ids] }`. `emblem` names the Home card's drawing in `EMBLEMS` (search "Home cards"); a new activity needs a new emblem. Every set in `CATALOG` must be listed in one activity, or it won't show up.

## How a picture works

- Every picture is drawn with canvas `Path2D` shapes on a 600 x 800 grid (rendered at 1.5x).
- Each closed shape is drawn white with a black outline (line width 4). Each closed area becomes one tappable area that Frida fills with colour (flood fill on the outline layer).
- Shape builders: `P(svgPath)`, `circ`, `ell`, `star`, `heart`, `wavy`, `arcBand`, `crescent`, `limb`, `rrect`.
- Drawing helpers come from `makeH(ctx)`: `sh` (filled + outlined shape), `line` (outline only), `clipped` (line clipped inside a shape), `union` (merge shapes into one outline), `dark` (solid black detail), plus scenery: `cloud`, `flower`, `butterfly`, `sun`, `ground`, `tube` (thick hollow pipe), `snow`, `pine`.
- Shared extras: `eye`, `face`, `seaweed`, `sand`, `bubbles`, `shell`, `volcano`, `palm`, `wheel`.
- Dragons: `dragon(h, o)` draws the dragon with options (wings, arms, mouth, feet, tail, stripes, plus waist/neck/held extras); `placeDragon(h, x, y, k, o)` puts its feet at (x, y) at scale k. Below k ≈ 0.75 small details fail the size check.
- Order matters: things drawn later sit on top. Background first, character last.

## Adding pictures or sets

- Add sets in `CATALOG` (search "Catalogue (add new sets here)"). Each set: `{ id, name: 'Name', items: [...] }`. No emoji in names (DESIGN.md section 6; the old emoji go in design step 4).
- Each item: `{ id: '<prefix>-<name>', name: 'Shown Name', draw: fn }`. Give each set its own one-letter id prefix not used elsewhere.
- Then add the set's id to an activity's `sets` list in `ACTIVITIES`.
- Most sets have 6 pictures; merged sets (Vehicles, Pets) and Architecture have more.
- A set's card shows its first picture, or the picture named in its optional `cover: '<item id>'`.
- Picture ids never change when sets are regrouped (e.g. Pets still holds `c-`, `d-`, `r-` items), so saved colouring keeps working. Group a set's draw functions in one object (like `SEA`, `FARM`, `ROBO`) placed before `CATALOG`.
- Reuse the helpers and the house style: round, friendly, simple shapes, thick outlines, a light background scene.

## Rules

- Tap-size rule: every colourable area must be at least `MIN_AREA` = 600 units² (about 25 x 25). Merge or enlarge anything smaller (eyelashes, tiny gaps, thin slivers between shapes).
- Close every shape. A gap means colour spills.
- Original designs only: no known characters, mascots, logos or brand names. Real places and landmarks are fine drawn in this simple style.
- Keep it self-contained and offline: `index.html` plus small local data files (like `palettes.js`, `shapes.js`), nothing loaded from the internet.

## Checking work

- Size check: open the page, press F12, Console, run `__check('<item id>')`. An empty list `[]` means every area passes. `__ids` lists all item ids.
- Visual check: open with `xdg-open index.html` and look at each new picture (Home → 🎨 Colouring → the set).
- After a change works, suggest a commit with a short message, e.g. `git add -A && git commit -m "Add Monuments set"`. Antoine runs the commit himself unless he asks.

## Working style with Antoine

- Ask before big or structural changes; just do small ones.
- After each change: what changed, where in the file, what to test.
- British spelling in the app's visible text (colour, favourite).
