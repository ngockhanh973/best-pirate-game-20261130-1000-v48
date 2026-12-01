// LANTERNDUSK v48 — the game boots from the canvas on the page.
import { boot } from './src/boot.js';

const canvas = document.getElementById('game');
boot(canvas);
window.__lanterndusk = { version: 48, ship: 'LANTERNDUSK' };
