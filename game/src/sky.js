// sky.js — the dusk band: plum sky fading to amber at the horizon,
// with a fixed scatter of small stars. No moon here; moon.js owns that.
import { INK, W, SKY_H } from './tokens.js';

const STARS = [
  [40, 26], [120, 60], [200, 18], [300, 44], [380, 70], [470, 24], [540, 58],
  [760, 30], [840, 66], [920, 22], [1010, 52], [1100, 28], [1180, 62], [1240, 34],
  [160, 84], [700, 84], [980, 86], [60, 48], [1140, 84],
];

export function drawSky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, SKY_H);
  g.addColorStop(0, INK.plumDeep);
  g.addColorStop(0.62, INK.plum);
  g.addColorStop(1, '#5A2E33');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SKY_H);
  ctx.fillStyle = 'rgba(242,227,192,0.85)';
  for (const [x, y] of STARS) {
    ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(242,227,192,0.4)';
  for (const [x, y] of [[250, 30], [830, 44], [1060, 72], [420, 40]]) {
    ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill();
  }
}
