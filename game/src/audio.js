// audio.js — every sound is synthesized with WebAudio: no files, no network.
// Clicks have weight, locks clunk, the furnace breathes. Starts on first input.

let ctx = null;
let master = null;
let muted = false;
let furnaceNodes = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}
export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', gain = 0.2, slideTo = null, delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

function noise(dur, filterFreq, gain = 0.15, type = 'lowpass', delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter(); filter.type = type; filter.frequency.value = filterFreq;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
}

export const sfx = {
  click()   { tone(1400, 0.05, 'triangle', 0.08); noise(0.03, 4000, 0.04, 'highpass'); },
  hover()   { tone(2200, 0.03, 'sine', 0.015); },
  pickup()  { tone(880, 0.12, 'sine', 0.16); tone(1318, 0.18, 'sine', 0.14, null, 0.07); },
  drawer()  { noise(0.28, 700, 0.12); tone(180, 0.2, 'triangle', 0.08, 120); },
  unlock()  { noise(0.06, 3000, 0.1, 'highpass'); tone(523, 0.15, 'square', 0.05); tone(784, 0.22, 'sine', 0.16, null, 0.09); },
  locked()  { tone(160, 0.14, 'square', 0.07, 110); noise(0.08, 900, 0.08); },
  clunk()   { tone(90, 0.25, 'sine', 0.3, 55); noise(0.12, 500, 0.14); },
  chain()   { for (let i = 0; i < 5; i++) noise(0.05, 5200, 0.07, 'highpass', i * 0.07); tone(70, 0.4, 'sine', 0.25, 45, 0.35); },
  steam()   { noise(0.9, 2600, 0.1, 'bandpass'); noise(0.7, 1200, 0.06, 'lowpass', 0.1); },
  valve()   { tone(300, 0.5, 'sawtooth', 0.03, 520); noise(0.5, 1800, 0.05, 'bandpass'); },
  crank()   { for (let i = 0; i < 4; i++) { tone(240 + i * 40, 0.08, 'square', 0.04, null, i * 0.16); noise(0.05, 2400, 0.05, 'highpass', i * 0.16); } },
  book()    { noise(0.16, 1100, 0.09); tone(392, 0.14, 'triangle', 0.07); },
  wrong()   { tone(196, 0.22, 'square', 0.06, 147); },
  keypad()  { tone(1046, 0.07, 'square', 0.05); },
  keypadOk(){ [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.16, 'sine', 0.15, null, i * 0.09)); },
  dialTick(){ noise(0.03, 3600, 0.06, 'highpass'); tone(660, 0.05, 'triangle', 0.05); },
  dialStep(){ tone(880, 0.14, 'sine', 0.14); tone(1175, 0.2, 'sine', 0.12, null, 0.08); },
  clockTick(){ noise(0.025, 4200, 0.05, 'highpass'); },
  cuckoo()  { tone(659, 0.16, 'sine', 0.14); tone(523, 0.24, 'sine', 0.14, null, 0.18); },
  match()   { noise(0.22, 3000, 0.1, 'highpass'); tone(120, 0.3, 'sine', 0.06, 80, 0.1); },
  scale()   { tone(1568, 0.3, 'sine', 0.1); tone(2093, 0.4, 'sine', 0.07, null, 0.05); },
  scarab()  { [1318, 1568, 2093].forEach((f, i) => tone(f, 0.2, 'sine', 0.12, null, i * 0.08)); },
  achieve() { [523, 659, 784].forEach((f, i) => tone(f, 0.22, 'triangle', 0.13, null, i * 0.1)); },
  door()    { tone(55, 1.4, 'sawtooth', 0.06, 82); noise(1.2, 320, 0.12); },
  win()     { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.5, 'triangle', 0.16, null, i * 0.14)); },
};

export function startFurnaceLoop() {
  if (!ctx || furnaceNodes) return;
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02; // brown-ish rumble
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 240;
  const g = ctx.createGain(); g.gain.value = 0;
  g.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 2);
  src.connect(filter).connect(g).connect(master);
  src.start();
  furnaceNodes = { src, g };
}
