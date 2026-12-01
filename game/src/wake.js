// wake.js — the helm answering: four pale wake streaks trailing the
// brig, plus a tight turn curl. If the wake is missing, the ship looks
// pasted on; with it, the course line reads as a decision just made.
import { INK } from './tokens.js';

// Shot 1/3 wake field: trailing curves low-left of the brig's stern.
export function drawWake(ctx) {
  ctx.strokeStyle = 'rgba(210,230,230,0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const strokes = [
    [[40, 640], [150, 626], [280, 640]],
    [[70, 672], [180, 660], [320, 676]],
    [[110, 704], [210, 690], [330, 706]],
    [[160, 612], [250, 602], [360, 614]],
  ];
  for (const [a, b, c] of strokes) {
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]);
    ctx.stroke();
  }
  // Tight helm curl right behind the stern.
  ctx.strokeStyle = 'rgba(210,230,230,0.4)';
  ctx.beginPath();
  ctx.arc(150, 600, 26, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
}

export function drawSmallWake(ctx, bowX, bowY) {
  ctx.strokeStyle = 'rgba(210,230,230,0.45)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) {
    const y = bowY + 26 + i * 14;
    ctx.beginPath();
    ctx.moveTo(bowX - 210, y);
    ctx.quadraticCurveTo(bowX - 110, y - 8, bowX - 20, y);
    ctx.stroke();
  }
}
