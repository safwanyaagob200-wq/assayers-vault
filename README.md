[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/safwanyaagob200-wq/assayers-vault/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/safwanyaagob200-wq/assayers-vault/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

# Every Wrong Code Heats the Room — The Brass Orrery × The Assayer's Vault ⚖🌙

*One room, one frame, three locks: a chain padlock that wants iron, a keypad
that wants numbers, and a dial that wants the sky. You are the night assayer
of the Meridian Assay House, locked in after the furnace bell — and everything
you need is already in the room, some of it hidden in plain sight.*

**1 room · 3 locks · 6 zones · 54 hotspots · 18 items · 21 objectives · 6 ore samples ·
20 feats · 12 scarabs · 19 clues · 10 endings · 3 modes · 36 seeded nights**

## The escape

A complete point-and-click escape room in a single frame: the whole domed
observatory vault is always on screen — starry dome, great brass telescope,
glowing orrery, numbered hotspots, — ledger bookshelf, founder's portrait, wall clock,
tool board, furnace, coal scuttle, barred window, assay wall chart, balance
scale with its six-sample assay bench, reagent shelf, wall cabinet, hanging
cage, steam valve and gauge, fuse box, door plate and the great vault door
with its **chain padlock, keypad lock and dial lock**, three lamps above it
turning green as each surrenders.

- **21 objectives** (19 chained + dynamo + beam) that feed each other: drawer → brass key;
  hammer, chisel and tongs off the tool board; cabinet → oil and matches;
  wall chart and reagent shelf; rusted valve → drained grate → crank →
  hanging cage → silver key → strongbox → gear and star chart → magnifier wakes its hidden ink →
  **brass orrery** aligns tonight's sky order → the founder's hour (painted
  on his pocket watch, readable up close with the magnifier) → fuse → power;
  ledger books in tonight's colour order → a gold bar stamped 79; a lit
  furnace melting wax → the dial handle, its heat glowing through the room; **six ore samples at the assay bench**, judged by colour, heft,
  streak and acid to earn the house hallmark stamp; a balance scale that must
  weigh true at 79 → the iron door key; keypad code **79 + the founder's minutes**; dial turned in the
  orrery's sky order; chain; door; and 12 golden scarabs for the golden exit.
- **18 inventory items** with lore and icons — keys, tools, magnifier, quartz
  cracked from the coal, the assay stamp itself — with flying pickups,
  select-and-use or smart auto-use.
- **6 labelled zones** (Archive, Furnace, Assay Bench, Observatory,
  Steam & Vault, Exit Door) with a read-only **Observatory Log sidebar** (open by default)
  (☰ Map / **Z**): Goals / Endings / Spots tabs, zone filter chips,
  visited-spot ticks — clicking it completes nothing.
- **Real systems**: wind the winch to **charge the dynamo** (+35% a turn),
  aim the **moonbeam** through the window onto the aligned orrery,
  **balance** its planets in the beam, and **seal the archive** cabinet
  with your assay stamp. Three wrong keypad codes = Orrery Overload risk.
- **54 clickable hotspots**, **19 journal clues**, **20 feats** and a journal
  that keeps the escape plan, every clue and every feat on one page.
- **36 seeded nights**: the stopped-clock hour, keypad code, ledger order and
  dial sky-order change per seed (`?seed=1..36`, or cycle on the cover).
  Wrong keypad codes flare the furnace and heat the room (live thermometer).
- **Combine items** (magnifier+star chart, stamp+gold, hammer+quartz,
  tongs+gold) and **close-inspect** any item by clicking it twice.
- **Autosave + Continue**, remembered **best score**, score breakdown on the
  result card, and accessibility toggles: contrast, large text, calm motion.
- **10 endings** — Golden Exit, Astronomer's Truth, Beacon Broadcast,
  Archive Lockdown, Astronomer Assayer, Master Assayer, Dawn Escape,
  Scarab Keeper, Orrery Overload, or a plain escape. The sidebar shows
  which ending your current run earns.
- **3 modes** from the cover: Story (hints in **3 tiers** — nudge, step,
  exact answer), Timed 10:00 (escape before the furnace cools), and No-Hint.
  A stall sparkle after 40 quiet seconds, timer/countdown, score and a
  **5-star result card**.
- Zoom panels for the keypad, dial, clock, balance scale and assay bench;
  synthesized WebAudio sound (clicks with weight, steam, chains, furnace
  rumble) — no audio files, no images, no network. Pure canvas vector art:
  deep teal, warm brass, burgundy, moonlight and furnace glow.

## Play

Open `game/index.html` in a desktop browser, or serve it:

```
node serve.ts        # then open http://localhost:8080
```

Mouse to search and use; **H** hint (3 tiers), **Z** vault map, **J** journal, **A** assay
bench, **M** mute, **Esc** closes panels, digits type on the keypad, arrow
keys turn the dial.

## Layout

- `game/` — the playable game, static files only (`index.html` + `src/`
  modules split by job: `art.js` drawing, `room.js` scene/HUD/inventory,
  `puzzles.js` the escape chain, `panels.js` zoom panels, `story.js` words,
  `audio.js` synthesized sound, `main.js` boot/input)
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — 4 real renders of the game at 1280×480
- `shots.json` — the screenshot staging presets (`?shot=cover|keypad|dial|ending`)

MIT licensed. Built for the make.fun escape room daily,
[best-escape-room-game-20261221-1600](https://make.fun/bounty/best-escape-room-game-20261221-1600).
