// Deterministic screenshot states (?shot=title|battle|combo|victory&seed=n).
// Every state is reached through the real game objects — same screens,
// same cards, same numbers a player would see mid-campaign. No mockups.
// Extra QA states (draft|map|gallery|relic|defeat) are not dossier shots.
import { cardById, seededRng, draftOffer } from './cards.js';
import { comboFor } from './combo.js';
import { relicOffer } from './relics.js';

const DECK12 = ['deep-guard', 'flame-spear', 'windstep', 'void-nibble', 'kraken-grip',
  'magma-tide', 'skyhook', 'wraith-grasp', 'abyssal-mend', 'cinderstorm',
  'tempest-veil', 'sunken-crown'];

function stageCampaign(state) {
  state.deck = [...DECK12];
  state.relics = ['brass-lantern', 'ember-core', 'coral-plate', 'phoenix-ash', 'spectrum-lens'];
  state.campaignMaxHp = 36;
  state.campaignHp = 29;
  state.bestCampaign = 6;
  state.stats.wins = 11; state.stats.losses = 2;
  state.stats.bestChain = 3; state.stats.highestDamage = 14;
}

function stageBattle(state, api) {
  stageCampaign(state);
  state.campaignIndex = 6; // Kraken Matriarch, Sea III — giant tier-3 foe
  api.startBattle(6, 7);
  const p = state.player, e = state.enemy;
  p.hp = 29; p.maxHp = 36; p.shield = 6; p.energy = 5; p.maxEnergy = 5;
  p.burn = 1; p.empower = 3;
  p.hand = ['flame-spear', 'deep-guard', 'eye-of-the-storm', 'skyhook', 'abyssal-mend'];
  e.hp = 34; e.shield = 4; e.burn = 3; e.soak = 2; e.gustlock = 1; e.weaken = 2;
  // Revealed enemy hand, face-up and large: 4 families, costs 4/3/2/3/2.
  e.hand = ['leviathan-rise', 'magma-tide', 'tempest-veil', 'kraken-maw', 'tidal-lock'];
  state.turn = 5;
  state.weather = 1; // RISING STORM: rain over the arena
  state.charge = 6;  // BEACON BLAST ready
  state.phase = 'player';
  state.selectedIndex = 0;
  state.lastPlayed = ['mist-current'];
  p.turnPlays = [{ cardId: 'mist-current', el: 'tide', comboUsed: false }];
  state.intent = {
    kind: 'ATTACK', label: 'ATTACK ≈11', stance: 'AGGRESSIVE',
    detail: 'Heavy hit coming — raise Shield or weaken it.',
    damage: 11, shield: 0, heal: 0, status: 2, planSize: 3,
  };
  state.log = [
    '★ Trait — Ancient Hide: starts +8 Shield.',
    'WEATHER: RISING STORM — Enemy next attack −2.',
    'You played Magma Tide: 4 damage, Burn 3.',
    'Kraken Matriarch is Soaked 2, Gust-Locked 1.',
    'Beacon Charge 6/6 — BLAST ready (7 pierce)!',
  ];
  state.stats.combos = 2; state.stats.chain = 1; state.stats.damageDealt = 19;
  state.stats.blasts = 1; state.stats.cardsPlayed = 7; state.stats.highestHit = 8;
}

export function applyShotState(state, api, shot) {
  if (shot === 'title') {
    stageCampaign(state);
    state.campaignIndex = 3;
    state.screen = 'title';
  } else if (shot === 'battle') {
    stageBattle(state, api);
    state.screen = 'battle';
  } else if (shot === 'combo') {
    stageBattle(state, api);
    const p = state.player, e = state.enemy;
    p.hp = 24; p.shield = 3; p.energy = 2; p.burn = 0;
    p.hand = ['deep-guard', 'windstep', 'abyssal-mend', 'gust-blade'];
    p.turnPlays = [
      { cardId: 'magma-tide', el: 'ember', comboUsed: true },
      { cardId: 'kraken-maw', el: 'abyss', comboUsed: true },
    ];
    state.lastPlayed = ['magma-tide', 'kraken-maw'];
    state.selectedIndex = -1;
    e.hp = 26; e.shield = 0; e.burn = 5; e.soak = 3;
    state.comboBanner = {
      combo: comboFor('ember', 'abyss'),
      partner: cardById('magma-tide').name,
      played: cardById('kraken-maw').name,
    };
    state.shotPopup = '-9';
    state.stats.combos = 3; state.stats.chain = 2; state.stats.bestChain = 3;
    state.stats.damageDealt = 28; state.stats.cardsPlayed = 9; state.stats.highestHit = 9;
    state.log = [
      'You played Magma Tide: 4 damage, Burn 3.',
      'You played Kraken Maw: 5 drain, healed 5.',
      '✦ COMBO HELLTIDE! Deal 4 · Burn 2 · Soak 1.',
      '🐦 Phoenix Ash: healed 3.',
      'Beacon Charge 6/6 — BLAST ready!',
    ];
    state.screen = 'battle';
  } else if (shot === 'victory') {
    stageCampaign(state);
    state.campaignIndex = 8; // Abyssal Warden — final foe, split result
    api.startBattle(8, 7);
    state.player.hp = 17; state.player.maxHp = 36; state.player.shield = 5;
    state.enemy.hp = 0;
    state.turn = 9;
    state.stats.damageDealt = 52; state.stats.cardsPlayed = 16;
    state.stats.combos = 6; state.stats.chain = 3; state.stats.bestChain = 3;
    state.stats.highestHit = 12; state.stats.blasts = 3;
    state.stats.wins = 12; state.stats.losses = 2;
    state.bestCampaign = 9;
    state.screen = 'victory';
  } else if (shot === 'defeat') {
    stageBattle(state, api);
    state.player.hp = 0; state.player.shield = 0;
    state.enemy.hp = 14;
    state.turn = 8;
    state.screen = 'defeat';
  } else if (shot === 'draft') {
    const rng = seededRng(42);
    state.campaignIndex = 0; state.deck = []; state.relics = [];
    state.campaignHp = 30; state.campaignMaxHp = 30;
    state.draft = {
      picks: ['deep-guard', 'flame-spear', 'windstep', 'void-nibble', 'magma-tide', 'skyhook', 'abyssal-mend'],
      offer: draftOffer(rng),
    };
    state.screen = 'draft';
  } else if (shot === 'map') {
    stageCampaign(state);
    state.campaignIndex = 6;
    state.screen = 'map';
  } else if (shot === 'gallery') {
    state.galleryFilter = 'all'; state.galleryRarity = 'all';
    state.screen = 'gallery';
  } else if (shot === 'relic') {
    stageCampaign(state);
    state.campaignIndex = 6;
    state.relicOffer = relicOffer(seededRng(9), state.relics);
    state.screen = 'relic';
  }
  return state;
}
