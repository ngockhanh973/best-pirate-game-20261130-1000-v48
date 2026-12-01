// arcs.js — the two trajectories. Red dashed = the shot that missed
// (heel bent it off the sloop); gold = the shot that landed after the
// dump. sampleArc is the single source of truth: the draw and the
// measure both read the same bezier, so they can never drift apart.
import { INK, GEO } from './tokens.js';

export function sampleArc(p0, c, p1, n = 120) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push({
      x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x,
      y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y,
    });
  }
  return pts;
}

export function drawMissArc(ctx, geom) {
  const mz = GEO.muzzle;
  const end = GEO.missX;
  // A thin solid thread under the dashes: the eye reads dashes, the
  // arc still reads as one unbroken shot from muzzle to X.
  ctx.strokeStyle = INK.red;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(mz.x, mz.y);
  ctx.quadraticCurveTo(GEO.redControl.x, GEO.redControl.y, end.x, end.y);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.setLineDash([16, 12]);
  ctx.beginPath();
  ctx.moveTo(mz.x, mz.y);
  ctx.quadraticCurveTo(GEO.redControl.x, GEO.redControl.y, end.x, end.y);
  ctx.stroke();
  ctx.setLineDash([]);
  // The X that marks the miss, up by the moon.
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(end.x - 13, end.y - 13); ctx.lineTo(end.x + 13, end.y + 13);
  ctx.moveTo(end.x + 13, end.y - 13); ctx.lineTo(end.x - 13, end.y + 13);
  ctx.stroke();
  ctx.strokeStyle = INK.red;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(end.x, end.y, 17, 0, Math.PI * 2); ctx.stroke();
  if (geom) { geom.muzzle = { ...mz }; geom.missArcEnd = { ...end }; }
}

export function drawGoldArc(ctx, geom) {
  const p0 = GEO.muzzle;
  const c = GEO.goldControl;
  const p1 = GEO.goldTarget;
  ctx.strokeStyle = INK.goldLine;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.quadraticCurveTo(c.x, c.y, p1.x, p1.y);
  ctx.stroke();
  // Hot impact dot at the rings' centre.
  ctx.fillStyle = INK.red;
  ctx.beginPath(); ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2); ctx.fill();
  if (geom) geom.goldArc = { p0: { ...p0 }, c: { ...c }, p1: { ...p1 } };
}

export function drawRings(ctx, geom) {
  const r = GEO.rings;
  ctx.strokeStyle = 'rgba(242,227,192,0.55)';
  ctx.lineWidth = 2;
  for (const rr of [110, 74, 40]) {
    ctx.beginPath(); ctx.arc(r.cx, r.cy, rr, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = INK.red;
  ctx.beginPath(); ctx.arc(r.cx, r.cy, 5, 0, Math.PI * 2); ctx.fill();
  if (geom) geom.rings = { cx: r.cx, cy: r.cy, r: 110 };
}
