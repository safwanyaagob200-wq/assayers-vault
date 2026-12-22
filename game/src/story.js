export const TITLE = "THE ASSAYER'S VAULT";
export const SUBTITLE = 'Every wrong code heats the room — escape before the furnace cools';
export const COUNTS = {
  rooms: 1, locks: 3, hotspots: 54, items: 18, objectives: 19,
  feats: 18, scarabs: 12, endings: 6, clues: 19, samples: 6, seeds: 36,
};
export const COUNTS_LINE =
  '1 room · 3 locks · 54 hotspots · 18 items · 19 objectives · ' + '18 feats · 12 scarabs · 19 clues · 6 endings · 36 seeded nights';
export const INTRO =
  'The furnace bell rang, the porter turned his key, and the vault door ' + 'sealed itself on its three locks: chain, keypad and dial. ' + 'You are the night assayer. Everything you need is already in this room — ' + 'some of it hidden in plain sight.';
export const ITEMS = {
  brassKey:   { name: 'Brass Key',    short: 'Brass Key', lore: 'Warm from the drawer; its bow is stamped with a cabinet.' },
  assayNote:  { name: 'Assay Note',   short: 'Assay Note', lore: '“Au — 79. The king of metals keeps his number. Weigh true, and the drawer believes you.”' },
  hammer:     { name: 'Assay Hammer', short: 'Hammer',    lore: 'Short and heavy, for cracking ore.' },
  chisel:     { name: 'Cold Chisel',  short: 'Chisel',    lore: 'Bright-edged. Floorboards and coal fear it.' },
  tongs:      { name: 'Furnace Tongs', short: 'Tongs',    lore: 'Long tongs, blackened by a thousand crucibles.' },
  oilCan:     { name: 'Oil Can',      short: 'Oil Can',   lore: 'Still full. Something has rusted shut.' },
  matches:    { name: 'Matches',      short: 'Matches',   lore: 'A dry box of long furnace matches.' },
  crank:      { name: 'Iron Crank',   short: 'Iron Crank', lore: 'Fished from the drained grate. It fits a square winch socket.' },
  silverKey:  { name: 'Silver Key',   short: 'Silver Key', lore: 'It rode down in the cage. Small and bright.' },
  gear:       { name: 'Brass Gear',   short: 'Brass Gear', lore: 'From the strongbox. The clock is missing one.' },
  starChart:  { name: 'Star Chart',   short: 'Star Chart', lore: 'Four red-circled marks; tonight’s order hides until the orrery turns.' },
  magnifier:  { name: 'Magnifier',    short: 'Magnifier', lore: 'Brass-rimmed. Small print fears it.' },
  quartz:     { name: 'Quartz Sample', short: 'Quartz',   lore: 'White quartz veined like frozen lightning.' },
  fuse:       { name: 'Ceramic Fuse', short: 'Fuse',      lore: 'Dropped when the clock found the founder’s hour.' },
  goldBar:    { name: 'Gold Bar',     short: 'Gold Bar',  lore: 'Stamped 79 — the assayer’s private joke. Or is it?' },
  dialHandle: { name: 'Dial Handle',  short: 'Handle',    lore: 'It slept in wax on the furnace crown.' },
  assayStamp: { name: 'Assay Stamp',  short: 'Stamp',     lore: 'Earned at the bench. It marks true gold.' },
  ironKey:    { name: 'Iron Door Key', short: 'Iron Key', lore: 'Heavy as a promise. The chain padlock’s key.' },
};
export const OBJECTIVES = [
  { id: 'drawer',   text: 'Search the assayer’s desk' },
  { id: 'tools',    text: 'Take the hammer, chisel and tongs' },
  { id: 'cabinet',  text: 'Open the wall cabinet' },
  { id: 'chart',    text: 'Read the wall chart and reagent shelf' },
  { id: 'valve',    text: 'Free the rusted valve and drain the grate' },
  { id: 'cage',     text: 'Lower the hanging cage' },
  { id: 'strongbox',text: 'Open the desk strongbox' },
  { id: 'orrery',   text: 'Reveal the star chart and align the brass orrery' },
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
  { id: 'astronomer', name: 'Night Astronomer', how: 'Align the brass orrery' },
  { id: 'combiner', name: 'Hands Together', how: 'Combine two inventory items' },
];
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
export const HINTS = [
  { when: s => !s.flags.drawerOpen,
    nudge: 'Assayers keep keys near their ledgers.',
    text: 'Click the desk drawer; keys live near ledgers.',
    exact: 'Click the desk drawer (bottom left) for the Brass Key and the Assay Note.' },
  { when: s => !s.objectivesDone.has('tools') && !s.flags.cabinetOpen,
    nudge: 'A workman is known by his tools.',
    text: 'Take hammer, chisel and tongs under the clock.',
    exact: 'Click the hammer, chisel and tongs on the board beneath the clock.' },
  { when: s => !s.flags.cabinetOpen,
    nudge: 'The brass key is stamped with its home.',
    text: 'Try the Brass Key on the wall cabinet.',
    exact: 'Click the wall cabinet — the Brass Key opens it for oil and matches.' },
  { when: s => !s.objectivesDone.has('chart') && !s.flags.valveTurned,
    nudge: 'The house teaches its tests on the wall.',
    text: 'Read the wall chart and three reagents.',
    exact: 'Click the wall chart, then the acid, flux and borax bottles.' },
  { when: s => !s.flags.valveOiled,
    nudge: 'Rust hates one thing in this room.',
    text: 'Oil the rusted valve wheel.',
    exact: 'Click the red valve wheel on the steam pipe to oil it.' },
  { when: s => !s.flags.valveTurned,
    nudge: 'Oiled things want turning.',
    text: 'Click the oiled valve again.',
    exact: 'Click the valve wheel again; the grate will drain.' },
  { when: s => !s.flags.crankTaken,
    nudge: 'The water left something behind.',
    text: 'Click the drained grate.',
    exact: 'Click the floor grate to take the Iron Crank.' },
  { when: s => !s.flags.cageDown,
    nudge: 'Square peg, square socket.',
    text: 'Fit the crank to the cage winch.',
    exact: 'Click the winch twice: fit the crank, then wind the cage down.' },
  { when: s => !s.flags.silverTaken,
    nudge: 'The cage guarded something bright.',
    text: 'The cage is down. Take what it was guarding.',
    exact: 'Click the lowered cage for the Silver Key.' },
  { when: s => !s.flags.strongboxOpen,
    nudge: 'Small bright key, small bright lock.',
    text: 'Silver Key, desk strongbox.',
    exact: 'Click the strongbox on the desk for the gear and star chart.' },
  { when: s => !s.flags.orreryAligned && s.inventory.includes('starChart'),
    nudge: 'Brass planets remember tonight’s sky.',
    text: 'Combine the magnifier with the star chart, then click the brass orrery by the cage.',
    exact: 'Select the magnifier, click the star chart in inventory, then click the orrery.' },
  { when: s => !s.flags.clockSolved,
    nudge: 'The founder still tells the time.',
    text: 'Read the portrait watch closely.',
    exact: 'Fit the gear, then set the clock to the exact hour on the portrait watch tonight.' },
  { when: s => !s.flags.booksSolved,
    nudge: 'The cabinet note named four colours.',
    text: 'The cabinet note names tonight’s ledger colours. Pull them in that order.',
    exact: 'Re-read the cabinet note in your journal and pull its four colours in order.' },
  { when: s => !s.flags.powerOn,
    nudge: 'Dead keys want a living fuse.',
    text: 'Seat your fuse by the door.',
    exact: 'Click the fuse box beside the vault door to seat the Ceramic Fuse.' },
  { when: s => !s.flags.furnaceLit,
    nudge: 'Wax melts. Wax hides things.',
    text: 'Light the furnace; wax hides things.',
    exact: 'Click the furnace to light it with the matches.' },
  { when: s => !s.flags.waxMelted,
    nudge: 'Patience before gold.',
    text: 'Wait; the wax is softening.',
    exact: 'Wait a few seconds; the wax melts and frees the Dial Handle.' },
  { when: s => !s.objectivesDone.has('assay') && !s.flags.scaleSolved,
    nudge: 'Six samples wait for a verdict.',
    text: 'Stamp each sample’s true name.',
    exact: 'Bench: gold soft/heavy/golden; pyrite hard/light/dark.' },
  { when: s => !s.flags.scaleSolved,
    nudge: 'The king of metals keeps his number.',
    text: 'The assay note: Au,79. Balance the gold bar with weights that sum to its stamp.',
    exact: 'Weights totalling 79: 50+20+5+2+1+1.' },
  { when: s => !s.locks.keypad,
    nudge: 'Two numbers you already know.',
    text: 'Four digits: the king’s number first, then the founder’s minutes tonight.',
    exact: 'Keypad: 79 followed by the two minute digits on the portrait watch.' },
  { when: s => !s.locks.dial,
    nudge: 'The star chart circled the way.',
    text: 'Fit the Dial Handle, then turn the sky order the orrery revealed tonight.',
    exact: 'Align the orrery, read its order, rotate each symbol to the pointer and press SET.' },
  { when: s => !s.locks.chain,
    nudge: 'Iron earned, iron spent.',
    text: 'The Iron Door Key was earned at the scale. The chain padlock is waiting.',
    exact: 'Click the chain padlock with the Iron Door Key.' },
  { when: () => true,
    nudge: 'Three lamps burn green.',
    text: 'Click the vault door and walk out.',
    exact: 'Click the vault door to escape.' },
];
export const CLUES = {
  threeLocks: { title: 'The three locks', body: 'Chain (key), keypad (code), dial (sequence). Lamps turn green as each surrenders.' },
  assayNote: { title: 'Assay note', body: '“Au — 79. The king of metals keeps his number. Weigh true, and the drawer believes you.”' },
  cabinetNote: { title: 'Cabinet note', body: '“Ledger order changes with the night seed. Pull the colours named here, do not push. — M.”' },
  portrait: { title: 'The founder’s portrait', body: 'His watch is painted needle-sharp. Frame gilt: “I stopped at my hour tonight. Set me right.” The desk clock has no gear…' },
  portraitWatch: { title: 'The painted watch', body: 'Under the lens: “my hour”. The stopped desk clock should agree tonight.' },
  starChart: { title: 'Star chart', body: 'Four red-circled marks; tonight’s order hides until the orrery turns.' },
  window: { title: 'The window', body: 'Moonlight and a sleeping city. The sill collects interesting dust.' },
  furnacePlate: { title: 'Furnace plate', body: 'MERIDIAN No. 4. “Wax before gold. Patience before both.”' },
  doorPlate: { title: 'Vault door plate', body: 'Chain wants iron, keypad numbers, dial the sky. — House rule, 1911.' },
  wallChart: { title: 'Assay wall chart', body: '“GOLD soft, heavy, golden streak. PYRITE hard, light, dark streak. SILVER tarnishes, bright streak. COPPER red, green crust.”' },
  reagentAcid: { title: 'Reagent: acid', body: 'Nitric acid bites silver milky, copper blue-green; gold shrugs it off.' },
  reagentFlux: { title: 'Reagent: flux', body: 'Flux melts metal clean, leaving slag behind.' },
  reagentBorax: { title: 'Reagent: borax', body: 'Borax, assayer’s soap: gold gathers bright, not scattered.' },
  toolRack: { title: 'The tool board', body: 'Hammer, chisel, tongs in painted outlines: crack, pry, hold in fire.' },
  coalScuttle: { title: 'Coal scuttle', body: 'Coal, and white quartz veined bright. A chisel frees it.' },
  rugNote: { title: 'Under the rug', body: 'Under the rug: magnifier and a chalk arrow to the portrait.' },
  floorboard: { title: 'Loose floorboard', body: 'A loose board; beneath, chalk on the joist: “Weigh true.”' },
  orrery: { title: 'The brass orrery', body: 'Brass rings and painted planets. Hidden chart ink names tonight’s sky order.' },
  pipeGauge: { title: 'Steam gauge', body: 'Gauge near red: steam floods the grate. Drain the pipe.' },
};
export const JOURNAL_SEED = [CLUES.threeLocks];
export const ENDINGS = [
  { id: 'golden',   name: 'THE GOLDEN EXIT' },
  { id: 'astronomer', name: 'ASTRONOMER ASSAYER' },
  { id: 'master',   name: 'MASTER ASSAYER' },
  { id: 'swift',    name: 'SWIFT SHADOW' },
  { id: 'keeper',   name: 'SCARAB KEEPER' },
  { id: 'escaped',  name: 'YOU ESCAPED THE VAULT' },
];
export function endingFor(s) {
  const scarabs = s.scarabs.size;
  if (scarabs >= COUNTS.scarabs) return ENDINGS[0];
  if (s.flags.orreryAligned && s.objectivesDone.has('assay')) return ENDINGS[1];
  if (s.objectivesDone.has('assay') && s.flags.goldStamped) return ENDINGS[2];
  if (s.elapsed < 360 && s.hintsUsed === 0) return ENDINGS[3];
  if (scarabs >= 6) return ENDINGS[4];
  return ENDINGS[5];
}
export function endingText(s) {
  const mins = Math.floor(s.elapsed / 60);
  const secs = Math.floor(s.elapsed % 60);
  const scarabs = s.scarabs.size;
  const end = endingFor(s);
  const time = `Out in ${mins}m ${secs}s`;
  const bodies = {
    golden: `${time}, with all twelve golden scarabs in your pocket. ` + 'The porter will swear the vault was empty. The scarabs know better.',
    astronomer: `${time}, brass planets still turning behind you. You read the hidden sky, judged the ore, and left by starlight.`,
    master: `${time}, the house stamp in your fist and your hallmark on the gold. ` + 'Six samples judged true — the Meridian bench has a new master.',
    swift: `${time}, no hint taken, furnace still warm. ` + 'You moved like the night itself was holding the door for you.',
    keeper: `${time}, carrying ${scarabs} of the 12 golden scarabs. ` + 'The rest still hide in plain sight, waiting for a sharper eye.',
    escaped: `${time}, furnace still warm behind you. ` +
      (scarabs > 0
       ?`You found ${scarabs} of the 12 golden scarabs hidden in plain sight.`
       :'Somewhere in that room, twelve golden scarabs are still hiding in plain sight.'),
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
