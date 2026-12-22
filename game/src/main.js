import { W, H, hotspots, drawRoom, drawHUD, drawInventory, inventorySlots, SCARABS } from './room.js';
import { drawPanel } from './panels.js';
import {
  newGame, clickHotspot, panelAction, useHint, update, say, sparkle, computeScore,
  combineItems, saveGame, loadGame, bestScore, scoreParts,
} from './puzzles.js';
import { ITEMS, CLUES, ASSAY_SAMPLES } from './story.js';
import { ensureAudio, toggleMute, sfx } from './audio.js';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
let s = newGame(params.get('shot')?1:(+params.get('seed') || 1 + Math.floor(Math.random() * 36)));
s.panel = { kind: 'intro' };
try { s.hasSave = !!localStorage.getItem('assayers-vault-save'); s.best = bestScore(); } catch {}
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
  for (let i = list.length - 1; i >= 0; i--) {
    const b = list[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return b;
  }
  return null;
}
canvas.addEventListener('mousemove', evt => {
  s.mouse = toGame(evt);
  s.hover = s.panel?null:hit(hotspots(s), s.mouse);
  canvas.style.cursor = (s.hover || hit(s.hudButtons, s.mouse) || hit(s.panelButtons, s.mouse))
   ?'pointer':'default';
});
canvas.addEventListener('click', evt => {
  ensureAudio();
  const p = toGame(evt);
  s.mouse = p;
  if (s.panel) {
    const btn = hit(s.panelButtons, p);
    if (btn) {
      if (btn.id === 'intro:continue') {
        const loaded = loadGame();
        if (loaded) { s = loaded; s.started = true; say(s, 'Autosave restored — night #' + s.variant.seed + '.'); }
        else say(s, 'No autosave yet — begin the escape and I will keep your place.');
        return;
      }
      if (btn.id === 'intro:start') {
        s.started = true;
        say(s, 'Three locks. One room. Everything you need is already here.');
      }
      panelAction(s, btn.id);
      if (s.restart) restart();
      saveGame(s);
      return;
    }
    if (s.panel.kind === 'note') { s.panel = null; sfx.click(); }
    return;
  }
  if (!s.started) s.started = true;
  const hud = hit(s.hudButtons, p);
  if (hud) {
    if (hud.id === 'hint') useHint(s);
    else if (hud.id === 'journal') { s.panel = { kind: 'journal' }; sfx.click(); }
    else if (hud.id === 'sound') { s.muted = toggleMute(); say(s, s.muted?'Sound off.':'Sound on.'); }
    return;
  }
  const slot = hit(inventorySlots(s), p);
  if (slot) {
    const itemId = s.inventory[slot.index];
    if (itemId) {
      if (s.selected && s.selected !== itemId) {
        combineItems(s, s.selected, itemId);
      } else if (s.selected === itemId) {
        s.selected = null;
        s.panel = { kind: 'inspect', item: itemId, name: ITEMS[itemId].name, lore: ITEMS[itemId].lore };
        sfx.click();
      } else {
        s.selected = itemId;
        sfx.click();
        say(s, `Selected: ${ITEMS[itemId].name}. Click where to use it.`);
      }
    }
    return;
  }
  const hs = hit(hotspots(s), p);
  if (hs) clickHotspot(s, hs);
  saveGame(s);
});
window.addEventListener('keydown', evt => {
  ensureAudio();
  const key = evt.key.toLowerCase();
  if (key === 'escape' && s.panel && s.panel.kind !== 'intro' && s.panel.kind !== 'ending'
      && s.panel.kind !== 'timeout') {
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
    else if (key === 'a') { s.panel = { kind: 'assay' }; sfx.click(); }
    else if (key === 'm') { s.muted = toggleMute(); }
  }
});
function restart() {
  const next = s.variant.seed + 1, a11y = s.a11y;
  s = newGame(next); s.a11y = a11y;
  s.panel = { kind: 'intro' };
  try { s.hasSave = !!localStorage.getItem('assayers-vault-save'); s.best = bestScore(); } catch {}
}
function stageShot(name) {
  const f = s.flags;
  s.started = true;
  s.panel = null;
  const midGame = () => {
    f.drawerOpen = f.cabinetOpen = f.valveOiled = f.valveTurned = true;
    f.crankTaken = f.crankFitted = f.cageDown = f.silverTaken = true;
    f.strongboxOpen = f.portraitSeen = f.gearFitted = true;
    f.furnaceLit = f.floorboardOpen = f.rugLifted = true;
    f.chartRevealed = f.orreryAligned = true; s.heat = 82;
    s.cageAnim = 1;
    s.toolsTaken = new Set(['hammer', 'chisel', 'tongs']);
    s.readClues = new Set(['chart', 'acid', 'flux', 'borax']);
    s.inventory = ['brassKey', 'assayNote', 'hammer', 'chisel', 'tongs', 'oilCan',
      'matches', 'crank', 'silverKey', 'gear', 'starChart', 'magnifier', 'quartz'];
    for (const id of ['drawer', 'tools', 'cabinet', 'chart', 'valve', 'cage', 'strongbox', 'orrery']) {
      s.objectivesDone.add(id);
    }
    for (const id of ['firstFind', 'toolCollector', 'chartReader', 'plumber', 'keenEye', 'quartzFinder']) {
      s.achievements.add(id);
    }
    s.journal = Object.values(CLUES).slice(0,13);
    s.elapsed = 187;
    s.scarabs.add('shelf'); s.scarabs.add('sill'); s.scarabs.add('desk');
    s.assayStamped.add('A'); s.assayStamped.add('B');
    s.messageAge = 99;
  };
  const lateGame = () => {
    midGame();
    f.clockSolved = f.booksSolved = f.powerOn = f.waxMelted = true;
    f.goldPlaced = f.scaleSolved = f.goldStamped = f.dialHandleFitted = true;
    s.booksPulled = [1,2,3,4];
    s.clock = { hour: 7, minute: 35 };
    s.scaleWeights = 79;
    s.inventory.push('fuse', 'goldBar', 'dialHandle', 'assayStamp', 'ironKey');
    for (const id of ['clock', 'books', 'power', 'furnace', 'assay', 'scale']) {
      s.objectivesDone.add(id);
    }
    for (const id of ['timekeeper', 'librarian', 'assayMaster', 'flawlessAssay', 'weighTrue', 'hallmark']) {
      s.achievements.add(id);
    }
    for (const sample of ASSAY_SAMPLES) s.assayStamped.add(sample.id);
    s.journal = Object.values(CLUES).slice(0,17);
    s.scarabs.add('portrait'); s.scarabs.add('pipe'); s.scarabs.add('rug'); s.scarabs.add('cabinet');
    s.elapsed = 342;
    s.hintsUsed = 1;
  };
  if (name === 'cover') {
    midGame();
    f.clockSolved = f.booksSolved = f.powerOn = f.waxMelted = true;
    f.goldPlaced = true; s.scaleWeights = 50;
    s.booksPulled = [1,2,3,4];
    s.clock = { hour: 7, minute: 35 };
    s.inventory.push('fuse', 'goldBar', 'dialHandle');
    for (const id of ['clock', 'books', 'power', 'furnace']) s.objectivesDone.add(id);
    for (const id of ['timekeeper', 'librarian']) s.achievements.add(id);
    s.assayStamped.add('C'); s.assayStamped.add('D'); s.assayStamped.add('E');
    s.scarabs.add('portrait'); s.scarabs.add('pipe');
    s.elapsed = 264;
    s.panel = { kind: 'intro' };
  } else if (name === 'keypad') {
    lateGame();
    s.keypadEntry = '79';
    s.panel = { kind: 'keypad' };
  } else if (name === 'dial') {
    lateGame();
    s.locks.keypad = true;
    s.objectivesDone.add('keypad');
    s.dialProgress = 2;
    s.dialAngle = s.dialTargetAngle = -Math.PI / 2; // Star at the pointer
    s.panel = { kind: 'dial' };
  } else if (name === 'ending') {
    lateGame();
    f.escaped = true;
    s.locks = { chain: true, keypad: true, dial: true };
    for (const id of ['keypad', 'dial', 'chain', 'escape', 'scarabs']) s.objectivesDone.add(id);
    for (const id of ['swift', 'scarabAll', 'vaultBreaker']) s.achievements.add(id);
    for (const sc of SCARABS) s.scarabs.add(sc.id);
    s.journal = Object.values(CLUES);
    s.score = computeScore(s); s.parts = scoreParts(s); s.best = s.score;
    s.doorAnim = 1;
    s.panel = { kind: 'ending' };
  } else if (name === 'assay' || name === 'journal' || name === 'room') {
    midGame();
    f.clockSolved = f.booksSolved = f.powerOn = f.waxMelted = true;
    f.goldPlaced = true; s.scaleWeights = 50;
    s.booksPulled = [1,2,3,4];
    s.clock = { hour: 7, minute: 35 };
    s.inventory.push('fuse', 'goldBar', 'dialHandle');
    for (const id of ['clock', 'books', 'power', 'furnace']) s.objectivesDone.add(id);
    for (const id of ['timekeeper', 'librarian']) s.achievements.add(id);
    s.scarabs.add('portrait'); s.scarabs.add('pipe');
    s.elapsed = 264;
    if (name === 'assay') {
      s.assaySelected = 2;
      s.assayMsg = '✓ Sample B · River Gravel: Pyrite. Hard, brittle, dark streak — fool’s gold. (2/6)';
      s.panel = { kind: 'assay' };
    } else if (name === 'journal') {
      s.panel = { kind: 'journal' };
    } else {
      say(s, '54 hotspots · 18 items · 18 feats · 12 scarabs · 6 endings · 36 seeded nights.');
    }
  }
}
const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
setTimeout(() => { if (!shot) sparkle(s,222,292,8); },600);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;
  update(s, shot?0:dt);
  if (s.flags.escaped && !s.parts) s.parts = scoreParts(s);
  ctx.clearRect(0,0, W, H);
  drawRoom(ctx, s, t);
  drawHUD(ctx, s, t);
  drawInventory(ctx, s, t);
  drawPanel(ctx, s, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
