// scenes/sail.js — shot 1, the cover: the whole loop in one glance.
// Brig heeled 14 degrees, red arc bending off the sloop, chart inset,
// crew/cargo card, enemy on the horizon, wake answering the helm.
import { INK, FONT, GEO, PORTS, ENEMY_NAME, SHIP_NAME } from '../tokens.js';
import { drawSky } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawMoon } from '../moon.js';
import { drawFog, drawBeam } from '../fog.js';
import { drawWake } from '../wake.js';
import { drawBrig, drawSloop, drawIslet } from '../ships.js';
import { drawMissArc, drawRings } from '../arcs.js';
import { drawCompass } from '../compass.js';
import { drawChart } from '../chart.js';
import { drawShipCard, drawWeatherCard, drawFooter } from '../hud.js';
import { pill, darkPill, text, centre } from '../panels.js';

export function drawSail(ctx, s, geom) {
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
  darkPill(ctx, GEO.gullrest);
  const gc = centre(GEO.gullrest);
  text(ctx, 'GULLREST', gc.x, gc.y + 7, `bold 20px ${FONT.data}`, INK.cream, 'center');
  geom.gullrest = { ...GEO.gullrest };
  pill(ctx, GEO.banner1);
  const bc = centre(GEO.banner1);
  text(ctx, 'ARC BENDS WITH HEEL — MISS', bc.x, bc.y + 8, `bold 24px ${FONT.data}`, INK.text, 'center');
  drawCompass(ctx, GEO.compass.x, GEO.compass.y, GEO.compass.r, s.windDir);
  drawChart(ctx, GEO.chart, PORTS, 'chart', geom);
  pill(ctx, GEO.enemyPill1);
  const ec = centre(GEO.enemyPill1);
  text(ctx, 'ENEMY 2.1 nm', ec.x, ec.y + 8, `bold 22px ${FONT.data}`, INK.text, 'center');
  drawShipCard(ctx, s);
  drawWeatherCard(ctx, s);
  text(ctx, HOME_PORT_LABEL, 20, 690, `bold 22px ${FONT.data}`, INK.cream, 'left');
  text(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 20, 716, `17px ${FONT.data}`, INK.cream, 'left');
  drawFooter(ctx, s);
}

const HOME_PORT_LABEL = 'COPPERLAW REACH';
