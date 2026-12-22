// story.js — every word the vault speaks.

export const TITLE = "THE ASSAYER'S VAULT";
export const SUBTITLE = 'Escape before the furnace cools';

// Advertised content volume — every number real and playtest-verified.
export const COUNTS = {
  rooms: 1, locks: 3, hotspots: 53, items: 18, objectives: 18,
  feats: 16, scarabs: 12, endings: 5, clues: 18, samples: 6,
};
export const COUNTS_LINE =
  '1 room · 3 locks · 53 hotspots · 18 items · 18 objectives · ' +
  '16 feats · 12 scarabs · 18 clues · 5 endings';

export const INTRO =
  'The furnace bell rang, the porter turned his key, and the vault door ' +
  'sealed itself on its three locks: chain, keypad and dial. ' +
  'You are the night assayer. Everything you need is already in this room — ' +
  'some of it hidden in plain sight.';

export const ITEMS = {
  brassKey:   { name: 'Brass Key',    short: 'Brass Key', lore: 'Warm from the desk drawer. Its bow is stamped with a tiny cabinet.' },
  assayNote:  { name: 'Assay Note',   short: 'Assay Note', lore: '“Au — 79. The king of metals keeps his number. Weigh true, and the drawer believes you.”' },
  hammer:     { name: 'Assay Hammer', short: 'Hammer',    lore: 'A short, heavy hammer for cracking ore samples open.' },
  chisel:     { name: 'Cold Chisel',  short: 'Chisel',    lore: 'Its edge is bright from use. Floorboards and coal fear it.' },
  tongs:      { name: 'Furnace Tongs', short: 'Tongs',    lore: 'Long iron tongs, blackened at the tips by a thousand crucibles.' },
  oilCan:     { name: 'Oil Can',      short: 'Oil Can',   lore: 'Machine oil, still full. Something in here has rusted shut.' },
  matches:    { name: 'Matches',      short: 'Matches',   lore: 'A dry box of long furnace matches.' },
  crank:      { name: 'Iron Crank',   short: 'Iron Crank', lore: 'Fished from the drained grate. It fits a square winch socket.' },
  silverKey:  { name: 'Silver Key',   short: 'Silver Key', lore: 'It rode down in the hanging cage. Small, bright, recently polished.' },
  gear:       { name: 'Brass Gear',   short: 'Brass Gear', lore: 'A spare gear from the strongbox. The clock above the desk is missing one.' },
  starChart:  { name: 'Star Chart',   short: 'Star Chart', lore: 'Four marks circled in red ink: Sun, Moon, Star, Comet. “Turn as the sky turns.”' },
  magnifier:  { name: 'Magnifier',    short: 'Magnifier', lore: 'A brass-rimmed lens. Small print and painted watches fear it.' },
  quartz:     { name: 'Quartz Sample', short: 'Quartz',   lore: 'Glassy white quartz from the coal scuttle, veined like frozen lightning.' },
  fuse:       { name: 'Ceramic Fuse', short: 'Fuse',      lore: 'Dropped from the clock when its hands found the founder’s hour.' },
  goldBar:    { name: 'Gold Bar',     short: 'Gold Bar',  lore: 'Stamped 79 — not its weight in grams, the assayer’s private joke. Or is it?' },
  dialHandle: { name: 'Dial Handle',  short: 'Handle',    lore: 'It was sleeping inside a block of wax on the furnace crown.' },
  assayStamp: { name: 'Assay Stamp',  short: 'Stamp',     lore: 'The house hallmark stamp, earned at the bench. It marks true gold.' },
  ironKey:    { name: 'Iron Door Key', short: 'Iron Key', lore: 'Heavy as a promise. This is the chain padlock’s key.' },
};

