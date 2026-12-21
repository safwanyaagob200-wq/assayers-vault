// room.js — composes the single-frame vault room from art.js pieces,
// lays out every clickable hotspot, and draws the HUD + inventory bar.
// One room, one frame: three locks, the portrait clue, keypad, dial and
// inventory are all visible at once, exactly as the bounty asks.

import {
  PAL, rr, grad, glowDot, drawWall, drawFloor, drawRug, drawBookshelf,
  drawPortrait, drawClock, drawDesk, drawFurnace, drawWindow, drawCabinet,
  drawScaleTable, drawValvePipe, drawGrate, drawCage, drawWinch,
  drawFuseBox, drawVaultDoor, drawScarab, drawItemIcon,
} from './art.js';
import { TITLE, ITEMS, OBJECTIVES } from './story.js';

export const W = 1280, H = 480;
export const HUD_H = 46, FLOOR_Y = 348, INV_Y = 402;

export const GEO = {
  bookshelf: { x: 24, y: 92, w: 118, h: 238 },
  portrait:  { x: 176, y: 74, w: 104, h: 128 },
  desk:      { x: 160, y: 262, w: 180, h: 78 },
  clock:     { cx: 322, cy: 112, r: 38 },
  furnace:   { x: 356, y: 196, w: 112, h: 146 },
  window:    { x: 492, y: 64, w: 104, h: 150 },
  scale:     { x: 472, y: 272, w: 168, h: 70 },
  cabinet:   { x: 632, y: 98, w: 84, h: 108 },
  cage:      { x: 724, w: 84, h: 108, upY: 80, downY: 214 },
  winch:     { x: 816, y: 238 },
  pipe:      { x: 868, top: HUD_H },
  grate:     { x: 838, y: 368, w: 96 },
  fuseBox:   { x: 908, y: 176, w: 34, h: 62 },
  door:      { x: 958, y: 96, w: 292, h: 246 },
  rug:       { cx: 540, cy: 378 },
};

export const SCARABS = [
  { id: 'shelf',   x: 83,  y: 82,  hint: 'On top of the bookshelf' },
  { id: 'portrait',x: 274, y: 80,  hint: 'On the portrait frame' },
  { id: 'sill',    x: 592, y: 220, hint: 'On the window sill' },
  { id: 'pipe',    x: 432, y: 112, hint: 'Clinging to the furnace pipe' },
  { id: 'rug',     x: 742, y: 388, hint: 'At the rug’s corner' },
];

export function cageY(s) {
  const g = GEO.cage;
  return g.upY + (g.downY - g.upY) * s.cageAnim;
}

