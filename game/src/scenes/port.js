// scenes/port.js — shot 2, the decision: pick 1 of 3, every tradeoff
// priced in numbers before you spend. The ship waits below the cards;
// the sloop waits on the horizon; SAIL ON waits at the right, 45px
// clear of the frame edge, so it never looks clipped.
import { INK, FONT, GEO, ENEMY_NAME, SHIP_NAME, fmt } from '../tokens.js';
import { drawSky } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawMoon } from '../moon.js';
import { drawFog, drawBeamAt } from '../fog.js';
import { drawBrig, drawSloop } from '../ships.js';
import { drawFooter } from '../hud.js';
import { card, pill, text, centre, roundRect } from '../panels.js';
import { OFFERS } from '../economy.js';

const CARDS = [
  { pick: 'cacao', x0: 160, x1: 465 },
  { pick: 'powder', x0: 520, x1: 855 },
  { pick: 'crew', x0: 880, x1: 1170 },
];
const CARD_Y0 = 190;
const CARD_Y1 = 600;
const ENEMY_PILL = { x0: 880, y0: 122, x1: 1090, y1: 158 };
const SAIL_ON = { x0: 1065, y0: 650, x1: 1235, y1: 695 };
const HEEL_PILL = { x0: 330, y0: 640, x1: 700, y1: 690 };

export function drawPort(ctx, s, geom) {
  drawSky(ctx);
  drawSea(ctx);
  drawMoon(ctx, 110, 64, 52);
  drawBeamAt(ctx, { x0: 74, x1: 146, top: 150, bottom: 470 });
  drawFog(ctx);
  text(ctx, 'COPPERLAW REACH', 640, 74, `bold 56px ${FONT.display}`, INK.cream, 'center');
  text(ctx, 'Cheap cacao — load deep, sell far.', 640, 108, `italic 24px ${FONT.display}`, INK.creamDim, 'center');
  geom.tagline = { y1: 112 };
  text(ctx, `PICK 1 OF 3 — GOLD ${fmt(s.gold)}`, 415, 162, `bold 30px ${FONT.data}`, INK.coral, 'left');
  geom.pickLine = { y0: 140 };
  pill(ctx, ENEMY_PILL);
  const epc = centre(ENEMY_PILL);
  text(ctx, 'ENEMY 4.5 nm', epc.x, epc.y + 8, `bold 22px ${FONT.data}`, INK.text, 'center');
  geom.enemyPill = { ...ENEMY_PILL };
  for (const c of CARDS) {
    const o = OFFERS[c.pick];
    const box = { x0: c.x0, y0: CARD_Y0, x1: c.x1, y1: CARD_Y1 };
    const cx = (box.x0 + box.x1) / 2;
    card(ctx, box);
    if (s.picked === c.pick) {
      roundRect(ctx, box.x0 - 3, box.y0 - 3, box.x1 - box.x0 + 6, box.y1 - box.y0 + 6, 16);
      ctx.lineWidth = 6;
      ctx.strokeStyle = INK.goldLine;
      ctx.stroke();
      const tag = { x0: cx - 72, y0: box.y0 - 16, x1: cx + 72, y1: box.y0 + 14 };
      pill(ctx, tag, INK.goldLine, '#8A6D3B');
      text(ctx, '✓ PICKED', cx, box.y0 + 8, `bold 17px ${FONT.data}`, INK.text, 'center');
    }
    text(ctx, o.name, cx, box.y0 + 62, `bold 32px ${FONT.display}`, INK.text, 'center');
    text(ctx, o.gain, cx, box.y0 + 96, `bold 20px ${FONT.data}`, INK.coralDeep, 'center');
    text(ctx, `-${o.cost}g`, cx, box.y0 + 158, `bold 46px ${FONT.display}`, INK.text, 'center');
    ctx.strokeStyle = 'rgba(34,48,31,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(box.x0 + 40, box.y0 + 190);
    ctx.lineTo(box.x1 - 40, box.y0 + 190);
    ctx.stroke();
    text(ctx, o.lines[0], cx, box.y0 + 226, `bold 19px ${FONT.data}`, INK.text, 'center');
    text(ctx, o.lines[1], cx, box.y0 + 256, `bold 19px ${FONT.data}`, INK.text, 'center');
    text(ctx, o.lines[2], cx, box.y0 + 286, `bold 19px ${FONT.data}`, INK.text, 'center');
    text(ctx, `Press ${o.key} · ENTER to buy`, cx, box.y0 + 372, `15px ${FONT.data}`, INK.text, 'center');
  }
  geom.crewCard = { x0: 880, y0: CARD_Y0, x1: 1170, y1: CARD_Y1 };
  drawBrig(ctx, 230, 692, 6, 0.42);
  text(ctx, SHIP_NAME, 140, 712, `bold 20px ${FONT.data}`, INK.cream, 'center');
  pill(ctx, HEEL_PILL);
  text(ctx, 'HEEL 14° → 20°', 515, 666, `bold 24px ${FONT.data}`, INK.text, 'center');
  text(ctx, 'CACAO 12 · POWDER 8 · CREW 24', 515, 688, `17px ${FONT.data}`, INK.text, 'center');
  drawSloop(ctx, 840, 560, 700, 960, 640, 678);
  text(ctx, ENEMY_NAME, 830, 712, `bold 18px ${FONT.data}`, INK.cream, 'center');
  geom.sloopHull2 = { y1: 678 };
  geom.sloopLabel2 = { y0: 694 };
  pill(ctx, SAIL_ON, INK.coral, '#8A2E12');
  const sc = centre(SAIL_ON);
  text(ctx, 'SAIL ON', sc.x, sc.y + 9, `bold 26px ${FONT.data}`, INK.cream, 'center');
  geom.sailOn = { ...SAIL_ON };
  geom.footerTop = GEO.footerTop;
  drawFooter(ctx, s);
}
