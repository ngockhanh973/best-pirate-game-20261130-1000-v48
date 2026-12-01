// moon.js — the full moon with its halo. Drawn once per shot, always
// at the same sky position, so the moon is the fixed anchor of the dusk.
import { INK } from './tokens.js';

export function drawMoon(ctx, x, y, r) {
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.1);
  halo.addColorStop(0, 'rgba(242,227,192,0.34)');
  halo.addColorStop(1, 'rgba(242,227,192,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(x, y, r * 2.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK.cream;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(190,170,130,0.55)';
  for (const [dx, dy, cr] of [[-14, -10, 7], [10, 12, 9], [16, -14, 5], [-4, 18, 4]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + dy, cr, 0, Math.PI * 2); ctx.fill();
  }
}