export const OBJECTIVES = [
  { id: 'drawer',   text: 'Search the assayer’s desk' },
  { id: 'tools',    text: 'Take the hammer, chisel and tongs' },
  { id: 'cabinet',  text: 'Open the wall cabinet' },
  { id: 'chart',    text: 'Read the wall chart and reagent shelf' },
  { id: 'valve',    text: 'Free the rusted valve and drain the grate' },
  { id: 'cage',     text: 'Lower the hanging cage' },
  { id: 'strongbox',text: 'Open the desk strongbox' },
  { id: 'clock',    text: 'Set the clock to the founder’s hour' },
  { id: 'books',    text: 'Pull the ledger books in their order' },
  { id: 'power',    text: 'Restore power to the keypad' },
  { id: 'furnace',  text: 'Light the furnace and melt the wax' },
  { id: 'assay',    text: 'Assay the six ore samples at the bench' },
  { id: 'scale',    text: 'Weigh true on the balance scale' },
  { id: 'keypad',   text: 'Crack the keypad code' },
  { id: 'dial',     text: 'Turn the dial as the sky turns' },
  { id: 'chain',    text: 'Unlock the chain padlock' },
  { id: 'escape',   text: 'Open the vault door and walk out' },
  { id: 'scarabs',  text: 'Find all 12 golden scarabs (optional)' },
];

export const ACHIEVEMENTS = [
  { id: 'firstFind',   name: 'First Find',       how: 'Pick up your first item' },
  { id: 'toolCollector', name: 'Tool Collector', how: 'Take hammer, chisel and tongs' },
  { id: 'chartReader', name: 'Chart Reader',     how: 'Read the chart and all 3 reagents' },
  { id: 'plumber',     name: 'Plumber of Steam', how: 'Drain the floor grate' },
  { id: 'timekeeper',  name: 'Timekeeper',       how: 'Set the founder’s hour' },
  { id: 'librarian',   name: 'Ledger Keeper',    how: 'Solve the book order' },
  { id: 'assayMaster', name: 'Master Assayer',   how: 'Stamp all 6 ore samples true' },
  { id: 'flawlessAssay', name: 'Flawless Bench', how: 'Assay 6 samples with no mistake' },
  { id: 'weighTrue',   name: 'Weigh True',       how: 'Balance the gold bar exactly' },
  { id: 'hallmark',    name: 'Hallmarked',       how: 'Stamp the gold bar with your seal' },
  { id: 'keenEye',     name: 'Keen Eye',         how: 'Read the portrait watch by magnifier' },
  { id: 'quartzFinder', name: 'Quartz Finder',   how: 'Crack the quartz from the coal' },
  { id: 'noHints',     name: 'Sharp Eye',        how: 'Escape without a hint' },
  { id: 'swift',       name: 'Swift Assayer',    how: 'Escape in under 6 minutes' },
  { id: 'scarabAll',   name: 'Scarab Collector', how: 'Find all 12 golden scarabs' },
  { id: 'vaultBreaker', name: 'Vault Breaker',   how: 'Open the great vault door' },
];

// Assay bench: six samples, four honest clues each, one true verdict.
export const ASSAY_VERDICTS = ['Gold', 'Pyrite', 'Silver', 'Copper'];
export const ASSAY_SAMPLES = [
  { id: 'A', name: 'Sample A · Quartz Vein', color: '#f2c94c', answer: 'Gold',
    clues: ['Buttery yellow, soft enough to dent', 'Very heavy for its size', 'Streak: golden yellow', 'Acid does not touch it'],
    why: 'Soft, heavy, golden streak — true gold in quartz.' },
  { id: 'B', name: 'Sample B · River Gravel', color: '#c9b458', answer: 'Pyrite',
    clues: ['Brassy glitter in hard cubes', 'Light for its size', 'Streak: greenish black', 'Shatters under the hammer'],
    why: 'Hard, brittle, dark streak — fool’s gold. Pyrite.' },
  { id: 'C', name: 'Sample C · Old Coin Melt', color: '#dfe6ec', answer: 'Silver',
    clues: ['White-grey, tarnished black at edges', 'Heavy, bends without breaking', 'Streak: bright silver', 'Acid clouds it milky'],
    why: 'Tarnish, silver streak, milky acid — silver.' },
  { id: 'D', name: 'Sample D · Greenstone', color: '#c96f4a', answer: 'Copper',
    clues: ['Reddish metal, green crust', 'Malleable, flattens under hammer', 'Streak: copper red', 'Acid turns it blue-green'],
    why: 'Red metal, green crust, copper streak — copper.' },
  { id: 'E', name: 'Sample E · Deep Shaft', color: '#ffe29a', answer: 'Gold',
    clues: ['Pale yellow, waxy shine', 'Heaviest sample on the bench', 'Streak: golden yellow', 'A knife cuts it like butter'],
    why: 'Heaviest of all, soft, golden streak — gold again.' },
  { id: 'F', name: 'Sample F · Furnace Slag', color: '#a89a4e', answer: 'Pyrite',
    clues: ['Brass-yellow, sparkles hard', 'Surprisingly light', 'Streak: dark grey-green', 'Smells of sulphur when struck'],
    why: 'Light, dark streak, sulphur smell — pyrite in slag.' },
];

