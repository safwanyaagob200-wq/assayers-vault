import { ITEMS, HINTS, JOURNAL_SEED, CLUES, COUNTS, ASSAY_SAMPLES } from './story.js';
import { sfx, startFurnaceLoop } from './audio.js';
import { GEO, inventorySlots } from './room.js';
export const BOOK_ORDER = [1,2,3,4]; // Ruby, Amber, Jade, Sapphire
export const KEYPAD_CODE = '7935';
export const DIAL_SEQUENCE = [0,1,2,3]; // Sun, Moon, Star, Comet
export const CLOCK_TARGET = { hour: 7, minute: 35 };
export const TIMED_LIMIT = 600;
export const DIAL_NAMES2 = ['Sun', 'Moon', 'Star', 'Comet'];
export const BOOK_NAMES = ['Crimson', 'Ruby', 'Amber', 'Jade', 'Sapphire', 'Violet'];
export function variantFor(seed = 1) {
  const n = ((Math.abs(Math.floor(seed)) - 1) % 36 + 36) % 36;
  const times = [[7,35],[3,45],[9,20],[11,50],[5,15],[8,40]];
  const [hour, minute] = times[n % 6];
  const rot = (a, k) => a.map((_, i) => a[(i + k) % a.length]);
  return { seed: n + 1, hour, minute,
    time: hour + ':' + String(minute).padStart(2, '0'),
    code: '79' + String(minute).padStart(2, '0'),
    dialSeq: rot([0,1,2,3], Math.floor(n / 6) % 4),
    bookOrder: rot([1,2,3,4], n % 4) };
} // 10:00 before the furnace cools
export function newGame(seed = 1) {
  return {
    variant: variantFor(seed), heat: 18, best: 0, combos: 0, parts: [], hasSave: false,
    a11y: { contrast: false, large: false, calm: false },
    started: false, elapsed: 0, score: 0, hintsUsed: 0,
    mode: 'story', timedOut: false,
    inventory: [], selected: null,
    flags: {
      drawerOpen: false, cabinetOpen: false, valveOiled: false, valveTurned: false,
      crankTaken: false, crankFitted: false, cageDown: false, silverTaken: false,
      strongboxOpen: false, portraitSeen: false, gearFitted: false, clockSolved: false,
      booksSolved: false, powerOn: false, furnaceLit: false, waxMelted: false,
      goldPlaced: false, scaleSolved: false, dialHandleFitted: false, escaped: false,
      floorboardOpen: false, rugLifted: false, goldStamped: false,
      chartRevealed: false, orreryAligned: false,
    },
    locks: { chain: false, keypad: false, dial: false },
    clock: { hour: 12, minute: 0 },
    booksPulled: [], bookProgress: 0,
    keypadEntry: '', keypadError: 0,
    dialAngle: 0, dialTargetAngle: 0, dialProgress: 0,
    scaleWeights: 0,
    cageAnim: 0, doorAnim: 0, valveAnim: 0,
    scarabs: new Set(), achievements: new Set(), objectivesDone: new Set(),
    toolsTaken: new Set(), readClues: new Set(),
    assayStamped: new Set(), assaySelected: 0, assayMistakes: 0, assayMsg: '',
    hintIndex: -1, hintTier: 0,
    journal: [...JOURNAL_SEED],
    panel: null, panelButtons: [], hudButtons: [],
    hover: null, mouse: { x: -99, y: -99 },
    message: '', messageAge: 99, toast: '', toastAge: 99,
    particles: [], dust: makeDust(), flying: null,
    lastProgressAt: 0, stallTarget: null, muted: false,
    waxTimer: -1, steamTimer: 0,
  };
}
function makeDust() {
  const dust = [];
  for (let i = 0; i < 42; i++) {
    dust.push({ x: 30 + Math.random() * 1220, y: 60 + Math.random() * 320, seed: Math.random() * 9 });
  }
  return dust;
}
export function say(s, text) { s.message = text; s.messageAge = 0; }
export function progress(s) { s.lastProgressAt = s.elapsed; s.stallTarget = null; }
export function achieve(s, id, name) {
  if (s.achievements.has(id)) return;
  s.achievements.add(id);
  s.toast = name; s.toastAge = 0;
  sfx.achieve();
}
export function completeObjective(s, id) {
  s.objectivesDone.add(id);
  progress(s);
}
export function addJournal(s, title, body) {
  if (!s.journal.some(e => e.title === title)) s.journal.push({ title, body });
}
export function giveItem(s, itemId, fromX, fromY) {
  if (s.inventory.includes(itemId)) return;
  s.inventory.push(itemId);
  const slot = inventorySlots(s)[s.inventory.length - 1];
  s.flying = {
    itemId, fromX, fromY,
    toX: slot.x + slot.w / 2, toY: slot.y + 24, age: 0,
  };
  sfx.pickup();
  sparkle(s, fromX, fromY,10);
  say(s, `Picked up: ${ITEMS[itemId].name} — ${ITEMS[itemId].lore}`);
  achieve(s, 'firstFind', 'First Find');
  progress(s);
}
export function sparkle(s, x, y, n) {
  for (let i = 0; i < n; i++) {
    s.particles.push({
      kind: 'spark', x: x + (Math.random() - 0.5) * 40, y: y + (Math.random() - 0.5) * 30,
      vx: (Math.random() - 0.5) * 30, vy: -20 - Math.random() * 40,
      age: 0, ttl: 0.7 + Math.random() * 0.5, r: 3,
    });
  }
}
export function steamBurst(s, x, y, n = 26) {
  for (let i = 0; i < n; i++) {
    s.particles.push({
      kind: 'steam', x: x + (Math.random() - 0.5) * 24, y,
      vx: (Math.random() - 0.5) * 46, vy: -55 - Math.random() * 80,
      age: 0, ttl: 1.1 + Math.random() * 0.9, r: 7 + Math.random() * 9,
    });
  }
}
function has(s, itemId) { return s.inventory.includes(itemId); }
function needsItem(s, itemId, lockedText) {
  if (s.selected && s.selected !== itemId) {
    say(s, `That does nothing here.`);
    sfx.locked();
    return false;
  }
  if (!has(s, itemId)) { say(s, lockedText); sfx.locked(); return false; }
  s.selected = null;
  return true;
}
function readChartClue(s, key, clue) {
  const fresh = !s.readClues.has(key);
  s.readClues.add(key);
  addJournal(s, clue.title, clue.body);
  if (s.readClues.size >= 4 && !s.objectivesDone.has('chart')) {
    completeObjective(s, 'chart');
    achieve(s, 'chartReader', 'Chart Reader');
  }
  if (fresh) progress(s);
  return fresh;
}
function stampGoldBar(s, cx, cy) {
  s.flags.goldStamped = true;
  s.selected = null;
  sfx.clunk(); sparkle(s, cx, cy,14);
  achieve(s, 'hallmark', 'Hallmarked');
  say(s, 'Thock. Your hallmark bites the gold bar — true metal, truly marked.');
  progress(s);
}
export function clickHotspot(s, hs) {
  const f = s.flags;
  const cx = hs.x + hs.w / 2, cy = hs.y + hs.h / 2;
  if (hs.id.startsWith('scarab:')) {
    const id = hs.id.slice(7);
    s.scarabs.add(id);
    sfx.scarab(); sparkle(s, cx, cy,14);
    say(s, `Golden scarab found! (${s.scarabs.size}/${COUNTS.scarabs}) It was hiding in plain sight.`);
    if (s.scarabs.size === COUNTS.scarabs) {
      achieve(s, 'scarabAll', 'Scarab Collector');
      completeObjective(s, 'scarabs');
    }
    progress(s);
    return;
  }
  if (hs.bookIndex !== undefined) return clickBook(s, hs.bookIndex, cx, cy);
  switch (hs.id) {
    case 'drawer': {
      if (!f.drawerOpen) {
        f.drawerOpen = true; sfx.drawer();
        completeObjective(s, 'drawer');
        giveItem(s, 'brassKey', cx, cy);
        s.pendingNote = { item: 'assayNote', x: cx, y: cy };
      } else if (!has(s, 'assayNote')) {
        giveItem(s, 'assayNote', cx, cy);
        addJournal(s, CLUES.assayNote.title, CLUES.assayNote.body);
      } else say(s, 'Ledgers, twine, a stub of pencil. Nothing else.');
      break;
    }
    case 'toolHammer': case 'toolChisel': case 'toolTongs': {
      const itemId = { toolHammer: 'hammer', toolChisel: 'chisel', toolTongs: 'tongs' }[hs.id];
      if (!s.toolsTaken.has(itemId)) {
        s.toolsTaken.add(itemId);
        addJournal(s, CLUES.toolRack.title, CLUES.toolRack.body);
        giveItem(s, itemId, cx, cy);
        if (s.toolsTaken.size === 3) {
          completeObjective(s, 'tools');
          achieve(s, 'toolCollector', 'Tool Collector');
        }
      } else say(s, `The ${ITEMS[itemId].name.toLowerCase()}’s painted outline. You carry the real thing.`);
      break;
    }
    case 'wallChart': {
      readChartClue(s, 'chart', CLUES.wallChart);
      sfx.click();
      s.panel = { kind: 'note', note: CLUES.wallChart };
      break;
    }
    case 'reagentAcid': case 'reagentFlux': case 'reagentBorax': {
      const key = hs.id.replace('reagent', '').toLowerCase();
      const clue = CLUES[hs.id];
      readChartClue(s, key, clue);
      sfx.click();
      say(s, clue.body);
      break;
    }
    case 'assayBench': {
      if (s.selected === 'assayStamp' && has(s, 'goldBar') && !f.goldStamped) {
        stampGoldBar(s, cx, cy);
        break;
      }
      s.panel = { kind: 'assay' }; sfx.click();
      if (!s.assayMsg) {
        s.assayMsg = 'Six samples. Read the clues, stamp the true name. The wall chart teaches the tests.';
      }
      break;
    }
    case 'coalScuttle': {
      addJournal(s, CLUES.coalScuttle.title, CLUES.coalScuttle.body);
      if (!has(s, 'quartz')) {
        if (has(s, 'chisel') && (!s.selected || s.selected === 'chisel')) {
          s.selected = null; sfx.clunk(); sparkle(s, cx, cy - 14,10);
          achieve(s, 'quartzFinder', 'Quartz Finder');
          giveItem(s, 'quartz', cx, cy - 16);
        } else {
          say(s, 'Coal, and a lump of white quartz veined bright. A chisel would free it clean.');
          sfx.click();
        }
      } else say(s, 'Coal for the furnace. The quartz already rides in your pocket.');
      break;
    }
    case 'rugCorner': {
      f.rugLifted = true;
      addJournal(s, CLUES.rugNote.title, CLUES.rugNote.body);
      if (!has(s, 'magnifier')) {
        giveItem(s, 'magnifier', cx, cy);
      } else say(s, 'Under the rug: a chalk arrow pointing at the portrait. Read the watch closely.');
      break;
    }
    case 'floorboard': {
      addJournal(s, CLUES.floorboard.title, CLUES.floorboard.body);
      if (!f.floorboardOpen) {
        if ((has(s, 'hammer') || has(s, 'chisel')) && (!s.selected || s.selected === 'hammer' || s.selected === 'chisel')) {
          f.floorboardOpen = true; s.selected = null; sfx.drawer(); sparkle(s, cx, cy,8);
          say(s, 'The board lifts. Dust, a button, and chalk on the joist: “Weigh true.”');
          progress(s);
        } else {
          say(s, 'A floorboard lifts on one nail — but not by fingers. A tool would pry it.');
          sfx.locked();
        }
      } else say(s, '“Weigh true,” says the chalk. The house repeats itself.');
      break;
    }
    case 'pipeGauge': {
      addJournal(s, CLUES.pipeGauge.title, CLUES.pipeGauge.body);
      sfx.click();
      say(s, f.valveTurned
       ?'The gauge rests low now. Steam spent, grate drained.'
       :'The gauge trembles near the red — steam pressure floods the grate.');
      break;
    }
    case 'doorPlate': {
      addJournal(s, CLUES.doorPlate.title, CLUES.doorPlate.body);
      sfx.click();
      say(s, CLUES.doorPlate.body);
      break;
    }
    case 'ledgerStack': {
      sfx.book();
      say(s, 'Tonight’s ledger: six samples in, none stamped. The bench waits for your verdicts.');
      break;
    }
    case 'teaCup': {
      sfx.click();
      say(s, 'Cold tea, a ring on the ledger. The porter left in a hurry — or locked you in on purpose.');
      break;
    }
    case 'portraitWatch': {
      f.portraitSeen = true;
      if (has(s, 'magnifier')) {
        addJournal(s, CLUES.portraitWatch.title, CLUES.portraitWatch.body);
        achieve(s, 'keenEye', 'Keen Eye');
        sfx.click();
        s.panel = { kind: 'note', note: CLUES.portraitWatch };
      } else {
        addJournal(s, CLUES.portrait.title, CLUES.portrait.body);
        sfx.click();
        say(s, `His pocket watch reads ${s.variant.time}, painted needle-sharp. A magnifier would read the engraving.`);
      }
      progress(s);
      break;
    }
    case 'cabinet': {
      if (!f.cabinetOpen) {
        if (!needsItem(s, 'brassKey', 'Locked. Its plate is stamped like a cabinet…')) break;
        f.cabinetOpen = true; sfx.unlock();
        completeObjective(s, 'cabinet');
        say(s, 'The Brass Key turns. Inside: an oil can, matches, and a note.');
        s.pendingItems = [
          { item: 'oilCan', x: cx - 16, y: cy },
          { item: 'matches', x: cx + 16, y: cy },
        ];
        const note = { title: CLUES.cabinetNote.title, body: '“Ledger order tonight: ' +
          s.variant.bookOrder.map(i => BOOK_NAMES[i]).join(', ') + '. Pull, do not push. — M.”' };
        addJournal(s, note.title, note.body);
        s.panel = { kind: 'note', note };
      } else say(s, 'Acid, flux, patience. Ledger order: your journal.');
      break;
    }
    case 'valve': {
      if (!f.valveOiled) {
        if (!needsItem(s, 'oilCan', 'Rusted solid. It will not turn dry — it needs oil.')) break;
        f.valveOiled = true; sfx.valve();
        say(s, 'Oiled. Click the wheel again to turn it.');
        progress(s);
      } else if (!f.valveTurned) {
        f.valveTurned = true; s.valveAnim = 0.001; sfx.steam();
        steamBurst(s, GEO.pipe.x + 15,150,34);
        completeObjective(s, 'valve');
        achieve(s, 'plumber', 'Plumber of Steam');
        say(s, 'Steam screams; the grate drains.');
      } else say(s, 'The valve is open. The pipes tick as they cool.');
      break;
    }
    case 'grate': {
      if (!f.valveTurned) { say(s, 'Dark water under the bars. Something iron glints, too deep to reach.'); sfx.click(); }
      else if (!f.crankTaken) {
        f.crankTaken = true;
        giveItem(s, 'crank', cx, cy - 10);
      } else say(s, 'Drained and empty. It smells of pennies.');
      break;
    }
    case 'winch': {
      if (!f.crankFitted) {
        if (!needsItem(s, 'crank', 'A square socket, empty. This winch wants its crank.')) break;
        f.crankFitted = true; sfx.clunk();
        say(s, 'The crank seats with a clunk. Click the winch again to wind the cage down.');
        progress(s);
      } else if (!f.cageDown) {
        f.cageDown = true; sfx.crank();
        completeObjective(s, 'cage');
        say(s, 'Chain rattles, the cage sways down to hand height.');
      } else say(s, 'The cage is down. The winch rests.');
      break;
    }
    case 'cage': {
      if (!f.cageDown) { say(s, 'A hanging cage, high out of reach. Something bright glints inside.'); sfx.click(); }
      else if (!f.silverTaken) {
        f.silverTaken = true;
        giveItem(s, 'silverKey', cx, cy + 20);
      } else say(s, 'Empty bars. It held one secret and gave it up.');
      break;
    }
    case 'strongbox': {
      if (!f.strongboxOpen) {
        if (!needsItem(s, 'silverKey', 'A small bright lock. It wants a small bright key.')) break;
        f.strongboxOpen = true; sfx.unlock();
        completeObjective(s, 'strongbox');
        s.pendingItems = [
          { item: 'gear', x: cx - 14, y: cy },
          { item: 'starChart', x: cx + 14, y: cy },
        ];
        say(s, 'A gear and star chart; faded ink, a lens may wake it.');
        addJournal(s, CLUES.starChart.title, CLUES.starChart.body);
      } else say(s, 'Empty, but for the smell of machine oil.');
      break;
    }
    case 'portrait': {
      f.portraitSeen = true; sfx.click();
      if (has(s, 'magnifier') && (!s.selected || s.selected === 'magnifier')) {
        addJournal(s, CLUES.portraitWatch.title, CLUES.portraitWatch.body);
        achieve(s, 'keenEye', 'Keen Eye');
        s.panel = { kind: 'note', note: CLUES.portraitWatch };
      } else {
        addJournal(s, CLUES.portrait.title, CLUES.portrait.body);
        s.panel = { kind: 'note', note: CLUES.portrait };
      }
      progress(s);
      break;
    }
    case 'clock': {
      if (!f.gearFitted) {
        if (has(s, 'gear') && (!s.selected || s.selected === 'gear')) {
          f.gearFitted = true; s.selected = null; sfx.clunk();
          say(s, 'Gear meshed. Click the clock and set it.');
          progress(s);
          break;
        }
        say(s, `The hands hang loose — a gear is missing. The portrait’s watch reads ${s.variant.time}…`);
        sfx.locked();
        break;
      }
      s.panel = { kind: 'clock' }; sfx.click();
      break;
    }
    case 'bookshelf': {
      say(s, f.booksSolved
       ?'The niche behind the ledgers stands open and empty.'
       :'Six ledgers on the middle shelf. The cabinet note names tonight’s colours.');
      sfx.click();
      break;
    }
    case 'fuseBox': {
      if (!f.powerOn) {
        if (!needsItem(s, 'fuse', 'The fuse socket is empty. No power, no keypad.')) break;
        f.powerOn = true; sfx.keypadOk();
        completeObjective(s, 'power');
        say(s, 'The fuse seats — somewhere in the door, the keypad wakes with a chirp.');
      } else say(s, 'Power hums through the vault door. The keypad glows green.');
      break;
    }
    case 'furnace': {
      if (s.selected === 'tongs' && f.furnaceLit) {
        s.selected = null; sfx.click();
        say(s, 'The tongs dip into the coals and come out glowing. Nothing to grip but heat.');
        break;
      }
      if (!f.furnaceLit) {
        if (!needsItem(s, 'matches', 'Cold coals, wax on the crown. It wants a match.')) break;
        f.furnaceLit = true; s.waxTimer = 4; sfx.match();
        startFurnaceLoop();
        say(s, 'Coals catch; the wax begins to slump…');
        progress(s);
      } else if (!f.waxMelted) {
        say(s, 'The wax is melting — give it a few heartbeats.');
      } else {
        addJournal(s, CLUES.furnacePlate.title, CLUES.furnacePlate.body);
        say(s, 'The furnace breathes warm. ' + CLUES.furnacePlate.body);
      }
      break;
    }
    case 'orrery': {
      addJournal(s, CLUES.orrery.title, CLUES.orrery.body);
      if (!f.chartRevealed && has(s, 'magnifier') && has(s, 'starChart')) {
        combineItems(s, 'magnifier', 'starChart');
      }
      if (f.chartRevealed && !f.orreryAligned) {
        f.orreryAligned = true; sfx.dialStep(); sparkle(s, cx, cy - 20,16);
        completeObjective(s, 'orrery');
        achieve(s, 'astronomer', 'Night Astronomer');
        say(s, 'Brass planets swing into line: ' +
          s.variant.dialSeq.map(i => DIAL_NAMES2[i]).join(' → ') + '. Tonight’s sky order.');
        progress(s);
      } else if (!f.orreryAligned) {
        sfx.click();
        say(s, has(s, 'starChart')
         ?'The orrery’s lens slot is empty. Combine magnifier + star chart, then turn it.'
         :'A brass orrery — a pocket observatory. Its rings wait for a star chart and a lens.');
      } else say(s, 'The orrery turns slow and true: ' +
        s.variant.dialSeq.map(i => DIAL_NAMES2[i]).join(' → ') + '.');
      break;
    }
    case 'window': {
      sfx.click();
      addJournal(s, CLUES.window.title, CLUES.window.body);
      say(s, CLUES.window.body);
      break;
    }
    case 'deskTop': {
      say(s, 'Assay ledgers, a balance sheet, cold tea. The drawer and strongbox look more promising.');
      sfx.click();
      break;
    }
    case 'scale': {
      if (s.selected === 'assayStamp' && has(s, 'goldBar') && !f.goldStamped) {
        stampGoldBar(s, cx, cy);
        break;
      }
      if (!f.goldPlaced && has(s, 'goldBar') && (!s.selected || s.selected === 'goldBar')) {
        f.goldPlaced = true; s.selected = null; sfx.scale();
        say(s, 'Gold in the pan. Weigh true: 79.');
        progress(s);
      }
      s.panel = { kind: 'scale' }; sfx.click();
      break;
    }
    case 'keypad': {
      s.panel = { kind: 'keypad' }; sfx.click();
      break;
    }
    case 'dial': {
      if (!f.dialHandleFitted && has(s, 'dialHandle') && (!s.selected || s.selected === 'dialHandle')) {
        f.dialHandleFitted = true; s.selected = null; sfx.clunk();
        say(s, 'Handle seated. Turn as the sky turns.');
        progress(s);
      }
      s.panel = { kind: 'dial' }; sfx.click();
      break;
    }
    case 'padlock': {
      if (s.locks.chain) { say(s, 'The chain hangs open. One lock down.'); break; }
      if (!needsItem(s, 'ironKey', 'A heavy padlock on a heavier chain. It wants an iron key.')) break;
      s.locks.chain = true; sfx.chain();
      completeObjective(s, 'chain');
      sparkle(s, cx, cy,12);
      say(s, 'The Iron Door Key turns — the chain slithers to the floor.');
      checkAllLocks(s);
      break;
    }
    case 'door': {
      const open = [s.locks.chain, s.locks.keypad, s.locks.dial].filter(Boolean).length;
      if (open === 3 && !f.escaped) {
        f.escaped = true; sfx.door();
        completeObjective(s, 'escape');
        achieve(s, 'vaultBreaker', 'Vault Breaker');
        if (s.hintsUsed === 0) achieve(s, 'noHints', 'Sharp Eye');
        if (s.elapsed < 360) achieve(s, 'swift', 'Swift Assayer');
        s.score = computeScore(s);
        say(s, 'The great door swings wide on golden light…');
      } else if (!f.escaped) {
        sfx.locked();
        addJournal(s, CLUES.doorPlate.title, CLUES.doorPlate.body);
        say(s, `${open}/3 locks open. The chain wants iron, the keypad wants numbers, the dial wants the sky.`);
      }
      break;
    }
    default: sfx.click();
  }
}
export function combineItems(s, a, b) {
  const pair = [a, b].sort().join('+');
  const done = msg => { s.combos++; s.selected = null; achieve(s, 'combiner', 'Hands Together');
    sfx.dialStep(); say(s, msg); progress(s); return true; };
  if (pair === 'magnifier+starChart') {
    if (s.flags.chartRevealed) { say(s, 'Hidden ink already glows: ' +
      s.variant.dialSeq.map(i => DIAL_NAMES2[i]).join(' → ') + '. Align the orrery.'); return true; }
    s.flags.chartRevealed = true;
    addJournal(s, CLUES.orrery.title, CLUES.orrery.body);
    return done('Under the lens, hidden ink wakes on the star chart — take it to the brass orrery.');
  }
  if (pair === 'assayStamp+goldBar' && !s.flags.goldStamped) {
    s.combos++; achieve(s, 'combiner', 'Hands Together');
    stampGoldBar(s, GEO.scale.x + 84,254); return true;
  }
  if (pair === 'hammer+quartz') return done('A tap, not a smash: the quartz rings clear and true. Good ore.');
  if (pair === 'goldBar+tongs') return done(s.flags.furnaceLit
   ?'The tongs hold the gold near the coals. It only grows more itself.'
   :'Cold gold, cold tongs. The furnace would change the conversation.');
  say(s, `Those refuse to become one thing.`);
  sfx.locked(); return false;
}
export function scoreParts(s) {
  return [['Base',1500], ['Time',-Math.floor(s.elapsed)], ['Hints',-s.hintsUsed * 40],
    ['Scarabs', s.scarabs.size * 60], ['Assay', s.assayStamped.size * 50],
    ['Feats', s.achievements.size * 25], ['Cooled', s.timedOut?-300:0]];
}
const SETS = ['scarabs','achievements','objectivesDone','toolsTaken','readClues','assayStamped'];
export function serialize(s) {
  const o = { ...s, panel: null, hover: null, particles: [], dust: [], flying: null,
    panelButtons: [], hudButtons: [], pendingItems: null, pendingNote: null };
  for (const k of SETS) o[k] = [...s[k]];
  return JSON.stringify(o);
}
export function deserialize(json) {
  const o = JSON.parse(json), s = Object.assign(newGame(o.variant?.seed || 1), o);
  for (const k of SETS) s[k] = new Set(o[k] || []);
  s.dust = makeDust(); s.panel = null; return s;
}
const store = () => { try { return globalThis.localStorage; } catch { return null; } };
export function saveGame(s) { const l = store(); if (l && s.started && !s.flags.escaped)
  l.setItem('assayers-vault-save', serialize(s)); }
