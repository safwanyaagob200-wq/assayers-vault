import { PAL,rr,grad,glowDot,drawGoldBar,drawItemIcon,DIAL_SYMBOLS,DIAL_NAMES } from './art.js';
import { W,H,MODE_LABELS,ZONES,zoneOf,hotspots } from './room.js';
import {
 OBJECTIVES,ACHIEVEMENTS,COUNTS,COUNTS_LINE,ASSAY_SAMPLES,ENDINGS,endingFor,
 ASSAY_VERDICTS,endingText,starRating,
} from './story.js';
function frame(ctx,w,h,title,dim = 0.62) {
 ctx.fillStyle = `rgba(5,10,14,${dim})`;
 ctx.fillRect(0,0,W,H);
 const x = W / 2 - w / 2,y = H / 2 - h / 2;
 ctx.fillStyle = grad(ctx,x,y,w,h,[[0,'#1e343e'],[1,'#12242c']]);
 rr(ctx,x,y,w,h,14);ctx.fill();
 ctx.strokeStyle = PAL.brass;ctx.lineWidth = 2;rr(ctx,x,y,w,h,14);ctx.stroke();
 if (title) {
  ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 19px Georgia';ctx.textAlign = 'center';
  ctx.fillText(title,W / 2,y + 34);
  ctx.fillStyle = PAL.brassDark;ctx.fillRect(x + 24,y + 46,w - 48,1.6);
 }
 return { x,y,w,h };
}
function button(ctx,s,id,x,y,w,h,label,opts = {}) {
 const hov = s.mouse.x >= x && s.mouse.x <= x + w && s.mouse.y >= y && s.mouse.y <= y + h;
 ctx.fillStyle = opts.color || (hov?'#33565f':'#23414b');
 rr(ctx,x,y,w,h,9);ctx.fill();
 ctx.strokeStyle = opts.border || PAL.brassDark;ctx.lineWidth = opts.borderWidth || 1.4;
 rr(ctx,x,y,w,h,9);ctx.stroke();
 ctx.fillStyle = opts.textColor || PAL.cream;
 ctx.font = `bold ${opts.fontSize || 15}px Georgia`;ctx.textAlign = 'center';
 ctx.fillText(label,x + w / 2,y + h / 2 + (opts.fontSize || 15) * 0.36);
 s.panelButtons.push({ id,x,y,w,h });
}
function closeButton(ctx,s,f) {
 button(ctx,s,'close',f.x + f.w - 46,f.y + 10,36,32,'✕',{ fontSize: 16 });
}
function wrapText(ctx,text,cx,y,maxWidth,lineHeight) {
 const words = text.split(' ');
 let line = '',yy = y;
 for (const word of words) {
  const test = line?line + ' ' + word:word;
  if (ctx.measureText(test).width > maxWidth && line) {
   ctx.fillText(line,cx,yy);yy += lineHeight;line = word;
  } else line = test;
 }
 if (line) { ctx.fillText(line,cx,yy);yy += lineHeight;}
 return yy;
}
function wrapTextLeft(ctx,text,x,y,maxWidth,lineHeight) {
 const words = text.split(' ');
 let line = '',yy = y;
 for (const word of words) {
  const test = line?line + ' ' + word:word;
  if (ctx.measureText(test).width > maxWidth && line) {
   ctx.fillText(line,x,yy);yy += lineHeight;line = word;
  } else line = test;
 }
 if (line) { ctx.fillText(line,x,yy);yy += lineHeight;}
 return yy;
}
export function drawPanel(ctx,s,t) {
 s.panelButtons = [];
 if (!s.panel) { drawSide(ctx,s,t);return;}
 const kind = s.panel.kind;
 if (kind === 'keypad') drawKeypad(ctx,s,t);
 else if (kind === 'dial') drawDial(ctx,s,t);
 else if (kind === 'clock') drawClockPanel(ctx,s,t);
 else if (kind === 'scale') drawScalePanel(ctx,s,t);
 else if (kind === 'assay') drawAssayPanel(ctx,s,t);
 else if (kind === 'journal') drawJournal(ctx,s,t);
 else if (kind === 'note') drawNote(ctx,s,t);
 else if (kind === 'ending') drawEnding(ctx,s,t);
 else if (kind === 'timeout') drawTimeout(ctx,s,t);
 else if (kind === 'intro') drawIntro(ctx,s,t);
 else if (kind === 'inspect') drawInspect(ctx,s,t);
 drawSide(ctx,s,t);
}
function drawSide(ctx,s,t) {
 if (!s.side) return;
 const x = 0,y = 46,w = 272,h = 356;
 ctx.fillStyle = 'rgba(11,22,34,0.96)';ctx.fillRect(x,y,w,h);
 ctx.strokeStyle = PAL.gold;ctx.lineWidth = 2;ctx.strokeRect(x + 1,y + 1,w - 2,h - 2);
 ctx.fillStyle = PAL.goldLight;ctx.font = 'bold 13px Georgia';ctx.textAlign = 'left';
 ctx.fillText('☰ OBSERVATORY LOG · read-only',12,y + 20);
 button(ctx,s,'side:toggle',w - 42,y + 6,34,24,'✕',{ fontSize: 13 });
 [['goals',`Goals ${s.objectivesDone.size}/${COUNTS.objectives}`],
  ['endings',`Endings ${COUNTS.endings}`],['spots','Spots 54']].forEach(([id,label],i) =>
  button(ctx,s,'tab:' + id,8 + i * 87,y + 28,83,26,label,
   { fontSize: 11,color: s.tab === id?'#1e4630':undefined,border: s.tab === id?PAL.gold:PAL.brassDark }));
 let yy = y + 70;
 ctx.textAlign = 'left';
 if (s.tab === 'goals') {
  ctx.font = '10.5px Georgia';
  for (const o of OBJECTIVES) {
   const done = s.objectivesDone.has(o.id);
   ctx.fillStyle = done?PAL.green:PAL.cream;
   ctx.fillText((done?'☑ ':'☐ ') + o.text,12,yy,w - 22);yy += 12;
  }
 } else if (s.tab === 'endings') {
  const now = endingFor(s).id;
  for (const e of ENDINGS) {
   ctx.font = 'bold 11px Georgia';
   ctx.fillStyle = e.id === now?PAL.goldLight:'rgba(239,230,210,0.82)';
   ctx.fillText((e.id === now?'★ ':'🔒 ') + e.name,12,yy);yy += 11.5;
   ctx.font = '10px Georgia';ctx.fillStyle = 'rgba(239,230,210,0.62)';
   ctx.fillText(e.how,28,yy,w - 38);yy += 13;
  }
  ctx.fillStyle = PAL.gold;ctx.font = 'bold 10.5px Georgia';
  ctx.fillText('★ = ending your run earns now',12,yy + 2);
 } else {
  const list = hotspots(s).filter(hs => s.zone === 'all' || zoneOf(hs) === s.zone);
  ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 11.5px Georgia';
  ctx.fillText(`${list.length} spots · ✓ = visited by you`,12,yy);yy += 14;
  ctx.font = '10.5px Georgia';
  for (const hs of list.slice(0,20)) {
   const seen = s.visited && s.visited.has(hs.id);
   ctx.fillStyle = seen?PAL.green:PAL.cream;
   ctx.fillText((seen?'✓ ':'· ') + hs.label,12,yy,w - 22);yy += 11.5;
  }
  if (list.length > 20) { ctx.fillStyle = PAL.gold;
   ctx.fillText(`+${list.length - 20} more — pick a zone below`,12,yy);}
 }
 const chips = [['all','ALL'],['archive','ARCH'],['furnace','FURN'],['assay','ASSAY'],
  ['observatory','OBS'],['steam','STEAM'],['exit','EXIT']];
 chips.forEach(([id,label],i) =>
  button(ctx,s,'zone:' + id,6 + i * 38,y + h - 30,36,24,label,
   { fontSize: 8.5,color: s.zone === id?'#1e4630':undefined,border: s.zone === id?PAL.gold:PAL.brassDark }));
}
function drawKeypad(ctx,s,t) {
 const f = frame(ctx,380,372,'KEYPAD LOCK');
 closeButton(ctx,s,f);
 ctx.fillStyle = 'rgba(239,230,210,0.85)';ctx.font = '14px Georgia';ctx.textAlign = 'center';
 ctx.fillText(s.flags.powerOn?'Four digits. The king’s number, then the founder’s minutes.'
               :'Dark and silent. It needs power first.',W / 2,f.y + 72);
 const dx = W / 2 - 110,dy = f.y + 86;
 ctx.fillStyle = s.flags.powerOn?'#0d2b26':'#0a0f13';
 rr(ctx,dx,dy,220,48,8);ctx.fill();
 ctx.strokeStyle = s.keypadError > 0?PAL.red:PAL.tealLight;ctx.lineWidth = 2;
 rr(ctx,dx,dy,220,48,8);ctx.stroke();
 ctx.font = 'bold 30px monospace';ctx.textAlign = 'center';
 const shown = s.locks.keypad?'OPEN':(s.keypadEntry.padEnd(4,'·'));
 ctx.fillStyle = s.keypadError > 0?PAL.red:'#7df0c8';
 const shake = s.keypadError > 0?Math.sin(t * 40) * 4:0;
 ctx.fillText(shown.split('').join(' '),W / 2 + shake,dy + 34);
 const keys = ['1','2','3','4','5','6','7','8','9','C','0','⌫'];
 keys.forEach((k,i) => {
  const col = i % 3,row = Math.floor(i / 3);
  const bx = W / 2 - 102 + col * 72,by = dy + 62 + row * 50;
  button(ctx,s,'key:' + k,bx,by,62,42,k,{ fontSize: 19 });
 });
 if (s.locks.keypad) {
  ctx.fillStyle = PAL.green;ctx.font = 'bold 16px Georgia';
  ctx.fillText('✓ Bolt retracted',W / 2,f.y + f.h - 16);
 }
}
function drawDial(ctx,s,t) {
 const f = frame(ctx,560,372,'☀ DIAL LOCK — TURN AS THE SKY TURNS');
 closeButton(ctx,s,f);
 const cx = f.x + 168,cy = f.y + 208,r = 104;
 ctx.font = '15px Georgia';ctx.textAlign = 'center';
 const seq = s.variant.dialSeq.map(i => ['☀ Sun','☾ Moon','★ Star','☄ Comet'][i]);
 seq.forEach((label,i) => {
  const done = s.dialProgress > i || s.locks.dial;
  ctx.fillStyle = done?PAL.green:'rgba(239,230,210,0.55)';
  ctx.fillText((done?'✓ ':'· ') + label,f.x + 380 + (i % 2) * 96,f.y + 92 + Math.floor(i / 2) * 26);
 });
 ctx.fillStyle = 'rgba(239,230,210,0.85)';ctx.font = '13.5px Georgia';
 wrapText(ctx,s.flags.dialHandleFitted
  ?'Rotate each symbol to the pointer, press SET. Wrong resets.'
  :'Empty hub — this dial wants a handle.',
  f.x + 428,f.y + 160,220,19);
 ctx.fillStyle = grad(ctx,cx - r,cy - r,r * 2,r * 2,[[0,'#3d5a58'],[1,'#1d3331']]);
 ctx.beginPath();ctx.arc(cx,cy,r + 10,0,6.283);ctx.fill();
 ctx.strokeStyle = PAL.brass;ctx.lineWidth = 3;ctx.stroke();
 ctx.save();ctx.translate(cx,cy);ctx.rotate(s.dialAngle);
 ctx.fillStyle = '#16282a';ctx.beginPath();ctx.arc(0,0,r,0,6.283);ctx.fill();
 ctx.font = '30px Georgia';ctx.textAlign = 'center';ctx.textBaseline = 'middle';
 DIAL_SYMBOLS.forEach((sym,i) => {
  const a = (i / 8) * 6.283 - Math.PI / 2;
  ctx.fillStyle = PAL.brassLight;
  ctx.fillText(sym,Math.cos(a) * (r - 26),Math.sin(a) * (r - 26));
  ctx.font = '10px Georgia';ctx.fillStyle = 'rgba(239,230,210,0.65)';
  ctx.fillText(DIAL_NAMES[i].toUpperCase(),Math.cos(a) * (r - 52),Math.sin(a) * (r - 52));
  ctx.font = '30px Georgia';
 });
 ctx.restore();ctx.textBaseline = 'alphabetic';
 ctx.fillStyle = s.locks.dial?PAL.green:PAL.amber;
 ctx.beginPath();
 ctx.moveTo(cx - 11,cy - r - 24);ctx.lineTo(cx + 11,cy - r - 24);ctx.lineTo(cx,cy - r - 8);
 ctx.closePath();ctx.fill();
 ctx.fillStyle = PAL.brass;ctx.beginPath();ctx.arc(cx,cy,17,0,6.283);ctx.fill();
 if (s.flags.dialHandleFitted) {
  ctx.strokeStyle = PAL.woodLight;ctx.lineWidth = 9;ctx.lineCap = 'round';
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx + 46,cy + 36);ctx.stroke();
  ctx.fillStyle = PAL.wood;ctx.beginPath();ctx.arc(cx + 52,cy + 40,11,0,6.283);ctx.fill();
 } else {
  ctx.fillStyle = '#141a20';ctx.fillRect(cx - 7,cy - 7,14,14);
 }
 const bx = f.x + 336;
 button(ctx,s,'dial:left',bx,f.y + 216,84,46,'⟲ Turn',{ fontSize: 16 });
 button(ctx,s,'dial:right',bx + 96,f.y + 216,84,46,'Turn ⟳',{ fontSize: 16 });
 button(ctx,s,'dial:set',bx,f.y + 274,180,50,s.locks.dial?'✓ DIAL OPEN':'SET SYMBOL',
  { fontSize: 17,color: s.locks.dial?'#1e4630':undefined,border: PAL.gold });
 ctx.fillStyle = PAL.cream;ctx.font = 'bold 14px Georgia';ctx.textAlign = 'center';
 const current = DIAL_NAMES[((Math.round(-s.dialAngle / (Math.PI / 4)) % 8) + 8) % 8];
 ctx.fillText('Pointer: ' + current,bx + 90,f.y + 348);
}
function drawClockPanel(ctx,s,t) {
 const f = frame(ctx,460,372,'THE FOUNDER’S CLOCK');
 closeButton(ctx,s,f);
 const cx = f.x + 140,cy = f.y + 206,r = 96;
 ctx.fillStyle = grad(ctx,cx - r,cy - r,r * 2,r * 2,[[0,PAL.woodLight],[1,PAL.woodDark]]);
 ctx.beginPath();ctx.arc(cx,cy,r + 9,0,6.283);ctx.fill();
 ctx.fillStyle = PAL.cream;ctx.beginPath();ctx.arc(cx,cy,r,0,6.283);ctx.fill();
 ctx.strokeStyle = PAL.brassDark;ctx.lineWidth = 2.5;ctx.stroke();
 ctx.fillStyle = PAL.ink;ctx.font = 'bold 19px Georgia';ctx.textAlign = 'center';ctx.textBaseline = 'middle';
 for (let n = 1;n <= 12;n++) {
  const a = (n / 12) * 6.283 - Math.PI / 2;
  ctx.fillText(String(n),cx + Math.cos(a) * (r - 18),cy + Math.sin(a) * (r - 18));
 }
 const ha = ((s.clock.hour % 12) + s.clock.minute / 60) / 12 * 6.283 - Math.PI / 2;
 const ma = s.clock.minute / 60 * 6.283 - Math.PI / 2;
 ctx.strokeStyle = PAL.ink;ctx.lineCap = 'round';
 ctx.lineWidth = 7;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx + Math.cos(ha) * r * 0.5,cy + Math.sin(ha) * r * 0.5);ctx.stroke();
 ctx.lineWidth = 4.5;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx + Math.cos(ma) * r * 0.8,cy + Math.sin(ma) * r * 0.8);ctx.stroke();
 ctx.fillStyle = PAL.brass;ctx.beginPath();ctx.arc(cx,cy,6,0,6.283);ctx.fill();
 ctx.textBaseline = 'alphabetic';
 const bx = f.x + 272;
 ctx.fillStyle = 'rgba(239,230,210,0.9)';ctx.font = '14px Georgia';ctx.textAlign = 'center';
 wrapText(ctx,s.flags.gearFitted
  ?'Set the founder’s hour; his portrait remembers.'
  :'Hands loose; a gear is missing.',
  bx + 82,f.y + 92,168,20);
 ctx.font = 'bold 30px monospace';ctx.fillStyle = PAL.cream;
 ctx.fillText(`${s.clock.hour}:${String(s.clock.minute).padStart(2, '0')}`,bx + 82,f.y + 168);
 button(ctx,s,'clock:hour-',bx,f.y + 188,78,42,'Hour −');
 button(ctx,s,'clock:hour+',bx + 88,f.y + 188,78,42,'Hour +');
 button(ctx,s,'clock:min-',bx,f.y + 240,78,42,'Min −5');
 button(ctx,s,'clock:min+',bx + 88,f.y + 240,78,42,'Min +5');
 if (s.flags.clockSolved) {
  ctx.fillStyle = PAL.green;ctx.font = 'bold 15px Georgia';
  ctx.fillText('✓ ' + s.variant.time + ' — the compartment gave up its fuse',W / 2,f.y + f.h - 18);
 }
}
function drawScalePanel(ctx,s,t) {
 const f = frame(ctx,600,372,'✦ THE BALANCE — WEIGH TRUE');
 closeButton(ctx,s,f);
 ctx.fillStyle = 'rgba(239,230,210,0.9)';ctx.font = '14px Georgia';ctx.textAlign = 'center';
 ctx.fillText(s.flags.goldPlaced
  ?'Gold stamped 79. Level the beam.'
  :'The left pan waits for something worth weighing.',W / 2,f.y + 72);
 const cx = W / 2,topY = f.y + 112;
 const tilt = s.flags.scaleSolved?0
  :Math.max(-0.17,Math.min(0.17,(s.scaleWeights - 79) * 0.0045)) * (s.flags.goldPlaced?1:0.3);
 ctx.fillStyle = PAL.brassDark;ctx.fillRect(cx - 4,topY,8,92);
 ctx.beginPath();ctx.ellipse(cx,topY + 96,44,8,0,0,6.283);ctx.fill();
 ctx.fillStyle = PAL.brass;ctx.beginPath();ctx.arc(cx,topY,8,0,6.283);ctx.fill();
 const half = 168;
 const lx = cx - Math.cos(tilt) * half,ly = topY - Math.sin(tilt) * half;
 const rx = cx + Math.cos(tilt) * half,ry = topY + Math.sin(tilt) * half;
 ctx.strokeStyle = PAL.brass;ctx.lineWidth = 5;ctx.lineCap = 'round';
 ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(rx,ry);ctx.stroke();
 for (const [px,py,gold] of [[lx,ly,true],[rx,ry,false]]) {
  ctx.strokeStyle = 'rgba(255,224,154,0.85)';ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px,py);ctx.lineTo(px - 42,py + 52);
  ctx.moveTo(px,py);ctx.lineTo(px + 42,py + 52);
  ctx.moveTo(px,py);ctx.lineTo(px,py + 54);
  ctx.stroke();
  ctx.fillStyle = grad(ctx,px - 48,py + 50,96,16,[[0,PAL.brassLight],[1,PAL.brassDark]]);
  ctx.beginPath();ctx.ellipse(px,py + 56,48,11,0,0,Math.PI);ctx.fill();
  if (gold && s.flags.goldPlaced) drawGoldBar(ctx,px - 36,py + 22,72,30);
  if (!gold && s.scaleWeights > 0) {
   ctx.fillStyle = PAL.iron;rr(ctx,px - 28,py + 20,56,32,4);ctx.fill();
   ctx.fillStyle = PAL.cream;ctx.font = 'bold 19px Georgia';ctx.textAlign = 'center';
   ctx.fillText(String(s.scaleWeights),px,py + 43);
  }
 }
 ctx.strokeStyle = s.flags.scaleSolved?PAL.green:PAL.red;ctx.lineWidth = 3;
 ctx.beginPath();ctx.moveTo(cx,topY + 6);ctx.lineTo(cx + Math.sin(tilt) * 52,topY + 58);ctx.stroke();
 ctx.font = 'bold 15px Georgia';ctx.textAlign = 'center';
 ctx.fillStyle = s.flags.scaleSolved?PAL.green:PAL.cream;
 ctx.fillText(s.flags.scaleSolved?'✓ LEVEL — the drawer beneath clicks open'
  :`Weights on pan: ${s.scaleWeights}   ·   target: 79`,W / 2,f.y + 252);
 const weights = [1,2,5,10,20,50];
 weights.forEach((wv,i) => {
  const bx = W / 2 - 264 + i * 90;
  button(ctx,s,'weight:+' + wv,bx,f.y + 268,80,40,'+' + wv,{ fontSize: 17 });
  button(ctx,s,'weight:-' + wv,bx,f.y + 314,80,34,'−' + wv,{ fontSize: 14 });
 });
}
function drawAssayPanel(ctx,s,t) {
 const f = frame(ctx,840,404,'⚖ THE ASSAY BENCH — SIX SAMPLES, SIX VERDICTS');
 closeButton(ctx,s,f);
 ctx.fillStyle = 'rgba(239,230,210,0.88)';ctx.font = '13.5px Georgia';ctx.textAlign = 'center';
 ctx.fillText(`Stamped true: ${s.assayStamped.size}/${COUNTS.samples} · mistakes: ${s.assayMistakes}` +
  (s.inventory.includes('quartz')?' · your quartz: glassy, white streak — barren but beautiful':''),
  W / 2,f.y + 70);
 ASSAY_SAMPLES.forEach((sample,i) => {
  const col = i % 3,row = Math.floor(i / 3);
  const bx = f.x + 28 + col * 162,by = f.y + 86 + row * 122;
  const stamped = s.assayStamped.has(sample.id);
  const selected = s.assaySelected === i;
  ctx.fillStyle = stamped?'rgba(30,70,48,0.85)':(selected?'#2c4a54':'#1b323c');
  rr(ctx,bx,by,152,112,10);ctx.fill();
  ctx.strokeStyle = selected?PAL.gold:PAL.brassDark;
  ctx.lineWidth = selected?2.6:1.4;
  rr(ctx,bx,by,152,112,10);ctx.stroke();
  const cx = bx + 76,cy = by + 38;
  glowDot(ctx,cx,cy,40,'rgba(255,226,154,0.8)',stamped?0.25:0.4);
  ctx.fillStyle = sample.color;
  ctx.beginPath();
  ctx.moveTo(cx - 26,cy + 16);ctx.lineTo(cx - 12,cy - 16);ctx.lineTo(cx + 12,cy - 20);
  ctx.lineTo(cx + 28,cy + 2);ctx.lineTo(cx + 16,cy + 18);ctx.closePath();ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,10,0.7)';ctx.lineWidth = 1.4;ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();ctx.arc(cx - 8,cy - 8,4,0,6.283);ctx.fill();
  ctx.fillStyle = PAL.cream;ctx.font = 'bold 12px Georgia';ctx.textAlign = 'center';
  ctx.fillText(sample.name,cx,by + 76);
  ctx.font = 'bold 13px Georgia';
  ctx.fillStyle = stamped?PAL.green:'rgba(239,230,210,0.55)';
  ctx.fillText(stamped?'✓ ' + sample.answer.toUpperCase():'? UNSTAMPED',cx,by + 96);
  s.panelButtons.push({ id: 'assay:select:' + i,x: bx,y: by,w: 152,h: 112 });
 });
 const sample = ASSAY_SAMPLES[s.assaySelected];
 const rx = f.x + 532,rw = 280;
 ctx.fillStyle = 'rgba(7,16,24,0.55)';rr(ctx,rx,f.y + 86,rw,234,10);ctx.fill();
 ctx.strokeStyle = PAL.brassDark;ctx.lineWidth = 1.4;rr(ctx,rx,f.y + 86,rw,234,10);ctx.stroke();
 ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 15px Georgia';ctx.textAlign = 'center';
 ctx.fillText(sample.name.toUpperCase(),rx + rw / 2,f.y + 112);
 ctx.textAlign = 'left';ctx.font = '13px Georgia';
 sample.clues.forEach((clue,i) => {
  ctx.fillStyle = PAL.gold;ctx.fillText('▸',rx + 18,f.y + 140 + i * 22);
  ctx.fillStyle = 'rgba(239,230,210,0.92)';
  ctx.fillText(clue,rx + 36,f.y + 140 + i * 22);
 });
 if (s.assayStamped.has(sample.id)) {
  ctx.fillStyle = PAL.green;ctx.font = 'bold 14px Georgia';ctx.textAlign = 'center';
  wrapText(ctx,'✓ ' + sample.why,rx + rw / 2,f.y + 248,rw - 36,19);
 } else {
  ASSAY_VERDICTS.forEach((verdict,i) => {
   const bx = rx + 16 + (i % 2) * 132,by = f.y + 238 + Math.floor(i / 2) * 46;
   button(ctx,s,'assay:verdict:' + verdict,bx,by,124,38,
    'Stamp: ' + verdict,{ fontSize: 14.5 });
  });
 }
 ctx.fillStyle = 'rgba(239,230,210,0.92)';ctx.font = '13.5px Georgia';ctx.textAlign = 'center';
 wrapText(ctx,s.assayMsg,W / 2,f.y + f.h - 34,f.w - 90,19);
}
function drawJournal(ctx,s,t) {
 const f = frame(ctx,960,428,'ASSAYER’S JOURNAL');
 closeButton(ctx,s,f);
 ctx.fillStyle = 'rgba(239,230,210,0.8)';ctx.font = 'bold 12px Georgia';ctx.textAlign = 'center';
 ctx.fillText(`${COUNTS_LINE} · mode ${MODE_LABELS[s.mode]} · hints used ${s.hintsUsed}`,W / 2,f.y + 66);
 ctx.textAlign = 'left';ctx.fillStyle = PAL.brassLight;
 ctx.font = 'bold 14px Georgia';
 ctx.fillText(`ESCAPE PLAN · ${s.objectivesDone.size}/${COUNTS.objectives}`,f.x + 30,f.y + 94);
 ctx.font = '12.5px Georgia';
 OBJECTIVES.forEach((o,i) => {
  const done = s.objectivesDone.has(o.id);
  const yy = f.y + 116 + i * 17;
  ctx.fillStyle = done?PAL.green:'rgba(239,230,210,0.88)';
  ctx.fillText(done?'☑':'☐',f.x + 30,yy);
  ctx.fillStyle = done?'rgba(160,220,170,0.78)':PAL.cream;
  ctx.fillText(o.text,f.x + 52,yy);
 });
 ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 14px Georgia';
 ctx.fillText(`CLUES FOUND · ${s.journal.length}/${COUNTS.clues}`,f.x + 356,f.y + 94);
 let yy = f.y + 116;
 for (const entry of s.journal.slice(-4)) {
  ctx.fillStyle = PAL.goldLight;ctx.font = 'bold 12.5px Georgia';
  ctx.fillText('• ' + entry.title,f.x + 356,yy);yy += 16;
  ctx.fillStyle = 'rgba(239,230,210,0.85)';ctx.font = '11.5px Georgia';
  yy = wrapTextLeft(ctx,entry.body,f.x + 368,yy,252,15) + 7;
  if (yy > f.y + f.h - 70) break;
 }
 ctx.fillStyle = PAL.gold;ctx.font = 'bold 13.5px Georgia';
 ctx.fillText(`✦ Scarabs ${s.scarabs.size}/${COUNTS.scarabs} · ⚖ Assay ${s.assayStamped.size}/${COUNTS.samples}`,
  f.x + 356,f.y + f.h - 22);
 ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 14px Georgia';
 ctx.fillText(`FEATS · ${s.achievements.size}/${COUNTS.feats}`,f.x + 652,f.y + 94);
 ACHIEVEMENTS.forEach((a,i) => {
  const col = Math.floor(i / 9),row = i % 9;
  const fx = f.x + 652 + col * 148;
  const fy = f.y + 112 + row * 34;
  const got = s.achievements.has(a.id);
  ctx.font = '13px Georgia';
  ctx.fillStyle = got?PAL.gold:'rgba(239,230,210,0.4)';
  ctx.fillText(got?'★':'·',fx,fy);
  ctx.font = 'bold 11.5px Georgia';
  ctx.fillStyle = got?PAL.cream:'rgba(239,230,210,0.48)';
  ctx.fillText(a.name,fx + 18,fy);
  ctx.font = '9.5px Georgia';ctx.fillStyle = 'rgba(239,230,210,0.55)';
  wrapTextLeft(ctx,a.how,fx + 18,fy + 13,128,11.5);
 });
}
function drawNote(ctx,s,t) {
 const note = s.panel.note;
 const f = frame(ctx,560,300,'' + note.title.toUpperCase());
 closeButton(ctx,s,f);
 const px = f.x + 40,py = f.y + 70,pw = f.w - 80,ph = 150;
 ctx.fillStyle = grad(ctx,px,py,pw,ph,[[0,'#f0e3c2'],[1,'#dcc794']]);
 rr(ctx,px,py,pw,ph,6);ctx.fill();
 ctx.strokeStyle = PAL.paperDark;ctx.lineWidth = 2;rr(ctx,px,py,pw,ph,6);ctx.stroke();
 ctx.fillStyle = '#3a2c18';ctx.font = 'italic 16.5px Georgia';ctx.textAlign = 'center';
 wrapText(ctx,note.body,W / 2,py + 42,pw - 56,25);
 ctx.fillStyle = 'rgba(239,230,210,0.75)';ctx.font = '13px Georgia';
 ctx.fillText('Saved to journal. Click to close.',W / 2,f.y + f.h - 22);
}
function drawInspect(ctx,s,t) {
 const item = s.panel.item,it = { name: item };
 const f = frame(ctx,520,300,'🔍 CLOSE INSPECT',0.45);closeButton(ctx,s,f);
 glowDot(ctx,W / 2,f.y + 118,90,'rgba(255,205,110,0.85)',0.4);
 drawItemIcon(ctx,item,W / 2,f.y + 118,96);
 ctx.fillStyle = PAL.cream;ctx.font = 'bold 20px Georgia';ctx.textAlign = 'center';
 ctx.fillText(s.panel.name,W / 2,f.y + 190);
 ctx.font = (s.a11y.large?'17px':'14.5px') + ' Georgia';
 wrapText(ctx,s.panel.lore,W / 2,f.y + 220,430,21);
 ctx.fillStyle = 'rgba(239,230,210,0.65)';ctx.font = '12px Georgia';
 ctx.fillText('Click another item to combine.',W / 2,f.y + f.h - 18);
}
function drawIntro(ctx,s,t) {
 const dx = s.side?128:0,cx = W / 2 + dx;
 ctx.fillStyle = 'rgba(5,10,14,0.12)';ctx.fillRect(0,0,W,H);
 ctx.fillStyle = 'rgba(10,20,26,0.88)';rr(ctx,190 + dx,50,900,112,14);ctx.fill();
 ctx.strokeStyle = PAL.gold;ctx.lineWidth = 2;rr(ctx,190 + dx,50,900,112,14);ctx.stroke();
 ctx.lineWidth = 1.2;rr(ctx,198 + dx,58,884,96,10);ctx.stroke();
 ctx.fillStyle = PAL.gold;ctx.font = '17px Georgia';ctx.textAlign = 'center';
 for (const [ox,oy] of [[212,76],[1068,76],[212,146],[1068,146]]) ctx.fillText('❧',ox + dx,oy);
 ctx.textAlign = 'center';ctx.fillStyle = PAL.goldLight;ctx.font = 'bold 36px Georgia';
 ctx.fillText('✦ THE BRASS ORRERY ✦',cx,92);
 ctx.fillStyle = PAL.brassLight;ctx.font = 'italic bold 16px Georgia';
 ctx.fillText('The Assayer’s Vault — every wrong code heats the room, escape before dawn',cx,116);
 ctx.fillStyle = PAL.cream;ctx.font = 'bold 15.5px Georgia';
 ctx.fillText('6 ZONES · 54 HOTSPOTS · 18 ITEMS · 21 OBJECTIVES · 6 ORE SAMPLES · 20 FEATS',cx,138);
 ctx.fillText('12 SCARABS · 19 CLUES · 10 ENDINGS · 36 SEEDED NIGHTS · 3 LOCKS',cx,156);
 ctx.fillStyle = 'rgba(10,20,26,0.90)';rr(ctx,150 + dx,364,980,106,14);ctx.fill();
 ctx.strokeStyle = PAL.brassDark;ctx.lineWidth = 1.6;rr(ctx,150 + dx,364,980,106,14);ctx.stroke();
 const modes = [['story','STORY'],['timed','TIMED 10:00'],['nohint','NO-HINT']];
 modes.forEach(([id,label],i) => {
  const active = s.mode === id;
  button(ctx,s,'mode:' + id,180 + dx + i * 170,374,156,34,(active?'✓ ':'') + label,
   { fontSize: 14,color: active?'#1e4630':undefined,border: active?PAL.gold:PAL.brassDark });
 });
 button(ctx,s,'seed:next',700 + dx,374,190,34,`🌙 NIGHT #${s.variant.seed} ⟳`,{ fontSize: 14 });
 button(ctx,s,'intro:continue',904 + dx,374,196,34,
  s.hasSave?'▶ CONTINUE (autosaved)':'▶ CONTINUE — no save',{ fontSize: 13 });
 const a11y = [['contrast','◐ Contrast'],['large','A+ Large text'],['calm','❄ Calm motion']];
 a11y.forEach(([k,label],i) => button(ctx,s,'a11y:' + k,180 + dx + i * 170,416,156,32,
  (s.a11y[k]?'✓ ':'') + label,{ fontSize: 13,border: s.a11y[k]?PAL.gold:PAL.brassDark }));
 button(ctx,s,'intro:start',700 + dx,414,400,42,'BEGIN THE ESCAPE',
  { fontSize: 17,color: '#1e4630',border: PAL.gold,borderWidth: 2 });
 if (s.best) { ctx.fillStyle = PAL.gold;ctx.font = 'bold 12px Georgia';
  ctx.fillText('★ Best score ' + s.best,900 + dx,372);}
}
function drawTimeout(ctx,s,t) {
 const f = frame(ctx,560,300,'⏳ THE FURNACE COOLED');
 ctx.fillStyle = PAL.cream;ctx.font = '15.5px Georgia';ctx.textAlign = 'center';
 wrapText(ctx,
  'Ten minutes gone, furnace cold. ' + 'Score −300. Continue in Story, or restart.',
  W / 2,f.y + 104,460,24);
 button(ctx,s,'timeout:continue',W / 2 - 252,f.y + f.h - 72,240,48,'CONTINUE · STORY',
  { fontSize: 15,color: '#1e4630',border: PAL.gold });
 button(ctx,s,'ending:again',W / 2 + 12,f.y + f.h - 72,240,48,'↻ RESTART NIGHT',
  { fontSize: 15 });
}
function drawEnding(ctx,s,t) {
 const end = endingText(s);
 const stars = starRating(s);
 const f = frame(ctx,640,400,'☾ ' + end.headline);
 glowDot(ctx,W / 2,f.y + 92,150,'rgba(255,214,120,0.8)',0.4);
 ctx.font = '32px Georgia';ctx.textAlign = 'center';
 for (let i = 0;i < 5;i++) {
  ctx.fillStyle = i < stars?PAL.gold:'rgba(239,230,210,0.25)';
  ctx.fillText('★',W / 2 + (i - 2) * 46,f.y + 104);
 }
 ctx.fillStyle = PAL.cream;ctx.font = '15px Georgia';
 wrapText(ctx,end.body,W / 2,f.y + 134,520,22);
 const mm = String(Math.floor(s.elapsed / 60)).padStart(2,'0');
 const ss = String(Math.floor(s.elapsed % 60)).padStart(2,'0');
 const stats = [
  ['Time',`${mm}:${ss}`],
  ['Mode',MODE_LABELS[s.mode] + (s.timedOut?' (cooled)':'')],
  ['? Hints used',String(s.hintsUsed)],
  ['✦ Scarabs',`${s.scarabs.size} / ${COUNTS.scarabs}`],
  ['⚖ Assay samples',`${s.assayStamped.size} / ${COUNTS.samples}`],
  ['★ Feats',`${s.achievements.size} / ${COUNTS.feats}`],
  ['Score',String(s.score)],
  ['Best score',String(Math.max(s.best || 0,s.score))],
 ];
 stats.forEach(([label,value],i) => {
  const yy = f.y + 180 + i * 20;
  ctx.font = '14px Georgia';ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(239,230,210,0.8)';
  ctx.fillText(label,W / 2 - 180,yy);
  ctx.textAlign = 'right';ctx.fillStyle = PAL.cream;ctx.font = 'bold 15px Georgia';
  ctx.fillText(value,W / 2 + 180,yy);
 });
 ctx.font = '11.5px Georgia';ctx.fillStyle = 'rgba(239,230,210,0.75)';ctx.textAlign = 'center';
 ctx.fillText('Score: ' + s.parts.map(([k,v]) => k + ' ' + (v >= 0?'+':'') + v).join(' · '),
  W / 2,f.y + f.h - 66);
 button(ctx,s,'ending:again',W / 2 - 120,f.y + f.h - 56,240,44,'↻ PLAY AGAIN',
  { fontSize: 16,color: '#1e4630',border: PAL.gold });
}
