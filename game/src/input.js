// input.js — keys and staging. The keyboard is the whole controller:
// 2 sails to port, 1/2/3 buy, Space sails on / fires, C dumps cargo,
// D opens the tally. ?shot=1..4 stages the canon snapshot for that
// screenshot; the live game never uses a staged number.
export function parseShot() {
  const m = /[?&]shot=([1-4])/.exec(location.search || '');
  return m ? Number(m[1]) : 0;
}

export function bindKeys(onKey) {
  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const k = ev.key;
    if (k === ' ' || k.startsWith('Arrow')) ev.preventDefault();
    onKey(k);
  });
}

// What the probe and the measure read: live state + draw geometry.
export function publish(s, geom) {
  window.__game = {
    phase: s.phase, gold: s.gold, cacao: s.cacao, powder: s.powder,
    crew: s.crew, hull: s.hull, heel: s.heel, speed: s.speed,
    windDir: s.windDir, windKt: s.windKt, reload: s.reload,
    kills: s.kills, portsVisited: s.ports, ballast: s.ballast,
    enemyHull: s.enemyHull, dumped: s.dumped, struck: s.struck,
  };
  window.__v48 = geom;
  window.__shotReady = true;
}
