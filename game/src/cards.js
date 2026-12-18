// BRINEBOUND card database v4: 96 original playable cards — 4 families
// (Tide / Ember / Gale / Abyss) x 24, each with its own name, cost,
// rarity, artwork pairing and effect block. Card text is GENERATED from
// the effect block, so what a card says is exactly what combat.js does.
// Family identity is colour AND shape AND symbol:
//   Tide  = cyan wave-triangle   Shield · Heal · Soak
//   Ember = orange flame-diamond Damage · Burn · Empower
//   Gale  = emerald wind-circle  Speed · Draw · Gust-Lock
//   Abyss = violet void-star     Drain · Curse · Status
export const ELEMENTS = {
  tide:  { name: 'TIDE',  color: '#19e3ff', deep: '#046a8a', shape: 'triangle', symbol: '≋', role: 'Shield · Heal · Soak' },
  ember: { name: 'EMBER', color: '#ff6a1f', deep: '#8a2404', shape: 'diamond',  symbol: '◆', role: 'Damage · Burn · Empower' },
  gale:  { name: 'GALE',  color: '#2dff8f', deep: '#047a3d', shape: 'circle',   symbol: '◎', role: 'Speed · Draw · Gust-Lock' },
  abyss: { name: 'ABYSS', color: '#c05cff', deep: '#3a0d5c', shape: 'star',     symbol: '✦', role: 'Drain · Curse · Void' },
};
export const FAMILIES = Object.keys(ELEMENTS);
export const RARITIES = {
  common:    { label: 'COMMON',    color: '#9fd4ef', pips: 1 },
  rare:      { label: 'RARE',      color: '#19e3ff', pips: 2 },
  epic:      { label: 'EPIC',      color: '#c05cff', pips: 3 },
  legendary: { label: 'LEGENDARY', color: '#ffb01f', pips: 4 },
};

