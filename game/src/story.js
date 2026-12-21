// story.js — every word the vault speaks: intro, item lore, journal clues,
// objective list, achievement names and the contextual hint ladder.
// The Assayer's Vault: you are the night assayer of the Meridian Assay House,
// locked in after the furnace bell. Three locks hold the vault door.

export const TITLE = "THE ASSAYER'S VAULT";
export const SUBTITLE = 'Escape before the furnace cools';

export const INTRO =
  'The furnace bell rang, the porter turned his key, and the vault door ' +
  'sealed itself on its three locks: chain, keypad and dial. ' +
  'You are the night assayer. Everything you need is already in this room — ' +
  'some of it hidden in plain sight.';

export const ITEMS = {
  brassKey:   { name: 'Brass Key',    lore: 'Warm from the desk drawer. Its bow is stamped with a tiny cabinet.' },
  assayNote:  { name: 'Assay Note',   lore: '“Au — 79. The king of metals keeps his number. Weigh true, and the drawer believes you.”' },
  oilCan:     { name: 'Oil Can',      lore: 'Machine oil, still full. Something in here has rusted shut.' },
  matches:    { name: 'Matches',      lore: 'A dry box of long furnace matches.' },
  crank:      { name: 'Iron Crank',   lore: 'Fished from the drained grate. It fits a square winch socket.' },
  silverKey:  { name: 'Silver Key',   lore: 'It rode down in the hanging cage. Small, bright, recently polished.' },
  gear:       { name: 'Brass Gear',   lore: 'A spare gear from the strongbox. The clock above the desk is missing one.' },
  starChart:  { name: 'Star Chart',   lore: 'Four marks circled in red ink: Sun, Moon, Star, Comet. “Turn as the sky turns.”' },
  fuse:       { name: 'Ceramic Fuse', lore: 'Dropped from the clock when its hands found the founder’s hour.' },
  goldBar:    { name: 'Gold Bar',     lore: 'Stamped 79 — not its weight in grams, the assayer’s private joke. Or is it?' },
  dialHandle: { name: 'Dial Handle', lore: 'It was sleeping inside a block of wax on the furnace crown.' },
  ironKey:    { name: 'Iron Door Key', lore: 'Heavy as a promise. This is the chain padlock’s key.' },
};

export const OBJECTIVES = [
  { id: 'drawer',   text: 'Search the assayer’s desk' },
  { id: 'cabinet',  text: 'Open the wall cabinet' },
  { id: 'valve',    text: 'Free the rusted valve and drain the grate' },
  { id: 'cage',     text: 'Lower the hanging cage' },
  { id: 'strongbox',text: 'Open the desk strongbox' },
  { id: 'clock',    text: 'Set the clock to the founder’s hour' },
  { id: 'books',    text: 'Pull the ledger books in their order' },
  { id: 'power',    text: 'Restore power to the keypad' },
  { id: 'furnace',  text: 'Light the furnace and melt the wax' },
  { id: 'scale',    text: 'Weigh true on the balance scale' },
  { id: 'keypad',   text: 'Crack the keypad code' },
  { id: 'dial',     text: 'Turn the dial as the sky turns' },
  { id: 'chain',    text: 'Unlock the chain padlock' },
  { id: 'escape',   text: 'Open the vault door and walk out' },
];

export const ACHIEVEMENTS = [
  { id: 'firstFind',  name: 'First Find',      how: 'Pick up your first item' },
  { id: 'plumber',    name: 'Plumber of Steam', how: 'Drain the floor grate' },
  { id: 'timekeeper', name: 'Timekeeper',      how: 'Set the founder’s hour' },
  { id: 'librarian',  name: 'Ledger Keeper',   how: 'Solve the book order' },
  { id: 'weighTrue',  name: 'Weigh True',      how: 'Balance the gold bar exactly' },
  { id: 'noHints',    name: 'Sharp Eye',       how: 'Escape without a hint' },
  { id: 'swift',      name: 'Swift Assayer',   how: 'Escape in under 6 minutes' },
  { id: 'scarabFive', name: 'Scarab Collector', how: 'Find all 5 golden scarabs' },
];

