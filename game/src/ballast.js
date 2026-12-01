// ballast.js — ballast is the game's thesis in one number: cargo IS
// ballast. 44t out of port, 60t after loading cacao deep. The pill
// always shows the heel the ship has RIGHT NOW, not the heel it had.
export const BALLAST_CAP = 120;

export function ballastPct(s) {
  return Math.round((s.ballast / BALLAST_CAP) * 100);
}

export function ballastText(s) {
  return `BALLAST ${s.ballast}t / ${BALLAST_CAP}t · HEEL ${s.heel}°`;
}
