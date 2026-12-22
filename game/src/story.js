export const TITLE = "THE BRASS ORRERY";
export const COUNTS = {
 rooms: 1, locks: 3, hotspots: 54, items: 18, objectives: 21,
 feats: 20, scarabs: 12, endings: 10, clues: 19, samples: 6, seeds: 36, zones: 6,
};
export const COUNTS_LINE =
 '1 room · 3 locks · 6 zones · 54 hotspots · 18 items · 21 objectives · ' + '20 feats · 12 scarabs · 19 clues · 10 endings · 36 seeded nights';
export const ITEMS = {
 brassKey:   { name: 'Brass Key',    short: 'Brass Key', lore: 'Warm; stamped with a cabinet.' },
 assayNote:  { name: 'Assay Note',   short: 'Assay Note', lore: '“Au — 79. Weigh true.”' },
 hammer:     { name: 'Assay Hammer', short: 'Hammer',    lore: 'Heavy, for cracking ore.' },
 chisel:     { name: 'Cold Chisel',  short: 'Chisel',    lore: 'Bright-edged.' },
 tongs:      { name: 'Furnace Tongs', short: 'Tongs',    lore: 'Blackened by crucibles.' },
 oilCan:     { name: 'Oil Can',      short: 'Oil Can',   lore: 'Still full. For rust.' },
 matches:    { name: 'Matches',      short: 'Matches',   lore: 'Long furnace matches.' },
 crank:      { name: 'Iron Crank',   short: 'Iron Crank', lore: 'Fits the winch socket.' },
 silverKey:  { name: 'Silver Key',   short: 'Silver Key', lore: 'Small and bright.' },
 gear:       { name: 'Brass Gear',   short: 'Brass Gear', lore: 'The clock misses one.' },
 starChart:  { name: 'Star Chart',   short: 'Star Chart', lore: 'Hidden ink, lens-woken.' },
 magnifier:  { name: 'Magnifier',    short: 'Magnifier', lore: 'Brass-rimmed lens.' },
 quartz:     { name: 'Quartz Sample', short: 'Quartz',   lore: 'Veined white quartz.' },
 fuse:       { name: 'Ceramic Fuse', short: 'Fuse',      lore: 'From the clock compartment.' },
 goldBar:    { name: 'Gold Bar',     short: 'Gold Bar',  lore: 'Stamped 79.' },
 dialHandle: { name: 'Dial Handle',  short: 'Handle',    lore: 'Slept in furnace wax.' },
 assayStamp: { name: 'Assay Stamp',  short: 'Stamp',     lore: 'Marks true gold.' },
 ironKey:    { name: 'Iron Door Key', short: 'Iron Key', lore: 'The chain padlock’s key.' },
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
 { id: 'dynamo',   text: 'Charge the dynamo at the winch (optional)' },
 { id: 'beam',     text: 'Aim the moonbeam through the window (optional)' },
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
 { id: 'dynamo', name: 'Dynamo Hand', how: 'Charge the dynamo to 100%' },
 { id: 'beacon', name: 'Beacon Keeper', how: 'Aim the moonbeam at the orrery' },
];
export const ASSAY_VERDICTS = ['Gold', 'Pyrite', 'Silver', 'Copper'];
export const ASSAY_SAMPLES = [
 { id: 'A', name: 'Sample A · Quartz Vein', color: '#ffd23c', answer: 'Gold',
  clues: ['Buttery, dents easily', 'Very heavy', 'Streak: golden', 'Acid cannot touch it'],
  why: 'Soft, heavy, golden — true gold.' },
 { id: 'B', name: 'Sample B · River Gravel', color: '#c9b458', answer: 'Pyrite',
  clues: ['Brassy hard cubes', 'Light', 'Streak: green-black', 'Shatters under hammer'],
  why: 'Hard, dark streak — pyrite.' },
 { id: 'C', name: 'Sample C · Old Coin Melt', color: '#dfe6ec', answer: 'Silver',
  clues: ['White-grey tarnish', 'Heavy, bends', 'Streak: silver', 'Acid milky'],
  why: 'Tarnish, milky acid — silver.' },
 { id: 'D', name: 'Sample D · Greenstone', color: '#c96f4a', answer: 'Copper',
  clues: ['Red metal, green crust', 'Malleable', 'Streak: copper', 'Acid blue-green'],
  why: 'Red, green crust — copper.' },
 { id: 'E', name: 'Sample E · Deep Shaft', color: '#ffe29a', answer: 'Gold',
  clues: ['Pale yellow, waxy', 'Heaviest here', 'Streak: golden', 'Knife cuts it soft'],
  why: 'Heaviest, soft, golden — gold.' },
 { id: 'F', name: 'Sample F · Furnace Slag', color: '#a89a4e', answer: 'Pyrite',
  clues: ['Brass-yellow, hard sparkle', 'Light', 'Streak: dark', 'Sulphur smell struck'],
  why: 'Light, dark, sulphur — pyrite.' },
];
export const HINTS = [
 { when: s => !s.flags.drawerOpen,
  nudge: 'Assayers keep keys near their ledgers.',
  text: 'Click the desk drawer; keys live near ledgers.',
  exact: 'Desk drawer: Brass Key + Assay Note.' },
 { when: s => !s.objectivesDone.has('tools') && !s.flags.cabinetOpen,
  nudge: 'A workman is known by his tools.',
  text: 'Take hammer, chisel and tongs under the clock.',
  exact: 'Take tools beneath the clock.' },
 { when: s => !s.flags.cabinetOpen,
  nudge: 'The brass key is stamped with its home.',
  text: 'Try the Brass Key on the wall cabinet.',
  exact: 'Brass Key opens cabinet: oil, matches.' },
 { when: s => !s.objectivesDone.has('chart') && !s.flags.valveTurned,
  nudge: 'The house teaches its tests on the wall.',
  text: 'Read the wall chart and three reagents.',
  exact: 'Wall chart, then acid/flux/borax.' },
 { when: s => !s.flags.valveOiled,
  nudge: 'Rust hates one thing in this room.',
  text: 'Oil the rusted valve wheel.',
  exact: 'Click red valve to oil it.' },
 { when: s => !s.flags.valveTurned,
  nudge: 'Oiled things want turning.',
  text: 'Click the oiled valve again.',
  exact: 'Click valve again; grate drains.' },
 { when: s => !s.flags.crankTaken,
  nudge: 'The water left something behind.',
  text: 'Click the drained grate.',
  exact: 'Floor grate: Iron Crank.' },
 { when: s => !s.flags.cageDown,
  nudge: 'Square peg, square socket.',
  text: 'Fit the crank to the cage winch.',
  exact: 'Winch twice: fit crank, cage down.' },
 { when: s => !s.flags.silverTaken,
  nudge: 'The cage guarded something bright.',
  text: 'The cage is down. Take what it was guarding.',
  exact: 'Lowered cage: Silver Key.' },
 { when: s => !s.flags.strongboxOpen,
  nudge: 'Small bright key, small bright lock.',
  text: 'Silver Key, desk strongbox.',
  exact: 'Strongbox: gear + star chart.' },
 { when: s => !s.flags.orreryAligned && s.inventory.includes('starChart'),
  nudge: 'Brass planets remember tonight’s sky.',
  text: 'Magnifier + chart, then orrery.',
  exact: 'Magnifier on chart, then click orrery.' },
 { when: s => !s.flags.clockSolved,
  nudge: 'The founder still tells the time.',
  text: 'Read the portrait watch closely.',
  exact: 'Fit gear; set portrait-watch hour.' },
 { when: s => !s.flags.booksSolved,
  nudge: 'The cabinet note named four colours.',
  text: 'Cabinet note names ledger colours.',
  exact: 'Pull journal note colours in order.' },
 { when: s => !s.flags.powerOn,
  nudge: 'Dead keys want a living fuse.',
  text: 'Seat your fuse by the door.',
  exact: 'Fuse box by door: seat fuse.' },
 { when: s => !s.flags.furnaceLit,
  nudge: 'Wax melts. Wax hides things.',
  text: 'Light the furnace; wax hides things.',
  exact: 'Click the furnace to light it with the matches.' },
 { when: s => !s.flags.waxMelted,
  nudge: 'Patience before gold.',
  text: 'Wait; the wax is softening.',
  exact: 'Wait; wax frees Dial Handle.' },
 { when: s => !s.objectivesDone.has('assay') && !s.flags.scaleSolved,
  nudge: 'Six samples wait for a verdict.',
  text: 'Stamp each sample’s true name.',
  exact: 'Gold soft/heavy; pyrite hard/light.' },
 { when: s => !s.flags.scaleSolved,
  nudge: 'The king of metals keeps his number.',
  text: 'Au 79: weights must sum to stamp.',
  exact: 'Weights totalling 79: 50+20+5+2+1+1.' },
 { when: s => s.flags.cageDown && s.charge < 100 && s.flags.powerOn,
  nudge: 'The winch crank can make lightning.',
  text: 'Keep winding the winch: dynamo +35% a turn.',
  exact: 'Click the winch three times after the cage is down to charge 100%.' },
 { when: s => s.flags.orreryAligned && s.charge >= 100 && !s.flags.beamOn,
  nudge: 'Moonlight wants a road in.',
  text: 'Open the window beam onto the orrery.',
  exact: 'With dynamo at 100% and orrery aligned, click the barred window.' },
 { when: s => !s.locks.keypad,
  nudge: 'Two numbers you already know.',
  text: 'King’s number, then founder’s minutes.',
  exact: 'Keypad: 79 + watch minutes.' },
 { when: s => !s.locks.dial,
  nudge: 'The star chart circled the way.',
  text: 'Fit handle; turn orrery sky order.',
  exact: 'Orrery order: rotate to pointer, SET.' },
 { when: s => !s.locks.chain,
  nudge: 'Iron earned, iron spent.',
  text: 'Iron Key from scale; chain waits.',
  exact: 'Iron Key on chain padlock.' },
 { when: () => true,
  nudge: 'Three lamps burn green.',
  text: 'Click the vault door and walk out.',
  exact: 'Click the vault door to escape.' },
];
export const CLUES = {
 threeLocks: { title: 'The three locks', body: 'Chain, keypad, dial. Lamps turn green.' },
 assayNote: { title: 'Assay note', body: '“Au — 79. Weigh true.”' },
 cabinetNote: { title: 'Cabinet note', body: '“Ledger order changes with the night seed. Pull the colours named here, do not push. — M.”' },
 portrait: { title: 'The founder’s portrait', body: '“I stopped at my hour tonight.” The clock has no gear…' },
 portraitWatch: { title: 'The painted watch', body: 'Under the lens: “my hour”. The stopped desk clock should agree tonight.' },
 starChart: { title: 'Star chart', body: 'Four red-circled marks; tonight’s order hides until the orrery turns.' },
 window: { title: 'The window', body: 'Moonlight, sleeping city.' },
 furnacePlate: { title: 'Furnace plate', body: '“Wax before gold.”' },
 doorPlate: { title: 'Vault door plate', body: 'Chain iron, keypad numbers, dial sky.' },
 wallChart: { title: 'Assay wall chart', body: '“GOLD soft/heavy/golden. PYRITE hard/light/dark. SILVER tarnish/bright. COPPER red/green.”' },
 reagentAcid: { title: 'Reagent: acid', body: 'Acid: silver milky, copper blue-green, gold immune.' },
 reagentFlux: { title: 'Reagent: flux', body: 'Flux melts metal clean.' },
 reagentBorax: { title: 'Reagent: borax', body: 'Borax gathers gold bright.' },
 toolRack: { title: 'The tool board', body: 'Hammer, chisel, tongs: crack, pry, hold.' },
 coalScuttle: { title: 'Coal scuttle', body: 'Quartz in coal. Chisel frees it.' },
 rugNote: { title: 'Under the rug', body: 'Magnifier; chalk arrow to portrait.' },
 floorboard: { title: 'Loose floorboard', body: 'Chalk beneath: “Weigh true.”' },
 orrery: { title: 'The brass orrery', body: 'Hidden ink names tonight’s sky order.' },
 pipeGauge: { title: 'Steam gauge', body: 'Steam floods the grate. Drain it.' },
};
export const JOURNAL_SEED = [CLUES.threeLocks];
export const ENDINGS = [
 { id: 'golden', name: 'THE GOLDEN EXIT', how: 'Escape with all 12 scarabs' },
 { id: 'truth', name: "ASTRONOMER'S TRUTH", how: 'All 19 clues + orrery aligned' },
 { id: 'beacon', name: 'BEACON BROADCAST', how: 'Dynamo 100% + beam + balanced orrery' },
 { id: 'lockdown', name: 'ARCHIVE LOCKDOWN', how: 'Seal the archive with your stamp' },
 { id: 'astronomer', name: 'ASTRONOMER ASSAYER', how: 'Orrery aligned + assay done' },
 { id: 'master', name: 'MASTER ASSAYER', how: 'Assay done + gold hallmarked' },
 { id: 'dawn', name: 'DAWN ESCAPE', how: 'Out under 6:00, no hints' },
 { id: 'keeper', name: 'SCARAB KEEPER', how: 'Escape with 6+ scarabs' },
 { id: 'overload', name: 'ORRERY OVERLOAD', how: 'Survive 3 wrong keypad codes' },
 { id: 'escaped', name: 'YOU ESCAPED THE VAULT', how: 'Open the three locks' },
];
export function endingFor(s) {
 if (s.scarabs.size >= COUNTS.scarabs) return ENDINGS[0];
 if (s.journal.length >= COUNTS.clues && s.flags.orreryAligned) return ENDINGS[1];
 if (s.flags.beamOn && s.flags.balanced && s.charge >= 100) return ENDINGS[2];
 if (s.flags.sealed) return ENDINGS[3];
 if (s.flags.orreryAligned && s.objectivesDone.has('assay')) return ENDINGS[4];
 if (s.objectivesDone.has('assay') && s.flags.goldStamped) return ENDINGS[5];
 if (s.elapsed < 360 && s.hintsUsed === 0) return ENDINGS[6];
 if (s.scarabs.size >= 6) return ENDINGS[7];
 if (s.strikes >= 3) return ENDINGS[8];
 return ENDINGS[9];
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
  truth: `${time}, every clue in your journal and the brass planets true. You did not just escape — you understood the house.`,
  beacon: `${time}, the moonbeam still burning through the window, dynamo humming. The whole street saw your signal.`,
  lockdown: `${time}, the archive sealed under your stamp behind you. Whatever the house hid, it stays hid.`,
  overload: `${time}, three wrong codes and the furnace still roaring. The orrery survived you — barely.`,
  dawn: `${time}, no hint taken, furnace still warm. ` + 'You moved like the night itself was holding the door for you.',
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