export function hotspots(s) {
  const g = GEO;
  const hs = [
    { id: 'bookshelf', x: g.bookshelf.x, y: g.bookshelf.y, w: g.bookshelf.w, h: g.bookshelf.h, label: 'Ledger bookshelf' },
    { id: 'portrait', x: g.portrait.x, y: g.portrait.y, w: g.portrait.w, h: g.portrait.h, label: 'Founder’s portrait' },
    { id: 'drawer', x: g.desk.x + 10, y: g.desk.y + 12, w: 104, h: 52, label: 'Desk drawer' },
    { id: 'strongbox', x: g.desk.x + g.desk.w - 68, y: g.desk.y - 42, w: 60, h: 40, label: 'Desk strongbox' },
    { id: 'deskTop', x: g.desk.x, y: g.desk.y - 24, w: 120, h: 26, label: 'Assayer’s desk' },
    { id: 'clock', x: g.clock.cx - 46, y: g.clock.cy - 46, w: 92, h: 100, label: 'Wall clock' },
    { id: 'furnace', x: g.furnace.x, y: g.furnace.y - 44, w: g.furnace.w, h: g.furnace.h + 44, label: 'Furnace' },
    { id: 'window', x: g.window.x - 6, y: g.window.y - 6, w: g.window.w + 12, h: g.window.h + 16, label: 'Barred window' },
    { id: 'scale', x: g.scale.x + 6, y: g.scale.y - 116, w: g.scale.w - 12, h: 124, label: 'Balance scale' },
    { id: 'cabinet', x: g.cabinet.x - 8, y: g.cabinet.y, w: g.cabinet.w + 16, h: g.cabinet.h, label: 'Wall cabinet' },
    { id: 'cage', x: g.cage.x, y: cageY(s), w: g.cage.w, h: g.cage.h, label: 'Hanging cage' },
    { id: 'winch', x: g.winch.x - 4, y: g.winch.y - 4, w: 56, h: 74, label: 'Winch' },
    { id: 'valve', x: g.pipe.x - 22, y: HUD_H + 118, w: 74, h: 84, label: 'Steam valve' },
    { id: 'grate', x: g.grate.x, y: g.grate.y - 18, w: g.grate.w, h: 36, label: 'Floor grate' },
    { id: 'fuseBox', x: g.fuseBox.x - 6, y: g.fuseBox.y - 6, w: g.fuseBox.w + 12, h: g.fuseBox.h + 22, label: 'Fuse box' },
    { id: 'dial', x: g.door.x + g.door.w / 2 - 96, y: g.door.y + g.door.h / 2 - 22, w: 124, h: 132, label: 'Dial lock' },
    { id: 'keypad', x: g.door.x + g.door.w - 92, y: g.door.y + g.door.h / 2 - 74, w: 82, h: 140, label: 'Keypad lock' },
    { id: 'padlock', x: g.door.x + 8, y: g.door.y + g.door.h * 0.4, w: 72, h: 110, label: 'Chain padlock' },
    { id: 'door', x: g.door.x, y: g.door.y, w: g.door.w, h: g.door.h, label: 'Vault door' },
  ];
  // individual ledger books on the middle shelf (ruby amber jade sapphire + decoys)
  for (let i = 0; i < 6; i++) {
    hs.push({
      id: 'book' + i, bookIndex: i,
      x: g.bookshelf.x + 12 + i * 17.5, y: g.bookshelf.y + 76, w: 17, h: 54,
      label: ['Crimson ledger', 'Ruby ledger', 'Amber ledger', 'Jade ledger', 'Sapphire ledger', 'Violet ledger'][i],
    });
  }
  for (const sc of SCARABS) {
    if (!s.scarabs.has(sc.id)) {
      hs.push({ id: 'scarab:' + sc.id, x: sc.x - 14, y: sc.y - 14, w: 28, h: 28, label: 'Something golden…' });
    }
  }
  return hs;
}

export function currentObjective(s) {
  return OBJECTIVES.find(o => !s.objectivesDone.has(o.id)) || OBJECTIVES[OBJECTIVES.length - 1];
}

