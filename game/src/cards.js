// BRINEBOUND card database: 24 original cards, 8 per element.
// Element identity is colour AND shape AND symbol: Tide = cyan wave-triangle,
// Ember = red-orange flame-diamond, Gale = emerald wind-circle.
export const ELEMENTS = {
  tide:  { name: 'TIDE',  color: '#19e3ff', deep: '#046a8a', shape: 'triangle', symbol: '≋', role: 'Shield · Heal · Disrupt' },
  ember: { name: 'EMBER', color: '#ff6a1f', deep: '#8a2404', shape: 'diamond',  symbol: '◆', role: 'Damage · Burn · Break' },
  gale:  { name: 'GALE',  color: '#2dff8f', deep: '#047a3d', shape: 'circle',   symbol: '◎', role: 'Speed · Draw · Energy' },
};

// fx keys understood by combat.js: dmg, hits, shield, heal, draw, energy,
// weaken (enemy next attack -n), burn (enemy takes n at its turn start),
// pierce (ignore shield), breakShield (remove enemy shield), drain (heal = dmg dealt)
export const CARDS = [
  // ---- TIDE: defense / heal / disrupt ----
  { id:'deep-guard',    el:'tide', cost:1, name:'Deep Guard',    art:'shield-wave', fx:{shield:5},              text:'Gain 5 Shield.' },
  { id:'mist-current',  el:'tide', cost:1, name:'Mist Current',  art:'mist',        fx:{weaken:3,draw:1},       text:'Enemy next attack −3. Draw 1.' },
  { id:'abyssal-mend',  el:'tide', cost:2, name:'Abyssal Mend',  art:'mend',        fx:{heal:4,shield:2},       text:'Heal 4. Gain 2 Shield.' },
  { id:'tidal-lock',    el:'tide', cost:2, name:'Tidal Lock',    art:'lock',        fx:{dmg:2,weaken:4},        text:'Deal 2. Enemy next attack −4.' },
  { id:'kraken-grip',   el:'tide', cost:3, name:'Kraken Grip',   art:'kraken',      fx:{dmg:4,weaken:2},        text:'Deal 4. Enemy next attack −2.' },
  { id:'beacon-ward',   el:'tide', cost:2, name:'Beacon Ward',   art:'lighthouse',  fx:{shield:4,heal:2},       text:'Gain 4 Shield. Heal 2.' },
  { id:'undertow-pull', el:'tide', cost:1, name:'Undertow Pull', art:'vortex',      fx:{dmg:3},                 text:'Deal 3 damage.' },
  { id:'leviathan-rise',el:'tide', cost:4, name:'Leviathan Rise',art:'leviathan',   fx:{dmg:6,shield:3},        text:'Deal 6. Gain 3 Shield.' },
  // ---- EMBER: aggression ----
  { id:'flame-spear',   el:'ember', cost:2, name:'Flame Spear',  art:'spear',       fx:{dmg:5},                 text:'Deal 5 damage.' },
  { id:'burning-wake',  el:'ember', cost:3, name:'Burning Wake', art:'wake',        fx:{dmg:3,hits:2},          text:'Deal 3 damage twice.' },
  { id:'furnace-heart', el:'ember', cost:1, name:'Furnace Heart',art:'furnace',     fx:{energy:2},              text:'Gain 2 Energy this turn.' },
  { id:'ashen-breaker', el:'ember', cost:2, name:'Ashen Breaker',art:'breaker',     fx:{dmg:3,breakShield:99},  text:'Shatter enemy Shield. Deal 3.' },
  { id:'cinder-shot',   el:'ember', cost:1, name:'Cinder Shot',  art:'cinder',      fx:{dmg:3},                 text:'Deal 3 damage.' },
  { id:'magma-tide',    el:'ember', cost:3, name:'Magma Tide',   art:'magma',       fx:{dmg:4,burn:3},          text:'Deal 4. Enemy Burns 3.' },
  { id:'phoenix-flare', el:'ember', cost:3, name:'Phoenix Flare',art:'phoenix',     fx:{dmg:4,heal:3},          text:'Deal 4. Heal 3.' },
  { id:'inferno-beacon',el:'ember', cost:5, name:'Inferno Beacon',art:'inferno',    fx:{dmg:9},                 text:'Deal 9 damage.' },
  // ---- GALE: speed / draw ----
  { id:'windstep',      el:'gale', cost:0, name:'Windstep',      art:'windstep',    fx:{draw:1},                text:'Draw 1 card.' },
  { id:'crosswind',     el:'gale', cost:1, name:'Crosswind',     art:'crosswind',   fx:{dmg:2,draw:1},          text:'Deal 2. Draw 1.' },
  { id:'storm-signal',  el:'gale', cost:2, name:'Storm Signal',  art:'signal',      fx:{draw:2,energy:1},       text:'Draw 2. Gain 1 Energy.' },
  { id:'skyhook',       el:'gale', cost:2, name:'Skyhook',       art:'skyhook',     fx:{dmg:4,pierce:true},     text:'Deal 4, ignoring Shield.' },
  { id:'gust-blade',    el:'gale', cost:1, name:'Gust Blade',    art:'gust',        fx:{dmg:3},                 text:'Deal 3 damage.' },
  { id:'tempest-veil',  el:'gale', cost:2, name:'Tempest Veil',  art:'veil',        fx:{shield:3,draw:1},        text:'Gain 3 Shield. Draw 1.' },
  { id:'zephyr-drain',  el:'gale', cost:2, name:'Zephyr Drain',  art:'drain',       fx:{dmg:3,drain:true},      text:'Deal 3. Heal for damage dealt.' },
  { id:'cyclone-crown', el:'gale', cost:4, name:'Cyclone Crown', art:'cyclone',     fx:{dmg:5,draw:2},          text:'Deal 5. Draw 2.' },
];

export const cardById = (id) => CARDS.find((c) => c.id === id);

// A 24-card deck: every card once. Both duelists draw from the same pool,
// shuffled with the match seed so screenshot states are deterministic.
export function buildDeck(rng) {
  const deck = CARDS.map((c) => c.id);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// Small deterministic PRNG (mulberry32) so ?seed= replays exactly.
export function seededRng(seed) {
  let a = (seed >>> 0) || 1;
  return function nextRandom() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