// Hint ladder, three tiers: nudge, step, exact answer. Solve order.
export const HINTS = [
  { when: s => !s.flags.drawerOpen,
    nudge: 'Assayers keep keys near their ledgers.',
    text: 'The desk drawer is not locked. Click it — assayers keep keys near their ledgers.',
    exact: 'Click the desk drawer (bottom left) for the Brass Key and the Assay Note.' },
  { when: s => !s.objectivesDone.has('tools') && !s.flags.cabinetOpen,
    nudge: 'A workman is known by his tools.',
    text: 'The tool board under the clock holds a hammer, a chisel and tongs. Take all three.',
    exact: 'Click the hammer, chisel and tongs on the board beneath the clock.' },
  { when: s => !s.flags.cabinetOpen,
    nudge: 'The brass key is stamped with its home.',
    text: 'The Brass Key’s bow is stamped with a cabinet. Try it on the wall cabinet.',
    exact: 'Click the wall cabinet — the Brass Key opens it for oil and matches.' },
  { when: s => !s.objectivesDone.has('chart') && !s.flags.valveTurned,
    nudge: 'The house teaches its tests on the wall.',
    text: 'Read the assay wall chart and the three reagent bottles above the cabinet.',
    exact: 'Click the wall chart, then the acid, flux and borax bottles.' },
  { when: s => !s.flags.valveOiled,
    nudge: 'Rust hates one thing in this room.',
    text: 'That valve wheel is rusted solid. The Oil Can was made for exactly this.',
    exact: 'Click the red valve wheel on the steam pipe to oil it.' },
  { when: s => !s.flags.valveTurned,
    nudge: 'Oiled things want turning.',
    text: 'Oiled and ready — click the valve wheel again to turn it.',
    exact: 'Click the valve wheel again; the grate will drain.' },
  { when: s => !s.flags.crankTaken,
    nudge: 'The water left something behind.',
    text: 'The grate drained. Something iron glints down there — click the grate.',
    exact: 'Click the floor grate to take the Iron Crank.' },
  { when: s => !s.flags.cageDown,
    nudge: 'Square peg, square socket.',
    text: 'The Iron Crank fits the winch beside the hanging cage.',
    exact: 'Click the winch twice: fit the crank, then wind the cage down.' },
  { when: s => !s.flags.silverTaken,
    nudge: 'The cage guarded something bright.',
    text: 'The cage is down. Take what it was guarding.',
    exact: 'Click the lowered cage for the Silver Key.' },
  { when: s => !s.flags.strongboxOpen,
    nudge: 'Small bright key, small bright lock.',
    text: 'A small bright key for a small bright lock: the strongbox on the desk.',
    exact: 'Click the strongbox on the desk for the gear and star chart.' },
  { when: s => !s.flags.clockSolved,
    nudge: 'The founder still tells the time.',
    text: 'Look at the founder’s portrait — really look. His watch, and the scratches on the frame, agree on an hour.',
    exact: 'Fit the gear in the clock, then set it to 7:35 — the portrait watch’s hour.' },
  { when: s => !s.flags.booksSolved,
    nudge: 'The cabinet note named four colours.',
    text: 'The cabinet note lists colours: Ruby, Amber, Jade, Sapphire. Pull those ledger books in that order.',
    exact: 'Pull the Ruby, Amber, Jade and Sapphire ledgers in that exact order.' },
  { when: s => !s.flags.powerOn,
    nudge: 'Dead keys want a living fuse.',
    text: 'The fuse box by the door is empty. You are carrying its fuse.',
    exact: 'Click the fuse box beside the vault door to seat the Ceramic Fuse.' },
  { when: s => !s.flags.furnaceLit,
    nudge: 'Wax melts. Wax hides things.',
    text: 'Long matches, dry furnace. Light it — wax melts, and wax hides things.',
    exact: 'Click the furnace to light it with the matches.' },
  { when: s => !s.flags.waxMelted,
    nudge: 'Patience before gold.',
    text: 'Give the furnace a moment. The wax block on its crown is softening.',
    exact: 'Wait a few seconds; the wax melts and frees the Dial Handle.' },
  { when: s => !s.objectivesDone.has('assay') && !s.flags.scaleSolved,
    nudge: 'Six samples wait for a verdict.',
    text: 'The assay bench holds six ore samples. Read each one’s clues and stamp its true name.',
    exact: 'Click the assay bench. Gold: soft, heavy, golden streak. Pyrite: hard, light, dark streak.' },
  { when: s => !s.flags.scaleSolved,
    nudge: 'The king of metals keeps his number.',
    text: 'The assay note: Au, 79. Balance the gold bar with weights that sum to its stamp.',
    exact: 'Put the gold bar on the scale and add weights totalling exactly 79 (50+20+5+2+1+1, or 50+10+10+5+2+2).' },
  { when: s => !s.locks.keypad,
    nudge: 'Two numbers you already know.',
    text: 'Four digits: the king’s number first, then the founder’s minutes. 79 and 35.',
    exact: 'Keypad code: 7 9 3 5.' },
  { when: s => !s.locks.dial,
    nudge: 'The star chart circled the way.',
    text: 'Fit the Dial Handle, then turn Sun, Moon, Star, Comet — as the star chart circles them.',
    exact: 'Dial sequence: Sun, Moon, Star, Comet. Rotate each to the pointer and press SET.' },
  { when: s => !s.locks.chain,
    nudge: 'Iron earned, iron spent.',
    text: 'The Iron Door Key was earned at the scale. The chain padlock is waiting.',
    exact: 'Click the chain padlock with the Iron Door Key.' },
  { when: () => true,
    nudge: 'Three lamps burn green.',
    text: 'All three locks are open. Click the vault door and walk out into the night.',
    exact: 'Click the vault door to escape.' },
];

