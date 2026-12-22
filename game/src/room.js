import {
 PAL,rr,grad,glowDot,drawWall,drawFloor,drawRug,drawBookshelf,
 drawPortrait,drawClock,drawDesk,drawFurnace,drawWindow,drawCabinet,
 drawScaleTable,drawValvePipe,drawGrate,drawCage,drawWinch,
 drawFuseBox,drawVaultDoor,drawScarab,drawItemIcon,
 drawAssayTray,drawWallChart,drawReagentShelf,drawToolRack,
 drawCoalScuttle,drawPipeGauge,drawDoorPlate,drawTeaCup,drawTelescope,drawSafeDynamo,
} from './art.js';
import { TITLE,ITEMS,OBJECTIVES,COUNTS } from './story.js';
export const W = 1280,H = 480;
export const HUD_H = 46,FLOOR_Y = 348,INV_Y = 402;
export const GEO = {
 bookshelf: { x: 24,y: 92,w: 118,h: 238 },
 portrait:  { x: 176,y: 74,w: 104,h: 128 },
 desk:      { x: 160,y: 262,w: 180,h: 78 },
 clock:     { cx: 322,cy: 112,r: 38 },
 toolRack:  { x: 286,y: 168,w: 64,h: 54 },
 furnace:   { x: 356,y: 196,w: 112,h: 146 },
 coal:      { x: 340,y: 302 },
 window:    { x: 492,y: 64,w: 104,h: 150 },
 wallChart: { x: 598,y: 54,w: 34,h: 124 },
 scale:     { x: 472,y: 272,w: 168,h: 70 },
 assayTray: { x: 478,y: 240,w: 156 },
 cabinet:   { x: 632,y: 98,w: 84,h: 108 },
 reagents:  { x: 642,y: 56 },
 cage:      { x: 724,w: 84,h: 108,upY: 80,downY: 214 },
 winch:     { x: 816,y: 238 },
 pipe:      { x: 868,top: HUD_H },
 grate:     { x: 838,y: 368,w: 96 },
 fuseBox:   { x: 908,y: 176,w: 34,h: 62 },
 door:      { x: 958,y: 96,w: 292,h: 246 },
 rug:       { cx: 540,cy: 378 },
};
export const SCARABS = [
 { id: 'shelf',  x: 83, y: 82, hint: 'On top of the bookshelf' },
 { id: 'portrait',x: 274,y: 80, hint: 'On the portrait frame' },
 { id: 'clock',  x: 368,y: 72, hint: 'By the clock rim' },
 { id: 'pipe',   x: 432,y: 112,hint: 'Clinging to the furnace pipe' },
 { id: 'furnace',x: 368,y: 186,hint: 'On the furnace crown' },
 { id: 'sill',   x: 592,y: 220,hint: 'On the window sill' },
 { id: 'cabinet',x: 636,y: 92, hint: 'On the cabinet corner' },
 { id: 'cage',   x: 766,y: 70, hint: 'On the cage chain' },
 { id: 'desk',   x: 168,y: 252,hint: 'At the desk corner' },
 { id: 'rug',    x: 742,y: 388,hint: 'At the rug’s corner' },
 { id: 'grate',  x: 930,y: 358,hint: 'At the grate’s edge' },
 { id: 'door',   x: 966,y: 86, hint: 'On the vault arch' },
];
export const ZONES = [
 { id: 'archive',name: 'ARCHIVE',x: 16,y: 52,w: 332,ids: 'bookshelf portrait portraitWatch deskTop drawer strongbox ledgerStack teaCup book0 book1 book2 book3 book4 book5' },
 { id: 'furnace',name: 'FURNACE',x: 352,y: 52,w: 132,ids: 'clock toolHammer toolChisel toolTongs furnace coalScuttle rugCorner' },
 { id: 'assay',name: 'ASSAY BENCH',x: 488,y: 52,w: 232,ids: 'window scale assayBench cabinet wallChart reagentAcid reagentFlux reagentBorax floorboard' },
 { id: 'observatory',name: 'OBSERVATORY',x: 724,y: 52,w: 132,ids: 'orrery cage winch' },
 { id: 'steam',name: 'STEAM & VAULT',x: 860,y: 52,w: 92,ids: 'valve grate pipeGauge fuseBox doorPlate' },
 { id: 'exit',name: 'EXIT DOOR',x: 956,y: 52,w: 308,ids: 'door dial keypad padlock' },
];
export function zoneOf(hs) {
 const z = ZONES.find(z => z.ids.split(' ').includes(hs.id));
 if (z) return z.id;
 return (ZONES.find(z => hs.x >= z.x && hs.x < z.x + z.w) || ZONES[5]).id;
}
export function cageY(s) {
 const g = GEO.cage;
 return g.upY + (g.downY - g.upY) * s.cageAnim;
}
export function hotspots(s) {
 const g = GEO;
 const hs = [
  { id: 'bookshelf',x: g.bookshelf.x,y: g.bookshelf.y,w: g.bookshelf.w,h: g.bookshelf.h,label: 'Ledger bookshelf' },
  { id: 'portrait',x: g.portrait.x,y: g.portrait.y,w: g.portrait.w,h: g.portrait.h,label: 'Founder’s portrait' },
  { id: 'deskTop',x: g.desk.x,y: g.desk.y - 24,w: 120,h: 26,label: 'Assayer’s desk' },
  { id: 'drawer',x: g.desk.x + 10,y: g.desk.y + 12,w: 104,h: 52,label: 'Desk drawer' },
  { id: 'strongbox',x: g.desk.x + g.desk.w - 68,y: g.desk.y - 42,w: 60,h: 40,label: 'Desk strongbox' },
  { id: 'ledgerStack',x: 176,y: 240,w: 52,h: 22,label: 'Ledger stack' },
  { id: 'teaCup',x: 224,y: 238,w: 28,h: 26,label: 'Cold tea' },
  { id: 'clock',x: g.clock.cx - 46,y: g.clock.cy - 46,w: 92,h: 100,label: 'Wall clock' },
  { id: 'furnace',x: g.furnace.x,y: g.furnace.y - 44,w: g.furnace.w,h: g.furnace.h + 44,label: 'Furnace' },
  { id: 'coalScuttle',x: 336,y: 296,w: 44,h: 52,label: 'Coal scuttle' },
  { id: 'window',x: g.window.x - 6,y: g.window.y - 6,w: g.window.w + 12,h: g.window.h + 16,label: 'Barred window' },
  { id: 'scale',x: g.scale.x + 6,y: g.scale.y - 116,w: g.scale.w - 12,h: 124,label: 'Balance scale' },
  { id: 'cabinet',x: g.cabinet.x - 8,y: g.cabinet.y,w: g.cabinet.w + 16,h: g.cabinet.h,label: 'Wall cabinet' },
  { id: 'cage',x: g.cage.x,y: cageY(s),w: g.cage.w,h: g.cage.h,label: 'Hanging cage' },
  { id: 'winch',x: g.winch.x - 4,y: g.winch.y - 4,w: 56,h: 74,label: 'Winch' },
  { id: 'valve',x: g.pipe.x - 22,y: HUD_H + 118,w: 74,h: 84,label: 'Steam valve' },
  { id: 'grate',x: g.grate.x,y: g.grate.y - 18,w: g.grate.w,h: 36,label: 'Floor grate' },
  { id: 'fuseBox',x: g.fuseBox.x - 6,y: g.fuseBox.y - 6,w: g.fuseBox.w + 12,h: g.fuseBox.h + 22,label: 'Fuse box' },
  { id: 'door',x: g.door.x,y: g.door.y,w: g.door.w,h: g.door.h,label: 'Vault door' },
  { id: 'dial',x: g.door.x + g.door.w / 2 - 96,y: g.door.y + g.door.h / 2 - 22,w: 124,h: 132,label: 'Dial lock' },
  { id: 'keypad',x: g.door.x + g.door.w - 92,y: g.door.y + g.door.h / 2 - 74,w: 82,h: 140,label: 'Keypad lock' },
  { id: 'padlock',x: g.door.x + 8,y: g.door.y + g.door.h * 0.4,w: 72,h: 110,label: 'Chain padlock' },
  { id: 'portraitWatch',x: 234,y: 146,w: 30,h: 30,label: 'The painted watch' },
  { id: 'toolHammer',x: g.toolRack.x + 4, y: g.toolRack.y + 17,w: 20,h: 37,label: 'Assay hammer' },
  { id: 'toolChisel',x: g.toolRack.x + 22,y: g.toolRack.y + 17,w: 20,h: 37,label: 'Cold chisel' },
  { id: 'toolTongs', x: g.toolRack.x + 40,y: g.toolRack.y + 17,w: 20,h: 37,label: 'Furnace tongs' },
  { id: 'wallChart',x: g.wallChart.x - 2,y: g.wallChart.y,w: g.wallChart.w + 4,h: g.wallChart.h,label: 'Assay wall chart' },
  { id: 'reagentAcid', x: g.reagents.x - 2,     y: g.reagents.y - 4,w: 20,h: 42,label: 'Reagent: acid' },
  { id: 'reagentFlux', x: g.reagents.x + 18,    y: g.reagents.y - 4,w: 20,h: 42,label: 'Reagent: flux' },
  { id: 'reagentBorax',x: g.reagents.x + 38,    y: g.reagents.y - 4,w: 20,h: 42,label: 'Reagent: borax' },
  { id: 'assayBench',x: g.scale.x,y: 238,w: g.scale.w,h: 34,label: 'Assay bench — 6 samples' },
  { id: 'pipeGauge',x: 862,y: 262,w: 42,h: 42,label: 'Steam gauge' },
  { id: 'rugCorner',x: 318,y: 362,w: 64,h: 30,label: 'Rug corner' },
  { id: 'floorboard',x: 648,y: 354,w: 76,h: 26,label: 'Loose floorboard' },
  { id: 'doorPlate',x: 906,y: 252,w: 44,h: 30,label: 'Vault door plate' },
  { id: 'orrery',x: 622,y: 238,w: 156,h: 112,label: 'Brass orrery' },
 ];
 for (let i = 0;i < 6;i++) {
  hs.push({
   id: 'book' + i,bookIndex: i,
   x: g.bookshelf.x + 12 + i * 17.5,y: g.bookshelf.y + 76,w: 17,h: 54,
   label: ['Crimson ledger','Ruby ledger','Amber ledger','Jade ledger','Sapphire ledger','Violet ledger'][i],
  });
 }
 for (const sc of SCARABS) {
  if (!s.scarabs.has(sc.id)) {
   hs.push({ id: 'scarab:' + sc.id,x: sc.x - 14,y: sc.y - 14,w: 28,h: 28,label: 'Something golden…' });
  }
 }
 return hs;
}
export function currentObjective(s) {
 return OBJECTIVES.find(o => !s.objectivesDone.has(o.id))
  || { id: 'done',text: 'Escaped — the vault is behind you' };
}
function drawOrrery(ctx,s,t){
 const x=699,y=296,tt=s.a11y.calm?0.6:t;
 glowDot(ctx,x,y-26,150,'rgba(255,205,110,0.95)',s.flags.orreryAligned?0.75:0.5);
 ctx.fillStyle=grad(ctx,x-86,y+34,172,20,[[0,PAL.woodLight],[1,PAL.woodDark]]);
 ctx.beginPath();ctx.ellipse(x,y+42,88,15,0,0,6.283);ctx.fill();
 ctx.strokeStyle=PAL.brass;ctx.lineWidth=2.4;ctx.stroke();
 ctx.fillStyle='#4d3517';ctx.fillRect(x-52,y+50,104,10);
 ctx.strokeStyle=PAL.brassDark;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y+40);ctx.lineTo(x,y-16);ctx.stroke();
 ctx.fillStyle=PAL.brass;ctx.beginPath();ctx.ellipse(x,y+40,34,8,0,0,6.283);ctx.fill();
 for(const[rx,ry,sp,col,pr]of[[96,30,0.5,'#7fb2d9',8],[72,23,-0.8,'#e8a06a',7],[46,15,1.3,'#f2e3c2',6],[26,9,-1.7,'#d98a9a',5]]){
 ctx.strokeStyle=s.flags.orreryAligned?PAL.goldLight:PAL.brass;ctx.lineWidth=2.4;
 ctx.beginPath();ctx.ellipse(x,y-26,rx,ry,-0.16,0,6.283);ctx.stroke();
 ctx.strokeStyle='rgba(255,224,154,0.4)';ctx.lineWidth=1.2;
 ctx.beginPath();ctx.ellipse(x,y-26,rx*0.94,ry*0.9,-0.16,0,6.283);ctx.stroke();
 const a=tt*sp+rx,px=x+Math.cos(a)*rx,py=y-26+Math.sin(a)*ry;
 ctx.strokeStyle='rgba(232,179,85,0.75)';ctx.lineWidth=1.8;
 ctx.beginPath();ctx.moveTo(x,y-26);ctx.lineTo(px,py);ctx.stroke();
 glowDot(ctx,px,py,pr*3,'rgba(255,220,160,0.9)',0.5);
 ctx.fillStyle=col;ctx.beginPath();ctx.arc(px,py,pr,0,6.283);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,0.65)';ctx.beginPath();ctx.arc(px-pr*0.35,py-pr*0.35,pr*0.32,0,6.283);ctx.fill();}
 glowDot(ctx,x,y-26,58,'rgba(255,214,120,0.98)',0.9);
 ctx.fillStyle='#ffdf8e';ctx.beginPath();ctx.arc(x,y-26,15,0,6.283);ctx.fill();
 ctx.fillStyle='#fff6da';ctx.beginPath();ctx.arc(x-4,y-31,7,0,6.283);ctx.fill();
 ctx.fillStyle='rgba(7,16,24,0.78)';rr(ctx,x-92,y+56,184,15,7);ctx.fill();
 ctx.fillStyle=PAL.goldLight;ctx.font='bold 10px Georgia';ctx.textAlign='center';
 ctx.fillText('BRASS ORRERY — ALIGN PLANETS',x,y+67);
}
export function drawRoom(ctx,s,t) {
 const g = GEO;
 drawWall(ctx,W,HUD_H,FLOOR_Y);
 drawFloor(ctx,W,FLOOR_Y,INV_Y);
 drawRug(ctx,699,378);
 if (s.flags.beamOn) {
  ctx.save();ctx.globalAlpha = 0.55 + 0.2 * Math.sin(t * 3);
  ctx.strokeStyle = '#bfe3ff';ctx.lineWidth = 7;ctx.lineCap = 'round';
  ctx.beginPath();ctx.moveTo(544,120);ctx.lineTo(699,280);ctx.stroke();
  ctx.strokeStyle = '#ffffff';ctx.lineWidth = 2.4;
  ctx.beginPath();ctx.moveTo(544,120);ctx.lineTo(699,280);ctx.stroke();
  ctx.restore();
  glowDot(ctx,699,280,64,'rgba(160,210,255,0.9)',0.65);
 }
 ctx.save();
 ctx.translate(686,367);ctx.rotate(s.flags.floorboardOpen?-0.06:0);
 ctx.fillStyle = s.flags.floorboardOpen?'#3d2817':'#4a3420';
 rr(ctx,-38,-9,76,18,3);ctx.fill();
 ctx.strokeStyle = 'rgba(0,0,0,0.5)';ctx.lineWidth = 1.4;rr(ctx,-38,-9,76,18,3);ctx.stroke();
 ctx.fillStyle = PAL.steel;
 ctx.beginPath();ctx.arc(30,0,2.4,0,6.283);ctx.fill();
 ctx.restore();
 ctx.fillStyle = PAL.burgundyLight;
 ctx.beginPath();
 ctx.moveTo(322,390);ctx.lineTo(366,366);ctx.lineTo(380,390);
 ctx.closePath();ctx.fill();
 ctx.strokeStyle = PAL.brassDark;ctx.lineWidth = 1.6;ctx.stroke();
 if (!s.inventory.includes('magnifier')) {
  glowDot(ctx,350,380,26,'rgba(190,225,240,0.9)',0.45 + 0.15 * Math.sin(t * 3));
  drawItemIcon(ctx,'magnifier',350,380,22);
 }
 const sway = Math.sin(t * 0.7) * 6;
 ctx.strokeStyle = 'rgba(20,16,10,0.9)';ctx.lineWidth = 2.5;
 ctx.beginPath();ctx.moveTo(430,HUD_H);ctx.lineTo(430 + sway,HUD_H + 34);ctx.stroke();
 glowDot(ctx,430 + sway,HUD_H + 52,130,'rgba(255,205,120,0.75)',0.34);
 ctx.fillStyle = PAL.brassDark;
 ctx.beginPath();ctx.moveTo(430 + sway - 20,HUD_H + 48);ctx.lineTo(430 + sway + 20,HUD_H + 48);
 ctx.lineTo(430 + sway + 8,HUD_H + 32);ctx.lineTo(430 + sway - 8,HUD_H + 32);ctx.closePath();ctx.fill();
 ctx.fillStyle = PAL.fireHot;
 ctx.beginPath();ctx.arc(430 + sway,HUD_H + 52,6,0,6.283);ctx.fill();
 drawWindow(ctx,g.window.x,g.window.y,g.window.w,g.window.h,t);
 drawBookshelf(ctx,g.bookshelf.x,g.bookshelf.y,g.bookshelf.w,g.bookshelf.h,s.booksPulled,s.flags.booksSolved);
 drawPortrait(ctx,g.portrait.x,g.portrait.y,g.portrait.w,g.portrait.h,s.flags.portraitSeen);
 drawClock(ctx,g.clock.cx,g.clock.cy,g.clock.r,s.clock.hour,s.clock.minute,
  s.flags.gearFitted,s.flags.clockSolved,t);
 drawToolRack(ctx,g.toolRack.x,g.toolRack.y,g.toolRack.w,g.toolRack.h,s.toolsTaken);
 drawCabinet(ctx,g.cabinet.x,g.cabinet.y,g.cabinet.w,g.cabinet.h,s.flags.cabinetOpen);
 drawReagentShelf(ctx,g.reagents.x,g.reagents.y,s.readClues);
 drawWallChart(ctx,g.wallChart.x,g.wallChart.y,g.wallChart.w,g.wallChart.h);
 drawFurnace(ctx,g.furnace.x,g.furnace.y,g.furnace.w,g.furnace.h,
  s.flags.furnaceLit,s.flags.waxMelted?'gone':(s.flags.furnaceLit?'melting':'solid'),t);
 drawCoalScuttle(ctx,g.coal.x,g.coal.y,s.inventory.includes('quartz'));
 drawDesk(ctx,g.desk.x,g.desk.y,g.desk.w,g.desk.h,
  s.flags.drawerOpen,s.flags.strongboxOpen,true,t);
 drawTeaCup(ctx,238,252);
 const tilt = s.flags.scaleSolved?0
  :Math.max(-0.16,Math.min(0.16,(s.scaleWeights - 79) * 0.004)) * (s.flags.goldPlaced?1:0.35);
 drawScaleTable(ctx,g.scale.x,g.scale.y,g.scale.w,g.scale.h,tilt,
  s.flags.goldPlaced,s.scaleWeights,s.flags.scaleSolved);
 drawAssayTray(ctx,g.assayTray.x,g.assayTray.y,g.assayTray.w,
  s.assayStamped.size,COUNTS.samples);
 drawTelescope(ctx,t);
 drawOrrery(ctx,s,t);
 drawValvePipe(ctx,g.pipe.x,g.pipe.top,FLOOR_Y,s.flags.valveOiled,s.flags.valveTurned,s.valveAnim);
 drawPipeGauge(ctx,883,282,s.flags.valveTurned);
 drawGrate(ctx,g.grate.x,g.grate.y,g.grate.w,s.flags.valveTurned,
  s.flags.valveTurned && !s.flags.crankTaken,t);
 drawCage(ctx,g.cage.x,cageY(s),g.cage.w,g.cage.h,s.flags.cageDown,
  s.flags.cageDown && !s.flags.silverTaken,t);
 drawWinch(ctx,g.winch.x,g.winch.y,s.flags.crankFitted);
 drawFuseBox(ctx,g.fuseBox.x,g.fuseBox.y,g.fuseBox.w,g.fuseBox.h,s.flags.powerOn);
 drawSafeDynamo(ctx,s,t);
 drawVaultDoor(ctx,g.door.x,g.door.y,g.door.w,g.door.h,s.locks,
  s.dialAngle,s.flags.dialHandleFitted,s.doorAnim,s.flags.powerOn,t);
 ctx.strokeStyle=PAL.brass;ctx.lineWidth=5;ctx.beginPath();
 ctx.ellipse(g.door.x+g.door.w/2,g.door.y+118,g.door.w/2-6,104,0,3.14,0);ctx.stroke();
 ctx.lineWidth=2;ctx.beginPath();
 ctx.ellipse(g.door.x+g.door.w/2,g.door.y+118,g.door.w/2-18,94,0,3.14,0);ctx.stroke();
 ctx.fillStyle=PAL.brassLight;
 for(let i=0;i<11;i++){const a=3.14-i/10*3.14;
  ctx.beginPath();ctx.arc(g.door.x+g.door.w/2+Math.cos(a)*(g.door.w/2-12),g.door.y+118-Math.sin(a)*99,2.8,0,6.283);ctx.fill();}
 ctx.font='bold 10px Georgia';ctx.textAlign='center';ctx.fillStyle=PAL.goldLight;
 ctx.fillText('ASTRAL DIAL',g.door.x+116,g.door.y+g.door.h-8);
 ctx.fillText('KEYPAD',g.door.x+g.door.w-51,g.door.y+g.door.h-8);
 for (const sc of SCARABS) drawScarab(ctx,sc.x,sc.y,9,t,s.scarabs.has(sc.id));
 if (!s.panel || s.panel.kind==='intro') {
  ctx.font='bold 8.5px Georgia';ctx.textAlign='center';
  hotspots(s).filter(h=>!h.id.startsWith('scarab')).forEach((h,i)=>{
  const mx=Math.min(1268,h.x+11),my=Math.max(56,h.y+11);
  ctx.fillStyle='rgba(7,16,24,0.82)';ctx.beginPath();ctx.arc(mx,my,9,0,6.283);ctx.fill();
  ctx.strokeStyle='rgba(255,224,154,0.9)';ctx.lineWidth=1.3;ctx.stroke();
  ctx.fillStyle=PAL.goldLight;ctx.fillText(String(i+1),mx,my+3);});
 }
 ctx.fillStyle = 'rgba(239,230,210,0.35)';
 for (const p of s.dust) {
  ctx.globalAlpha = 0.12 + 0.2 * Math.abs(Math.sin(t * 0.6 + p.seed));
  ctx.beginPath();ctx.arc(p.x + Math.sin(t * 0.3 + p.seed) * 8,p.y + Math.cos(t * 0.22 + p.seed) * 5,1.4,0,6.283);ctx.fill();
 }
 ctx.globalAlpha = 1;
 for (const p of s.particles) {
  const life = 1 - p.age / p.ttl;
  if (p.kind === 'steam') {
   ctx.fillStyle = `rgba(220,235,240,${0.32 * life})`;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r * (1 + p.age * 1.6),0,6.283);ctx.fill();
  } else if (p.kind === 'ember') {
   ctx.fillStyle = `rgba(255,${140 + Math.floor(80 * life)},60,${life})`;
   ctx.beginPath();ctx.arc(p.x,p.y,2.2 * life + 0.6,0,6.283);ctx.fill();
  } else {
   ctx.fillStyle = `rgba(255,226,154,${life})`;
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.age * 4);
   ctx.beginPath();
   ctx.moveTo(0,-5);ctx.quadraticCurveTo(1.2,-1.2,5,0);
   ctx.quadraticCurveTo(1.2,1.2,0,5);ctx.quadraticCurveTo(-1.2,1.2,-5,0);
   ctx.quadraticCurveTo(-1.2,-1.2,0,-5);
   ctx.fill();ctx.restore();
  }
 }
 if (s.hover && !s.panel) {
  const hs = s.hover;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,224,154,0.85)';ctx.lineWidth = 2;
  ctx.setLineDash([6,4]);ctx.lineDashOffset = -t * 22;
  rr(ctx,hs.x,hs.y,hs.w,hs.h,6);ctx.stroke();
  ctx.restore();
  ctx.font = 'bold 13px Georgia';
  const tw = ctx.measureText(hs.label).width + 20;
  const lx = Math.max(6,Math.min(W - tw - 6,hs.x + hs.w / 2 - tw / 2));
  const ly = Math.max(HUD_H + 4,hs.y - 30);
  ctx.fillStyle = 'rgba(11,22,34,0.92)';rr(ctx,lx,ly,tw,24,12);ctx.fill();
  ctx.strokeStyle = PAL.brass;ctx.lineWidth = 1.2;rr(ctx,lx,ly,tw,24,12);ctx.stroke();
  ctx.fillStyle = PAL.cream;ctx.textAlign = 'center';
  ctx.fillText(hs.label,lx + tw / 2,ly + 16);
 }
 if (s.stallTarget && !s.panel) {
  const p = 0.5 + 0.5 * Math.sin(t * 4);
  glowDot(ctx,s.stallTarget.x,s.stallTarget.y,30 + 10 * p,'rgba(255,226,154,0.9)',0.5 * p);
  ctx.fillStyle = PAL.goldLight;ctx.font = '16px Georgia';ctx.textAlign = 'center';
  ctx.fillText('✦',s.stallTarget.x,s.stallTarget.y + 5);
 }
 if (s.heat > 30) {
  const hg = ctx.createRadialGradient(412,300,30,412,300,560);
  hg.addColorStop(0,`rgba(255,110,30,${(s.heat - 30) / 540})`);
  hg.addColorStop(1,'rgba(255,80,20,0)');
  ctx.fillStyle = hg;ctx.fillRect(0,HUD_H,W,INV_Y - HUD_H);
 }
 if (s.a11y.contrast) { ctx.fillStyle = 'rgba(255,240,200,0.07)';ctx.fillRect(0,HUD_H,W,INV_Y - HUD_H);}
 const vg = ctx.createRadialGradient(W / 2,H / 2,H * 0.55,W / 2,H / 2,W * 0.72);
 vg.addColorStop(0,'rgba(0,0,0,0)');
 vg.addColorStop(1,'rgba(2,10,18,0.30)');
 ctx.fillStyle = vg;ctx.fillRect(0,HUD_H,W,INV_Y - HUD_H);
}
export const MODE_LABELS = { story: 'STORY',timed: 'TIMED 10:00',nohint: 'NO-HINT' };
export function drawHUD(ctx,s,t) {
 ctx.fillStyle = grad(ctx,0,0,W,HUD_H,[[0,'#1d3038'],[1,'#12222a']]);
 ctx.fillRect(0,0,W,HUD_H);
 ctx.fillStyle = PAL.brassDark;ctx.fillRect(0,HUD_H - 2,W,2);
 ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 18px Georgia';ctx.textAlign = 'left';
 ctx.fillText('✦ ' + TITLE,16,24);
 ctx.fillStyle = 'rgba(239,230,210,0.72)';ctx.font = 'bold 10.5px Georgia';
 ctx.fillText(`${MODE_LABELS[s.mode]} · night #${s.variant.seed}/${COUNTS.seeds} · ${COUNTS.hotspots} hotspots · ${COUNTS.feats} feats`,16,40);
 const obj = currentObjective(s);
 ctx.fillStyle = 'rgba(239,230,210,0.95)';ctx.font = '15px Georgia';ctx.textAlign = 'center';
 ctx.fillText('▸ ' + obj.text,W / 2 + 36,24);
 ctx.fillStyle = 'rgba(239,230,210,0.65)';ctx.font = '10.5px Georgia';
 ctx.fillText(`objective ${Math.min(s.objectivesDone.size + 1, COUNTS.objectives)}/${COUNTS.objectives}` + ` · assay ${s.assayStamped.size}/${COUNTS.samples}` + ` · locks ${[s.locks.chain, s.locks.keypad, s.locks.dial].filter(Boolean).length}/3`,
  W / 2 + 36,40);
 const shown = s.mode === 'timed'?Math.max(0,600 - s.elapsed):s.elapsed;
 const mm = String(Math.floor(shown / 60)).padStart(2,'0');
 const ss = String(Math.floor(shown % 60)).padStart(2,'0');
 ctx.textAlign = 'right';ctx.font = 'bold 15px Georgia';
 ctx.fillStyle = (s.mode === 'timed' && shown < 60)?PAL.red:PAL.cream;
 ctx.fillText(`${s.mode === 'timed'?'⏳':''}${mm}:${ss}`,872,29);
 ctx.fillStyle = PAL.gold;ctx.fillText(`✦ ${s.scarabs.size}/${COUNTS.scarabs}`,934,29);
 ctx.fillStyle = PAL.brassLight;ctx.fillText(`★ ${s.achievements.size}/${COUNTS.feats}`,1024,29);
 ctx.fillStyle = s.heat > 75?PAL.red:PAL.amber;ctx.font = 'bold 11px Georgia';
 ctx.fillText(`🌡 ${Math.round(s.heat)}° · ⚡${Math.round(s.charge || 0)}%`,1024,42);
 s.hudButtons = [
  { id: 'hint',x: 1032,y: 8,w: 50,h: 30,label: s.mode === 'nohint'?'? —':'? Hint' },
  { id: 'side',x: 1086,y: 8,w: 62,h: 30,label: s.side?'☰ Map ✓':'☰ Map' },
  { id: 'journal',x: 1152,y: 8,w: 66,h: 30,label: 'Journal' },
  { id: 'sound',x: 1222,y: 8,w: 46,h: 30,label: s.muted?'✕♪':'♪' },
 ];
 for (const b of s.hudButtons) {
  const hov = s.mouse.x >= b.x && s.mouse.x <= b.x + b.w && s.mouse.y >= b.y && s.mouse.y <= b.y + b.h;
  ctx.fillStyle = hov?'#2c4a54':'#1b323c';
  rr(ctx,b.x,b.y,b.w,b.h,8);ctx.fill();
  ctx.strokeStyle = PAL.brassDark;ctx.lineWidth = 1.2;rr(ctx,b.x,b.y,b.w,b.h,8);ctx.stroke();
  ctx.fillStyle = PAL.cream;ctx.font = 'bold 12.5px Georgia';ctx.textAlign = 'center';
  ctx.fillText(b.label,b.x + b.w / 2,b.y + 20);
 }
}
export function inventorySlots(s) {
 const slots = [];
 const slotW = 58,gap = 4,startX = 112;
 for (let i = 0;i < COUNTS.items;i++) {
  slots.push({ index: i,x: startX + i * (slotW + gap),y: INV_Y + 8,w: slotW,h: 62 });
 }
 return slots;
}
export function drawInventory(ctx,s,t) {
 ctx.fillStyle = grad(ctx,0,INV_Y,W,H - INV_Y,[[0,'#16262e'],[1,'#0d1a20']]);
 ctx.fillRect(0,INV_Y,W,H - INV_Y);
 ctx.fillStyle = PAL.brassDark;ctx.fillRect(0,INV_Y,W,2);
 ctx.fillStyle = PAL.brassLight;ctx.font = 'bold 12.5px Georgia';ctx.textAlign = 'left';
 ctx.fillText('INVENTORY',14,INV_Y + 26);
 ctx.fillStyle = 'rgba(239,230,210,0.75)';ctx.font = 'bold 11px Georgia';
 ctx.fillText(`${s.inventory.length}/${COUNTS.items} items`,14,INV_Y + 42);
 ctx.fillStyle = 'rgba(239,230,210,0.55)';ctx.font = '9.5px Georgia';
 ctx.fillText('click=use · again=inspect',14,INV_Y + 56);
 ctx.fillText('item+item=combine',14,INV_Y + 68);
 const slots = inventorySlots(s);
 slots.forEach((slot,i) => {
  const itemId = s.inventory[i];
  const selected = itemId && s.selected === itemId;
  ctx.fillStyle = selected?'#2c4a3a':'rgba(255,255,255,0.045)';
  rr(ctx,slot.x,slot.y,slot.w,slot.h,7);ctx.fill();
  ctx.strokeStyle = selected?PAL.green:'rgba(232,179,85,0.4)';
  ctx.lineWidth = selected?2.4:1.1;
  rr(ctx,slot.x,slot.y,slot.w,slot.h,7);ctx.stroke();
  if (itemId) {
   drawItemIcon(ctx,itemId,slot.x + slot.w / 2,slot.y + 23,30);
   ctx.fillStyle = PAL.cream;ctx.font = 'bold 9px Georgia';ctx.textAlign = 'center';
   ctx.fillText(ITEMS[itemId].short,slot.x + slot.w / 2,slot.y + 54);
  }
 });
 if (s.flying) {
  const f = s.flying;
  const k = Math.min(1,f.age / 0.65);
  const ease = 1 - Math.pow(1 - k,3);
  const x = f.fromX + (f.toX - f.fromX) * ease;
  const y = f.fromY + (f.toY - f.fromY) * ease - Math.sin(k * Math.PI) * 60;
  glowDot(ctx,x,y,40,'rgba(255,226,154,0.9)',0.7);
  drawItemIcon(ctx,f.itemId,x,y,40 - 10 * k);
 }
 if (s.message && s.messageAge < 6) {
  const alpha = s.messageAge > 5?6 - s.messageAge:1;
  ctx.save();ctx.globalAlpha = alpha;
  ctx.font = (s.a11y.large?'19px':'15px') + ' Georgia';
  const tw = Math.min(1120,ctx.measureText(s.message).width + 44);
  const mx = W / 2 - tw / 2,my = INV_Y - 42;
  ctx.fillStyle = 'rgba(7,16,24,0.93)';rr(ctx,mx,my,tw,34,17);ctx.fill();
  ctx.strokeStyle = PAL.brass;ctx.lineWidth = 1.4;rr(ctx,mx,my,tw,34,17);ctx.stroke();
  ctx.fillStyle = PAL.cream;ctx.textAlign = 'center';
  ctx.fillText(s.message,W / 2,my + 22,tw - 30);
  ctx.restore();
 }
 if (s.toast && s.toastAge < 4) {
  const alpha = s.toastAge > 3.2?(4 - s.toastAge) / 0.8:1;
  ctx.save();ctx.globalAlpha = alpha;
  const tw = 330,tx = W - tw - 18,ty = HUD_H + 14;
  ctx.fillStyle = 'rgba(20,52,35,0.95)';rr(ctx,tx,ty,tw,54,10);ctx.fill();
  ctx.strokeStyle = PAL.gold;ctx.lineWidth = 1.6;rr(ctx,tx,ty,tw,54,10);ctx.stroke();
  ctx.fillStyle = PAL.goldLight;ctx.font = 'bold 12px Georgia';ctx.textAlign = 'left';
  ctx.fillText('★ FEAT UNLOCKED',tx + 16,ty + 21);
  ctx.fillStyle = PAL.cream;ctx.font = 'bold 16px Georgia';
  ctx.fillText(s.toast,tx + 16,ty + 42);
  ctx.restore();
 }
}
