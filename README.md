# BRINEBOUND — 96 Cards, 12 Combos, 9 Foes, 18 Relics, Revealed Enemy Hand

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/micayuna/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/micayuna/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A complete tactical card campaign in the browser. You are the **Beacon Keeper**,
defending the last lighthouse across **3 seas and 9 foes**. **Draft a 12-card
deck** from a **96-card collection** (4 families × 24: **Tide** shield/heal/soak,
**Ember** damage/burn, **Gale** speed/gust-lock, **Abyss** drain/curse — 48
common, 28 rare, 16 epic, 4 legendary, each with big family-emblem artwork and
a rarity frame), chain **12 combos**, draft **18 relics** between foes, and
counter the enemy's **revealed hand + telegraphed intent**.

## How to play

- **Draft**: pick 1 of 3 cards, twelve times (rarity-weighted offers), or take
  the auto Quick Deck. Then sail the **sea-chart map**: 9 foes, each with a
  family-biased 18-card deck and a trait (starting Shield, status auras,
  regeneration, Warden energy).
- **Duel**: Keeper HP carries between foes (rest **+10 HP** after each win).
  Energy **3 → 6**, 5-card hand, draw 1 per turn. Play by **clicking** (click to
  select/enlarge, click again to play), **dragging** onto the table, or pressing
  **1–8**. **Space/Enter** ends the turn, **B** fires Beacon Blast.
- **12 combos**: any two families played in one turn fuse (10 pairs, either
  order) — DEEP FORTRESS, BURNING CHAIN, WIND SURGE, VOID FEAST, STEAM BURST,
  UNDERTOW, DROWNING CURSE, FIRESTORM, HELLTIDE, NIGHT TEMPEST — plus chain
  combos **BEACON TRIAD** (3 families) and **SPECTRUM NOVA** (all 4).
- **Status effects** with readable chips: 🔥 **Burn** ticks piercing damage at
  turn start then drops by 1, 💧 **Soak** makes every hit taken deal +1,
  🌀 **Gust-Lock** eats 1 Energy at turn start — plus Weaken, Empower, Shield
  and Cleanse.
- **Intent + open hand**: the enemy shows ATTACK ≈n / GUARD / CHARGE / RECOVER /
  CURSE / COMBO and its whole hand face-up with readable names, costs and
  effects — counter the real cards.
- **18 relics**: after each foe, draft 1 of 3 (or skip for extra rest). Every
  relic has a real effect — status amplifiers, combo healing, a stronger
  Beacon Blast, battle-start charge/shield/energy, enemy curses and more.
- **Beacon Blast**: charge +1 per card, +2 per combo; at 6/6 fire the
  lighthouse beam for **7 piercing damage**. **Weather** cycles Calm Seas →
  Rising Storm → Tempest every 3 turns.
- **Easy / Normal / Hard**, a filterable **96-card gallery** (family + rarity),
  rules screen, battle statistics, win/loss record and procedural WebAudio
  sound with mute. Progress persists in `localStorage`.

## Screens

Cover with the giant storm lighthouse, kraken tentacles, the Beacon Keeper and
the Abyssal Warden at full height, legendary showcase cards and feature counts
→ deck draft (3 big offers, deck list, family counts, cost curve, combo guide)
→ campaign sea-chart (9 foe nodes across 3 seas with portraits, traits and
sailing route) → full battle arena (large detailed Keeper and foe figures
before the lighthouse, both hands face-up and readable, intent banner, status
chips, campaign node strip, relic tray, combo guide, battle log, Beacon
Charge meter, drafted-deck proof) → combo burst clear of the enemy hand →
split result screen with **VICTORY and DEFEAT as two full halves** (winner
golden, loser darkened, both figures, stats and campaign nodes) → relic draft
between foes.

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
| `game/src/cards.js` | 96-card database (4 families × 24), rarities, draft/deck builders |
| `game/src/combo.js` | 12 combos: 10 family pairs + triad/spectrum chain combos |
| `game/src/combat.js` | Damage/shield/heal/status (burn/soak/gust-lock) resolution |
| `game/src/ai.js` | Enemy scoring, intent telegraph, difficulties, 9-foe campaign |
| `game/src/relics.js` | 18 relics: draft offers, mods, battle/combo/blast/rest hooks |
| `game/src/render.js` | Procedural SVG: family-emblem card art, large duelists, lighthouse, kraken, sea chart |
| `game/src/ui.js` | Cover / draft / map / gallery / battle / relic / split-result screens |
| `game/src/effects.js` | Damage popups, combo burst, shake/flash, particles |
| `game/src/audio.js` | Synthesized sound cues + mute/volume |
| `game/src/shots.js` | Deterministic screenshot states |
| `game/src/main.js` | Controller: campaign flow, input, turn flow, persistence |
| `main.ts` / `serve.ts` | Output+dossier builder / local static server |

MIT licensed — see `LICENSE`.
