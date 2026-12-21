// panels.js — zoom-in panels over the room: keypad, dial, clock, balance
// scale, journal, clue notes and the escape result card. Each panel draws
// itself and registers its buttons for the input router in main.js.

import { PAL, rr, grad, glowDot, drawGoldBar, DIAL_SYMBOLS, DIAL_NAMES } from './art.js';
import { W, H } from './room.js';
import { OBJECTIVES, ACHIEVEMENTS, endingText, starRating } from './story.js';

function frame(ctx, w, h, title) {
  ctx.fillStyle = 'rgba(5,10,14,0.62)';
  ctx.fillRect(0, 0, W, H);
  const x = W / 2 - w / 2, y = H / 2 - h / 2;
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#1e343e'], [1, '#12242c']]);
  rr(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2; rr(ctx, x, y, w, h, 14); ctx.stroke();
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(title, W / 2, y + 34);
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(x + 24, y + 46, w - 48, 1.6);
  return { x, y, w, h };
}

function button(ctx, s, id, x, y, w, h, label, opts = {}) {
  const hov = s.mouse.x >= x && s.mouse.x <= x + w && s.mouse.y >= y && s.mouse.y <= y + h;
  ctx.fillStyle = opts.color || (hov ? '#33565f' : '#23414b');
  rr(ctx, x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = opts.border || PAL.brassDark; ctx.lineWidth = 1.4; rr(ctx, x, y, w, h, 9); ctx.stroke();
  ctx.fillStyle = opts.textColor || PAL.cream;
  ctx.font = `bold ${opts.fontSize || 15}px Georgia, serif`; ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + (opts.fontSize || 15) * 0.36);
  s.panelButtons.push({ id, x, y, w, h });
}

function closeButton(ctx, s, f) {
  button(ctx, s, 'close', f.x + f.w - 46, f.y + 10, 36, 32, '✕', { fontSize: 16 });
}

function wrapText(ctx, text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '', yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, yy); yy += lineHeight; line = word;
    } else line = test;
  }
  if (line) { ctx.fillText(line, cx, yy); yy += lineHeight; }
  return yy;
}

export function drawPanel(ctx, s, t) {
  s.panelButtons = [];
  if (!s.panel) return;
  const kind = s.panel.kind;
  if (kind === 'keypad') drawKeypad(ctx, s, t);
  else if (kind === 'dial') drawDial(ctx, s, t);
  else if (kind === 'clock') drawClockPanel(ctx, s, t);
  else if (kind === 'scale') drawScalePanel(ctx, s, t);
  else if (kind === 'journal') drawJournal(ctx, s, t);
  else if (kind === 'note') drawNote(ctx, s, t);
  else if (kind === 'ending') drawEnding(ctx, s, t);
  else if (kind === 'intro') drawIntro(ctx, s, t);
}

function drawKeypad(ctx, s, t) {
  const f = frame(ctx, 380, 372, 'KEYPAD LOCK');
  closeButton(ctx, s, f);
  ctx.fillStyle = 'rgba(244,234,210,0.85)'; ctx.font = '14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(s.flags.powerOn ? 'Four digits. The king’s number, then the founder’s minutes.'
                               : 'Dark and silent. It needs power first.', W / 2, f.y + 72);
  // display
  const dx = W / 2 - 110, dy = f.y + 86;
  ctx.fillStyle = s.flags.powerOn ? '#0d2b26' : '#0a0f13';
  rr(ctx, dx, dy, 220, 48, 8); ctx.fill();
  ctx.strokeStyle = s.keypadError > 0 ? PAL.red : PAL.tealLight; ctx.lineWidth = 2;
  rr(ctx, dx, dy, 220, 48, 8); ctx.stroke();
  ctx.font = 'bold 30px monospace'; ctx.textAlign = 'center';
  const shown = s.locks.keypad ? 'OPEN' : (s.keypadEntry.padEnd(4, '·'));
  ctx.fillStyle = s.keypadError > 0 ? PAL.red : '#7df0c8';
  const shake = s.keypadError > 0 ? Math.sin(t * 40) * 4 : 0;
  ctx.fillText(shown.split('').join(' '), W / 2 + shake, dy + 34);
  // keys
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'];
  keys.forEach((k, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const bx = W / 2 - 102 + col * 72, by = dy + 62 + row * 50;
    button(ctx, s, 'key:' + k, bx, by, 62, 42, k, { fontSize: 19 });
  });
  if (s.locks.keypad) {
    ctx.fillStyle = PAL.green; ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('✓ Bolt retracted', W / 2, f.y + f.h - 16);
  }
}

