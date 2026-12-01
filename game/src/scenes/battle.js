// scenes/battle.js — shot 3, the proof: break -> diagnose -> fix.
// The sloop hit first (-69, hull 31). The dump levels the guns, the
// gold arc lands (-29 x2, enemy hull 42), the prize pays 1,400.
// This is the ONLY file that mentions the -69 hit.
import { INK, FONT, GEO, PORTS, ENEMY_NAME } from '../tokens.js';
import { drawSky } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawMoon } from '../moon.js';
import { drawFog, drawBeam } from '../fog.js';
import { drawWake } from '../wake.js';
import { drawBrig, drawSloop, drawIslet, drawCrates } from '../ships.js';
import { drawMissArc, drawGoldArc, drawRings } from '../arcs.js';
import { drawCompass } from '../compass.js';
import { drawChart } from '../chart.js';
import { drawShipCard, drawWeatherCard, drawFooter } from '../hud.js';
import { pill, darkPill, text, centre } from '../panels.js';

const BANNER = { x0: 240, y0: 155, x1: 540, y1: 195 };
const AFTER = { x0: 175, y0: 610, x1: 610, y1: 645 };
const ENEMY_HULL = { x0: 615, y0: 610, x1: 810, y1: 645 };
const HIT2 = { x0: 545, y0: 665, x1: 700, y1: 695 };
const STRUCK = { x0: 755, y0: 672, x1: 1260, y1: 715 };

export function drawBattle(ctx, s, geom) {
  drawSky(ctx);
  drawSea(ctx);
  drawMoon(ctx, GEO.moon.x, GEO.moon.y, GEO.moon.r);
  drawBeam(ctx, geom);
  drawFog(ctx);
  drawIslet(ctx, GEO.islet.x, GEO.islet.y, GEO.islet.rx, GEO.islet.ry, 'MARROW CAY');
  drawWake(ctx);
  drawBrig(ctx, GEO.muzzle.x, GEO.muzzle.y, s.heel, 1);
  const sl = GEO.sloop1;
  drawSloop(ctx, sl.sailX, sl.sailTop, sl.hullX0, sl.hullX1, sl.hullY0, sl.hullY1);
  text(ctx, ENEMY_NAME, 905, 390, `bold 20px ${FONT.data}`, INK.cream, 'center');
  drawRings(ctx, geom);
  drawMissArc(ctx, geom);
  drawGoldArc(ctx, geom);
  darkPill(ctx, GEO.gullrest);
  const gc = centre(GEO.gullrest);
  text(ctx, 'GULLREST', gc.x, gc.y + 7, `bold 20px ${FONT.data}`, INK.cream, 'center');
  geom.gullrest = { ...GEO.gullrest };
  pill(ctx, { x0: 8, y0: 145, x1: 235, y1: 175 });
  text(ctx, 'BEFORE — HEEL 20° · WIDE', 121, 166, `bold 16px ${FONT.data}`, INK.text, 'center');
  pill(ctx, BANNER);
  const bc = centre(BANNER);
  // Georgia bold fits the 300px pill; Verdana bold at 24px overflows it.
  text(ctx, 'DUMP CARGO TO LEVEL GUNS', bc.x, bc.y + 8, `bold 20px ${FONT.display}`, INK.text, 'center');
  pill(ctx, { x0: 255, y0: 198, x1: 525, y1: 220 });
  text(ctx, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', bc.x, 215, `17px ${FONT.data}`, INK.text, 'center');
  geom.banner = { ...BANNER };
  text(ctx, '−69', 228, 248, `bold 28px ${FONT.data}`, INK.red, 'left');
  text(ctx, '−29', 618, 596, `bold 28px ${FONT.data}`, INK.red, 'left');
  geom.minus29 = { y0: 568 };
  pill(ctx, AFTER);
  const ac = centre(AFTER);
  text(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', ac.x, ac.y + 7, `bold 20px ${FONT.data}`, INK.text, 'center');
  geom.afterDump = { ...AFTER };
  pill(ctx, ENEMY_HULL);
  const hc = centre(ENEMY_HULL);
  text(ctx, 'ENEMY HULL 42%', hc.x, hc.y + 7, `bold 19px ${FONT.data}`, INK.text, 'center');
  drawCrates(ctx, 270, 665, 6);
  geom.crates = { y0: 665, x0: 270, x1: 516 };
  pill(ctx, HIT2, INK.coral, '#8A2E12');
  const h2 = centre(HIT2);
  text(ctx, '−29 ×2', h2.x, h2.y + 7, `bold 20px ${FONT.data}`, INK.cream, 'center');
  text(ctx, 'WRECKBELL SOUND — 6 CRATES OVERBOARD', 510, 718, `bold 20px ${FONT.data}`, INK.cream, 'center');
  pill(ctx, STRUCK, INK.coral, '#8A2E12');
  const st = centre(STRUCK);
  text(ctx, 'STRUCK — PRIZE +1,400g', st.x, st.y + 9, `bold 26px ${FONT.data}`, INK.cream, 'center');
  drawCompass(ctx, GEO.compass.x, GEO.compass.y, GEO.compass.r, s.windDir);
  drawChart(ctx, GEO.chart, PORTS, 'chart', geom);
  drawShipCard(ctx, s);
  drawWeatherCard(ctx, s);
  text(ctx, 'COPPERLAW REACH', 20, 678, `bold 22px ${FONT.data}`, INK.cream, 'left');
  drawFooter(ctx, s);
}