export function loadGame() { const l = store(); const j = l?.getItem('assayers-vault-save');
  return j?deserialize(j):null; }
export function bestScore(s) { const l = store(); if (!l) return s.best || 0;
  const b = Math.max(+l.getItem('assayers-vault-best') || 0, s?.score || 0);
  if (s?.score) l.setItem('assayers-vault-best', b); return b; }
export function computeScore(s) {
  return Math.max(100, scoreParts(s).reduce((a, [, v]) => a + v,0));
}
function clickBook(s, index, cx, cy) {
  const f = s.flags;
  if (f.booksSolved) { say(s, 'The ledgers rest. The niche gave up its gold.'); return; }
  const names = BOOK_NAMES;
  if (index === s.variant.bookOrder[s.bookProgress]) {
    s.bookProgress++;
    if (!s.booksPulled.includes(index)) s.booksPulled.push(index);
    sfx.book();
    if (s.bookProgress === s.variant.bookOrder.length) {
      f.booksSolved = true;
      completeObjective(s, 'books');
      achieve(s, 'librarian', 'Ledger Keeper');
      say(s, names[index] + ' clicks — a niche springs open behind the ledgers. A gold bar!');
      s.pendingItems = [{ item: 'goldBar', x: GEO.bookshelf.x + 59, y: GEO.bookshelf.y + 214 }];
      sparkle(s, GEO.bookshelf.x + 59, GEO.bookshelf.y + 214,12);
    } else {
      say(s, `${names[index]} pulls with a soft click. (${s.bookProgress}/4)`);
      progress(s);
    }
  } else {
    s.bookProgress = 0; s.booksPulled = [];
    sfx.wrong();
    say(s, `The ${names[index]} ledger thuds back. Tonight’s order resets — check the cabinet note.`);
  }
}
export function checkAllLocks(s) {
  if (s.locks.chain && s.locks.keypad && s.locks.dial) {
    say(s, 'All lamps green. Click the vault door.');
    sfx.win();
  }
}
export function panelAction(s, id) {
  const f = s.flags;
  if (id === 'close' || id === 'intro:start') { s.panel = null; sfx.click(); return; }
  if (id === 'ending:again') { s.restart = true; return; }
  if (id === 'seed:next') { s.variant = variantFor(s.variant.seed + 1); sfx.dialTick(); return; }
  if (id.startsWith('a11y:')) { const k = id.slice(5); s.a11y[k] = !s.a11y[k]; sfx.click(); return; }
  if (id.startsWith('mode:')) {
    s.mode = id.slice(5);
    sfx.click();
    return;
  }
  if (id === 'timeout:continue') {
    s.mode = 'story';
    s.panel = null;
    sfx.click();
    say(s, 'Furnace cooled; locks wait. Finish in Story.');
    return;
  }
  if (id.startsWith('assay:select:')) {
    s.assaySelected = parseInt(id.slice(13),10);
    sfx.click();
    return;
  }
  if (id.startsWith('assay:verdict:')) {
    const verdict = id.slice(14);
    const sample = ASSAY_SAMPLES[s.assaySelected];
    if (!sample || s.assayStamped.has(sample.id)) return;
    if (verdict === sample.answer) {
      s.assayStamped.add(sample.id);
      sfx.scale(); sparkle(s, GEO.scale.x + GEO.scale.w / 2,254,10);
      s.assayMsg = `✓ ${sample.name}: ${verdict}. ${sample.why} (${s.assayStamped.size}/${COUNTS.samples})`;
      progress(s);
      const next = ASSAY_SAMPLES.findIndex(x => !s.assayStamped.has(x.id));
      if (next >= 0) s.assaySelected = next;
      if (s.assayStamped.size === COUNTS.samples) {
        completeObjective(s, 'assay');
        achieve(s, 'assayMaster', 'Master Assayer');
        if (s.assayMistakes === 0) achieve(s, 'flawlessAssay', 'Flawless Bench');
        s.panel = null;
        s.pendingItems = [{ item: 'assayStamp', x: GEO.scale.x + GEO.scale.w / 2, y: 254 }];
        say(s, 'Six judged true — the Assay Stamp is yours.');
      }
    } else {
      s.assayMistakes++;
      sfx.wrong();
      s.assayMsg = `✗ Not ${verdict}. Re-read the clues — streak and heft never lie. (mistakes: ${s.assayMistakes})`;
    }
    return;
  }
  if (id.startsWith('key:')) {
    const k = id.slice(4);
    if (s.locks.keypad) return;
    if (!f.powerOn) { sfx.locked(); say(s, 'Dead keys. The keypad needs power — check the fuse box.'); return; }
    sfx.keypad();
    if (k === 'C') s.keypadEntry = '';
    else if (k === '⌫') s.keypadEntry = s.keypadEntry.slice(0,-1);
    else if (s.keypadEntry.length < 4) s.keypadEntry += k;
    if (s.keypadEntry.length === 4) {
      if (s.keypadEntry === s.variant.code) {
        s.locks.keypad = true; sfx.keypadOk();
        completeObjective(s, 'keypad');
        say(s, s.variant.code.split('').join('-') + '. The bolt retracts with a deep, satisfied clunk.');
        checkAllLocks(s);
      } else {
        s.keypadError = 0.6; s.heat = Math.min(100, s.heat + 12); sfx.wrong();
        say(s, 'Wrong code — furnace flares, room heats.');
        s.keypadEntry = '';
      }
    }
    return;
  }
  if (id === 'dial:left' || id === 'dial:right') {
    if (!f.dialHandleFitted) { sfx.locked(); say(s, 'No handle, no turn. Wax hides things — try the furnace.'); return; }
    if (s.locks.dial) return;
    s.dialTargetAngle += (id === 'dial:right'?1:-1) * (Math.PI / 4);
    sfx.dialTick();
    return;
  }
  if (id === 'dial:set') {
    if (!f.dialHandleFitted || s.locks.dial) return;
    const current = ((Math.round(-s.dialTargetAngle / (Math.PI / 4)) % 8) + 8) % 8;
    if (current === s.variant.dialSeq[s.dialProgress]) {
      s.dialProgress++; sfx.dialStep();
      if (s.dialProgress === s.variant.dialSeq.length) {
        s.locks.dial = true;
        completeObjective(s, 'dial');
        say(s, s.variant.dialSeq.map(i => DIAL_NAMES2[i]).join(', ') + ' — tumblers fall like distant bells.');
        checkAllLocks(s);
      } else say(s, `A tumbler falls. (${s.dialProgress}/4)`);
      progress(s);
    } else {
      s.dialProgress = 0; sfx.wrong();
      say(s, 'Buzz — sequence resets. Ask the orrery.');
    }
    return;
  }
  if (id.startsWith('clock:')) {
    if (!f.gearFitted || f.clockSolved) { sfx.locked(); return; }
    sfx.clockTick();
    if (id === 'clock:hour+') s.clock.hour = s.clock.hour % 12 + 1;
    if (id === 'clock:hour-') s.clock.hour = (s.clock.hour + 10) % 12 + 1;
    if (id === 'clock:min+') s.clock.minute = (s.clock.minute + 5) % 60;
    if (id === 'clock:min-') s.clock.minute = (s.clock.minute + 55) % 60;
    if (s.clock.hour === s.variant.hour && s.clock.minute === s.variant.minute) {
      f.clockSolved = true; sfx.cuckoo();
      completeObjective(s, 'clock');
      achieve(s, 'timekeeper', 'Timekeeper');
      say(s, s.variant.time + '. A compartment clicks open beneath the clock — a ceramic fuse drops out!');
      s.pendingItems = [{ item: 'fuse', x: GEO.clock.cx, y: GEO.clock.cy + 52 }];
      s.panel = null;
    }
    return;
  }
  if (id.startsWith('weight:')) {
    if (f.scaleSolved) return;
    const delta = parseInt(id.slice(7),10);
    const next = s.scaleWeights + delta;
    if (next < 0 || next > 160) { sfx.locked(); return; }
    s.scaleWeights = next; sfx.click();
    if (f.goldPlaced && s.scaleWeights === 79) {
      f.scaleSolved = true; sfx.scale();
      completeObjective(s, 'scale');
      achieve(s, 'weighTrue', 'Weigh True');
      say(s, 'Level! The scale drawer springs open — Iron Door Key!');
      s.pendingItems = [{ item: 'ironKey', x: GEO.scale.x + GEO.scale.w / 2, y: GEO.scale.y + 30 }];
      s.panel = null;
    }
    return;
  }
}
export function useHint(s) {
  if (s.mode === 'nohint') {
    say(s, 'No-Hint: your eye is the only hint.');
    sfx.locked();
    return;
  }
  const idx = HINTS.findIndex(h => h.when(s));
  const hint = HINTS[idx];
  s.hintTier = (s.hintIndex === idx)?Math.min(3, s.hintTier + 1):1;
  s.hintIndex = idx;
  s.hintsUsed++;
  const text = s.hintTier === 1?hint.nudge:s.hintTier === 2?hint.text:hint.exact;
  say(s, `Hint ${s.hintTier}/3: ${text}`);
  sfx.click();
  progress(s);
}
export function stallPointFor(s) {
  const f = s.flags;
  if (!f.drawerOpen) return { x: 222, y: 300 };
  if (!s.objectivesDone.has('tools') && !f.cabinetOpen) return { x: 318, y: 196 };
  if (!f.cabinetOpen) return { x: 674, y: 152 };
  if (!s.objectivesDone.has('chart') && !f.valveTurned) return { x: 615, y: 110 };
  if (!f.valveTurned) return { x: 883, y: 196 };
  if (!f.crankTaken) return { x: 886, y: 362 };
  if (!f.cageDown) return { x: 839, y: 270 };
  if (!f.silverTaken) return { x: 766, y: 300 };
  if (!f.strongboxOpen) return { x: 302, y: 238 };
  if (!f.orreryAligned && s.inventory.includes('starChart')) return { x: 698, y: 300 };
  if (!f.clockSolved) return { x: 322, y: 112 };
  if (!f.booksSolved) return { x: 83, y: 196 };
  if (!f.powerOn) return { x: 925, y: 207 };
  if (!f.waxMelted) return { x: 412, y: 220 };
  if (!s.objectivesDone.has('assay') && !f.scaleSolved) return { x: 556, y: 254 };
  if (!f.scaleSolved) return { x: 556, y: 216 };
  if (!s.locks.keypad) return { x: 1207, y: 190 };
  if (!s.locks.dial) return { x: 1052, y: 247 };
  if (!s.locks.chain) return { x: 1024, y: 247 };
  return { x: 1104, y: 213 };
}
export function update(s, dt) {
  if (s.started && !s.flags.escaped) s.elapsed += dt;
  s.heat = Math.max(12, Math.min(100, s.heat + dt * (s.flags.furnaceLit?2.2:-0.7)));
  s.messageAge += dt;
  s.toastAge += dt;
  if (s.keypadError > 0) s.keypadError -= dt;
  if (s.mode === 'timed' && s.started && !s.flags.escaped && !s.timedOut
      && s.elapsed >= TIMED_LIMIT) {
    s.timedOut = true;
    s.panel = { kind: 'timeout' };
    sfx.wrong();
  }
  if (s.pendingNote && !s.flying) {
    const p = s.pendingNote; s.pendingNote = null;
    giveItem(s, p.item, p.x, p.y);
    addJournal(s, CLUES.assayNote.title, CLUES.assayNote.body);
  }
  if (s.pendingItems && s.pendingItems.length && !s.flying && !s.panel) {
    const p = s.pendingItems.shift();
    giveItem(s, p.item, p.x, p.y);
  }
  if (s.flying) {
    s.flying.age += dt;
    if (s.flying.age > 0.7) s.flying = null;
  }
  if (s.waxTimer > 0) {
    s.waxTimer -= dt;
    if (s.waxTimer <= 0 && !s.flags.waxMelted) {
      s.flags.waxMelted = true;
      completeObjective(s, 'furnace');
      say(s, 'Wax slumps — a dial handle was inside!');
      s.pendingItems = [{ item: 'dialHandle', x: GEO.furnace.x + 56, y: GEO.furnace.y - 24 }];
      sparkle(s, GEO.furnace.x + 56, GEO.furnace.y - 24,12);
    }
  }
  const ease = (cur, target, speed) => cur + (target - cur) * Math.min(1, dt * speed);
  s.cageAnim = ease(s.cageAnim, s.flags.cageDown?1:0,1.6);
  s.dialAngle = ease(s.dialAngle, s.dialTargetAngle,7);
  if (s.valveAnim > 0 && s.valveAnim < 1) s.valveAnim = Math.min(1, s.valveAnim + dt * 0.8);
  if (s.flags.escaped && s.doorAnim < 1) {
    s.doorAnim = Math.min(1, s.doorAnim + dt * 0.45);
    if (s.doorAnim >= 1 && !s.panel) { s.best = bestScore(s); s.panel = { kind: 'ending' }; sfx.win(); }
  }
  if (s.flags.furnaceLit && Math.random() < dt * 7) {
    s.particles.push({
      kind: 'ember', x: GEO.furnace.x + 30 + Math.random() * 52, y: GEO.furnace.y + 96,
      vx: (Math.random() - 0.5) * 12, vy: -34 - Math.random() * 30,
      age: 0, ttl: 1 + Math.random(), r: 2,
    });
  }
  for (const p of s.particles) {
    p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.kind === 'steam') p.vx *= (1 - dt * 0.6);
  }
  s.particles = s.particles.filter(p => p.age < p.ttl);
  s.stallTarget = (s.started && !s.flags.escaped && s.elapsed - s.lastProgressAt > 40)
   ?stallPointFor(s):null;
}
