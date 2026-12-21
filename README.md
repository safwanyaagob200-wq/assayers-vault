[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/safwanyaagob200-wq/assayers-vault/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/safwanyaagob200-wq/assayers-vault/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

# The Assayer's Vault — Escape Before the Furnace Cools ⚖

*One room, one frame, three locks: a chain padlock that wants iron, a keypad
that wants numbers, and a dial that wants the sky. You are the night assayer
of the Meridian Assay House, locked in after the furnace bell — and everything
you need is already in the room, some of it hidden in plain sight.*

## The escape

A complete point-and-click escape room in a single frame: the whole vault
office is always on screen — ledger bookshelf, founder's portrait, wall clock,
furnace, barred window, balance scale, wall cabinet, hanging cage, steam
valve, fuse box and the great vault door with its **chain padlock, keypad
lock and dial lock**, three lamps above it turning green as each surrenders.

- **14 chained objectives** that feed each other: drawer → brass key →
  cabinet → oil and matches → rusted valve → drained grate → crank → hanging
  cage → silver key → strongbox → gear and star chart → the founder's hour
  (7:35, painted on his pocket watch — the clue in plain sight) → fuse →
  power; ledger books in colour order → a gold bar stamped 79; a lit furnace
  melting wax → the dial handle; a balance scale that must weigh true at 79
  → the iron door key; keypad code **7935** (the king of metals' number, then
  the founder's minutes); dial turned **Sun, Moon, Star, Comet**; chain; door.
- **12 inventory items** with lore, flying pickups, select-and-use or smart
  auto-use, and a **journal** that keeps every clue, the escape-plan checklist
  and **8 achievements**.
- **5 golden scarabs** hidden in plain sight for the golden exit, a hint
  ladder that always knows your next step, a stall sparkle after 40 quiet
  seconds, timer, score and a **5-star result card** with two endings.
- Zoom panels for the keypad, dial, clock and balance scale; synthesized
  WebAudio sound (clicks with weight, steam, chains, furnace rumble) — no
  audio files, no images, no network. Pure canvas vector art: deep teal,
  warm brass, burgundy, moonlight and furnace glow.

## Play

Open `game/index.html` in a desktop browser, or serve it:

```
node serve.ts        # then open http://localhost:8080
```

Mouse to search and use; **H** hint, **J** journal, **M** mute, **Esc**
closes panels, digits type on the keypad, arrow keys turn the dial.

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
