// chart.js — the six-port chart. One panel, one route: the upper leg
// Copperlaw -> Marrow -> Gullrest -> Saltpire, the lower leg
// Copperlaw -> Wreckbell -> Blacktide. SALTPIRE's label sits BELOW its
// dot, clear of the horizontal Gullrest leg by 12px — never above it.
import { INK, FONT, PORTS } from './tokens.js';

export function drawChart(ctx, box, ports, geomKey, geom) {
  ctx.fillStyle = '#0E2E38';
  ctx.fillRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK.coral;
  ctx.strokeRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
  ctx.font = `bold 22px ${FONT.data}`;
  ctx.fillStyle = INK.coral;
  ctx.textAlign = 'left';
  ctx.fillText('CHART — 6 PORTS', box.x0 + 14, box.y0 + 30);
  const byName = Object.fromEntries(ports.map((p) => [p.name, p]));
  const upper = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'].map((n) => byName[n]);
  const lower = ['COPPERLAW', 'WRECKBELL', 'BLACKTIDE'].map((n) => byName[n]);
  ctx.strokeStyle = INK.goldLine;
  ctx.lineWidth = 3;
  for (const leg of [upper, lower]) {
    ctx.beginPath();
    ctx.moveTo(leg[0].x, leg[0].y);
    for (const p of leg.slice(1)) ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  ctx.font = `16px ${FONT.data}`;
  for (const p of ports) {
    ctx.fillStyle = INK.goldLine;
    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK.cream;
    ctx.textAlign = 'center';
    const ly = p.label === 'above' ? p.y - 10 : p.y + 24;
    ctx.fillText(p.name, p.x, ly);
  }
  if (geom) {
    const salt = byName.SALTPIRE;
    // Route in sailing order: upper leg first, so route[2] is GULLREST
    // and route[3] is SALTPIRE for every chart that draws this panel.
    const ordered = [...upper, ...lower.slice(1)];
    geom[geomKey] = {
      route: ordered.map((p) => ({ x: p.x, y: p.y })),
      saltBox: { x0: salt.x - 40, x1: salt.x + 40, y0: salt.y + 12, y1: salt.y + 28 },
    };
  }
}
