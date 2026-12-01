// compass.js — one compass rose. The needle is the wind: NW on the
// sail out, W after the weather turns in the battle. Same rose, the
// needle is the only thing that moves, so the wind change is visible.
import { INK, FONT } from './tokens.js';

const ANGLES = { N: -Math.PI / 2, NE: -Math.PI / 4, E: 0, SE: Math.PI / 4, S: Math.PI / 2, SW: (3 * Math.PI) / 4, W: Math.PI, NW: (-3 * Math.PI) / 4 };

export function drawCompass(ctx, cx, cy, r, dir) {
  ctx.fillStyle = '#241608';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK.goldLine;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,227,192,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, r - 14, 0, Math.PI * 2); ctx.stroke();
  ctx.font = `bold 22px ${FONT.data}`;
  ctx.fillStyle = INK.cream;
  ctx.textAlign = 'center';
  ctx.fillText('N', cx, cy - r + 26);
  ctx.fillText('S', cx, cy + r - 8);
  ctx.fillText('W', cx - r + 16, cy + 8);
  ctx.fillText('E', cx + r - 16, cy + 8);
  // Needle: coral north half, cream south half, gold hub.
  const a = ANGLES[dir] ?? ANGLES.NW;
  const tip = { x: cx + Math.cos(a) * (r - 22), y: cy + Math.sin(a) * (r - 22) };
  const tail = { x: cx - Math.cos(a) * (r - 22), y: cy - Math.sin(a) * (r - 22) };
  const px = Math.cos(a + Math.PI / 2) * 9;
  const py = Math.sin(a + Math.PI / 2) * 9;
  ctx.fillStyle = INK.coral;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y); ctx.lineTo(cx + px, cy + py); ctx.lineTo(cx - px, cy - py);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = INK.cream;
  ctx.beginPath();
  ctx.moveTo(tail.x, tail.y); ctx.lineTo(cx + px, cy + py); ctx.lineTo(cx - px, cy - py);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = INK.goldLine;
  ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
}
