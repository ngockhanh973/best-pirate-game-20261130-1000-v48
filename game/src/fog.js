// fog.js — drifting fog ovals plus the moonbeam shaft.
// The beam stands LEFT of the GULLREST plate on purpose: its right edge
// stays west of the plate's left edge, centre 100+px clear of the plate,
// so the label is never washed out. Never move the beam under the plate.
import { GEO } from './tokens.js';

const FOG = [
  [180, 330, 150, 20], [760, 250, 170, 18], [1080, 430, 190, 22],
  [420, 560, 200, 20], [980, 640, 180, 18], [80, 470, 130, 16],
];

export function drawFog(ctx) {
  for (const [x, y, rx, ry] of FOG) {
    const g = ctx.createRadialGradient(x, y, 4, x, y, rx);
    g.addColorStop(0, 'rgba(200,222,222,0.10)');
    g.addColorStop(1, 'rgba(200,222,222,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawBeam(ctx, geom) {
  drawBeamAt(ctx, GEO.beam);
  if (geom) geom.beam = { cx: (GEO.beam.x0 + GEO.beam.x1) / 2, right: GEO.beam.x1 };
}

// A beam under any moon position (shot 2's moon sits top-left).
export function drawBeamAt(ctx, b) {
  const g = ctx.createLinearGradient(b.x0, 0, b.x1, 0);
  g.addColorStop(0, 'rgba(220,232,200,0)');
  g.addColorStop(0.5, 'rgba(220,232,200,0.16)');
  g.addColorStop(1, 'rgba(220,232,200,0)');
  ctx.fillStyle = g;
  ctx.fillRect(b.x0, b.top, b.x1 - b.x0, b.bottom - b.top);
  // Ladder rungs inside the shaft, well clear of the plate above.
  ctx.fillStyle = 'rgba(220,232,200,0.20)';
  for (const y of [210, 280, 350, 420]) {
    ctx.fillRect(b.x0 + 8, y, b.x1 - b.x0 - 16, 5);
  }
}
