// Deterministic screenshot states (?shot=title|battle|combo|victory&seed=n).
// Every state is reached through the real game objects — same screens,
// same cards, same numbers a player would see mid-duel. No mockups.
import { cardById } from './cards.js';
import { comboFor } from './combo.js';

function stageBattle(state, api) {
  api.newGame(1, 7); // Storm Revenant, fixed seed
  state.campaignWins = 1; // ladder: Herald beaten, Revenant current, Warden locked
  const p = state.player, e = state.enemy;
  p.hp = 26; p.shield = 5; p.energy = 4; p.maxEnergy = 4;
  p.hand = ['flame-spear', 'deep-guard', 'windstep', 'skyhook', 'abyssal-mend'];
  e.hp = 24; e.shield = 3;
  // Revealed enemy hand, face-up: three elements, costs 3/2/1/3/2 readable.
  e.hand = ['burning-wake', 'tidal-lock', 'gust-blade', 'magma-tide', 'tempest-veil'];
  state.turn = 4;
  state.weather = 1; // RISING STORM (turns 4-6): rain over the arena
  state.charge = 6;  // BEACON BLAST ready to fire
  state.phase = 'player';
  state.selectedIndex = 0;
  state.lastPlayed = ['mist-current'];
  p.turnPlays = [{ cardId: 'mist-current', el: 'tide', comboUsed: false }];
  state.intent = {
    kind: 'ATTACK', label: 'ATTACK ≈8', stance: 'AGGRESSIVE',
    detail: 'Heavy hit coming — raise Shield or weaken it.',
    damage: 8, shield: 0, heal: 0, planSize: 3,
  };
  state.log = [
    'WEATHER: RISING STORM — Enemy next attack −2.',
    'Turn 4 — the Storm Revenant circles the light.',
    'You played Mist Current: enemy weakened −3, drew 1.',
    'Beacon Charge 6/6 — BEACON BLAST ready (7 pierce)!',
    'Enemy intent: ATTACK ≈8. Counter it!',
  ];
  state.stats.combos = 1; state.stats.chain = 1; state.stats.damageDealt = 9; state.stats.blasts = 1;
  state.stats.cardsPlayed = 4; state.stats.highestHit = 5;
}

export function applyShotState(state, api, shot) {
  if (shot === 'title') {
    state.screen = 'title';
    state.campaignWins = 1;
    state.stats.wins = 3; state.stats.losses = 1;
    state.stats.bestChain = 2; state.stats.highestDamage = 12;
  } else if (shot === 'battle') {
    stageBattle(state, api);
    state.screen = 'battle';
  } else if (shot === 'combo') {
    stageBattle(state, api);
    const p = state.player, e = state.enemy;
    p.hp = 22; p.shield = 2; p.energy = 1;
    p.hand = ['deep-guard', 'windstep', 'abyssal-mend', 'gust-blade'];
    p.turnPlays = [
      { cardId: 'flame-spear', el: 'ember', comboUsed: true },
      { cardId: 'crosswind', el: 'gale', comboUsed: true },
    ];
    state.lastPlayed = ['flame-spear', 'crosswind'];
    state.selectedIndex = -1;
    e.hp = 15; e.shield = 0; e.weaken = 0;
    state.comboBanner = {
      combo: comboFor('ember', 'gale'),
      partner: cardById('flame-spear').name,
      played: cardById('crosswind').name,
    };
    state.shotPopup = '-8';
    state.stats.combos = 2; state.stats.chain = 2; state.stats.bestChain = 2;
    state.stats.damageDealt = 17; state.stats.cardsPlayed = 6; state.stats.highestHit = 8;
    state.charge = 6;
    state.log = [
      'WEATHER: RISING STORM — Enemy next attack −2.',
      'You played Flame Spear: 5 damage.',
      'You played Crosswind: 2 damage, drew 1.',
      'COMBO FIRESTORM! Next attack +3 damage.',
      'Beacon Charge 6/6 — BEACON BLAST ready!',
    ];
    state.screen = 'battle';
  } else if (shot === 'victory') {
    stageBattle(state, api);
    state.player.hp = 18; state.player.shield = 4;
    state.enemy.hp = 0;
    state.turn = 7;
    state.stats.damageDealt = 34; state.stats.cardsPlayed = 13;
    state.stats.combos = 4; state.stats.chain = 2; state.stats.bestChain = 2;
    state.stats.highestHit = 9; state.stats.blasts = 2; state.stats.wins = 4; state.stats.losses = 1;
    state.screen = 'victory';
  } else if (shot === 'defeat') {
    // QA state (not a dossier screenshot): the same versus result screen
    // from the losing side — Keeper DEFEAT plate, foe VICTORY plate.
    stageBattle(state, api);
    state.player.hp = 0; state.player.shield = 0;
    state.enemy.hp = 11;
    state.turn = 8;
    state.stats.damageDealt = 23; state.stats.cardsPlayed = 15;
    state.stats.combos = 3; state.stats.chain = 1; state.stats.bestChain = 2;
    state.stats.highestHit = 7; state.stats.wins = 4; state.stats.losses = 2;
    state.screen = 'defeat';
  }
  return state;
}
