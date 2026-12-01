// boot.js — wires the canvas to the state machine and the four scenes.
// One render per state change; the pictures are stills, so a still
// render is the honest one — nothing moves unless the player acts.
import { freshState, stagedState, toPort, buy, toBattle, dumpCargo, fireBroadside, toTally } from './state.js';
import { parseShot, bindKeys, publish } from './input.js';
import { drawSail } from './scenes/sail.js';
import { drawPort } from './scenes/port.js';
import { drawBattle } from './scenes/battle.js';
import { drawTally } from './scenes/tally.js';
import { playBlip, playCoin, playCannon, playHit } from './audio.js';

const SCENES = { sail: drawSail, port: drawPort, battle: drawBattle, tally: drawTally };

export function boot(canvas) {
  const ctx = canvas.getContext('2d');
  const shot = parseShot();
  let s = shot ? stagedState(shot) : freshState();

  function render() {
    const geom = {};
    SCENES[s.phase](ctx, s, geom);
    publish(s, geom);
  }

  function key(k) {
    if (s.phase === 'sail') {
      if (k === '2') { toPort(s); playBlip(); }
      else if (k === 'w' || k === 'a' || k === 'd' || k === 's') playBlip();
      else return;
    } else if (s.phase === 'port') {
      if (k === '1' || k === '2' || k === '3') {
        if (buy(s, k === '1' ? 'cacao' : k === '2' ? 'powder' : 'crew')) playCoin();
      } else if (k === ' ' || k === 'Enter') { toBattle(s); playCannon(); }
      else return;
    } else if (s.phase === 'battle') {
      if (k === 'c' || k === 'C') { if (dumpCargo(s)) playHit(); }
      else if (k === ' ') { if (fireBroadside(s)) playCannon(); }
      else if (k === 'd' || k === 'D') toTally(s);
      else return;
    } else if (s.phase === 'tally') {
      if (k === '1' || k === '2' || k === '3') { s = freshState(); playBlip(); }
      else return;
    }
    render();
  }

  bindKeys(key);
  render();
}
