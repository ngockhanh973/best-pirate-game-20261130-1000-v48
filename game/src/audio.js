// audio.js — tiny WebAudio effects, no sound files. The context is
// created on the first keypress (browsers block audio before a gesture),
// so staged screenshots stay silent and error-free.
let actx = null;

function ctx() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}

function blip(freq, dur, type = 'sine', gain = 0.08) {
  const a = ctx();
  if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + dur);
}

export function playBlip() { blip(660, 0.09); }
export function playCoin() { blip(880, 0.08); setTimeout(() => blip(1320, 0.12), 70); }
export function playHit() { blip(180, 0.16, 'sawtooth', 0.1); }
export function playCannon() {
  const a = ctx();
  if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(220, a.currentTime);
  o.frequency.exponentialRampToValueAtTime(48, a.currentTime + 0.28);
  g.gain.setValueAtTime(0.14, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.3);
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + 0.3);
}