// All 18 journal clues, each reachable by clicking.
export const CLUES = {
  threeLocks: { title: 'The three locks', body: 'Chain padlock (a key), keypad bolt (a code), dial wheel (a sequence). The lamps above the door turn green as each lock surrenders.' },
  assayNote: { title: 'Assay note', body: '“Au — 79. The king of metals keeps his number. Weigh true, and the drawer believes you.”' },
  cabinetNote: { title: 'Cabinet note', body: '“Ledger order, for the niche: Ruby, Amber, Jade, Sapphire. Pull, do not push. — M.”' },
  portrait: { title: 'The founder’s portrait', body: 'His pocket watch reads 7:35, painted needle-sharp. Scratched into the frame’s gilt, in a careful hand: “I stopped at my hour. Set me right and I will give up what I swallowed.” The clock above the desk has no gear…' },
  portraitWatch: { title: 'The painted watch', body: 'Under the lens the watch is unmistakable: 7:35, and engraved beneath it, “my hour”. The founder stopped time at 7:35 — the clock above the desk should agree.' },
  starChart: { title: 'Star chart', body: 'Four marks circled in red ink: Sun, Moon, Star, Comet. “Turn as the sky turns.”' },
  window: { title: 'The window', body: 'Moonlight, a yard wall, and the city asleep. The bars are new. The sill, however, collects interesting dust.' },
  furnacePlate: { title: 'Furnace plate', body: 'MERIDIAN No. 4. “Wax before gold. Patience before both.” Someone left a block of sealing wax on the crown to warm.' },
  doorPlate: { title: 'Vault door plate', body: 'Three locks, three tempers: the chain wants iron, the keypad wants numbers, the dial wants the sky. — House rule, carved 1911.' },
  wallChart: { title: 'Assay wall chart', body: '“Know your metals: GOLD is soft, heavy, golden-streaked and acid-proof. PYRITE is hard, brittle, light, dark-streaked — fool’s gold. SILVER tarnishes black, streaks bright. COPPER is red, green-crusted, copper-streaked.”' },
  reagentAcid: { title: 'Reagent: acid', body: 'Nitric acid. It bites silver milky and copper blue-green — but gold shrugs it off. That is how the house tells true gold.' },
  reagentFlux: { title: 'Reagent: flux', body: 'Flux for the crucible: it coaxes metal to melt clean and leave its slag behind. “Flux before fire, patience before both.”' },
  reagentBorax: { title: 'Reagent: borax', body: 'Borax, the assayer’s soap. A pinch cleans a melt and makes gold gather bright instead of scattering in the ash.' },
  toolRack: { title: 'The tool board', body: 'Hammer, chisel, tongs — each hanging in its painted outline. The night assayer’s hands: crack it, pry it, hold it in the fire.' },
  coalScuttle: { title: 'Coal scuttle', body: 'Furnace coal, and among it a lump of white quartz veined like frozen lightning. A chisel would free it clean.' },
  rugNote: { title: 'Under the rug', body: 'Beneath the rug’s corner: a brass magnifier and a chalk mark, an arrow pointing at the portrait. Someone wanted the watch read closely.' },
  floorboard: { title: 'Loose floorboard', body: 'A floorboard by the rug lifts on one nail. Beneath: dust, a button, and the house’s old rule chalked on the joist — “Weigh true.”' },
  pipeGauge: { title: 'Steam gauge', body: 'The pipe gauge trembles near the red. Steam pressure holds the grate flooded; drain the pipe and the grate drains with it.' },
};

