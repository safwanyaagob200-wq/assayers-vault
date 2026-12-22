// art.js — pure canvas vector drawing, no image files.

export const PAL = {
  wallTop: '#16323a', wallBot: '#0d2229', wallPanel: '#1b3d47',
  floorTop: '#3a2a1e', floorBot: '#241812',
  wood: '#6b4423', woodDark: '#4a2d15', woodLight: '#8a5a30',
  brass: '#c9973f', brassLight: '#eec25e', brassDark: '#8a6420',
  gold: '#f2c94c', goldLight: '#ffe29a',
  iron: '#3d4750', ironDark: '#262d34', steel: '#7d8b96',
  teal: '#1f6f6b', tealLight: '#35a29a',
  burgundy: '#6e2434', burgundyLight: '#93334a',
  paper: '#e8dcc0', paperDark: '#cbbd97',
  ink: '#1c2733', cream: '#f4ead2',
  moon: '#dfeaf2', night: '#0a1626',
  fire: '#ff9a3c', fireHot: '#ffd23c', ember: '#e2542a',
  green: '#57d977', red: '#e2544a', amber: '#ffb03a',
};

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function grad(ctx, x, y, w, h, stops, vertical = true) {
  const g = vertical ? ctx.createLinearGradient(x, y, x, y + h)
                     : ctx.createLinearGradient(x, y, x + w, y);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function shadow(ctx, x, y, w, h, alpha = 0.35) {
  ctx.save();
  ctx.fillStyle = `rgba(0,0,0,${alpha})`;
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function glowDot(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

export function rivets(ctx, x, y, w, h, n, color = PAL.brassDark) {
  ctx.fillStyle = color;
  const pts = [];
  for (let i = 0; i < n; i++) pts.push([x + (w * i) / (n - 1), y]);
  for (let i = 0; i < n; i++) pts.push([x + (w * i) / (n - 1), y + h]);
  for (const [px, py] of pts) { ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill(); }
}

export function drawWall(ctx, W, top, floorY) {
  ctx.fillStyle = grad(ctx, 0, top, W, floorY - top, [[0, PAL.wallTop], [1, PAL.wallBot]]);
  ctx.fillRect(0, top, W, floorY - top);
  // wainscot panels
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
  for (let x = 30; x < W - 60; x += 150) ctx.strokeRect(x, top + 18, 128, floorY - top - 90);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, floorY - 14, W, 14);
  ctx.fillStyle = PAL.brassDark;
  ctx.fillRect(0, floorY - 16, W, 2);
  // faint brick courses near the ceiling
  ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = 1;
  for (let y = top + 10; y < top + 52; y += 12) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
}

export function drawFloor(ctx, W, floorY, H) {
  ctx.fillStyle = grad(ctx, 0, floorY, W, H - floorY, [[0, PAL.floorTop], [1, PAL.floorBot]]);
  ctx.fillRect(0, floorY, W, H - floorY);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) {
    const y = floorY + 8 + i * ((H - floorY) / 8);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  for (let x = -100; x < W + 100; x += 130) {
    ctx.beginPath(); ctx.moveTo(x, floorY); ctx.lineTo(x - 46, H); ctx.stroke();
  }
}

export function drawRug(ctx, cx, cy) {
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cx, cy, 240, 34, 0, 0, Math.PI * 2);
  ctx.fillStyle = PAL.burgundy; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = PAL.brassDark; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, 205, 25, 0, 0, Math.PI * 2);
  ctx.strokeStyle = PAL.burgundyLight; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(238,194,94,0.5)';
  for (let i = -4; i <= 4; i++) {
    ctx.save(); ctx.translate(cx + i * 48, cy); ctx.rotate(Math.PI / 4);
    ctx.fillRect(-4, -4, 8, 8); ctx.restore();
  }
  ctx.restore();
}

export function drawBookshelf(ctx, x, y, w, h, pulled, nicheOpen) {
  shadow(ctx, x + w / 2, y + h + 6, w + 16, 14);
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, PAL.wood], [1, PAL.woodDark]]);
  rr(ctx, x, y, w, h, 4); ctx.fill();
  ctx.fillStyle = '#2c1a0c'; ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
  const shelfYs = [y + 66, y + 130, y + 194];
  const rows = [
    ['#7a3b2e', '#2e5a6e', '#77683a', '#4a3a6e', '#6e2e3b', '#2e6e4a'],
    ['#93334a', '#c97b2d', '#2e7d6e', '#33549e', '#8a8a3a', '#5a3a7a'], // ruby amber jade sapphire row
    ['#4a5a6e', '#6e4a2e', '#3a6e5a', '#7a2e2e', '#2e4a7a', '#77683a'],
  ];
  rows.forEach((row, r) => {
    const baseY = shelfYs[r];
    row.forEach((color, i) => {
      const bw = 15, bx = x + 14 + i * (bw + 2.5);
      const isPulled = r === 1 && pulled.includes(i);
      const lift = isPulled ? 9 : 0;
      ctx.fillStyle = color;
      rr(ctx, bx, baseY - 50 - lift, bw, 50, 2); ctx.fill();
      ctx.fillStyle = 'rgba(238,194,94,0.75)';
      ctx.fillRect(bx + 2, baseY - 42 - lift, bw - 4, 2);
      ctx.fillRect(bx + 2, baseY - 14 - lift, bw - 4, 2);
    });
    ctx.fillStyle = PAL.woodLight; ctx.fillRect(x + 8, baseY, w - 16, 6);
  });
  // jars on top shelf area
  ctx.fillStyle = 'rgba(160,210,220,0.5)';
  rr(ctx, x + w - 34, y + 22, 16, 34, 5); ctx.fill();
  rr(ctx, x + w - 52, y + 30, 13, 26, 5); ctx.fill();
  if (nicheOpen) {
    glowDot(ctx, x + w / 2, y + h - 26, 44, 'rgba(242,201,76,0.9)', 0.5);
    ctx.fillStyle = '#170e05'; rr(ctx, x + 26, y + h - 48, w - 52, 40, 3); ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2; rr(ctx, x + 26, y + h - 48, w - 52, 40, 3); ctx.stroke();
  }
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(x - 3, y - 6, w + 6, 8);
}

