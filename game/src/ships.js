// ships.js — the two silhouettes. The brig LANTERNDUSK is a three-mast
// square-rigger with a cream sail plan; the sloop is one lateen triangle
// in coral on a near-black hull. They must never look alike at 300px.
// The brig rotates about its bow tip, so the muzzle never moves when
// the heel changes — the arcs always start at the true bow.
import { INK, FONT } from './tokens.js';

export function drawBrig(ctx, bowX, bowY, heelDeg, scale = 1) {
  ctx.save();
  ctx.translate(bowX, bowY);
  ctx.rotate((heelDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  // Hull: bow at (0,0), stern 430 left, deck rising to the stern.
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-140, 26, -300, 6);
  ctx.quadraticCurveTo(-400, -6, -430, -34);
  ctx.lineTo(-430, -58);
  ctx.quadraticCurveTo(-260, -44, -120, -52);
  ctx.quadraticCurveTo(-50, -40, 0, 0);
  ctx.closePath();
  ctx.fillStyle = INK.hull;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK.goldLine;
  ctx.stroke();
  // Gun ports: cream rings along the hull.
  ctx.fillStyle = INK.hullDark;
  ctx.strokeStyle = INK.goldLine;
  ctx.lineWidth = 2;
  for (const gx of [-60, -120, -180, -240, -300, -360, -405]) {
    ctx.beginPath(); ctx.arc(gx, -24, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  // Lit cabin windows at the stern (the warm lights of shot 3).
  ctx.fillStyle = INK.amber;
  for (const wx of [-392, -372, -352]) {
    ctx.fillRect(wx, -52, 10, 12);
  }
  // Three masts, square sails, seams, and a red pennant.
  for (const [mx, top, w] of [[-110, -252, 104], [-215, -272, 118], [-318, -232, 92]]) {
    ctx.strokeStyle = INK.hullDark;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(mx, -52); ctx.lineTo(mx, top - 8); ctx.stroke();
    ctx.fillStyle = INK.sail;
    ctx.beginPath();
    ctx.moveTo(mx - w / 2, top + 34);
    ctx.lineTo(mx + w / 2, top + 34);
    ctx.lineTo(mx + w / 2 - 8, top + 150);
    ctx.lineTo(mx - w / 2 + 8, top + 150);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,20,0.55)';
    ctx.lineWidth = 1.5;
    for (const sy of [top + 72, top + 110]) {
      ctx.beginPath(); ctx.moveTo(mx - w / 2 + 4, sy); ctx.lineTo(mx + w / 2 - 4, sy); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(mx, top + 34); ctx.lineTo(mx, top + 150); ctx.stroke();
  }
  ctx.fillStyle = INK.red;
  ctx.beginPath();
  ctx.moveTo(-215, -280); ctx.lineTo(-178, -270); ctx.lineTo(-215, -260);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawSloop(ctx, apexX, apexY, hullX0, hullX1, hullY0, hullY1) {
  // Lateen triangle: one tall coral sail, shaded on its lee side.
  ctx.fillStyle = INK.coral;
  ctx.beginPath();
  ctx.moveTo(apexX, apexY);
  ctx.lineTo(hullX1 - 30, hullY0);
  ctx.lineTo(hullX0 + 40, hullY0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = INK.coralDeep;
  ctx.beginPath();
  ctx.moveTo(apexX, apexY);
  ctx.lineTo(hullX1 - 30, hullY0);
  ctx.lineTo(apexX + 40, hullY0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK.hullDark;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(apexX, apexY); ctx.lineTo(apexX + 6, hullY0); ctx.stroke();
  // Near-black hull, low and long, with two gold ports.
  ctx.beginPath();
  ctx.moveTo(hullX0, hullY0);
  ctx.lineTo(hullX1, hullY0);
  ctx.lineTo(hullX1 - 26, hullY1);
  ctx.lineTo(hullX0 + 26, hullY1);
  ctx.closePath();
  ctx.fillStyle = '#1E130C';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK.goldLine;
  ctx.stroke();
  ctx.fillStyle = INK.goldLine;
  for (const px of [hullX0 + 90, hullX1 - 90]) {
    ctx.beginPath(); ctx.arc(px, (hullY0 + hullY1) / 2, 6, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawIslet(ctx, x, y, rx, ry, label) {
  ctx.fillStyle = '#C9A86A';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#5A4020';
  for (const dx of [-40, 0, 40]) {
    ctx.beginPath(); ctx.arc(x + dx, y - 2, 4, 0, Math.PI * 2); ctx.fill();
  }
  if (label) {
    ctx.font = `bold 21px ${FONT.data}`;
    ctx.fillStyle = INK.cream;
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y - ry - 12);
  }
}

export function drawCrates(ctx, x0, y, n) {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 42;
    ctx.fillStyle = '#8A5A28';
    ctx.fillRect(x, y, 34, 30);
    ctx.strokeStyle = '#5A3A14';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 34, 30);
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + 34, y + 30);
    ctx.moveTo(x + 34, y); ctx.lineTo(x, y + 30);
    ctx.stroke();
  }
}
