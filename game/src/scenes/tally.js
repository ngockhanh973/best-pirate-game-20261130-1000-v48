// scenes/tally.js — shot 4, the debrief: the ledger adds up in public,
// the heel and wind graphs show the voyage, and three next voyages wait.
// No "profit" line anywhere: the final gold IS the story.
import { INK, FONT, GEO, fmt } from '../tokens.js';
import { drawSky } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawMoon } from '../moon.js';
import { drawFog } from '../fog.js';
import { drawFooter } from '../hud.js';
import { drawChart } from '../chart.js';
import { drawMiniChart } from '../minichart.js';
import { card, pill, text } from '../panels.js';
import { tally } from '../economy.js';

const PANEL = { x0: 85, y0: 15, x1: 1195, y1: 720 };
const CHART4 = { x0: 125, y0: 185, x1: 605, y1: 375 };
const PORTS4 = [
  { name: 'COPPERLAW', x: 185, y: 338, label: 'below' },
  { name: 'MARROW', x: 240, y: 300, label: 'above' },
  { name: 'WRECKBELL', x: 320, y: 338, label: 'below' },
  { name: 'GULLREST', x: 430, y: 268, label: 'above' },
  { name: 'SALTPIRE', x: 540, y: 268, label: 'below' },
  { name: 'BLACKTIDE', x: 540, y: 338, label: 'below' },
];

export function drawTally(ctx, s, geom) {
  drawSky(ctx);
  drawSea(ctx);
  drawMoon(ctx, 28, 52, 38);
  drawFog(ctx);
  card(ctx, PANEL, INK.cream, '#8A6D3B', 4);
  text(ctx, 'THE TALLY', 640, 78, `bold 52px ${FONT.display}`, INK.text, 'center');
  text(ctx, `GOLD ${fmt(s.gold)}`, 640, 124, `bold 40px ${FONT.display}`, '#8A5A10', 'center');
  pill(ctx, { x0: 565, y0: 134, x1: 715, y1: 168 }, INK.coral, '#8A2E12');
  text(ctx, '★ NEW BEST', 640, 160, `bold 22px ${FONT.data}`, INK.cream, 'center');
  drawChart(ctx, CHART4, PORTS4, 'chart', geom);
  text(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 125, 402, `italic 20px ${FONT.display}`, INK.text, 'left');
  drawMiniChart(ctx, { x0: 125, y0: 415, x1: 350, y1: 500 }, 'HEEL °', [14, 20, 9], '', INK.red);
  drawMiniChart(ctx, { x0: 375, y0: 415, x1: 605, y1: 500 }, 'WIND kt', [14, 14, 18], '', INK.teal);
  text(ctx, `PORTS ${s.ports}/6 · KILLS ${s.kills} · RELOAD ${s.reload.toFixed(1)}s`, 125, 534, `bold 22px ${FONT.data}`, INK.text, 'left');
  const t = tally(s);
  const lx = 655;
  const rx = 1140;
  text(ctx, 'LEDGER', lx, 230, `bold 30px ${FONT.display}`, INK.text, 'left');
  const rows = [
    ['START GOLD', fmt(t.start)],
    ['PORT: CACAO', `-${fmt(t.port)}`],
    ['PRIZE', `+${fmt(t.prize)}`],
    [`CARGO SOLD ${t.soldCrates} crates`, `+${fmt(t.cargo)}`],
    [`CREW WAGES ${s.crew} hands`, `-${fmt(t.wages)}`],
  ];
  rows.forEach(([label, val], i) => {
    const y = 272 + i * 42;
    text(ctx, label, lx, y, `bold 24px ${FONT.data}`, INK.text, 'left');
    text(ctx, val, rx, y, `bold 24px ${FONT.data}`, INK.text, 'right');
  });
  ctx.strokeStyle = INK.text;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(lx, 462); ctx.lineTo(rx, 462); ctx.stroke();
  text(ctx, 'FINAL GOLD', lx, 500, `bold 32px ${FONT.display}`, INK.text, 'left');
  text(ctx, fmt(t.final), rx, 500, `bold 34px ${FONT.display}`, INK.text, 'right');
  text(ctx, `HULL ${s.hull}% · HEEL 20° → 9° · WIND NW 14 → W 18`, lx, 538, `bold 20px ${FONT.data}`, INK.text, 'left');
  text(ctx, 'NEXT VOYAGE — PICK 1 OF 3', lx, 592, `bold 24px ${FONT.data}`, INK.text, 'left');
  const next = ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD'];
  next.forEach((line, i) => {
    text(ctx, line, lx, 626 + i * 34, `22px ${FONT.data}`, INK.text, 'left');
  });
  drawFooter(ctx, s);
}