export function drawRoom(ctx, s, t) {
  const g = GEO;
  drawWall(ctx, W, HUD_H, FLOOR_Y);
  drawFloor(ctx, W, FLOOR_Y, INV_Y);
  drawRug(ctx, g.rug.cx, g.rug.cy);

  // hanging lamp, swaying gently
  const sway = Math.sin(t * 0.7) * 6;
  ctx.strokeStyle = 'rgba(20,16,10,0.9)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(430, HUD_H); ctx.lineTo(430 + sway, HUD_H + 34); ctx.stroke();
  glowDot(ctx, 430 + sway, HUD_H + 52, 130, 'rgba(255,205,120,0.75)', 0.34);
  ctx.fillStyle = PAL.brassDark;
  ctx.beginPath(); ctx.moveTo(430 + sway - 20, HUD_H + 48); ctx.lineTo(430 + sway + 20, HUD_H + 48);
  ctx.lineTo(430 + sway + 8, HUD_H + 32); ctx.lineTo(430 + sway - 8, HUD_H + 32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.fireHot;
  ctx.beginPath(); ctx.arc(430 + sway, HUD_H + 52, 6, 0, Math.PI * 2); ctx.fill();

  drawWindow(ctx, g.window.x, g.window.y, g.window.w, g.window.h, t);
  drawBookshelf(ctx, g.bookshelf.x, g.bookshelf.y, g.bookshelf.w, g.bookshelf.h, s.booksPulled, s.flags.booksSolved);
  drawPortrait(ctx, g.portrait.x, g.portrait.y, g.portrait.w, g.portrait.h, s.flags.portraitSeen);
  drawClock(ctx, g.clock.cx, g.clock.cy, g.clock.r, s.clock.hour, s.clock.minute,
    s.flags.gearFitted, s.flags.clockSolved, t);
  drawCabinet(ctx, g.cabinet.x, g.cabinet.y, g.cabinet.w, g.cabinet.h, s.flags.cabinetOpen);
  drawFurnace(ctx, g.furnace.x, g.furnace.y, g.furnace.w, g.furnace.h,
    s.flags.furnaceLit, s.flags.waxMelted ? 'gone' : (s.flags.furnaceLit ? 'melting' : 'solid'), t);
  drawDesk(ctx, g.desk.x, g.desk.y, g.desk.w, g.desk.h,
    s.flags.drawerOpen, s.flags.strongboxOpen, true, t);
  const tilt = s.flags.scaleSolved ? 0
    : Math.max(-0.16, Math.min(0.16, (s.scaleWeights - 79) * 0.004)) * (s.flags.goldPlaced ? 1 : 0.35);
  drawScaleTable(ctx, g.scale.x, g.scale.y, g.scale.w, g.scale.h, tilt,
    s.flags.goldPlaced, s.scaleWeights, s.flags.scaleSolved);
  drawValvePipe(ctx, g.pipe.x, g.pipe.top, FLOOR_Y, s.flags.valveOiled, s.flags.valveTurned, s.valveAnim);
  drawGrate(ctx, g.grate.x, g.grate.y, g.grate.w, s.flags.valveTurned,
    s.flags.valveTurned && !s.flags.crankTaken, t);
  drawCage(ctx, g.cage.x, cageY(s), g.cage.w, g.cage.h, s.flags.cageDown,
    s.flags.cageDown && !s.flags.silverTaken, t);
  drawWinch(ctx, g.winch.x, g.winch.y, s.flags.crankFitted);
  drawFuseBox(ctx, g.fuseBox.x, g.fuseBox.y, g.fuseBox.w, g.fuseBox.h, s.flags.powerOn);
  drawVaultDoor(ctx, g.door.x, g.door.y, g.door.w, g.door.h, s.locks,
    s.dialAngle, s.flags.dialHandleFitted, s.doorAnim, s.flags.powerOn, t);

  for (const sc of SCARABS) drawScarab(ctx, sc.x, sc.y, 9, t, s.scarabs.has(sc.id));

  // dust motes drifting in the lamplight
  ctx.fillStyle = 'rgba(244,234,210,0.35)';
  for (const p of s.dust) {
    ctx.globalAlpha = 0.12 + 0.2 * Math.abs(Math.sin(t * 0.6 + p.seed));
    ctx.beginPath(); ctx.arc(p.x + Math.sin(t * 0.3 + p.seed) * 8, p.y + Math.cos(t * 0.22 + p.seed) * 5, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // particles: steam, sparks, pickup sparkles
  for (const p of s.particles) {
    const life = 1 - p.age / p.ttl;
    if (p.kind === 'steam') {
      ctx.fillStyle = `rgba(220,235,240,${0.32 * life})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + p.age * 1.6), 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'ember') {
      ctx.fillStyle = `rgba(255,${140 + Math.floor(80 * life)},60,${life})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.2 * life + 0.6, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = `rgba(255,226,154,${life})`;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.age * 4);
      ctx.fillRect(-3, -1, 6, 2); ctx.fillRect(-1, -3, 2, 6); ctx.restore();
    }
  }

  // hover highlight + label
  if (s.hover && !s.panel) {
    const hs = s.hover;
    ctx.save();
    ctx.strokeStyle = 'rgba(238,194,94,0.85)'; ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]); ctx.lineDashOffset = -t * 22;
    rr(ctx, hs.x, hs.y, hs.w, hs.h, 6); ctx.stroke();
    ctx.restore();
    ctx.font = 'bold 13px Georgia, serif';
    const tw = ctx.measureText(hs.label).width + 20;
    const lx = Math.max(6, Math.min(W - tw - 6, hs.x + hs.w / 2 - tw / 2));
    const ly = Math.max(HUD_H + 4, hs.y - 30);
    ctx.fillStyle = 'rgba(12,20,26,0.92)'; rr(ctx, lx, ly, tw, 24, 12); ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.2; rr(ctx, lx, ly, tw, 24, 12); ctx.stroke();
    ctx.fillStyle = PAL.cream; ctx.textAlign = 'center';
    ctx.fillText(hs.label, lx + tw / 2, ly + 16);
  }

  // stall sparkle: after 40s without progress, the next target glints
  if (s.stallTarget && !s.panel) {
    const p = 0.5 + 0.5 * Math.sin(t * 4);
    glowDot(ctx, s.stallTarget.x, s.stallTarget.y, 30 + 10 * p, 'rgba(255,226,154,0.9)', 0.5 * p);
    ctx.fillStyle = PAL.goldLight; ctx.font = '16px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('✦', s.stallTarget.x, s.stallTarget.y + 5);
  }

  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.55, W / 2, H / 2, W * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = vg; ctx.fillRect(0, HUD_H, W, INV_Y - HUD_H);
}