// The hint ladder: first matching entry wins, so order is the solve order.
export const HINTS = [
  { when: s => !s.flags.drawerOpen,      text: 'The desk drawer is not locked. Click it — assayers keep keys near their ledgers.' },
  { when: s => !s.flags.cabinetOpen,     text: 'The Brass Key’s bow is stamped with a cabinet. Try it on the wall cabinet.' },
  { when: s => !s.flags.valveOiled,      text: 'That valve wheel is rusted solid. The Oil Can was made for exactly this.' },
  { when: s => !s.flags.valveTurned,     text: 'Oiled and ready — click the valve wheel again to turn it.' },
  { when: s => !s.flags.crankTaken,      text: 'The grate drained. Something iron glints down there — click the grate.' },
  { when: s => !s.flags.cageDown,        text: 'The Iron Crank fits the winch beside the hanging cage.' },
  { when: s => !s.flags.silverTaken,     text: 'The cage is down. Take what it was guarding.' },
  { when: s => !s.flags.strongboxOpen,   text: 'A small bright key for a small bright lock: the strongbox on the desk.' },
  { when: s => !s.flags.clockSolved,     text: 'Look at the founder’s portrait — really look. His watch, and the scratches on the frame, agree on an hour.' },
  { when: s => !s.flags.booksSolved,     text: 'The cabinet note lists colours: Ruby, Amber, Jade, Sapphire. Pull those ledger books in that order.' },
  { when: s => !s.flags.powerOn,         text: 'The fuse box by the door is empty. You are carrying its fuse.' },
  { when: s => !s.flags.furnaceLit,      text: 'Long matches, dry furnace. Light it — wax melts, and wax hides things.' },
  { when: s => !s.flags.waxMelted,       text: 'Give the furnace a moment. The wax block on its crown is softening.' },
  { when: s => !s.flags.scaleSolved,     text: 'The assay note: Au, 79. Balance the gold bar with weights that sum to its stamp.' },
  { when: s => !s.locks.keypad,          text: 'Four digits: the king’s number first, then the founder’s minutes. 79 and 35.' },
  { when: s => !s.locks.dial,            text: 'Fit the Dial Handle, then turn Sun, Moon, Star, Comet — as the star chart circles them.' },
  { when: s => !s.locks.chain,           text: 'The Iron Door Key was earned at the scale. The chain padlock is waiting.' },
  { when: () => true,                    text: 'All three locks are open. Click the vault door and walk out into the night.' },
];

export const JOURNAL_SEED = [
  { title: 'The three locks', body: 'Chain padlock (a key), keypad bolt (a code), dial wheel (a sequence). The lamps above the door turn green as each lock surrenders.' },
];

export const CLUES = {
  portrait: { title: 'The founder’s portrait', body: 'His pocket watch reads 7:35, painted needle-sharp. Scratched into the frame’s gilt, in a careful hand: “I stopped at my hour. Set me right and I will give up what I swallowed.” The clock above the desk has no gear…' },
  cabinetNote: { title: 'Cabinet note', body: '“Ledger order, for the niche: Ruby, Amber, Jade, Sapphire. Pull, do not push. — M.”' },
  window: { title: 'The window', body: 'Moonlight, a yard wall, and the city asleep. The bars are new. The sill, however, collects interesting dust.' },
  furnacePlate: { title: 'Furnace plate', body: 'MERIDIAN No. 4. “Wax before gold. Patience before both.” Someone left a block of sealing wax on the crown to warm.' },
  doorPlate: { title: 'Vault door plate', body: 'Three locks, three tempers: the chain wants iron, the keypad wants numbers, the dial wants the sky. — House rule, carved 1911.' },
};

export function endingText(s) {
  const mins = Math.floor(s.elapsed / 60);
  const secs = Math.floor(s.elapsed % 60);
  const scarabs = s.scarabs.size;
  if (scarabs === 5) {
    return {
      headline: 'THE GOLDEN EXIT',
      body: `Out in ${mins}m ${secs}s, with all five golden scarabs in your pocket. ` +
        'The porter will swear the vault was empty. The scarabs know better.',
    };
  }
  return {
    headline: 'YOU ESCAPED THE VAULT',
    body: `Out in ${mins}m ${secs}s, furnace still warm behind you. ` +
      (scarabs > 0
        ? `You found ${scarabs} of the 5 golden scarabs hidden in plain sight.`
        : 'Somewhere in that room, five golden scarabs are still hiding in plain sight.'),
  };
}

export function starRating(s) {
  let stars = 1;
  if (s.elapsed < 600) stars++;
  if (s.hintsUsed === 0) stars++;
  if (s.scarabs.size >= 3) stars++;
  if (s.elapsed < 360 && s.scarabs.size === 5) stars++;
  return Math.min(5, stars);
}
