// tokens.js — LANTERNDUSK identity: "charted-sea dusk".
// One look across all four shots: plum dusk sky, deep teal charted sea,
// cream pinned ledger cards, coral enemy. The only loud colour is the gold
// arc in shot 3; everything else stays quiet so the arc can shout.
export const SHIP_NAME = 'LANTERNDUSK';
export const ENEMY_NAME = 'CRIMSON SLOOP';
export const CAPTAIN = 'Ilsa Karrow';
export const HOME_PORT = 'Copperlaw Reach';

export const W = 1280;
export const H = 800;
export const SKY_H = 100;

export const INK = {
  plum: '#2A1535',
  plumDeep: '#1D0E26',
  teal: '#0E3A42',
  tealDeep: '#0A2A31',
  tealLine: '#155263',
  amber: '#E8A33D',
  goldLine: '#E8B64C',
  cream: '#F2E3C0',
  creamDim: '#E3D2A8',
  coral: '#D9552C',
  coralDeep: '#B03A1B',
  text: '#22301F',
  hull: '#3A2415',
  hullDark: '#241608',
  sail: '#F2E3C0',
  red: '#C22E1F',
};

export const FONT = {
  display: "Georgia, 'Times New Roman', serif",
  data: "Verdana, Geneva, sans-serif",
  hand: "Georgia, 'Times New Roman', serif",
};

// Fixed stage geometry (1280x800). Scenes read these, never magic numbers.
export const GEO = {
  moon: { x: 640, y: 62, r: 46 },
  gullrest: { x0: 575, y0: 108, x1: 705, y1: 140 },
  beam: { x0: 432, x1: 500, top: 150, bottom: 470 },
  rings: { cx: 640, cy: 382, r: 110 },
  muzzle: { x: 455, y: 498 },
  missX: { x: 785, y: 100 },
  redControl: { x: 650, y: 300 },
  goldControl: { x: 560, y: 150 },
  goldTarget: { x: 638, y: 382 },
  sloop1: { sailX: 880, sailTop: 105, hullX0: 760, hullX1: 1050, hullY0: 330, hullY1: 362 },
  compass: { x: 1105, y: 387, r: 85 },
  chart: { x0: 815, y0: 470, x1: 1260, y1: 655 },
  enemyPill1: { x0: 210, y0: 625, x1: 430, y1: 665 },
  cardL: { x0: 20, y0: 10, x1: 390, y1: 150 },
  cardR: { x0: 888, y0: 10, x1: 1260, y1: 150 },
  banner1: { x0: 415, y0: 140, x1: 865, y1: 180 },
  footerTop: 725,
  footL: { x0: 20, y0: 725, x1: 450, y1: 772 },
  footBallast: { x0: 455, y0: 725, x1: 890, y1: 772 },
  islet: { x: 105, y: 250, rx: 95, ry: 16 },
};

export const PORTS = [
  { name: 'COPPERLAW', x: 850, y: 618, label: 'below' },
  { name: 'MARROW', x: 905, y: 585, label: 'above' },
  { name: 'WRECKBELL', x: 985, y: 618, label: 'below' },
  { name: 'GULLREST', x: 1085, y: 560, label: 'above' },
  { name: 'SALTPIRE', x: 1215, y: 560, label: 'below' },
  { name: 'BLACKTIDE', x: 1215, y: 618, label: 'below' },
];

export function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