// fx vocabulary understood by combat.js:
//   dmg (+hits, pierce, drain) · shield · heal · draw · energy · weaken
//   burn (ticks at victim turn start, then -1) · soak (+1 dmg per hit taken,
//   ticks down) · gustlock (-1 energy at victim turn start, per stack turn)
//   empower (next attack +n) · breakShield · cleanse (strip own statuses)
//   charge (Beacon Charge +n, Keeper only in effect)
// Tuple: [name, cost, rarity, artPrimary, artSecondary, fx]
const RAW = {
  tide: [
    ['Deep Guard',       1, 'common',    'shield-wave', 'wave',      { shield: 5 }],
    ['Mist Current',     1, 'common',    'mist',        'moon',      { weaken: 3, draw: 1 }],
    ['Undertow Pull',    1, 'common',    'vortex',      'wave',      { dmg: 3, soak: 1 }],
    ['Shell Aegis',      1, 'common',    'shell',       'shield-wave', { shield: 4 }],
    ['Brine Splash',     0, 'common',    'wave',        'orb',       { dmg: 2, soak: 1 }],
    ['Foam Veil',        1, 'common',    'veil',        'wave',      { shield: 3, heal: 1 }],
    ['Tidepool Mend',    1, 'common',    'mend',        'shell',     { heal: 3 }],
    ['Riptide Snare',    2, 'common',    'kraken',      'wave',      { dmg: 3, weaken: 3 }],
    ['Salt Ward',        2, 'common',    'shield-wave', 'star',      { shield: 6 }],
    ['Harbor Light',     1, 'common',    'lighthouse',  'orb',       { heal: 2, draw: 1 }],
    ['Kelp Bind',        1, 'common',    'tentacle',    'wave',      { weaken: 4 }],
    ['Wave Crash',       2, 'common',    'wave',        'bolt',      { dmg: 4, soak: 1 }],
    ['Abyssal Mend',     2, 'rare',      'mend',        'heart',     { heal: 4, shield: 2 }],
    ['Tidal Lock',       2, 'rare',      'lock',        'wave',      { dmg: 2, weaken: 4, soak: 1 }],
    ['Beacon Ward',      2, 'rare',      'lighthouse',  'shield-wave', { shield: 4, heal: 2, charge: 1 }],
    ['Kraken Grip',      3, 'rare',      'kraken',      'tentacle',  { dmg: 4, weaken: 2, soak: 1 }],
    ['Moonlit Surge',    2, 'rare',      'moon',        'wave',      { shield: 5, draw: 1 }],
    ['Drowning Bell',    3, 'rare',      'bell',        'wave',      { dmg: 3, soak: 2, weaken: 2 }],
    ['Coral Bastion',    3, 'rare',      'coral',       'shield-wave', { shield: 8, heal: 1 }],
    ['Leviathan Rise',   4, 'epic',      'leviathan',   'wave',      { dmg: 6, shield: 3, soak: 1 }],
    ['Maelstrom Heart',  3, 'epic',      'vortex',      'heart',     { dmg: 4, soak: 2, draw: 1 }],
    ['Sanctuary Tide',   3, 'epic',      'mend',        'lighthouse', { heal: 6, shield: 4, cleanse: true }],
    ['Tsunami Oath',     4, 'epic',      'wave',        'crown',     { dmg: 7, weaken: 3 }],
    ['Leviathan Heart', 5, 'legendary', 'heart',      'leviathan', { dmg: 8, shield: 6, heal: 4, soak: 2 }],
  ],
  ember: [
    ['Cinder Shot',      1, 'common',    'cinder',      'bolt',      { dmg: 3 }],
    ['Ember Jab',        0, 'common',    'furnace',     'star',      { dmg: 2, burn: 1 }],
    ['Furnace Heart',    1, 'common',    'furnace',     'heart',     { energy: 2 }],
    ['Ash Veil',         1, 'common',    'veil',        'cinder',    { shield: 3, burn: 1 }],
    ['Spark Flurry',     1, 'common',    'bolt',        'star',      { dmg: 1, hits: 3 }],
    ['Coal Guard',       1, 'common',    'shield-wave', 'furnace',   { shield: 4 }],
    ['Flame Lick',       1, 'common',    'wake',        'orb',       { dmg: 2, weaken: 2 }],
    ['Kindled Wrath',    2, 'common',    'spear',       'furnace',   { dmg: 4 }],
    ['Smoke Screen',     1, 'common',    'mist',        'cinder',    { weaken: 3, draw: 1 }],
    ['Magma Pebble',     2, 'common',    'magma',       'orb',       { dmg: 3, burn: 2 }],
    ['Torch Bearer',     1, 'common',    'lighthouse',  'furnace',   { draw: 1, energy: 1 }],
    ['Scorch Mark',      1, 'common',    'cinder',      'eye',       { burn: 3 }],
    ['Flame Spear',      2, 'rare',      'spear',       'bolt',      { dmg: 5 }],
    ['Burning Wake',     3, 'rare',      'wake',        'wave',      { dmg: 3, hits: 2 }],
    ['Ashen Breaker',    2, 'rare',      'breaker',     'cinder',    { dmg: 3, breakShield: true }],
    ['Magma Tide',       3, 'rare',      'magma',       'wave',      { dmg: 4, burn: 3 }],
    ['Phoenix Flare',    3, 'rare',      'phoenix',     'heart',     { dmg: 4, heal: 3 }],
    ['Cinderstorm',      3, 'rare',      'cyclone',     'cinder',    { dmg: 2, hits: 3, burn: 1 }],
    ['Warforge',         2, 'rare',      'breaker',     'shield-wave', { empower: 3, shield: 2 }],
    ['Inferno Beacon',   4, 'epic',      'inferno',     'lighthouse', { dmg: 8, burn: 2 }],
    ['Dragon Wake',      4, 'epic',      'phoenix',     'wake',      { dmg: 5, hits: 2 }],
    ['Pyre of Dawn',     3, 'epic',      'inferno',     'mend',      { dmg: 4, heal: 5, burn: 2 }],
    ['Ember Colossus',   4, 'epic',      'magma',       'crown',     { shield: 7, empower: 3 }],
    ['Worldfire Heart',  5, 'legendary', 'inferno',     'heart',     { dmg: 10, burn: 4 }],
  ],
  gale: [
    ['Windstep',         0, 'common',    'windstep',    'star',      { draw: 1 }],
    ['Gust Blade',       1, 'common',    'gust',        'bolt',      { dmg: 3 }],
    ['Crosswind',        1, 'common',    'crosswind',   'wave',      { dmg: 2, draw: 1 }],
    ['Breeze Guard',     1, 'common',    'veil',        'windstep',  { shield: 4 }],
    ['Sky Dart',         1, 'common',    'spear',       'wing',      { dmg: 2, pierce: true }],
    ['Tailwind',         1, 'common',    'windstep',    'wing',      { energy: 1, draw: 1 }],
    ['Feather Fall',     0, 'common',    'wing',        'veil',      { shield: 2, draw: 1 }],
    ['Gale Snare',       1, 'common',    'lock',        'crosswind', { weaken: 3, gustlock: 1 }],
    ['Storm Petrel',     1, 'common',    'wing',        'mend',      { dmg: 2, heal: 2 }],
    ['Whirl Jab',        2, 'common',    'vortex',      'gust',      { dmg: 4 }],
    ['Mistral Step',     2, 'common',    'mist',        'windstep',  { draw: 2 }],
    ['Kite Signal',      1, 'common',    'signal',      'star',      { charge: 2, draw: 1 }],
    ['Storm Signal',     2, 'rare',      'signal',      'bolt',      { draw: 2, energy: 1 }],
    ['Skyhook',          2, 'rare',      'skyhook',     'bolt',      { dmg: 4, pierce: true }],
    ['Tempest Veil',     2, 'rare',      'veil',        'cyclone',   { shield: 3, draw: 1, gustlock: 1 }],
    ['Zephyr Drain',     2, 'rare',      'drain',       'windstep',  { dmg: 3, drain: true }],
    ['Cyclone Edge',     3, 'rare',      'cyclone',     'gust',      { dmg: 5, gustlock: 1 }],
    ['Trade Winds',      2, 'rare',      'crosswind',   'signal',    { energy: 2, draw: 1 }],
    ['Falcon Dive',      3, 'rare',      'wing',        'spear',     { dmg: 5, pierce: true, weaken: 2 }],
    ['Cyclone Crown',    4, 'epic',      'cyclone',     'crown',     { dmg: 5, draw: 2 }],
    ['Hurricane Herald', 4, 'epic',      'cyclone',     'eye',       { dmg: 6, gustlock: 2 }],
    ['Skybound Oath',    3, 'epic',      'wing',        'star',      { draw: 3, energy: 1 }],
    ['Tempest Avatar',   4, 'epic',      'veil',        'bolt',      { dmg: 4, shield: 6, draw: 1 }],
    ['Eye of the Storm', 5, 'legendary', 'eye',         'cyclone',   { dmg: 7, draw: 3, gustlock: 2 }],
  ],
  abyss: [
    ['Void Nibble',      1, 'common',    'fang',        'orb',       { dmg: 2, drain: true }],
    ['Gloom Veil',       1, 'common',    'veil',        'moon',      { shield: 4 }],
    ['Curse Mark',       1, 'common',    'eye',         'star',      { weaken: 3, soak: 1 }],
    ['Deep Hunger',      2, 'common',    'fang',        'heart',     { dmg: 3, drain: true }],
    ['Night Current',    1, 'common',    'mist',        'moon',      { draw: 1, weaken: 2 }],
    ['Barnacle Hex',     1, 'common',    'shell',       'eye',       { soak: 2 }],
    ['Dusk Shard',       1, 'common',    'bolt',        'star',      { dmg: 3 }],
    ['Hollow Bell',      2, 'common',    'bell',        'vortex',    { weaken: 4, draw: 1 }],
    ['Ink Cloud',        1, 'common',    'vortex',      'mist',      { shield: 3, draw: 1 }],
    ['Grave Tide',       2, 'common',    'wave',        'fang',      { dmg: 4 }],
    ['Soul Wick',        1, 'common',    'orb',         'mend',      { heal: 3, weaken: 1 }],
    ['Abyssal Dart',     0, 'common',    'spear',       'eye',       { dmg: 1, gustlock: 1 }],
    ['Kraken Maw',       3, 'rare',      'kraken',      'fang',      { dmg: 5, drain: true }],
    ['Void Lock',        2, 'rare',      'lock',        'eye',       { dmg: 2, gustlock: 2 }],
    ['Nightmare Reef',   3, 'rare',      'coral',       'eye',       { shield: 6, soak: 2 }],
    ['Devour Light',     3, 'rare',      'eye',         'lighthouse', { dmg: 4, weaken: 3 }],
    ['Wraith Grasp',     2, 'rare',      'tentacle',    'drain',     { dmg: 3, drain: true, weaken: 2 }],
    ['Sunken Crown',     2, 'rare',      'crown',       'wave',      { heal: 4, shield: 3 }],
    ['Eel Swarm',        3, 'rare',      'bolt',        'tentacle',  { dmg: 2, hits: 3 }],
    ['Warden Grasp',     4, 'epic',      'tentacle',    'crown',     { dmg: 7, drain: true }],
    ['Eventide',         4, 'epic',      'moon',        'vortex',    { dmg: 3, soak: 3, weaken: 3 }],
    ['Void Leviathan',   4, 'epic',      'leviathan',   'eye',       { dmg: 8, shield: 4 }],
    ['Throne of Teeth',  4, 'epic',      'fang',        'crown',     { dmg: 6, gustlock: 2, heal: 3 }],
    ['Lightless Deep', 5, 'legendary', 'eye',       'leviathan', { dmg: 9, drain: true, soak: 3, gustlock: 1 }],
  ],
};

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Human-readable effect text, generated from fx so it can never lie.
export function fxText(fx) {
  const bits = [];
  if (fx.breakShield) bits.push('Shatter enemy Shield');
  if (fx.dmg) bits.push(`Deal ${fx.dmg}${fx.hits > 1 ? ` ×${fx.hits}` : ''}${fx.pierce ? ' pierce' : ''}${fx.drain ? ', drain' : ''}`);
  if (fx.shield) bits.push(`+${fx.shield} Shield`);
  if (fx.heal) bits.push(`Heal ${fx.heal}`);
  if (fx.burn) bits.push(`Burn ${fx.burn}`);
  if (fx.soak) bits.push(`Soak ${fx.soak}`);
  if (fx.gustlock) bits.push(`Gust-Lock ${fx.gustlock}`);
  if (fx.weaken) bits.push(`Weaken −${fx.weaken}`);
  if (fx.empower) bits.push(`Empower +${fx.empower}`);
  if (fx.draw) bits.push(`Draw ${fx.draw}`);
  if (fx.energy) bits.push(`+${fx.energy} Energy`);
  if (fx.charge) bits.push(`+${fx.charge} Charge`);
  if (fx.cleanse) bits.push('Cleanse statuses');
  return bits.join('. ') + '.';
}

