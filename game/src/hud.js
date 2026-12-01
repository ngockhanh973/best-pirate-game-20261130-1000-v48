// hud.js — the pinned cards: ship card top-left, weather card
// top-right, and the two footer pills. All numbers come from the live
// state object; the HUD never invents a figure.
import { INK, FONT, SHIP_NAME, GEO, fmt } from './tokens.js';
import { card, pill, text } from './panels.js';
import { ballastText, ballastPct } from './ballast.js';

export function drawShipCard(ctx, s) {
  const b = GEO.cardL;
  card(ctx, b);
  text(ctx, SHIP_NAME, b.x0 + 18, b.y0 + 42, `bold 34px ${FONT.display}`);
  text(ctx, `GOLD ${fmt(s.gold)}`, b.x0 + 18, b.y0 + 78, `bold 26px ${FONT.data}`);
  const hy = b.y0 + 106;
  text(ctx, `HULL ${s.hull}%`, b.x0 + 18, hy, `bold 20px ${FONT.data}`);
  const bx = b.x0 + 130;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(bx, hy - 15, 110, 14);
  ctx.fillStyle = s.hull > 50 ? '#3E7D4E' : INK.red;
  ctx.fillRect(bx, hy - 15, Math.round(110 * (s.hull / 100)), 14);
  ctx.strokeStyle = INK.text;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx, hy - 15, 110, 14);
  text(ctx, `CREW ${s.crew} · CACAO ${s.cacao} · POWDER ${s.powder}`, b.x0 + 18, b.y0 + 130, `17px ${FONT.data}`);
}

export function drawWeatherCard(ctx, s) {
  const b = GEO.cardR;
  card(ctx, b);
  text(ctx, `HEEL ${s.heel}°`, b.x0 + 18, b.y0 + 38, `bold 28px ${FONT.data}`);
  text(ctx, `SPEED ${s.speed.toFixed(1)} kn`, b.x0 + 18, b.y0 + 72, `bold 28px ${FONT.data}`);
  text(ctx, `WIND ${s.windDir} ${s.windKt} kt`, b.x0 + 18, b.y0 + 106, `bold 28px ${FONT.data}`);
  text(ctx, `Reload ${s.reload.toFixed(1)}s · Kills ${s.kills} · Ports ${s.ports}/6`, b.x0 + 18, b.y0 + 130, `17px ${FONT.data}`);
}

export function drawFooter(ctx, s) {
  pill(ctx, GEO.footL);
  text(ctx, `CHART OF THE SIX PORTS — ${SHIP_NAME}`, GEO.footL.x0 + 22, GEO.footL.y0 + 32, `bold 18px ${FONT.data}`, INK.text, 'left');
  const b = GEO.footBallast;
  pill(ctx, b);
  // 16px text ends before the bar starts; the bar never paints over a digit.
  text(ctx, ballastText(s), b.x0 + 18, b.y0 + 32, `bold 16px ${FONT.data}`);
  const bx = b.x0 + 300;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(bx, b.y0 + 18, 74, 14);
  ctx.fillStyle = INK.coral;
  ctx.fillRect(bx, b.y0 + 18, Math.round(74 * (ballastPct(s) / 100)), 14);
  ctx.strokeStyle = INK.text;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx, b.y0 + 18, 74, 14);
  text(ctx, `${ballastPct(s)}%`, bx + 84, b.y0 + 32, `bold 18px ${FONT.data}`, INK.coralDeep);
}