function drawDial(ctx, s, t) {
  const f = frame(ctx, 560, 372, '☀ DIAL LOCK — TURN AS THE SKY TURNS');
  closeButton(ctx, s, f);
  const cx = f.x + 168, cy = f.y + 208, r = 104;
  // progress pips
  ctx.font = '15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(244,234,210,0.9)';
  const seq = ['☀ Sun', '☾ Moon', '★ Star', '☄ Comet'];
  seq.forEach((label, i) => {
    const done = s.dialProgress > i || s.locks.dial;
    ctx.fillStyle = done ? PAL.green : 'rgba(244,234,210,0.55)';
    ctx.fillText((done ? '✓ ' : '· ') + label, f.x + 380 + (i % 2) * 96, f.y + 92 + Math.floor(i / 2) * 26);
  });
  ctx.fillStyle = 'rgba(244,234,210,0.85)'; ctx.font = '13.5px Georgia, serif';
  wrapText(ctx, s.flags.dialHandleFitted
    ? 'Rotate the dial so each symbol meets the pointer, then press SET. A wrong symbol resets the sequence.'
    : 'The hub is empty — this dial wants a handle before it will turn.',
    f.x + 428, f.y + 160, 220, 19);
  // dial face
  ctx.fillStyle = grad(ctx, cx - r, cy - r, r * 2, r * 2, [[0, '#3d5a58'], [1, '#1d3331']]);
  ctx.beginPath(); ctx.arc(cx, cy, r + 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(s.dialAngle);
  ctx.fillStyle = '#16282a'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.font = '30px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  DIAL_SYMBOLS.forEach((sym, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    ctx.fillStyle = PAL.brassLight;
    ctx.fillText(sym, Math.cos(a) * (r - 26), Math.sin(a) * (r - 26));
    ctx.font = '10px Georgia, serif'; ctx.fillStyle = 'rgba(244,234,210,0.65)';
    ctx.fillText(DIAL_NAMES[i].toUpperCase(), Math.cos(a) * (r - 52), Math.sin(a) * (r - 52));
    ctx.font = '30px Georgia, serif';
  });
  ctx.restore(); ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = s.locks.dial ? PAL.green : PAL.amber;
  ctx.beginPath();
  ctx.moveTo(cx - 11, cy - r - 24); ctx.lineTo(cx + 11, cy - r - 24); ctx.lineTo(cx, cy - r - 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fill();
  if (s.flags.dialHandleFitted) {
    ctx.strokeStyle = PAL.woodLight; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 46, cy + 36); ctx.stroke();
    ctx.fillStyle = PAL.wood; ctx.beginPath(); ctx.arc(cx + 52, cy + 40, 11, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#141a20'; ctx.fillRect(cx - 7, cy - 7, 14, 14);
  }
  const bx = f.x + 336;
  button(ctx, s, 'dial:left', bx, f.y + 216, 84, 46, '⟲ Turn', { fontSize: 16 });
  button(ctx, s, 'dial:right', bx + 96, f.y + 216, 84, 46, 'Turn ⟳', { fontSize: 16 });
  button(ctx, s, 'dial:set', bx, f.y + 274, 180, 50, s.locks.dial ? '✓ DIAL OPEN' : 'SET SYMBOL',
    { fontSize: 17, color: s.locks.dial ? '#1e4630' : undefined, border: PAL.gold });
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
  const current = DIAL_NAMES[((Math.round(-s.dialAngle / (Math.PI / 4)) % 8) + 8) % 8];
  ctx.fillText('Pointer: ' + current, bx + 90, f.y + 348);
}