export function drawHUD(ctx, s, t) {
  ctx.fillStyle = grad(ctx, 0, 0, W, HUD_H, [[0, '#1d3038'], [1, '#12222a']]);
  ctx.fillRect(0, 0, W, HUD_H);
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(0, HUD_H - 2, W, 2);
  // title plaque
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('✦ ' + TITLE, 16, 30);
  // objective
  const obj = currentObjective(s);
  ctx.fillStyle = 'rgba(244,234,210,0.92)'; ctx.font = '15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('▸ ' + obj.text, W / 2 + 30, 29);
  // timer + scarabs
  const mm = String(Math.floor(s.elapsed / 60)).padStart(2, '0');
  const ss = String(Math.floor(s.elapsed % 60)).padStart(2, '0');
  ctx.textAlign = 'right'; ctx.fillStyle = PAL.cream; ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`${mm}:${ss}`, 1012, 29);
  ctx.fillStyle = PAL.gold; ctx.fillText(`✦ ${s.scarabs.size}/5`, 1078, 29);
  // buttons
  s.hudButtons = [
    { id: 'hint', x: 1092, y: 8, w: 58, h: 30, label: '? Hint' },
    { id: 'journal', x: 1156, y: 8, w: 72, h: 30, label: 'Journal' },
    { id: 'sound', x: 1234, y: 8, w: 38, h: 30, label: s.muted ? '✕♪' : '♪' },
  ];
  for (const b of s.hudButtons) {
    const hov = s.mouse.x >= b.x && s.mouse.x <= b.x + b.w && s.mouse.y >= b.y && s.mouse.y <= b.y + b.h;
    ctx.fillStyle = hov ? '#2c4a54' : '#1b323c';
    rr(ctx, b.x, b.y, b.w, b.h, 8); ctx.fill();
    ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 1.2; rr(ctx, b.x, b.y, b.w, b.h, 8); ctx.stroke();
    ctx.fillStyle = PAL.cream; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 20);
  }
}

export function inventorySlots(s) {
  const slots = [];
  const slotW = 86, gap = 6, startX = 118;
  for (let i = 0; i < 12; i++) {
    slots.push({ index: i, x: startX + i * (slotW + gap), y: INV_Y + 8, w: slotW, h: 62 });
  }
  return slots;
}

