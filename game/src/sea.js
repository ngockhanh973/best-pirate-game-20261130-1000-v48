// sea.js — the charted sea: deep teal water with a faint chart grid,
// slow contour ovals, and two-tone swell lines. The grid is what makes
// this sea different from a plain blue fill: it is a map you sail on.
import { INK, W, SKY_H } from './tokens.js';

export function drawSea(ctx) {
  const g = ctx.createLinearGradient(0, SKY_H, 0, 800);
  g.addColorStop(0, INK.teal);
  g.addColorStop(1, INK.tealDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, SKY_H, W, 800 - SKY_H);
  // Chart grid, faint enough to sit under ships and pills.
  ctx.strokeStyle = 'rgba(242,227,192,0.07)';
  ctx.lineWidth = 1;
  for (let x = 80; x < W; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, SKY_H); ctx.lineTo(x, 800); ctx.stroke();
  }
  for (let y = SKY_H + 60; y < 800; y += 70) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // Depth contours: wide soft ovals drifting across the water.
  ctx.fillStyle = 'rgba(120,180,190,0.05)';
  for (const [x, y, rx, ry] of [[220, 640, 260, 26], [900, 300, 300, 30], [640, 740, 340, 24], [1120, 560, 220, 22]]) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Two-tone swell strokes.
  ctx.strokeStyle = 'rgba(160,210,215,0.28)';
  ctx.lineWidth = 2;
  for (const [x, y, w] of [[60, 600, 150], [980, 700, 180], [420, 690, 130], [1120, 250, 120]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 12, x + w, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(20,60,70,0.5)';
  for (const [x, y, w] of [[140, 622, 120], [1040, 722, 140], [500, 712, 110]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y + 10, x + w, y); ctx.stroke();
  }
  // Horizon seam where dusk meets water.
  ctx.strokeStyle = INK.goldLine;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, SKY_H); ctx.lineTo(W, SKY_H); ctx.stroke();
}
