// Combo engine v4: 12 combos. Ten family pairs (4 same-family + 6 cross,
// order never matters) plus two chain combos for playing 3 / 4 different
// families in one turn. Each played card may join at most one pair combo,
// so chains cannot double-trigger or loop forever; the chain combos fire
// at most once per turn each.
export const COMBOS = {
  'tide+tide':   { name: 'DEEP FORTRESS', color: '#19b8ff', pair: 'TIDE+TIDE',   bonus: 'Gain 4 Shield · Heal 2',              fx: { shield: 4, heal: 2 } },
  'ember+ember': { name: 'BURNING CHAIN', color: '#ff4d1f', pair: 'EMBER+EMBER', bonus: 'Deal 4 · Burn 1',                     fx: { dmg: 4, burn: 1 } },
  'gale+gale':   { name: 'WIND SURGE',    color: '#2dff8f', pair: 'GALE+GALE',   bonus: 'Draw 2 · Gain 1 Energy',              fx: { draw: 2, energy: 1 } },
  'abyss+abyss': { name: 'VOID FEAST',    color: '#c05cff', pair: 'ABYSS+ABYSS', bonus: 'Deal 3 drain · Soak 1',               fx: { dmg: 3, drain: true, soak: 1 } },
  'ember+tide':  { name: 'STEAM BURST',   color: '#ff8a5c', pair: 'TIDE+EMBER',  bonus: 'Deal 3 · Weaken −2 · Soak 1',         fx: { dmg: 3, weaken: 2, soak: 1 } },
  'gale+tide':   { name: 'UNDERTOW',      color: '#19e3ff', pair: 'TIDE+GALE',   bonus: 'Weaken −3 · Draw 1 · Gust-Lock 1',    fx: { weaken: 3, draw: 1, gustlock: 1 } },
  'abyss+tide':  { name: 'DROWNING CURSE', color: '#7a5cff', pair: 'TIDE+ABYSS', bonus: 'Deal 2 · Soak 2 · Weaken −2',         fx: { dmg: 2, soak: 2, weaken: 2 } },
  'ember+gale':  { name: 'FIRESTORM',     color: '#ffb01f', pair: 'EMBER+GALE',  bonus: 'Empower +3 · Burn 1',                 fx: { empower: 3, burn: 1 } },
  'abyss+ember': { name: 'HELLTIDE',      color: '#ff5c8a', pair: 'EMBER+ABYSS', bonus: 'Deal 4 · Burn 2 · Soak 1',            fx: { dmg: 4, burn: 2, soak: 1 } },
  'abyss+gale':  { name: 'NIGHT TEMPEST', color: '#5cffc9', pair: 'GALE+ABYSS',  bonus: 'Deal 3 · Gust-Lock 1 · Draw 1',       fx: { dmg: 3, gustlock: 1, draw: 1 } },
};
export const CHAIN_COMBOS = [
  { name: 'BEACON TRIAD',  color: '#ffd95c', pair: '3 FAMILIES', bonus: '+2 Charge · Heal 3 · Gain 3 Shield',   fx: { charge: 2, heal: 3, shield: 3 }, families: 3 },
  { name: 'SPECTRUM NOVA', color: '#ffffff', pair: '4 FAMILIES', bonus: 'Deal 6 · Draw 2 · Heal 4 · +2 Charge', fx: { dmg: 6, draw: 2, heal: 4, charge: 2 }, families: 4 },
];
export const COMBO_LIST = [...Object.values(COMBOS), ...CHAIN_COMBOS];

export function comboKey(elA, elB) {
  return [elA, elB].sort().join('+');
}
export function comboFor(elA, elB) {
  return COMBOS[comboKey(elA, elB)] || null;
}

// Called after a card is played. `actor.turnPlays` holds this turn's play
// records [{cardId, el, comboUsed}]; `actor.comboFlags` tracks the once-
// per-turn chain combos. Returns a list of {combo, partnerCardId} fired
// by this play (pair first, then any chain combo it completed).
export function detectCombos(actor) {
  const fired = [];
  const plays = actor.turnPlays;
  const last = plays[plays.length - 1];
  if (!last) return fired;
  if (!last.comboUsed) {
    for (let i = plays.length - 2; i >= 0; i--) {
      const partner = plays[i];
      if (partner.comboUsed) continue;
      const combo = comboFor(partner.el, last.el);
      if (!combo) break;
      partner.comboUsed = true;
      last.comboUsed = true;
      fired.push({ combo, partnerCardId: partner.cardId });
      break;
    }
  }
  const families = new Set(plays.map((p) => p.el)).size;
  actor.comboFlags = actor.comboFlags || {};
  for (const chain of CHAIN_COMBOS) {
    if (families >= chain.families && !actor.comboFlags[chain.name]) {
      actor.comboFlags[chain.name] = true;
      fired.push({ combo: chain, partnerCardId: plays[0].cardId });
    }
  }
  return fired;
}