export function drawInventory(ctx, s, t) {
  ctx.fillStyle = grad(ctx, 0, INV_Y, W, H - INV_Y, [[0, '#16262e'], [1, '#0d1a20']]);
  ctx.fillRect(0, INV_Y, W, H - INV_Y);
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(0, INV_Y, W, 2);
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('▸', 16, INV_Y + 30);
  ctx.fillText('INVENTORY', 16, INV_Y + 34);
  ctx.fillStyle = 'rgba(244,234,210,0.6)'; ctx.font = '10px Georgia, serif';
  ctx.fillText('click an item,', 16, INV_Y + 50);
  ctx.fillText('then use it', 16, INV_Y + 63);

  const slots = inventorySlots(s);
  slots.forEach((slot, i) => {
    const itemId = s.inventory[i];
    const selected = itemId && s.selected === itemId;
    ctx.fillStyle = selected ? '#2c4a3a' : 'rgba(255,255,255,0.045)';
    rr(ctx, slot.x, slot.y, slot.w, slot.h, 8); ctx.fill();
    ctx.strokeStyle = selected ? PAL.green : 'rgba(201,151,63,0.4)';
    ctx.lineWidth = selected ? 2.4 : 1.2;
    rr(ctx, slot.x, slot.y, slot.w, slot.h, 8); ctx.stroke();
    if (itemId) {
      drawItemIcon(ctx, itemId, slot.x + slot.w / 2, slot.y + 24, 34);
      ctx.fillStyle = PAL.cream; ctx.font = 'bold 10.5px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(ITEMS[itemId].name, slot.x + slot.w / 2, slot.y + 56);
    }
  });

  // flying pickup animation toward its slot
  if (s.flying) {
    const f = s.flying;
    const k = Math.min(1, f.age / 0.65);
    const ease = 1 - Math.pow(1 - k, 3);
    const x = f.fromX + (f.toX - f.fromX) * ease;
    const y = f.fromY + (f.toY - f.fromY) * ease - Math.sin(k * Math.PI) * 60;
    glowDot(ctx, x, y, 40, 'rgba(255,226,154,0.9)', 0.7);
    drawItemIcon(ctx, f.itemId, x, y, 44 - 10 * k);
  }

  // message pill above the inventory bar
  if (s.message && s.messageAge < 6) {
    const alpha = s.messageAge > 5 ? 6 - s.messageAge : 1;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.font = '15px Georgia, serif';
    const tw = Math.min(980, ctx.measureText(s.message).width + 44);
    const mx = W / 2 - tw / 2, my = INV_Y - 42;
    ctx.fillStyle = 'rgba(10,18,24,0.93)'; rr(ctx, mx, my, tw, 34, 17); ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.4; rr(ctx, mx, my, tw, 34, 17); ctx.stroke();
    ctx.fillStyle = PAL.cream; ctx.textAlign = 'center';
    ctx.fillText(s.message, W / 2, my + 22, tw - 30);
    ctx.restore();
  }

  // achievement toast
  if (s.toast && s.toastAge < 4) {
    const alpha = s.toastAge > 3.2 ? (4 - s.toastAge) / 0.8 : 1;
    ctx.save(); ctx.globalAlpha = alpha;
    const tw = 330, tx = W - tw - 18, ty = HUD_H + 14;
    ctx.fillStyle = 'rgba(24,36,28,0.95)'; rr(ctx, tx, ty, tw, 54, 10); ctx.fill();
    ctx.strokeStyle = PAL.gold; ctx.lineWidth = 1.6; rr(ctx, tx, ty, tw, 54, 10); ctx.stroke();
    ctx.fillStyle = PAL.goldLight; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText('★ ACHIEVEMENT', tx + 16, ty + 21);
    ctx.fillStyle = PAL.cream; ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(s.toast, tx + 16, ty + 42);
    ctx.restore();
  }
}