function drawClockPanel(ctx, s, t) {
  const f = frame(ctx, 460, 372, 'THE FOUNDER’S CLOCK');
  closeButton(ctx, s, f);
  const cx = f.x + 140, cy = f.y + 206, r = 96;
  ctx.fillStyle = grad(ctx, cx - r, cy - r, r * 2, r * 2, [[0, PAL.woodLight], [1, PAL.woodDark]]);
  ctx.beginPath(); ctx.arc(cx, cy, r + 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let n = 1; n <= 12; n++) {
    const a = (n / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(n), cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18));
  }
  const ha = ((s.clock.hour % 12) + s.clock.minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = s.clock.minute / 60 * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = PAL.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * r * 0.5, cy + Math.sin(ha) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * r * 0.8, cy + Math.sin(ma) * r * 0.8); ctx.stroke();
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
  ctx.textBaseline = 'alphabetic';
  const bx = f.x + 272;
  ctx.fillStyle = 'rgba(244,234,210,0.9)'; ctx.font = '14px Georgia, serif'; ctx.textAlign = 'center';
  wrapText(ctx, s.flags.gearFitted
    ? 'The gear meshes sweetly. Set the founder’s hour — his portrait remembers it.'
    : 'The hands hang loose. A gear is missing from the movement.',
    bx + 82, f.y + 92, 168, 20);
  ctx.font = 'bold 30px monospace'; ctx.fillStyle = PAL.cream;
  ctx.fillText(`${s.clock.hour}:${String(s.clock.minute).padStart(2, '0')}`, bx + 82, f.y + 168);
  button(ctx, s, 'clock:hour-', bx, f.y + 188, 78, 42, 'Hour −');
  button(ctx, s, 'clock:hour+', bx + 88, f.y + 188, 78, 42, 'Hour +');
  button(ctx, s, 'clock:min-', bx, f.y + 240, 78, 42, 'Min −5');
  button(ctx, s, 'clock:min+', bx + 88, f.y + 240, 78, 42, 'Min +5');
  if (s.flags.clockSolved) {
    ctx.fillStyle = PAL.green; ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('✓ 7:35 — the compartment gave up its fuse', W / 2, f.y + f.h - 18);
  }
}

function drawScalePanel(ctx, s, t) {
  const f = frame(ctx, 600, 372, '✦ THE BALANCE — WEIGH TRUE');
  closeButton(ctx, s, f);
  ctx.fillStyle = 'rgba(244,234,210,0.9)'; ctx.font = '14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(s.flags.goldPlaced
    ? 'The gold bar is stamped 79. Add weights until the beam rests level.'
    : 'The left pan waits for something worth weighing.', W / 2, f.y + 72);
  const cx = W / 2, topY = f.y + 112;
  const tilt = s.flags.scaleSolved ? 0
    : Math.max(-0.17, Math.min(0.17, (s.scaleWeights - 79) * 0.0045)) * (s.flags.goldPlaced ? 1 : 0.3);
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(cx - 4, topY, 8, 92);
  ctx.beginPath(); ctx.ellipse(cx, topY + 96, 44, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, topY, 8, 0, Math.PI * 2); ctx.fill();
  const half = 168;
  const lx = cx - Math.cos(tilt) * half, ly = topY - Math.sin(tilt) * half;
  const rx = cx + Math.cos(tilt) * half, ry = topY + Math.sin(tilt) * half;
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
  for (const [px, py, gold] of [[lx, ly, true], [rx, ry, false]]) {
    ctx.strokeStyle = 'rgba(238,194,94,0.85)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, py); ctx.lineTo(px - 42, py + 52);
    ctx.moveTo(px, py); ctx.lineTo(px + 42, py + 52);
    ctx.moveTo(px, py); ctx.lineTo(px, py + 54);
    ctx.stroke();
    ctx.fillStyle = grad(ctx, px - 48, py + 50, 96, 16, [[0, PAL.brassLight], [1, PAL.brassDark]]);
    ctx.beginPath(); ctx.ellipse(px, py + 56, 48, 11, 0, 0, Math.PI); ctx.fill();
    if (gold && s.flags.goldPlaced) drawGoldBar(ctx, px - 36, py + 22, 72, 30);
    if (!gold && s.scaleWeights > 0) {
      ctx.fillStyle = PAL.iron; rr(ctx, px - 28, py + 20, 56, 32, 4); ctx.fill();
      ctx.fillStyle = PAL.cream; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(String(s.scaleWeights), px, py + 43);
    }
  }
  ctx.strokeStyle = s.flags.scaleSolved ? PAL.green : PAL.red; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, topY + 6); ctx.lineTo(cx + Math.sin(tilt) * 52, topY + 58); ctx.stroke();
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillStyle = s.flags.scaleSolved ? PAL.green : PAL.cream;
  ctx.fillText(s.flags.scaleSolved ? '✓ LEVEL — the drawer beneath clicks open'
    : `Weights on pan: ${s.scaleWeights}   ·   target: 79`, W / 2, f.y + 252);
  const weights = [1, 2, 5, 10, 20, 50];
  weights.forEach((wv, i) => {
    const bx = W / 2 - 264 + i * 90;
    button(ctx, s, 'weight:+' + wv, bx, f.y + 268, 80, 40, '+' + wv, { fontSize: 17 });
    button(ctx, s, 'weight:-' + wv, bx, f.y + 314, 80, 34, '−' + wv, { fontSize: 14 });
  });
}