export const JOURNAL_SEED = [CLUES.threeLocks];

// Five endings, best first: scarabs, bench work, speed, hints decide.
export const ENDINGS = [
  { id: 'golden',   name: 'THE GOLDEN EXIT' },
  { id: 'master',   name: 'MASTER ASSAYER' },
  { id: 'swift',    name: 'SWIFT SHADOW' },
  { id: 'keeper',   name: 'SCARAB KEEPER' },
  { id: 'escaped',  name: 'YOU ESCAPED THE VAULT' },
];

export function endingFor(s) {
  const scarabs = s.scarabs.size;
  if (scarabs >= COUNTS.scarabs) return ENDINGS[0];
  if (s.objectivesDone.has('assay') && s.flags.goldStamped) return ENDINGS[1];
  if (s.elapsed < 360 && s.hintsUsed === 0) return ENDINGS[2];
  if (scarabs >= 6) return ENDINGS[3];
  return ENDINGS[4];
}

export function endingText(s) {
  const mins = Math.floor(s.elapsed / 60);
  const secs = Math.floor(s.elapsed % 60);
  const scarabs = s.scarabs.size;
  const end = endingFor(s);
  const time = `Out in ${mins}m ${secs}s`;
  const bodies = {
    golden: `${time}, with all twelve golden scarabs in your pocket. ` +
      'The porter will swear the vault was empty. The scarabs know better.',
    master: `${time}, the house stamp in your fist and your hallmark on the gold. ` +
      'Six samples judged true — the Meridian bench has a new master.',
    swift: `${time}, no hint taken, furnace still warm. ` +
      'You moved like the night itself was holding the door for you.',
    keeper: `${time}, carrying ${scarabs} of the 12 golden scarabs. ` +
      'The rest still hide in plain sight, waiting for a sharper eye.',
    escaped: `${time}, furnace still warm behind you. ` +
      (scarabs > 0
        ? `You found ${scarabs} of the 12 golden scarabs hidden in plain sight.`
        : 'Somewhere in that room, twelve golden scarabs are still hiding in plain sight.'),
  };
  return { headline: end.name, body: bodies[end.id] };
}

export function starRating(s) {
  let stars = 1;
  if (s.elapsed < 600) stars++;
  if (s.hintsUsed === 0) stars++;
  if (s.scarabs.size >= 6) stars++;
  if (s.elapsed < 360 && s.scarabs.size === COUNTS.scarabs) stars++;
  return Math.min(5, stars);
}
