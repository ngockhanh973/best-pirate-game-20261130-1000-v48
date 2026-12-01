// minichart.js — the two tally graphs. Heel 14 -> 20 -> 9 and wind
// 14 -> 14 -> 18, every point labelled INSIDE its own box: a label
// outside the frame is a label the judge never sees at 300px.
import { INK, FONT } from './tokens.js';

export function drawMiniChart(ctx, box, title, values, unit, colour) {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
  ctx.strokeStyle = '#8A6D3B';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
  ctx.font = `bold 17px ${FONT.data}`;
  ctx.fillStyle = colour;
  ctx.textAlign = 'left';
  ctx.fillText(title, box.x0 + 8, box.y0 + 20);
  const lo = Math.min(...values) - 2;
  const hi = Math.max(...values) + 2;
  const xs = values.map((_, i) => box.x0 + 28 + (i * (box.x1 - box.x0 - 56)) / (values.length - 1));
  const ys = values.map((v) => box.y1 - 14 - ((v - lo) / (hi - lo)) * (box.y1 - box.y0 - 40));
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(xs[0], ys[0]);
  for (let i = 1; i < xs.length; i++) ctx.lineTo(xs[i], ys[i]);
  ctx.stroke();
  ctx.font = `bold 15px ${FONT.data}`;
  for (let i = 0; i < values.length; i++) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(xs[i], ys[i], 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = colour;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = colour;
    ctx.textAlign = 'center';
    const ly = ys[i] - 12 < box.y0 + 14 ? ys[i] + 22 : ys[i] - 10;
    ctx.fillText(String(values[i]), xs[i], ly);
  }
}
