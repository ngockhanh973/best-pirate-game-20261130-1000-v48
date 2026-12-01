// panels.js — the only place that draws a rounded card or pill.
// Every pinned ledger card on every shot comes through here, so the
// cream-on-teal look stays identical from shot 1 to shot 4.
import { INK } from './tokens.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function card(ctx, box, fill = INK.cream, stroke = '#8A6D3B', lw = 3) {
  roundRect(ctx, box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0, 14);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  return box;
}

export function pill(ctx, box, fill = INK.cream, stroke = '#8A6D3B', lw = 2.5) {
  const h = box.y1 - box.y0;
  roundRect(ctx, box.x0, box.y0, box.x1 - box.x0, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  return box;
}

export function darkPill(ctx, box) {
  roundRect(ctx, box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0, 16);
  ctx.fillStyle = '#12262E';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK.goldLine;
  ctx.stroke();
  return box;
}

export function text(ctx, s, x, y, font, fill = INK.text, align = 'left') {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

export function centre(box) {
  return { x: (box.x0 + box.x1) / 2, y: (box.y0 + box.y1) / 2 };
}
