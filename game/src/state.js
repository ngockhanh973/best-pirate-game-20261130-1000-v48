// state.js — one state object, one transition per player verb.
// No transition invents numbers: heel, speed, wind and gold move only
// by the canon steps (buy -> 20 deg, dump -> 9 deg, hit -> hull 31).
import { START_GOLD } from './economy.js';

export function freshState() {
  return {
    phase: 'sail', gold: START_GOLD, cacao: 12, powder: 8, crew: 24,
    hull: 100, heel: 14, speed: 9.2, windDir: 'NW', windKt: 14,
    reload: 3.6, kills: 0, ports: 1, ballast: 44, enemyHull: 100,
    dumped: false, struck: false, picked: null,
  };
}

export function toPort(s) { s.phase = 'port'; }

export function buy(s, pick) {
  if (s.phase !== 'port' || s.picked) return false;
  if (pick === 'cacao') {
    s.gold -= 180; s.cacao += 12; s.heel = 20; s.speed = 7.8; s.ballast = 60;
  } else if (pick === 'powder') {
    s.gold -= 140; s.powder += 8; s.reload = 1.6; s.heel = 17;
  } else if (pick === 'crew') {
    s.gold -= 200; s.crew += 6; s.reload = 2.6; s.speed = 9.8;
  } else return false;
  s.picked = pick;
  return true;
}

export function toBattle(s) {
  if (s.phase !== 'port') return;
  s.phase = 'battle';
  s.hull = 31; s.windDir = 'W'; s.windKt = 18; s.ports = 2; s.reload = 4.1;
}

export function dumpCargo(s) {
  if (s.phase !== 'battle' || s.dumped) return false;
  s.cacao -= 6; s.heel = 9; s.speed = 8.4; s.dumped = true;
  return true;
}

export function fireBroadside(s) {
  if (s.phase !== 'battle' || s.struck) return false;
  s.gold += 1400; s.kills = 1; s.enemyHull = 42; s.struck = true; s.powder -= 2;
  return true;
}

export function toTally(s) {
  if (s.phase !== 'battle') return;
  s.phase = 'tally';
  s.gold += s.cacao * 35 + 2 * 5 - s.crew * 10;
}

// Staged shots: the exact canon snapshot for ?shot=1..4.
export function stagedState(n) {
  const s = freshState();
  if (n === 2) { s.phase = 'port'; return s; }
  if (n === 3) {
    s.phase = 'battle'; s.gold = 2460; s.cacao = 18; s.powder = 6;
    s.hull = 31; s.heel = 9; s.speed = 8.4; s.windDir = 'W'; s.windKt = 18;
    s.reload = 4.1; s.kills = 1; s.ports = 2; s.ballast = 60;
    s.enemyHull = 42; s.dumped = true; s.struck = true; s.picked = 'cacao';
    return s;
  }
  if (n === 4) {
    const t = stagedState(3);
    t.phase = 'tally'; t.gold = 2860;
    return t;
  }
  return s;
}
