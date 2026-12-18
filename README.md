# BRINEBOUND — The Last Beacon · 24 Cards, 6 Combos, Beacon Blast, 3 Weather Phases, Revealed Enemy Hand

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/micayuna/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/micayuna/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A complete 1v1 tactical card battler in the browser. You are the **Beacon Keeper**,
defending the last lighthouse against three sea-born foes. Chain **Tide** (cyan
wave-triangle: shield/heal/disrupt), **Ember** (red-orange flame-diamond: damage/burn)
and **Gale** (emerald wind-circle: speed/draw) into **6 element combos**, and counter
the enemy's telegraphed **intent** before its turn lands.

## How to play

- Both duelists: **30 HP**, **24-card deck**, **5-card hand**, energy **3 → 6** (+1 max
  per turn, refills), draw 1 per turn. Reduce the enemy to 0 HP.
- Play cards by **clicking** (click to select/enlarge, click again to play),
  **dragging** onto the table, or pressing **1–8**. **Space/Enter** ends the turn.
- **Combos**: any two cards played in one turn fuse by element, either order —
  UNDERTOW, FIRESTORM, STEAM BURST, BURNING CHAIN, DEEP FORTRESS, WIND SURGE.
  Each card joins only one combo, so a third card can start a second chain link.
- **Intent**: the enemy shows ATTACK ≈n / GUARD / CHARGE / RECOVER / COMBO plus its
  stance (defensive, aggressive, combo setup) during your turn — shield the heavy
  hit, weaken it, pierce the guard, or race the recovery.
- **Beacon Blast**: Beacon Charge fills +1 per card played and +2 per combo;
  at 6/6 fire the lighthouse beam for **7 piercing damage** (button or key **B**).
- **Weather phases**: Calm Seas → Rising Storm → Tempest cycle every 3 turns
  (heal 2 / enemy attack −2 / lightning 2 to both), with rain and waves to match.
- **Campaign**: Drowned Herald → Storm Revenant → Abyssal Warden (ladder shown
  in battle: beaten / current / locked), with
  **Easy / Normal / Hard** (enemy HP and line quality), a 24-card collection gallery,
  rules screen, battle statistics, win/loss record and procedural WebAudio sound
  with mute. Progress persists in `localStorage`; the game runs identically without it.

## Screens

Title with the burning lighthouse, feature strip and showcase cards → full
battle arena on a storm islet before the lighthouse (large Keeper and foe
figures, rain, waves, both HP bars, shield, energy pips, intent banner, the
enemy hand revealed face-up with readable names and costs beside your own
hand, campaign ladder, weather chip, Beacon Charge meter, deck/discard piles,
combo chain, battle log with status chips) → combo burst with linked cards and damage numbers → versus result
screen showing both outcomes at once (winner's VICTORY plate beside the loser's
DEFEAT plate, either way round) with final HP, damage, cards, combos, chain,
highest hit and turn count, plus Play Again / Try Again / Next Foe / Main Menu.

## Run it

Static site, no build step, no network, no external assets — all artwork is
procedural SVG drawn by code and all sound is synthesized with WebAudio.

```sh
node serve.ts        # then open http://localhost:8080/
node main.ts         # copies game/ + screenshots/ to $MAKEFUN_OUTPUT_DIR (or ./output)
                     # and writes dossier.json via vendor/makefun-game.ts
```

Deterministic screenshot states: `?shot=title|battle|combo|victory&seed=7`
(see `shots.json`). Automated playtest hooks: `window.__brinebound`.

## Structure

| File | Job |
| --- | --- |
| `game/index.html` | Stage, layout and card/table styling |
| `game/src/cards.js` | 24-card database, elements, seeded deck builder |
| `game/src/combo.js` | Combo definitions + pair detection (no double-trigger) |
| `game/src/combat.js` | Damage/shield/heal/status resolution, turn upkeep |
| `game/src/ai.js` | Enemy scoring, turn planning, intent telegraph, difficulties, campaign |
| `game/src/render.js` | Procedural SVG: card motifs, portraits, lighthouse, compass |
| `game/src/ui.js` | Title / rules / gallery / battle / result screen builders |
| `game/src/effects.js` | Damage popups, combo burst, shake/flash, particles |
| `game/src/audio.js` | Synthesized sound cues + mute/volume |
| `game/src/shots.js` | Deterministic screenshot states |
| `game/src/main.js` | Controller: state, input, turn flow, persistence |
| `main.ts` / `serve.ts` | Output+dossier builder / local static server |

MIT licensed — see `LICENSE`.