function drawJournal(ctx, s, t) {
  const f = frame(ctx, 880, 396, 'ASSAYER’S JOURNAL');
  closeButton(ctx, s, f);
  // left: objectives checklist
  ctx.textAlign = 'left'; ctx.fillStyle = PAL.brassLight;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('ESCAPE PLAN', f.x + 34, f.y + 78);
  ctx.font = '14.5px Georgia, serif';
  OBJECTIVES.forEach((o, i) => {
    const done = s.objectivesDone.has(o.id);
    const yy = f.y + 104 + i * 20.5;
    ctx.fillStyle = done ? PAL.green : 'rgba(244,234,210,0.88)';
    ctx.fillText(done ? '☑' : '☐', f.x + 34, yy);
    ctx.fillStyle = done ? 'rgba(160,220,170,0.75)' : PAL.cream;
    ctx.fillText(o.text, f.x + 58, yy);
  });
  // middle: clues collected
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('CLUES FOUND', f.x + 392, f.y + 78);
  let yy = f.y + 104;
  ctx.font = '13.5px Georgia, serif';
  for (const entry of s.journal.slice(-5)) {
    ctx.fillStyle = PAL.goldLight; ctx.font = 'bold 13.5px Georgia, serif';
    ctx.fillText('• ' + entry.title, f.x + 392, yy); yy += 18;
    ctx.fillStyle = 'rgba(244,234,210,0.85)'; ctx.font = '12.5px Georgia, serif';
    yy = wrapTextLeft(ctx, entry.body, f.x + 406, yy, 238, 16) + 8;
    if (yy > f.y + f.h - 60) break;
  }
  // right: achievements + scarabs
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('ACHIEVEMENTS', f.x + 668, f.y + 78);
  ACHIEVEMENTS.forEach((a, i) => {
    const got = s.achievements.has(a.id);
    const yy2 = f.y + 104 + i * 30;
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = got ? PAL.gold : 'rgba(244,234,210,0.4)';
    ctx.fillText(got ? '★' : '·', f.x + 668, yy2);
    ctx.font = 'bold 13.5px Georgia, serif';
    ctx.fillStyle = got ? PAL.cream : 'rgba(244,234,210,0.45)';
    ctx.fillText(a.name, f.x + 694, yy2);
    ctx.font = '11px Georgia, serif'; ctx.fillStyle = 'rgba(244,234,210,0.55)';
    ctx.fillText(a.how, f.x + 694, yy2 + 14);
  });
  ctx.fillStyle = PAL.gold; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(`✦ Golden scarabs: ${s.scarabs.size} / 5`, f.x + 668, f.y + f.h - 24);
}

function wrapTextLeft(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '', yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy); yy += lineHeight; line = word;
    } else line = test;
  }
  if (line) { ctx.fillText(line, x, yy); yy += lineHeight; }
  return yy;
}

