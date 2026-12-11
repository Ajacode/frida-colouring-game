// =====================================================================
// Frida Land: colour palettes for the Colouring activity
// =====================================================================
// index.html loads this file. Change colours or words here; no game code to touch.
//
// Each palette has:
//   id       short code, saved in the browser to remember her choice. Don't change it once used.
//   name     the artist's full name, shown in the picker
//   short    a short name, shown under the artist's round button
//   era      when they painted
//   country  where they painted
//   fact     one sentence for a young child (the 🔊 button reads it aloud, with the name)
//   icon     the little drawing on the round button. One of:
//            drop, portrait, wave, lily, spiral, leaf, cube, rings, flower, star, grid, dots
//   colors   the colours, as hex codes. White and black are always added to the swatches,
//            so there is no need to list them.
//   atmosphere  (optional) the notebook's colours when this artist is chosen (DESIGN.md section 3):
//            cover = leather cover and paper tint, a1 = Colouring card, a2 = Writing card and ribbon,
//            tape = tape, gold foil and brush stroke, dots = the three paint dots on the Colouring card.
//            Pick them from the artist's colours. No atmosphere (like Classic) = the house colours.
//
// The order here is the order in the picker (Classic first, then the artists by date).
// The palette used the very first time is set in index.html (DEFAULT_PALETTE = 'kahlo').
//
// Later, when the app becomes an installable app (PWA): add "palettes.js" to the list
// of files kept for offline use, next to "index.html".

