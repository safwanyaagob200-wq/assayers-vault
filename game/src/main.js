// main.js — boots The Assayer's Vault, routes mouse and keyboard input,
// runs the render loop, and stages the screenshot presets (?shot=cover,
// keypad, dial, ending) so the maker's screenshots are real game states.

import { W, H, hotspots, drawRoom, drawHUD, drawInventory, inventorySlots } from './room.js';
import { drawPanel } from './panels.js';
import {
  newGame, clickHotspot, panelAction, useHint, update, say, sparkle,
} from './puzzles.js';
import { ITEMS, INTRO } from './story.js';
import { ensureAudio, toggleMute, sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let s = newGame();
s.panel = { kind: 'intro' };

function resize() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = Math.floor(W * scale) + 'px';
  canvas.style.height = Math.floor(H * scale) + 'px';
}
window.addEventListener('resize', resize);
resize();

function toGame(evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (W / rect.width),
    y: (evt.clientY - rect.top) * (H / rect.height),
  };
}

function hit(list, p) {
  // later entries win: books and scarabs sit above their furniture
  for (let i = list.length - 1; i >= 0; i--) {
    const b = list[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return b;
  }
  return null;
}

canvas.addEventListener('mousemove', evt => {
  s.mouse = toGame(evt);
  s.hover = s.panel ? null : hit(hotspots(s), s.mouse);
  canvas.style.cursor = (s.hover || hit(s.hudButtons, s.mouse) || hit(s.panelButtons, s.mouse))
    ? 'pointer' : 'default';
});

canvas.addEventListener('click', evt => {
  ensureAudio();
  const p = toGame(evt);
  s.mouse = p;
  if (!s.started && (!s.panel || s.panel.kind !== 'intro')) {
    s.started = true;
    say(s, 'Three locks. One room. Everything you need is already here.');
  }

  if (s.panel) {
    const btn = hit(s.panelButtons, p);
    if (btn) {
      panelAction(s, btn.id);
      if (s.restart) restart();
      return;
    }
    if (s.panel.kind === 'note') { s.panel = null; sfx.click(); }
    return;
  }

  const hud = hit(s.hudButtons, p);
  if (hud) {
    if (hud.id === 'hint') useHint(s);
    else if (hud.id === 'journal') { s.panel = { kind: 'journal' }; sfx.click(); }
    else if (hud.id === 'sound') { s.muted = toggleMute(); say(s, s.muted ? 'Sound off.' : 'Sound on.'); }
    return;
  }

  const slot = hit(inventorySlots(s), p);
  if (slot) {
    const itemId = s.inventory[slot.index];
    if (itemId) {
      if (s.selected === itemId) {
        s.selected = null;
        say(s, ITEMS[itemId].name + ' — ' + ITEMS[itemId].lore);
      } else {
        s.selected = itemId;
        sfx.click();
        say(s, `Selected: ${ITEMS[itemId].name}. Click where to use it.`);
      }
    }
    return;
  }

  const hs = hit(hotspots(s), p);
  if (hs) {
    if (!s.started) { s.started = true; }
    clickHotspot(s, hs);
  }
});

window.addEventListener('keydown', evt => {
  ensureAudio();
  const key = evt.key.toLowerCase();
  if (key === 'escape' && s.panel && s.panel.kind !== 'intro' && s.panel.kind !== 'ending') {
    s.panel = null; sfx.click(); return;
  }
  if (s.panel && s.panel.kind === 'keypad' && /^[0-9]$/.test(key)) {
    panelAction(s, 'key:' + key); return;
  }
  if (s.panel && s.panel.kind === 'dial') {
    if (key === 'arrowleft') panelAction(s, 'dial:left');
    if (key === 'arrowright') panelAction(s, 'dial:right');
    if (key === 'enter' || key === ' ') panelAction(s, 'dial:set');
    return;
  }
  if (!s.panel) {
    if (key === 'h') useHint(s);
    else if (key === 'j') { s.panel = { kind: 'journal' }; sfx.click(); }
    else if (key === 'm') { s.muted = toggleMute(); }
  }
});

function restart() {
  s = newGame();
  s.started = true;
  say(s, INTRO.split('.')[0] + '. Three locks, one room — begin.');
}

// ---- screenshot staging: real, reachable game states, posed for the camera
function stageShot(name) {
  const f = s.flags;
  s.started = true;
  s.panel = null;
  const midGame = () => {
    f.drawerOpen = f.cabinetOpen = f.valveOiled = f.valveTurned = true;
    f.crankTaken = f.crankFitted = f.cageDown = f.silverTaken = true;
    f.strongboxOpen = f.portraitSeen = f.gearFitted = true;
    f.furnaceLit = true;
    s.cageAnim = 1;
    s.inventory = ['brassKey', 'assayNote', 'oilCan', 'matches', 'crank', 'silverKey', 'gear', 'starChart'];
    for (const id of ['drawer', 'cabinet', 'valve', 'cage', 'strongbox']) s.objectivesDone.add(id);
    s.elapsed = 187;
    s.scarabs.add('shelf'); s.scarabs.add('sill');
    s.messageAge = 99;
  };
  if (name === 'cover') {
    midGame();
    f.clockSolved = f.booksSolved = f.powerOn = f.waxMelted = true;
    f.goldPlaced = true; s.scaleWeights = 50;
    s.booksPulled = [1, 2, 3, 4];
    s.clock = { hour: 7, minute: 35 };
    s.inventory.push('fuse', 'goldBar', 'dialHandle');
    for (const id of ['clock', 'books', 'power', 'furnace']) s.objectivesDone.add(id);
    s.elapsed = 264;
    say(s, 'Three locks. One room. Everything you need is already here.');
  } else if (name === 'keypad') {
    midGame();
    f.clockSolved = f.booksSolved = f.powerOn = f.waxMelted = true;
    s.booksPulled = [1, 2, 3, 4];
    for (const id of ['clock', 'books', 'power', 'furnace', 'scale']) s.objectivesDone.add(id);
    s.clock = { hour: 7, minute: 35 };
    s.inventory.push('fuse');
    s.keypadEntry = '79';
    s.panel = { kind: 'keypad' };
  } else if (name === 'dial') {
    midGame();
    f.clockSolved = f.powerOn = f.waxMelted = f.dialHandleFitted = true;
    s.clock = { hour: 7, minute: 35 };
    s.inventory.push('fuse', 'dialHandle');
    s.locks.keypad = true;
    s.dialProgress = 2;
    s.dialAngle = s.dialTargetAngle = -Math.PI / 2; // Star at the pointer
    s.panel = { kind: 'dial' };
  } else if (name === 'ending') {
    midGame();
    Object.assign(f, {
      clockSolved: true, booksSolved: true, powerOn: true, waxMelted: true,
      goldPlaced: true, scaleSolved: true, dialHandleFitted: true, escaped: true,
    });
    s.locks = { chain: true, keypad: true, dial: true };
    s.booksPulled = [1, 2, 3, 4];
    s.clock = { hour: 7, minute: 35 };
    s.scaleWeights = 79;
    s.inventory.push('fuse', 'goldBar', 'dialHandle', 'ironKey');
    s.scarabs.add('portrait'); s.scarabs.add('pipe'); s.scarabs.add('rug');
    for (const id of ['clock', 'books', 'power', 'furnace', 'scale', 'keypad', 'dial', 'chain', 'escape']) {
      s.objectivesDone.add(id);
    }
    for (const id of ['firstFind', 'plumber', 'timekeeper', 'librarian', 'weighTrue', 'scarabFive']) {
      s.achievements.add(id);
    }
    s.elapsed = 342;
    s.hintsUsed = 1;
    s.score = 1500 - 342 - 40 + 600;
    s.doorAnim = 1;
    s.panel = { kind: 'ending' };
  }
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);

// welcome sparkle over the desk drawer: first action inside ten seconds
setTimeout(() => { if (!shot) sparkle(s, 222, 292, 8); }, 600);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;
  update(s, shot ? 0 : dt);
  ctx.clearRect(0, 0, W, H);
  drawRoom(ctx, s, t);
  drawHUD(ctx, s, t);
  drawInventory(ctx, s, t);
  drawPanel(ctx, s, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