export function drawPortrait(ctx, x, y, w, h, tilted) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tilted ? -0.045 : 0);
  ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = grad(ctx, 0, 0, w, h, [[0, PAL.brassLight], [0.5, PAL.brass], [1, PAL.brassDark]]);
  rr(ctx, 0, 0, w, h, 4); ctx.fill();
  ctx.fillStyle = '#24343e'; ctx.fillRect(8, 8, w - 16, h - 16);
  // founder: coat, head, watch chain — painted simply, eyes toward the clock
  ctx.fillStyle = '#31454f'; ctx.beginPath(); ctx.ellipse(w / 2, h - 18, 30, 34, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#d9b48c'; ctx.beginPath(); ctx.arc(w / 2, 44, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.arc(w / 2, 58, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.fill(); // beard
  ctx.fillStyle = '#2c2c2c';
  ctx.beginPath(); ctx.arc(w / 2 - 6, 42, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(w / 2 + 7, 42, 2.2, 0, Math.PI * 2); ctx.fill(); // gaze right, to the clock
  ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w / 2 - 16, h - 44); ctx.quadraticCurveTo(w / 2, h - 26, w / 2 + 18, h - 46); ctx.stroke();
  // pocket watch reading 7:35 — the clue in plain sight
  const wx = w / 2 + 20, wy = h - 42;
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(wx, wy, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  const hourA = ((7 + 35 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = (35 / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.cos(hourA) * 4.5, wy + Math.sin(hourA) * 4.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.cos(minA) * 7, wy + Math.sin(minA) * 7); ctx.stroke();
  ctx.restore();
  if (tilted) {
    ctx.fillStyle = 'rgba(244,234,210,0.92)';
    ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('“I stopped at my hour”', x + w / 2, y + h + 14);
  }
}

export function drawClock(ctx, cx, cy, r, hour, minute, hasGear, solved, t) {
  shadow(ctx, cx, cy + r + 8, r * 1.6, 10, 0.25);
  ctx.fillStyle = grad(ctx, cx - r, cy - r, r * 2, r * 2, [[0, PAL.woodLight], [1, PAL.woodDark]]);
  ctx.beginPath(); ctx.arc(cx, cy, r + 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.font = `bold ${Math.round(r * 0.34)}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let n = 1; n <= 12; n++) {
    const a = (n / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(n), cx + Math.cos(a) * (r - 11), cy + Math.sin(a) * (r - 11));
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = minute / 60 * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = PAL.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * r * 0.5, cy + Math.sin(ha) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * r * 0.78, cy + Math.sin(ma) * r * 0.78); ctx.stroke();
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
  if (!hasGear) {
    ctx.fillStyle = 'rgba(226,84,74,0.9)'; ctx.font = 'bold 10px Georgia, serif';
    ctx.fillText('NO GEAR', cx, cy + r + 16);
  }
  if (solved) glowDot(ctx, cx, cy, r + 26, 'rgba(238,194,94,0.8)', 0.35 + 0.1 * Math.sin(t * 3));
}

export function drawDesk(ctx, x, y, w, h, drawerOpen, strongboxOpen, lampOn, t) {
  shadow(ctx, x + w / 2, y + h + 6, w + 20, 14);
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, PAL.wood], [1, PAL.woodDark]]);
  rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.fillStyle = PAL.woodLight; ctx.fillRect(x - 5, y - 7, w + 10, 10);
  // drawer front
  const dy = y + 16;
  ctx.fillStyle = drawerOpen ? '#2c1a0c' : PAL.woodDark;
  rr(ctx, x + 14, dy, 96, 44, 3); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 1.5; rr(ctx, x + 14, dy, 96, 44, 3); ctx.stroke();
  if (drawerOpen) {
    ctx.fillStyle = PAL.paper; ctx.fillRect(x + 22, dy + 8, 80, 26);
    ctx.fillStyle = 'rgba(28,39,51,0.6)';
    for (let i = 0; i < 3; i++) ctx.fillRect(x + 28, dy + 13 + i * 7, 62 - i * 12, 2.5);
  } else {
    ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(x + 62, dy + 22, 5, 0, Math.PI * 2); ctx.fill();
  }
  // cupboard door right
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.strokeRect(x + 126, y + 14, w - 140, h - 28);
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(x + 134, y + h / 2, 4, 0, Math.PI * 2); ctx.fill();
  // ledger + papers on top
  ctx.fillStyle = PAL.burgundy; rr(ctx, x + 18, y - 16, 52, 10, 2); ctx.fill();
  ctx.fillStyle = PAL.paper; ctx.save(); ctx.translate(x + 96, y - 12); ctx.rotate(-0.08);
  ctx.fillRect(0, 0, 40, 8); ctx.restore();
  // strongbox
  const sx = x + w - 64, sy = y - 38;
  ctx.fillStyle = grad(ctx, sx, sy, 52, 32, [[0, PAL.iron], [1, PAL.ironDark]]);
  rr(ctx, sx, sy, 52, 32, 3); ctx.fill();
  ctx.strokeStyle = PAL.steel; ctx.lineWidth = 1.5; rr(ctx, sx, sy, 52, 32, 3); ctx.stroke();
  ctx.fillStyle = PAL.brass; ctx.fillRect(sx + 21, sy + 12, 10, 9);
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(sx + 26, sy + 16, 2.4, 0, Math.PI * 2); ctx.fill();
  if (strongboxOpen) { ctx.fillStyle = '#10161c'; ctx.fillRect(sx + 4, sy + 3, 44, 8); }
  // oil lamp
  const lx = x + 128, ly = y - 8;
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(lx - 8, ly - 4, 16, 5);
  ctx.fillStyle = 'rgba(200,225,235,0.35)';
  ctx.beginPath(); ctx.moveTo(lx - 6, ly - 4); ctx.lineTo(lx - 3, ly - 26); ctx.lineTo(lx + 3, ly - 26); ctx.lineTo(lx + 6, ly - 4); ctx.closePath(); ctx.fill();
  if (lampOn) {
    const flick = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 5.3);
    glowDot(ctx, lx, ly - 16, 74 * flick, 'rgba(255,190,90,0.85)', 0.5);
    ctx.fillStyle = PAL.fireHot;
    ctx.beginPath(); ctx.ellipse(lx, ly - 15, 3.4, 7 * flick, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.fire;
    ctx.beginPath(); ctx.ellipse(lx, ly - 12, 5, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawFurnace(ctx, x, y, w, h, lit, waxState, t) {
  shadow(ctx, x + w / 2, y + h + 6, w + 24, 15);
  // chimney pipe
  ctx.fillStyle = PAL.ironDark; ctx.fillRect(x + w / 2 - 13, y - 118, 26, 122);
  ctx.fillStyle = PAL.iron; ctx.fillRect(x + w / 2 - 17, y - 118, 34, 9);
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x + w / 2 - 9, y - 118, 5, 122);
  // body
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#4c3a30'], [0.5, '#3a2a22'], [1, '#261a14']]);
  rr(ctx, x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2; rr(ctx, x, y, w, h, 8); ctx.stroke();
  rivets(ctx, x + 10, y + 10, w - 20, h - 20, 5, '#1c130e');
  // crown + wax block
  ctx.fillStyle = PAL.iron; rr(ctx, x + 8, y - 10, w - 16, 12, 3); ctx.fill();
  if (waxState !== 'gone') {
    const melt = waxState === 'melting' ? 0.55 : 1;
    const wx = x + w / 2 - 24, wy = y - 10 - 26 * melt;
    ctx.fillStyle = grad(ctx, wx, wy, 48, 26 * melt, [[0, '#e8d9a8'], [1, '#c9ae6e']]);
    rr(ctx, wx, wy, 48, 26 * melt, 5); ctx.fill();
    ctx.fillStyle = 'rgba(160,60,50,0.85)';
    ctx.beginPath(); ctx.arc(wx + 24, wy + 12 * melt, 6, 0, Math.PI * 2); ctx.fill(); // wax seal
    if (waxState === 'melting') {
      ctx.fillStyle = 'rgba(232,217,168,0.8)';
      ctx.beginPath(); ctx.ellipse(wx + 24, y - 8, 34, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // fire door
  const fx = x + 18, fy = y + 34, fw = w - 36, fh = h - 66;
  ctx.fillStyle = '#140d09'; rr(ctx, fx, fy, fw, fh, 6); ctx.fill();
  if (lit) {
    const flick = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 7.1);
    glowDot(ctx, fx + fw / 2, fy + fh / 2, 96 * flick, 'rgba(255,140,50,0.9)', 0.55);
    for (let i = 0; i < 5; i++) {
      const bx = fx + 12 + i * ((fw - 24) / 4);
      const fhgt = (fh - 16) * (0.55 + 0.3 * Math.sin(t * 9 + i * 1.7));
      ctx.fillStyle = i % 2 ? PAL.fire : PAL.ember;
      ctx.beginPath();
      ctx.moveTo(bx - 9, fy + fh - 6);
      ctx.quadraticCurveTo(bx, fy + fh - 6 - fhgt, bx + 9, fy + fh - 6);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = PAL.fireHot;
    ctx.beginPath(); ctx.ellipse(fx + fw / 2, fy + fh - 14, fw * 0.3, 9, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#241a14';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(fx + 16 + i * 18, fy + fh - 12, 11, 6, 0.3, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.strokeStyle = PAL.iron; ctx.lineWidth = 3; rr(ctx, fx, fy, fw, fh, 6); ctx.stroke();
  // gauge
  const gx = x + w - 24, gy = y + 20;
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(gx, gy, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 2; ctx.stroke();
  const needle = lit ? -0.4 + 0.08 * Math.sin(t * 6) : 2.4;
  ctx.strokeStyle = PAL.red; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(needle) * 8, gy + Math.sin(needle) * 8); ctx.stroke();
  ctx.fillStyle = PAL.paperDark; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('MERIDIAN No.4', x + w / 2, y + h - 10);
}

export function drawWindow(ctx, x, y, w, h, t) {
  // arched night window with bars and a moon — moonlight shaft into the room
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.closePath();
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#10263e'], [1, PAL.night]]);
  ctx.fill(); ctx.clip();
  // stars
  ctx.fillStyle = 'rgba(230,240,250,0.9)';
  const stars = [[18, 30], [44, 16], [72, 38], [30, 66], [88, 70], [58, 92], [14, 104], [96, 110], [40, 128]];
  for (const [sx, sy] of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * 2 + sx);
    ctx.globalAlpha = 0.35 + 0.6 * tw;
    ctx.fillRect(x + sx, y + sy, 2, 2);
  }
  ctx.globalAlpha = 1;
  // moon
  glowDot(ctx, x + w - 30, y + 42, 44, 'rgba(200,225,245,0.8)', 0.7);
  ctx.fillStyle = PAL.moon; ctx.beginPath(); ctx.arc(x + w - 30, y + 42, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(160,180,200,0.5)';
  ctx.beginPath(); ctx.arc(x + w - 35, y + 38, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + w - 25, y + 48, 2.6, 0, Math.PI * 2); ctx.fill();
  // distant rooftops
  ctx.fillStyle = '#060d18';
  ctx.fillRect(x, y + h - 26, w, 26);
  ctx.beginPath(); ctx.moveTo(x + 6, y + h - 26); ctx.lineTo(x + 30, y + h - 44); ctx.lineTo(x + 54, y + h - 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,200,110,0.85)';
  ctx.fillRect(x + 22, y + h - 20, 5, 6); ctx.fillRect(x + 74, y + h - 16, 5, 6);
  ctx.restore();
  // frame + bars
  ctx.strokeStyle = PAL.woodDark; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.stroke();
  ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = 4;
  for (let i = 1; i < 4; i++) {
    const bx = x + (w * i) / 4;
    ctx.beginPath(); ctx.moveTo(bx, y + 12); ctx.lineTo(bx, y + h); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x, y + h * 0.55); ctx.lineTo(x + w, y + h * 0.55); ctx.stroke();
  ctx.fillStyle = PAL.wood; ctx.fillRect(x - 8, y + h, w + 16, 9);
  // moonlight shaft
  ctx.save(); ctx.globalAlpha = 0.07; ctx.fillStyle = '#bcd8ee';
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h); ctx.lineTo(x + w - 6, y + h);
  ctx.lineTo(x + w + 120, y + h + 150); ctx.lineTo(x - 40, y + h + 150);
  ctx.closePath(); ctx.fill(); ctx.restore();
}

export function drawCabinet(ctx, x, y, w, h, open) {
  shadow(ctx, x + w / 2, y + h + 8, w, 10, 0.25);
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, PAL.wood], [1, PAL.woodDark]]);
  rr(ctx, x, y, w, h, 4); ctx.fill();
  if (open) {
    ctx.fillStyle = '#20130a'; ctx.fillRect(x + 7, y + 7, w - 14, h - 14);
    ctx.fillStyle = PAL.woodLight; ctx.fillRect(x + 7, y + h / 2, w - 14, 5);
    // bottles and jars inside
    const cols = ['#2e7d6e', '#93334a', '#33549e', '#c97b2d'];
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      rr(ctx, x + 14 + i * 20, y + h / 2 - 30, 13, 30, 3); ctx.fill();
      ctx.fillRect(x + 17 + i * 20, y + h / 2 - 37, 7, 8);
    });
    ctx.fillStyle = PAL.paper; ctx.save(); ctx.translate(x + 16, y + h - 34); ctx.rotate(-0.05);
    ctx.fillRect(0, 0, 44, 24); ctx.restore();
    // open door swung toward the viewer, foreshortened
    ctx.fillStyle = grad(ctx, x - 30, y, 30, h, [[0, PAL.wood], [1, PAL.woodDark]], false);
    ctx.beginPath();
    ctx.moveTo(x, y + 4); ctx.lineTo(x - 30, y + 16);
    ctx.lineTo(x - 30, y + h - 12); ctx.lineTo(x, y + h - 4);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(x - 24, y + h / 2, 3.6, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2;
    ctx.strokeRect(x + 8, y + 8, w / 2 - 12, h - 16);
    ctx.strokeRect(x + w / 2 + 4, y + 8, w / 2 - 12, h - 16);
    ctx.fillStyle = PAL.brass;
    ctx.beginPath(); ctx.arc(x + w / 2 - 8, y + h / 2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + w / 2 + 8, y + h / 2, 4, 0, Math.PI * 2); ctx.fill();
    // tiny cabinet stamp plate, echoing the brass key
    ctx.fillStyle = PAL.brassDark; rr(ctx, x + w / 2 - 13, y + 14, 26, 12, 2); ctx.fill();
    ctx.fillStyle = PAL.cream; ctx.font = 'bold 8px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('CABINET', x + w / 2, y + 23);
  }
}

export function drawScaleTable(ctx, x, y, w, h, tilt, goldPlaced, weightsSum, solved) {
  shadow(ctx, x + w / 2, y + h + 6, w + 16, 13);
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, PAL.wood], [1, PAL.woodDark]]);
  rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.fillStyle = PAL.woodLight; ctx.fillRect(x - 4, y - 6, w + 8, 9);
  // drawer under the scale
  ctx.fillStyle = solved ? '#20130a' : PAL.woodDark;
  rr(ctx, x + w / 2 - 44, y + 14, 88, 34, 3); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 1.5; rr(ctx, x + w / 2 - 44, y + 14, 88, 34, 3); ctx.stroke();
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(x + w / 2, y + 31, 4.5, 0, Math.PI * 2); ctx.fill();
  if (solved) glowDot(ctx, x + w / 2, y + 31, 40, 'rgba(242,201,76,0.8)', 0.45);
  // balance scale: pillar, beam tilted by (weights - 79)
  const cx = x + w / 2, baseY = y - 6, topY = y - 104;
  ctx.fillStyle = PAL.brassDark;
  ctx.beginPath(); ctx.ellipse(cx, baseY - 2, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 3, topY, 6, baseY - topY);
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, topY, 6, 0, Math.PI * 2); ctx.fill();
  const beamHalf = 74;
  const lx = cx - Math.cos(tilt) * beamHalf, ly = topY - Math.sin(tilt) * beamHalf;
  const rx = cx + Math.cos(tilt) * beamHalf, ry = topY + Math.sin(tilt) * beamHalf;
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
  for (const [px, py, isGold] of [[lx, ly, true], [rx, ry, false]]) {
    ctx.strokeStyle = 'rgba(238,194,94,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px, py); ctx.lineTo(px - 24, py + 34);
    ctx.moveTo(px, py); ctx.lineTo(px + 24, py + 34);
    ctx.moveTo(px, py); ctx.lineTo(px, py + 36);
    ctx.stroke();
    ctx.fillStyle = grad(ctx, px - 28, py + 32, 56, 12, [[0, PAL.brassLight], [1, PAL.brassDark]]);
    ctx.beginPath(); ctx.ellipse(px, py + 38, 28, 7, 0, 0, Math.PI); ctx.fill();
    if (isGold && goldPlaced) drawGoldBar(ctx, px - 20, py + 14, 40, 17);
    if (!isGold && weightsSum > 0) {
      ctx.fillStyle = PAL.iron;
      rr(ctx, px - 16, py + 16, 32, 18, 3); ctx.fill();
      ctx.fillStyle = PAL.cream; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(String(weightsSum), px, py + 29);
    }
  }
  // pointer needle
  ctx.strokeStyle = solved ? PAL.green : PAL.red; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(cx, topY + 4);
  ctx.lineTo(cx + Math.sin(tilt) * 34, topY + 38); ctx.stroke();
  ctx.fillStyle = PAL.paperDark; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('BALANCE · WEIGH TRUE', cx, y + h - 8);
}

export function drawGoldBar(ctx, x, y, w, h) {
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, PAL.goldLight], [0.55, PAL.gold], [1, '#c99327']]);
  ctx.beginPath();
  ctx.moveTo(x + 5, y + h); ctx.lineTo(x + 10, y); ctx.lineTo(x + w - 10, y); ctx.lineTo(x + w - 5, y + h);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,80,10,0.7)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = 'rgba(90,60,5,0.9)'; ctx.font = `bold ${Math.round(h * 0.62)}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('79', x + w / 2, y + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
}

export function drawValvePipe(ctx, x, top, floorY, oiled, turned, t) {
  // vertical steam pipe with a wheel valve and pressure gauge
  ctx.fillStyle = grad(ctx, x, top, 30, floorY - top, [[0, '#5a6a72'], [0.5, PAL.iron], [1, PAL.ironDark]], false);
  ctx.fillRect(x, top, 30, floorY - top);
  ctx.fillStyle = PAL.ironDark;
  for (let y = top + 40; y < floorY - 20; y += 74) ctx.fillRect(x - 3, y, 36, 10);
  const wx = x + 15, wy = top + 150;
  const spin = turned ? Math.sin(Math.min(1, t) * Math.PI) * 2.4 : 0;
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(spin + (turned ? 2.4 : 0));
  ctx.strokeStyle = oiled ? '#b23a30' : '#7a4a38'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 27, Math.sin(a) * 27); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(wx, wy, 7, 0, Math.PI * 2); ctx.fill();
  if (!oiled) {
    ctx.fillStyle = 'rgba(160,100,60,0.85)';
    for (const [ox, oy] of [[-20, -14], [16, 18], [22, -10], [-14, 20]]) {
      ctx.beginPath(); ctx.arc(wx + ox, wy + oy, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('STEAM', wx, wy + 46);
}

export function drawGrate(ctx, x, y, w, drained, crankVisible, t) {
  ctx.fillStyle = '#14100c';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 15, 0, 0, Math.PI * 2); ctx.fill();
  if (!drained) {
    ctx.fillStyle = 'rgba(53,162,154,0.55)';
    ctx.beginPath(); ctx.ellipse(x + w / 2, y - 1, w / 2 - 6, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(200,240,240,0.5)'; ctx.lineWidth = 1.5;
    const rip = 6 + 4 * Math.sin(t * 2.4);
    ctx.beginPath(); ctx.ellipse(x + w / 2, y - 1, rip, rip * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = PAL.iron; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const gx = x + 10 + i * ((w - 20) / 4);
    ctx.beginPath(); ctx.moveTo(gx, y - 11); ctx.lineTo(gx, y + 11); ctx.stroke();
  }
  ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 15, 0, 0, Math.PI * 2); ctx.stroke();
  if (crankVisible) glowDot(ctx, x + w / 2, y - 4, 34, 'rgba(238,194,94,0.9)', 0.55);
}

export function drawCage(ctx, x, y, w, h, down, hasKey, t) {
  const sway = down ? 0 : Math.sin(t * 0.9) * 3;
  ctx.save(); ctx.translate(sway, 0);
  // chain to ceiling
  ctx.strokeStyle = PAL.steel; ctx.lineWidth = 2.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(x + w / 2, 46); ctx.lineTo(x + w / 2, y); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(20,26,32,0.55)'; rr(ctx, x, y, w, h, 6); ctx.fill();
  ctx.strokeStyle = PAL.iron; ctx.lineWidth = 3; rr(ctx, x, y, w, h, 6); ctx.stroke();
  ctx.lineWidth = 2.4;
  for (let i = 1; i < 6; i++) {
    const bx = x + (w * i) / 6;
    ctx.beginPath(); ctx.moveTo(bx, y + 3); ctx.lineTo(bx, y + h - 3); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x + 3, y + h / 2); ctx.lineTo(x + w - 3, y + h / 2); ctx.stroke();
  ctx.fillStyle = PAL.ironDark; ctx.fillRect(x - 3, y + h - 4, w + 6, 8);
  if (hasKey) {
    glowDot(ctx, x + w / 2, y + h - 22, 30, 'rgba(220,235,245,0.9)', 0.5);
    drawKeyIcon(ctx, x + w / 2, y + h - 22, 15, '#dfe9f0');
  }
  ctx.restore();
}

export function drawWinch(ctx, x, y, crankFitted) {
  ctx.fillStyle = grad(ctx, x, y, 46, 64, [[0, PAL.iron], [1, PAL.ironDark]]);
  rr(ctx, x, y, 46, 64, 4); ctx.fill();
  ctx.strokeStyle = PAL.steel; ctx.lineWidth = 1.5; rr(ctx, x, y, 46, 64, 4); ctx.stroke();
  ctx.strokeStyle = PAL.steel; ctx.lineWidth = 2.5; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(x + 8, y + 8); ctx.lineTo(x - 34, y - 66); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = PAL.brassDark; ctx.beginPath(); ctx.arc(x + 23, y + 26, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#141a20'; ctx.fillRect(x + 18, y + 21, 10, 10);
  if (crankFitted) {
    ctx.strokeStyle = PAL.steel; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + 23, y + 26); ctx.lineTo(x + 44, y + 40); ctx.lineTo(x + 44, y + 54); ctx.stroke();
    ctx.fillStyle = PAL.woodLight; rr(ctx, x + 38, y + 50, 12, 9, 3); ctx.fill();
  }
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 8px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('WINCH', x + 23, y + 58);
}

export function drawFuseBox(ctx, x, y, w, h, powerOn) {
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#37424c'], [1, PAL.ironDark]]);
  rr(ctx, x, y, w, h, 4); ctx.fill();
  ctx.strokeStyle = PAL.steel; ctx.lineWidth = 1.5; rr(ctx, x, y, w, h, 4); ctx.stroke();
  ctx.fillStyle = PAL.amber;
  ctx.beginPath();
  ctx.moveTo(x + w / 2 + 3, y + 10); ctx.lineTo(x + w / 2 - 6, y + 26); ctx.lineTo(x + w / 2 - 1, y + 26);
  ctx.lineTo(x + w / 2 - 4, y + 40); ctx.lineTo(x + w / 2 + 7, y + 22); ctx.lineTo(x + w / 2 + 2, y + 22);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = powerOn ? PAL.green : PAL.red;
  ctx.beginPath(); ctx.arc(x + w / 2, y + h - 13, 5, 0, Math.PI * 2); ctx.fill();
  if (powerOn) glowDot(ctx, x + w / 2, y + h - 13, 22, 'rgba(87,217,119,0.9)', 0.6);
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 8px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('FUSE', x + w / 2, y + h + 12);
}

export function drawKeyIcon(ctx, cx, cy, size, color) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.6);
  ctx.strokeStyle = color; ctx.lineWidth = size * 0.24; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-size * 0.55, 0, size * 0.42, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-size * 0.18, 0); ctx.lineTo(size * 0.95, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(size * 0.62, 0); ctx.lineTo(size * 0.62, size * 0.42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(size * 0.95, 0); ctx.lineTo(size * 0.95, size * 0.55); ctx.stroke();
  ctx.restore();
}

export function drawScarab(ctx, cx, cy, size, t, found) {
  if (found) return;
  const pulse = 0.75 + 0.25 * Math.sin(t * 3 + cx);
  glowDot(ctx, cx, cy, size * 2.4, 'rgba(242,201,76,0.9)', 0.4 * pulse);
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = PAL.gold;
  ctx.beginPath(); ctx.ellipse(0, 1, size * 0.62, size * 0.8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.goldLight;
  ctx.beginPath(); ctx.ellipse(-size * 0.3, 0, size * 0.3, size * 0.62, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(size * 0.3, 0, size * 0.3, size * 0.62, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6420';
  ctx.beginPath(); ctx.arc(0, -size * 0.78, size * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 1.6;
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(s * size * 0.5, -size * 0.3 + i * size * 0.4);
    ctx.lineTo(s * size * 1.05, -size * 0.55 + i * size * 0.5); ctx.stroke();
  }
  ctx.restore();
}

export const DIAL_SYMBOLS = ['☀', '☾', '★', '☄', '♆', '♇', '♃', '♄'];
export const DIAL_NAMES = ['Sun', 'Moon', 'Star', 'Comet', 'Neptune', 'Pluto', 'Jupiter', 'Saturn'];

export function drawVaultDoor(ctx, x, y, w, h, locks, dialAngle, dialHandleFitted, openAmount, powerOn, t) {
  // stone arch frame
  ctx.fillStyle = grad(ctx, x - 16, y - 18, w + 32, h + 18, [[0, '#2c3e46'], [1, '#1a2a31']]);
  rr(ctx, x - 16, y - 18, w + 32, h + 24, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(238,194,94,0.35)'; ctx.lineWidth = 2;
  rr(ctx, x - 16, y - 18, w + 32, h + 24, 14); ctx.stroke();
  // golden light spilling out as the door opens
  if (openAmount > 0) {
    const og = ctx.createRadialGradient(x + w * 0.62, y + h * 0.42, 20, x + w / 2, y + h / 2, w * 0.85);
    og.addColorStop(0, 'rgba(255,240,200,0.98)');
    og.addColorStop(0.55, 'rgba(255,205,110,0.92)');
    og.addColorStop(1, 'rgba(220,140,60,0.85)');
    ctx.fillStyle = og; rr(ctx, x, y, w, h, 10); ctx.fill();
    // dawn skyline beyond the door: rooftops and a rising sun
    ctx.save();
    ctx.beginPath(); rr(ctx, x, y, w, h, 10); ctx.clip();
    ctx.globalAlpha = openAmount;
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath(); ctx.arc(x + w * 0.62, y + h * 0.46, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(120,70,40,0.85)';
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + h * 0.78); ctx.lineTo(x + 60, y + h * 0.66); ctx.lineTo(x + 120, y + h * 0.78);
    ctx.lineTo(x + 190, y + h * 0.7); ctx.lineTo(x + w, y + h * 0.8); ctx.lineTo(x + w, y + h);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    glowDot(ctx, x + w / 2, y + h / 2, 270, 'rgba(255,200,100,0.9)', 0.6 * openAmount);
  }
  const slide = openAmount * (w * 0.86);
  ctx.save();
  ctx.beginPath(); rr(ctx, x, y, w, h, 10); ctx.clip();
  ctx.translate(-slide, 0);
  // door slab: riveted steel with brass bands
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#2e4a4a'], [0.5, '#22403f'], [1, '#162c2c']], false);
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + (w * i) / 4, y); ctx.lineTo(x + (w * i) / 4, y + h); ctx.stroke(); }
  ctx.fillStyle = PAL.brassDark;
  ctx.fillRect(x, y + 26, w, 12); ctx.fillRect(x, y + h - 38, w, 12);
  rivets(ctx, x + 14, y + 32, w - 28, 0, 8, PAL.brassLight);
  rivets(ctx, x + 14, y + h - 32, w - 28, 0, 8, PAL.brassLight);
  // engraved sun emblem at top, kept left of the keypad panel
  const ex = x + w / 2 - 34, ey = y + 56;
  ctx.strokeStyle = 'rgba(238,194,94,0.8)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(ex, ey, 15, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t * 0.05;
    ctx.beginPath();
    ctx.moveTo(ex + Math.cos(a) * 19, ey + Math.sin(a) * 19);
    ctx.lineTo(ex + Math.cos(a) * 26, ey + Math.sin(a) * 26);
    ctx.stroke();
  }
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('MERIDIAN ASSAY HOUSE', ex, y + 98);
  ctx.font = '10px Georgia, serif'; ctx.fillStyle = 'rgba(244,234,210,0.75)';
  ctx.fillText('· EST. 1911 ·', ex, y + 113);

  // dial wheel, centre of the door, clear of the chain padlock
  const dcx = x + w / 2 - 30, dcy = y + h / 2 + 36, dr = 47;
  ctx.fillStyle = grad(ctx, dcx - dr, dcy - dr, dr * 2, dr * 2, [[0, '#3d5a58'], [1, '#1d3331']]);
  ctx.beginPath(); ctx.arc(dcx, dcy, dr + 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.translate(dcx, dcy); ctx.rotate(dialAngle);
  ctx.fillStyle = '#16282a'; ctx.beginPath(); ctx.arc(0, 0, dr, 0, Math.PI * 2); ctx.fill();
  ctx.font = '19px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  DIAL_SYMBOLS.forEach((sym, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    ctx.fillStyle = PAL.brassLight;
    ctx.fillText(sym, Math.cos(a) * (dr - 15), Math.sin(a) * (dr - 15));
  });
  ctx.restore(); ctx.textBaseline = 'alphabetic';
  // pointer at top of dial
  ctx.fillStyle = locks.dial ? PAL.green : PAL.amber;
  ctx.beginPath();
  ctx.moveTo(dcx - 8, dcy - dr - 16); ctx.lineTo(dcx + 8, dcy - dr - 16); ctx.lineTo(dcx, dcy - dr - 4);
  ctx.closePath(); ctx.fill();
  // hub + handle
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(dcx, dcy, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 2; ctx.stroke();
  if (dialHandleFitted) {
    ctx.strokeStyle = PAL.woodLight; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(dcx, dcy); ctx.lineTo(dcx + 34, dcy + 26); ctx.stroke();
    ctx.fillStyle = PAL.wood; ctx.beginPath(); ctx.arc(dcx + 38, dcy + 29, 8, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#141a20'; ctx.fillRect(dcx - 5, dcy - 5, 10, 10);
  }
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 10px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(locks.dial ? 'DIAL ✓' : 'DIAL LOCK', dcx, dcy + dr + 24);

  // keypad panel on the door's right
  const kx = x + w - 84, ky = y + h / 2 - 66;
  ctx.fillStyle = grad(ctx, kx, ky, 66, 118, [[0, '#2a343c'], [1, '#161e24']]);
  rr(ctx, kx, ky, 66, 118, 6); ctx.fill();
  ctx.strokeStyle = powerOn ? PAL.tealLight : PAL.iron; ctx.lineWidth = 2; rr(ctx, kx, ky, 66, 118, 6); ctx.stroke();
  ctx.fillStyle = powerOn ? '#0d2b26' : '#0a0f13';
  rr(ctx, kx + 8, ky + 8, 50, 22, 3); ctx.fill();
  ctx.fillStyle = powerOn ? '#7df0c8' : 'rgba(125,240,200,0.25)';
  ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center';
  ctx.fillText(powerOn ? (locks.keypad ? 'OPEN' : '····') : '----', kx + 33, ky + 24);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const bx = kx + 9 + c * 17, by = ky + 38 + r * 17;
    ctx.fillStyle = powerOn ? '#3d4a54' : '#232c33';
    rr(ctx, bx, by, 14, 13, 2); ctx.fill();
    ctx.fillStyle = powerOn ? PAL.cream : 'rgba(244,234,210,0.4)';
    ctx.font = 'bold 9px monospace';
    ctx.fillText(String(r * 3 + c + 1 > 9 ? (r === 3 && c === 1 ? '0' : '·') : r * 3 + c + 1), bx + 7, by + 10);
  }
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 10px Georgia, serif';
  ctx.fillText(locks.keypad ? 'KEYPAD ✓' : 'KEYPAD', kx + 33, ky + 132);

  // chain + padlock across the left of the door
  if (!locks.chain) {
    ctx.strokeStyle = '#9aa7b1'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.setLineDash([9, 5]);
    ctx.beginPath(); ctx.moveTo(x - 6, y + h * 0.34); ctx.quadraticCurveTo(x + 44, y + h * 0.34 + 30, x + 94, y + h * 0.34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 6, y + h * 0.72); ctx.quadraticCurveTo(x + 44, y + h * 0.72 + 30, x + 94, y + h * 0.72); ctx.stroke();
    ctx.setLineDash([]);
    const px = x + 42, py = y + h * 0.53;
    ctx.strokeStyle = '#c8d2da'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(px, py - 14, 14, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = grad(ctx, px - 20, py - 14, 40, 42, [[0, PAL.brassLight], [1, PAL.brassDark]]);
    rr(ctx, px - 20, py - 14, 40, 42, 5); ctx.fill();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(px, py + 4, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(px - 2.4, py + 4, 4.8, 11);
    ctx.fillStyle = PAL.cream; ctx.font = 'bold 10px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('CHAIN', px, py + 44);
  } else {
    ctx.fillStyle = PAL.green; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('CHAIN ✓', x + 42, y + h * 0.53 + 30);
  }
  ctx.restore();

  // three lock lamps above the door
  const lampData = [['CHAIN', locks.chain], ['KEYPAD', locks.keypad], ['DIAL', locks.dial]];
  lampData.forEach(([label, open], i) => {
    const lx = x + w / 2 + (i - 1) * 92, ly = y - 34;
    ctx.fillStyle = 'rgba(10,18,22,0.85)'; rr(ctx, lx - 40, ly - 13, 80, 24, 12); ctx.fill();
    ctx.strokeStyle = open ? PAL.green : 'rgba(238,194,94,0.5)'; ctx.lineWidth = 1.6;
    rr(ctx, lx - 40, ly - 13, 80, 24, 12); ctx.stroke();
    ctx.fillStyle = open ? PAL.green : PAL.red;
    ctx.beginPath(); ctx.arc(lx - 26, ly - 1, 6, 0, Math.PI * 2); ctx.fill();
    if (open) glowDot(ctx, lx - 26, ly - 1, 18, 'rgba(87,217,119,0.9)', 0.7);
    ctx.fillStyle = PAL.cream; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(label, lx - 15, ly + 3);
  });
}

// ---- V2 furniture: bench tray, reagents, chart, tools, scuttle, gauge.

export function drawAssayTray(ctx, x, y, w, stamped, total) {
  // sample tray across the front of the assay bench, six ore chunks in a row
  ctx.fillStyle = grad(ctx, x, y, w, 26, [[0, '#3a2c1c'], [1, '#241a10']]);
  rr(ctx, x, y, w, 26, 4); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 1.4; rr(ctx, x, y, w, 26, 4); ctx.stroke();
  const cols = ['#f2c94c', '#c9b458', '#dfe6ec', '#c96f4a', '#ffe29a', '#a89a4e'];
  cols.forEach((c, i) => {
    const cx = x + 18 + i * ((w - 36) / 5);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(cx - 9, y + 19); ctx.lineTo(cx - 4, y + 7); ctx.lineTo(cx + 5, y + 5);
    ctx.lineTo(cx + 10, y + 14); ctx.lineTo(cx + 6, y + 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(cx - 2, y + 10, 2.2, 0, Math.PI * 2); ctx.fill();
    if (i < stamped) {
      ctx.fillStyle = PAL.green; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('✓', cx, y + 2);
    }
  });
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 9.5px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(`ASSAY BENCH · 6 SAMPLES · ${stamped}/${total} STAMPED`, x + w / 2, y + 38);
}

export function drawWallChart(ctx, x, y, w, h) {
  // narrow parchment banner between window and cabinet: KNOW YOUR METALS
  shadow(ctx, x + w / 2, y + h + 5, w, 8, 0.22);
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#e8dcc0'], [1, '#cbbd97']]);
  rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.strokeStyle = PAL.woodDark; ctx.lineWidth = 2.2; rr(ctx, x, y, w, h, 3); ctx.stroke();
  ctx.fillStyle = PAL.woodDark; ctx.fillRect(x - 2, y - 4, w + 4, 5);
  ctx.fillStyle = PAL.burgundy; ctx.font = 'bold 7.5px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('KNOW', x + w / 2, y + 13);
  ctx.fillText('YOUR', x + w / 2, y + 22);
  ctx.fillText('METALS', x + w / 2, y + 31);
  const rows = [['Au', '#c99327'], ['FeS₂', '#8a7a3a'], ['Ag', '#7d8b96'], ['Cu', '#b25a38']];
  rows.forEach(([sym, c], i) => {
    const ry = y + 46 + i * 21;
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + w / 2, ry, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,5,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = PAL.ink; ctx.font = 'bold 8.5px Georgia, serif';
    ctx.fillText(sym, x + w / 2, ry + 17);
  });
}

export function drawReagentShelf(ctx, x, y, readSet) {
  // three reagent bottles on a shelf: acid, flux, borax
  ctx.fillStyle = PAL.woodLight; ctx.fillRect(x - 4, y + 30, 64, 5);
  ctx.fillStyle = PAL.woodDark; ctx.fillRect(x - 4, y + 35, 64, 3);
  const bottles = [
    ['acid', '#7dd87d', 'ACID'], ['flux', '#e8a33d', 'FLUX'], ['borax', '#9ad0e8', 'BORAX'],
  ];
  bottles.forEach(([id, c, label], i) => {
    const bx = x + i * 20;
    ctx.fillStyle = 'rgba(190,220,228,0.35)'; rr(ctx, bx, y + 4, 16, 27, 3); ctx.fill();
    ctx.fillStyle = c; rr(ctx, bx + 2, y + 13, 12, 16, 2); ctx.fill();
    ctx.fillStyle = PAL.woodDark; ctx.fillRect(bx + 4, y, 8, 5);
    ctx.fillStyle = PAL.paper; ctx.fillRect(bx + 2, y + 17, 12, 8);
    ctx.fillStyle = PAL.ink; ctx.font = 'bold 4.6px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(label, bx + 8, y + 23);
    if (readSet && readSet.has(id)) {
      ctx.fillStyle = PAL.green; ctx.font = 'bold 10px Georgia, serif';
      ctx.fillText('✓', bx + 8, y - 3);
    }
  });
}

export function drawToolRack(ctx, x, y, w, h, taken) {
  shadow(ctx, x + w / 2, y + h + 5, w, 9, 0.22);
  ctx.fillStyle = grad(ctx, x, y, w, h, [[0, '#4a3620'], [1, '#2e2012']]);
  rr(ctx, x, y, w, h, 4); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 1.6; rr(ctx, x, y, w, h, 4); ctx.stroke();
  ctx.fillStyle = PAL.brassLight; ctx.font = 'bold 8.5px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('TOOLS', x + w / 2, y + 12);
  // painted outlines where tools hang; the tool itself if not yet taken
  const slots = ['hammer', 'chisel', 'tongs'];
  slots.forEach((id, i) => {
    const cx = x + 14 + i * ((w - 28) / 2);
    ctx.strokeStyle = 'rgba(244,234,210,0.28)'; ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]); rr(ctx, cx - 10, y + 17, 20, h - 24, 4); ctx.stroke();
    ctx.setLineDash([]);
    if (!taken.has(id)) drawItemIcon(ctx, id, cx, y + h / 2 + 4, 30);
  });
}

export function drawCoalScuttle(ctx, x, y, quartzTaken) {
  shadow(ctx, x + 18, y + 44, 44, 9);
  ctx.fillStyle = grad(ctx, x, y, 36, 42, [[0, PAL.iron], [1, PAL.ironDark]]);
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 10); ctx.lineTo(x + 34, y + 10);
  ctx.lineTo(x + 29, y + 42); ctx.lineTo(x + 7, y + 42); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.steel; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 18, y + 10, 15, Math.PI, 0); ctx.stroke();
  // coal lumps, one white quartz veined bright until cracked out
  const lumps = [[9, 8], [18, 4], [27, 8], [13, 12], [23, 12]];
  lumps.forEach(([ox, oy], i) => {
    ctx.fillStyle = (!quartzTaken && i === 1) ? '#eef2f0' : '#181c20';
    ctx.beginPath();
    ctx.moveTo(x + ox - 6, y + oy + 4); ctx.lineTo(x + ox - 2, y + oy - 4);
    ctx.lineTo(x + ox + 5, y + oy - 2); ctx.lineTo(x + ox + 6, y + oy + 5);
    ctx.closePath(); ctx.fill();
    if (!quartzTaken && i === 1) {
      ctx.strokeStyle = 'rgba(201,151,63,0.9)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x + ox - 3, y + oy + 3); ctx.lineTo(x + ox + 2, y + oy - 3); ctx.stroke();
    }
  });
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 8px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('COAL', x + 18, y + 34);
}

export function drawPipeGauge(ctx, cx, cy, drained) {
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(226,84,74,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, 10, -0.9, 0.5); ctx.stroke();
  const needle = drained ? 2.2 : -0.35;
  ctx.strokeStyle = PAL.red; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needle) * 9, cy + Math.sin(needle) * 9); ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(cx, cy, 2.4, 0, Math.PI * 2); ctx.fill();
}

export function drawDoorPlate(ctx, x, y) {
  ctx.fillStyle = grad(ctx, x, y, 44, 30, [[0, PAL.brass], [1, PAL.brassDark]]);
  rr(ctx, x, y, 44, 30, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,5,0.8)'; ctx.lineWidth = 1.2; rr(ctx, x, y, 44, 30, 3); ctx.stroke();
  ctx.fillStyle = '#3a2c08'; ctx.font = 'bold 8.5px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('3 LOCKS', x + 22, y + 13);
  ctx.font = '7px Georgia, serif';
  ctx.fillText('EST. 1911', x + 22, y + 24);
}

export function drawTeaCup(ctx, cx, cy) {
  ctx.fillStyle = PAL.paper;
  ctx.beginPath(); ctx.ellipse(cx, cy + 5, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - 8, cy - 5); ctx.lineTo(cx + 8, cy - 5);
  ctx.quadraticCurveTo(cx + 6, cy + 5, cx, cy + 5);
  ctx.quadraticCurveTo(cx - 6, cy + 5, cx - 8, cy - 5);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a3a1e';
  ctx.beginPath(); ctx.ellipse(cx, cy - 5, 8, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.paper; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx + 10, cy, 4, -1.2, 1.2); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,240,245,0.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(cx - 2, cy - 9);
  ctx.quadraticCurveTo(cx + 2, cy - 14, cx - 2, cy - 19); ctx.stroke();
}

export function drawItemIcon(ctx, id, cx, cy, size) {
  ctx.save(); ctx.translate(cx, cy);
  const s = size;
  switch (id) {
    case 'brassKey': drawKeyIcon(ctx, 0, 0, s * 0.62, PAL.brassLight); break;
    case 'silverKey': drawKeyIcon(ctx, 0, 0, s * 0.62, '#e6eef4'); break;
    case 'ironKey': drawKeyIcon(ctx, 0, 0, s * 0.7, '#9aa7b1'); break;
    case 'assayNote': case 'starChart': {
      ctx.fillStyle = PAL.paper; rr(ctx, -s * 0.34, -s * 0.44, s * 0.68, s * 0.88, 2); ctx.fill();
      ctx.strokeStyle = PAL.paperDark; ctx.strokeRect(-s * 0.34, -s * 0.44, s * 0.68, s * 0.88);
      if (id === 'starChart') {
        ctx.fillStyle = PAL.ink; ctx.font = `${s * 0.42}px Georgia, serif`; ctx.textAlign = 'center';
        ctx.fillText('☀☾', 0, -s * 0.02); ctx.fillText('★☄', 0, s * 0.4);
      } else {
        ctx.fillStyle = 'rgba(28,39,51,0.75)';
        for (let i = 0; i < 4; i++) ctx.fillRect(-s * 0.24, -s * 0.3 + i * s * 0.19, s * (0.48 - i * 0.07), 2.4);
        ctx.fillStyle = PAL.burgundyLight; ctx.font = `bold ${s * 0.34}px Georgia, serif`; ctx.textAlign = 'center';
        ctx.fillText('79', 0, s * 0.42);
      }
      break;
    }
    case 'oilCan': {
      ctx.fillStyle = grad(ctx, -s * 0.3, -s * 0.1, s * 0.6, s * 0.55, [[0, '#b23a30'], [1, '#7c261e']]);
      rr(ctx, -s * 0.3, -s * 0.08, s * 0.6, s * 0.52, 4); ctx.fill();
      ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -s * 0.08); ctx.lineTo(s * 0.34, -s * 0.46); ctx.stroke();
      ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(0, -s * 0.12, s * 0.11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = PAL.cream; ctx.font = `bold ${s * 0.26}px Georgia, serif`; ctx.textAlign = 'center';
      ctx.fillText('OIL', 0, s * 0.28);
      break;
    }
    case 'matches': {
      ctx.fillStyle = '#8a5a30'; rr(ctx, -s * 0.42, -s * 0.2, s * 0.84, s * 0.44, 3); ctx.fill();
      ctx.fillStyle = PAL.burgundy; ctx.fillRect(-s * 0.42, -s * 0.2, s * 0.84, s * 0.16);
      ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * s * 0.2, -s * 0.2); ctx.lineTo(i * s * 0.26, -s * 0.48); ctx.stroke();
        ctx.fillStyle = PAL.ember; ctx.beginPath(); ctx.arc(i * s * 0.26, -s * 0.5, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'crank': {
      ctx.strokeStyle = '#9aa7b1'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-s * 0.42, s * 0.3); ctx.lineTo(-s * 0.42, -s * 0.05);
      ctx.lineTo(s * 0.18, -s * 0.05); ctx.lineTo(s * 0.18, -s * 0.42);
      ctx.stroke();
      ctx.fillStyle = PAL.woodLight; rr(ctx, s * 0.1, -s * 0.52, s * 0.2, s * 0.24, 3); ctx.fill();
      ctx.fillStyle = PAL.ironDark; ctx.fillRect(-s * 0.52, s * 0.24, s * 0.2, s * 0.2);
      break;
    }
    case 'gear': {
      ctx.fillStyle = PAL.brass;
      for (let i = 0; i < 8; i++) {
        ctx.save(); ctx.rotate((i / 8) * Math.PI * 2);
        ctx.fillRect(-s * 0.09, -s * 0.52, s * 0.18, s * 0.2); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, s * 0.38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#20303a'; ctx.beginPath(); ctx.arc(0, 0, s * 0.16, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'fuse': {
      ctx.fillStyle = PAL.cream; rr(ctx, -s * 0.16, -s * 0.4, s * 0.32, s * 0.8, 4); ctx.fill();
      ctx.fillStyle = PAL.steel;
      ctx.fillRect(-s * 0.16, -s * 0.46, s * 0.32, s * 0.14);
      ctx.fillRect(-s * 0.16, s * 0.32, s * 0.32, s * 0.14);
      ctx.fillStyle = PAL.amber; ctx.font = `bold ${s * 0.4}px Georgia, serif`; ctx.textAlign = 'center';
      ctx.fillText('⚡', 0, s * 0.14);
      break;
    }
    case 'goldBar': drawGoldBar(ctx, -s * 0.46, -s * 0.24, s * 0.92, s * 0.48); break;
    case 'dialHandle': {
      ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.3); ctx.lineTo(s * 0.22, -s * 0.22); ctx.stroke();
      ctx.fillStyle = PAL.woodLight; ctx.beginPath(); ctx.arc(s * 0.3, -s * 0.3, s * 0.17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(-s * 0.34, s * 0.34, s * 0.15, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'hammer': {
      ctx.strokeStyle = PAL.woodLight; ctx.lineWidth = s * 0.14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.42); ctx.lineTo(s * 0.16, -s * 0.12); ctx.stroke();
      ctx.fillStyle = PAL.iron;
      ctx.save(); ctx.translate(s * 0.22, -s * 0.2); ctx.rotate(0.85);
      rr(ctx, -s * 0.34, -s * 0.13, s * 0.68, s * 0.26, 3); ctx.fill();
      ctx.fillStyle = PAL.steel; ctx.fillRect(-s * 0.34, -s * 0.13, s * 0.12, s * 0.26);
      ctx.fillRect(s * 0.22, -s * 0.13, s * 0.12, s * 0.26);
      ctx.restore();
      break;
    }
    case 'chisel': {
      ctx.strokeStyle = '#c8d2da'; ctx.lineWidth = s * 0.15; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-s * 0.34, s * 0.4); ctx.lineTo(s * 0.3, -s * 0.3); ctx.stroke();
      ctx.fillStyle = PAL.steel;
      ctx.save(); ctx.translate(s * 0.36, -s * 0.36); ctx.rotate(-0.78);
      ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.14); ctx.lineTo(s * 0.16, 0);
      ctx.lineTo(-s * 0.1, s * 0.14); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.fillStyle = PAL.woodDark;
      ctx.beginPath(); ctx.arc(-s * 0.38, s * 0.44, s * 0.11, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'tongs': {
      ctx.strokeStyle = '#9aa7b1'; ctx.lineWidth = s * 0.09; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-s * 0.36, s * 0.44); ctx.lineTo(s * 0.3, -s * 0.34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s * 0.14, s * 0.46); ctx.lineTo(s * 0.42, -s * 0.2); ctx.stroke();
      ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(s * 0.02, s * 0.02, s * 0.09, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = s * 0.11;
      ctx.beginPath(); ctx.moveTo(s * 0.3, -s * 0.34); ctx.lineTo(s * 0.44, -s * 0.46); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s * 0.42, -s * 0.2); ctx.lineTo(s * 0.52, -s * 0.3); ctx.stroke();
      break;
    }
    case 'magnifier': {
      ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = s * 0.11;
      ctx.beginPath(); ctx.arc(-s * 0.1, -s * 0.12, s * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(190,225,240,0.4)';
      ctx.beginPath(); ctx.arc(-s * 0.1, -s * 0.12, s * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = s * 0.07; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-s * 0.3, -s * 0.28); ctx.lineTo(-s * 0.12, -s * 0.4); ctx.stroke();
      ctx.strokeStyle = PAL.woodLight; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.moveTo(s * 0.14, s * 0.12); ctx.lineTo(s * 0.42, s * 0.44); ctx.stroke();
      break;
    }
    case 'quartz': {
      ctx.fillStyle = '#eef2f0';
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, s * 0.34); ctx.lineTo(-s * 0.18, -s * 0.3);
      ctx.lineTo(s * 0.12, -s * 0.44); ctx.lineTo(s * 0.42, -s * 0.05);
      ctx.lineTo(s * 0.3, s * 0.36); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(125,139,150,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = 'rgba(201,151,63,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-s * 0.28, s * 0.26); ctx.lineTo(s * 0.05, -s * 0.3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s * 0.05, -s * 0.05); ctx.lineTo(s * 0.34, s * 0.2); ctx.stroke();
      break;
    }
    case 'assayStamp': {
      ctx.fillStyle = PAL.woodLight;
      ctx.beginPath(); ctx.ellipse(0, -s * 0.3, s * 0.17, s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(-s * 0.07, -s * 0.16, s * 0.14, s * 0.3);
      ctx.fillStyle = PAL.brass;
      rr(ctx, -s * 0.34, s * 0.12, s * 0.68, s * 0.3, 3); ctx.fill();
      ctx.fillStyle = '#3a2c08'; ctx.font = `bold ${s * 0.3}px Georgia, serif`; ctx.textAlign = 'center';
      ctx.fillText('Au', 0, s * 0.37);
      break;
    }
    default:
      ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(0, 0, s * 0.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