const PALETTES = [
  { id: 'classic', name: 'Classic colours', short: 'Classic', era: '', country: '', icon: 'drop',
    fact: 'All the everyday colours, for any picture.',
    colors: ['#e53935', '#fb8c00', '#fdd835', '#9ccc65', '#2e8b3e', '#26c6da', '#64b5f6', '#1e5bc6',
             '#8e44ad', '#f48fb1', '#ffd2b0', '#d9ad74', '#8d5a3b', '#cfd3d8', '#7d838b', '#26232a'] },

  { id: 'vigee', name: 'Élisabeth Vigée Le Brun', short: 'Vigée Le Brun', era: '1780s', country: 'France', icon: 'portrait',
    fact: 'Élisabeth painted portraits of a queen, in soft silky colours.',
    colors: ['#A9C6E0', '#E8B4B8', '#F5E9D6', '#F1D3BC', '#D4B26A', '#8A9A6B', '#5A4130'],
    atmosphere: { cover: '#5A4130', a1: '#A9C6E0', a2: '#E8B4B8', tape: '#D4B26A', dots: ['#8A9A6B', '#F1D3BC', '#5A4130'] } },

  { id: 'hokusai', name: 'Hokusai', short: 'Hokusai', era: '1830s', country: 'Japan', icon: 'wave',
    fact: 'Hokusai made a famous picture of a giant blue wave.',
    colors: ['#0F2440', '#1C3F6E', '#BFD3D9', '#F3EEDF', '#D9C49A', '#A0522D', '#6B7B85'],
    atmosphere: { cover: '#0F2440', a1: '#1C3F6E', a2: '#A0522D', tape: '#D9C49A', dots: ['#BFD3D9', '#F3EEDF', '#6B7B85'] } },

  { id: 'monet', name: 'Claude Monet', short: 'Monet', era: '1870s to 1920s', country: 'France', icon: 'lily',
    fact: 'Monet painted the water lilies floating on his garden pond.',
    colors: ['#B8A1D9', '#8FB8DE', '#6C9A6B', '#A8C3A0', '#F2C1CF', '#F4E3A1', '#4F6D8C'],
    atmosphere: { cover: '#4F6D8C', a1: '#8FB8DE', a2: '#B8A1D9', tape: '#F2C1CF', dots: ['#6C9A6B', '#F4E3A1', '#F2C1CF'] } },

  { id: 'klint', name: 'Hilma af Klint', short: 'af Klint', era: '1900s to 1910s', country: 'Sweden', icon: 'spiral',
    fact: 'Hilma painted huge pictures full of circles, swirls and soft colours.',
    colors: ['#E7998A', '#E3B23C', '#A98BC4', '#F3C7A1', '#2E4A7D', '#E07A3A', '#F2E6D0'],
    atmosphere: { cover: '#2E4A7D', a1: '#E07A3A', a2: '#A98BC4', tape: '#E3B23C', dots: ['#E7998A', '#F3C7A1', '#2E4A7D'] } },

  { id: 'matisse', name: 'Henri Matisse', short: 'Matisse', era: '1900s to 1950s', country: 'France', icon: 'leaf',
    fact: 'Matisse cut shapes out of coloured paper with scissors to make pictures.',
    colors: ['#1B3F9C', '#E2483D', '#F6C915', '#1F9D55', '#F28CB1', '#F08A24', '#111111'],
    atmosphere: { cover: '#1B3F9C', a1: '#E2483D', a2: '#1F9D55', tape: '#F6C915', dots: ['#F28CB1', '#F08A24', '#1B3F9C'] } },

  { id: 'picasso', name: 'Pablo Picasso', short: 'Picasso', era: '1900s to 1970s', country: 'Spain', icon: 'cube',
    fact: 'For a while, Picasso painted almost everything in blue.',
    colors: ['#0B2545', '#1F4E79', '#4A7BA6', '#8DB3D3', '#E8A6A1', '#C97B63', '#B08D57'],
    atmosphere: { cover: '#0B2545', a1: '#4A7BA6', a2: '#C97B63', tape: '#B08D57', dots: ['#8DB3D3', '#E8A6A1', '#1F4E79'] } },

  { id: 'delaunay', name: 'Sonia Delaunay', short: 'Delaunay', era: '1910s to 1960s', country: 'France', icon: 'rings',
    fact: 'Sonia filled paintings and even clothes with bright colour circles.',
    colors: ['#D7263D', '#F49D37', '#F6D743', '#3F8E4E', '#1E5AA8', '#6A3D9A', '#EF8FB0'],
    atmosphere: { cover: '#6A3D9A', a1: '#D7263D', a2: '#1E5AA8', tape: '#F6D743', dots: ['#F49D37', '#3F8E4E', '#EF8FB0'] } },

  { id: 'kahlo', name: 'Frida Kahlo', short: 'Frida Kahlo', era: '1920s to 1950s', country: 'Mexico', icon: 'flower',
    fact: 'Frida lived in a bright blue house in Mexico and painted flowers and animals.',
    colors: ['#1F5FAD', '#D6336C', '#F2A81D', '#3E8E41', '#C0392B', '#2BB3B1', '#6B3E26'],
    atmosphere: { cover: '#1F5FAD', a1: '#D6336C', a2: '#3E8E41', tape: '#F2A81D', dots: ['#2BB3B1', '#C0392B', '#F2A81D'] } },

  { id: 'miro', name: 'Joan Miró', short: 'Miró', era: '1920s to 1970s', country: 'Spain', icon: 'star',
    fact: 'Miró painted stars, moons and funny little creatures in bright colours.',
    colors: ['#D7262B', '#1F4FA3', '#F7C518', '#2E8B3E', '#EE7623', '#111111', '#3A7BD5', '#C9A24B', '#7A4E2D', '#F3ECDD'],
    atmosphere: { cover: '#1A1A1A', a1: '#D7262B', a2: '#1F4FA3', tape: '#F7C518', dots: ['#2E8B3E', '#EE7623', '#F7C518'] } },

  { id: 'warhol', name: 'Andy Warhol', short: 'Warhol', era: '1960s', country: 'USA', icon: 'grid',
    fact: 'Andy painted the same picture many times, each time in different bright colours.',
    colors: ['#FF3EA5', '#FFE600', '#00B5CC', '#FF7A00', '#8BD12B', '#6A3FB5', '#111111'],
    atmosphere: { cover: '#6A3FB5', a1: '#FF3EA5', a2: '#00B5CC', tape: '#FFE600', dots: ['#FF7A00', '#8BD12B', '#FFE600'] } },

  { id: 'kusama', name: 'Yayoi Kusama', short: 'Kusama', era: 'contemporary', country: 'Japan', icon: 'dots',
    fact: 'Yayoi covers things with polka dots, even giant pumpkins!',
    colors: ['#E0201B', '#FFD400', '#111111', '#F06EAA', '#F28C28', '#9BC53D', '#2B59C3'],
    atmosphere: { cover: '#B5161A', a1: '#2B59C3', a2: '#111111', tape: '#FFD400', dots: ['#F06EAA', '#9BC53D', '#F28C28'] } },
];