function drawNote(ctx, s, t) {
  const note = s.panel.note;
  const f = frame(ctx, 560, 300, '' + note.title.toUpperCase());
  closeButton(ctx, s, f);
  // parchment
  const px = f.x + 40, py = f.y + 70, pw = f.w - 80, ph = 150;
  ctx.fillStyle = grad(ctx, px, py, pw, ph, [[0, '#f0e3c2'], [1, '#dcc794']]);
  rr(ctx, px, py, pw, ph, 6); ctx.fill();
  ctx.strokeStyle = PAL.paperDark; ctx.lineWidth = 2; rr(ctx, px, py, pw, ph, 6); ctx.stroke();
  ctx.fillStyle = '#3a2c18'; ctx.font = 'italic 16.5px Georgia, serif'; ctx.textAlign = 'center';
  wrapText(ctx, note.body, W / 2, py + 42, pw - 56, 25);
  ctx.fillStyle = 'rgba(244,234,210,0.75)'; ctx.font = '13px Georgia, serif';
  ctx.fillText('Saved to your journal (Journal). Click anywhere to close.', W / 2, f.y + f.h - 22);
}

function drawIntro(ctx, s, t) {
  const f = frame(ctx, 680, 356, '✦ THE ASSAYER’S VAULT');
  ctx.fillStyle = PAL.cream; ctx.font = '16px Georgia, serif'; ctx.textAlign = 'center';
  wrapText(ctx,
    'The furnace bell rang, the porter turned his key, and the vault door sealed itself ' +
    'on its three locks: chain, keypad and dial. You are the night assayer of the Meridian ' +
    'Assay House. Everything you need is already in this room — some of it hidden in plain sight.',
    W / 2, f.y + 88, 580, 25);
  const rows = [
    ['▸', 'Click furniture to search it. Hover shows what things are.'],
    ['▸', 'Click an inventory item, then click where to use it — or just click the lock; the right tool answers.'],
    ['Journal', 'Your journal keeps every clue, the escape plan and achievements.'],
    ['✦', 'Five golden scarabs hide in plain sight. Find them all for the golden exit.'],
  ];
  rows.forEach(([icon, text], i) => {
    const yy = f.y + 176 + i * 30;
    ctx.font = '17px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(icon, f.x + 70, yy);
    ctx.fillStyle = 'rgba(244,234,210,0.92)'; ctx.font = '14.5px Georgia, serif';
    ctx.fillText(text, f.x + 104, yy);
  });
  button(ctx, s, 'intro:start', W / 2 - 130, f.y + f.h - 62, 260, 46, 'BEGIN THE ESCAPE',
    { fontSize: 17, color: '#1e4630', border: PAL.gold });
}

function drawEnding(ctx, s, t) {
  const end = endingText(s);
  const stars = starRating(s);
  const f = frame(ctx, 620, 384, '☾ ' + end.headline);
  glowDot(ctx, W / 2, f.y + 96, 150, 'rgba(255,214,120,0.8)', 0.4);
  ctx.font = '34px Georgia, serif'; ctx.textAlign = 'center';
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i < stars ? PAL.gold : 'rgba(244,234,210,0.25)';
    ctx.fillText('★', W / 2 + (i - 2) * 46, f.y + 108);
  }
  ctx.fillStyle = PAL.cream; ctx.font = '15.5px Georgia, serif';
  wrapText(ctx, end.body, W / 2, f.y + 142, 500, 23);
  const mm = String(Math.floor(s.elapsed / 60)).padStart(2, '0');
  const ss = String(Math.floor(s.elapsed % 60)).padStart(2, '0');
  const stats = [
    ['Time', `${mm}:${ss}`],
    ['? Hints used', String(s.hintsUsed)],
    ['✦ Scarabs', `${s.scarabs.size} / 5`],
    ['Achievements', `${s.achievements.size} / ${ACHIEVEMENTS.length}`],
    ['Score', String(s.score)],
  ];
  stats.forEach(([label, value], i) => {
    const yy = f.y + 196 + i * 27;
    ctx.font = '14.5px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(244,234,210,0.8)';
    ctx.fillText(label, W / 2 - 170, yy);
    ctx.textAlign = 'right'; ctx.fillStyle = PAL.cream; ctx.font = 'bold 15.5px Georgia, serif';
    ctx.fillText(value, W / 2 + 170, yy);
  });
  button(ctx, s, 'ending:again', W / 2 - 120, f.y + f.h - 60, 240, 46, '↻ PLAY AGAIN',
    { fontSize: 16, color: '#1e4630', border: PAL.gold });
}