export const CARDS = FAMILIES.flatMap((el) => RAW[el].map(([name, cost, rarity, art, art2, fx]) => ({
  id: slug(name), el, cost, rarity, name, art, art2, fx, text: fxText(fx),
})));
export const cardById = (id) => CARDS.find((c) => c.id === id);
export const cardsOfFamily = (el) => CARDS.filter((c) => c.el === el);
export const cardsOfRarity = (rarity) => CARDS.filter((c) => c.rarity === rarity);

// Deterministic PRNG (mulberry32) so ?seed= replays exactly.
export function seededRng(seed) {
  let a = (seed >>> 0) || 1;
  return function nextRandom() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(ids, rng) {
  const deck = [...ids];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const RARITY_WEIGHT = { common: 10, rare: 5, epic: 2, legendary: 0.7 };
export function weightedCard(rng, pool = CARDS) {
  let total = 0;
  for (const c of pool) total += RARITY_WEIGHT[c.rarity];
  let roll = rng() * total;
  for (const c of pool) { roll -= RARITY_WEIGHT[c.rarity]; if (roll <= 0) return c; }
  return pool[pool.length - 1];
}

// Draft offers: `count` distinct cards, rarity-weighted.
export function draftOffer(rng, count = 3) {
  const offer = [];
  let guard = 0;
  while (offer.length < count && guard++ < 200) {
    const card = weightedCard(rng);
    if (!offer.some((c) => c.id === card.id)) offer.push(card);
  }
  return offer;
}

// A foe deck: 18 cards biased to the foe's family (10) + 8 from the rest.
export function buildFoeDeck(rng, family) {
  const ids = [];
  const own = cardsOfFamily(family);
  const rest = CARDS.filter((c) => c.el !== family);
  for (let i = 0; i < 10; i++) ids.push(weightedCard(rng, own).id);
  for (let i = 0; i < 8; i++) ids.push(weightedCard(rng, rest).id);
  return shuffle(ids, rng);
}

// Quick-build deck for players who skip the draft: 12 balanced cards,
// 3 per family, rarity-weighted. Also the autoplay/test deck builder.
export function buildQuickDeck(rng) {
  const ids = [];
  for (const el of FAMILIES) {
    const pool = cardsOfFamily(el);
    const picked = new Set();
    while (picked.size < 3) picked.add(weightedCard(rng, pool).id);
    ids.push(...picked);
  }
  return shuffle(ids, rng);
}
