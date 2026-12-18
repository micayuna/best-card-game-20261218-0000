// Combo engine: the last two cards played this turn form a pair by element.
// Order does not matter (Tide+Gale == Gale+Tide). Each played card may join
// at most one combo, so chains cannot double-trigger or loop forever.
export const COMBOS = {
  'gale+tide':   { name: 'UNDERTOW',      color: '#19e3ff', bonus: 'Enemy attack −3 · Draw 1', fx: { weaken: 3, draw: 1 } },
  'ember+gale':  { name: 'FIRESTORM',     color: '#ffb01f', bonus: 'Next attack +3 damage',    fx: { empower: 3 } },
  'ember+tide':  { name: 'STEAM BURST',   color: '#ff8a5c', bonus: 'Deal 3 · Enemy attack −2', fx: { dmg: 3, weaken: 2 } },
  'ember+ember': { name: 'BURNING CHAIN', color: '#ff4d1f', bonus: 'Deal 4 bonus damage',      fx: { dmg: 4 } },
  'tide+tide':   { name: 'DEEP FORTRESS', color: '#19b8ff', bonus: 'Gain 4 Shield · Heal 2',   fx: { shield: 4, heal: 2 } },
  'gale+gale':   { name: 'WIND SURGE',    color: '#2dff8f', bonus: 'Draw 2 · Gain 1 Energy',   fx: { draw: 2, energy: 1 } },
};

export function comboKey(elA, elB) {
  return [elA, elB].sort().join('+');
}

export function comboFor(elA, elB) {
  return COMBOS[comboKey(elA, elB)] || null;
}

// Called after a card is played. `turnPlays` is this turn's play records
// [{cardId, el, comboUsed}]. Returns {combo, partnerIndex} or null.
// A card already consumed by a combo can never partner again.
export function detectCombo(turnPlays) {
  const last = turnPlays[turnPlays.length - 1];
  if (!last || last.comboUsed) return null;
  for (let i = turnPlays.length - 2; i >= 0; i--) {
    const partner = turnPlays[i];
    if (partner.comboUsed) continue;
    const combo = comboFor(partner.el, last.el);
    if (!combo) return null;
    partner.comboUsed = true;
    last.comboUsed = true;
    return { combo, partnerIndex: i, partnerCardId: partner.cardId };
  }
  return null;
}

export const COMBO_LIST = Object.values(COMBOS);
