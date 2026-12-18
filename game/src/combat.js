// Combat resolution: pure state mutation, no DOM. Both duelists share the
// same shape, so the player and the AI resolve through identical rules.
import { cardById } from './cards.js';

export function makeDuelist(name, title, hp) {
  return {
    name, title, hp, maxHp: hp, shield: 0,
    energy: 3, maxEnergy: 3,
    deck: [], hand: [], discard: [],
    weaken: 0,      // next attack damage reduced by this much
    burn: 0,        // damage taken at the start of own turn
    empower: 0,     // next attack damage increased by this much
    turnPlays: [],  // [{cardId, el, comboUsed}] this turn, for combos
  };
}

export function drawCards(duelist, count, events) {
  let drawn = 0;
  for (let i = 0; i < count; i++) {
    if (duelist.hand.length >= 8) break;
    if (duelist.deck.length === 0) {
      if (duelist.discard.length === 0) break;
      duelist.deck = duelist.discard.splice(0).reverse(); // reshuffle pile back
      events?.push({ type: 'reshuffle', who: duelist.name });
    }
    duelist.hand.push(duelist.deck.pop());
    drawn++;
  }
  return drawn;
}

// Damage goes through shield first unless pierce. Returns HP damage dealt.
export function dealDamage(target, amount, events, opts = {}) {
  let dmg = Math.max(0, Math.round(amount));
  let blocked = 0;
  if (!opts.pierce && target.shield > 0 && dmg > 0) {
    blocked = Math.min(target.shield, dmg);
    target.shield -= blocked;
    dmg -= blocked;
  }
  target.hp = Math.max(0, target.hp - dmg);
  events?.push({ type: 'damage', who: target.name, amount: dmg, blocked, pierce: !!opts.pierce });
  return dmg;
}

export function healDuelist(duelist, amount, events) {
  const healed = Math.min(duelist.maxHp - duelist.hp, Math.max(0, amount));
  duelist.hp += healed;
  if (healed > 0) events?.push({ type: 'heal', who: duelist.name, amount: healed });
  return healed;
}

export function gainShield(duelist, amount, events) {
  duelist.shield = Math.min(20, duelist.shield + Math.max(0, amount));
  events?.push({ type: 'shield', who: duelist.name, amount });
}

// Apply one card's effect block. Attack modifiers (weaken/empower) are
// consumed by the first damaging hit of the card, then cleared.
export function applyEffects(actor, foe, fx, events) {
  const out = { damageDealt: 0 };
  if (fx.breakShield && foe.shield > 0) {
    events?.push({ type: 'breakShield', who: foe.name, amount: foe.shield });
    foe.shield = 0;
  }
  if (fx.dmg) {
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++) {
      let amount = fx.dmg;
      if (h === 0) {
        amount += actor.empower - actor.weaken;
        if (actor.empower) events?.push({ type: 'empowerUsed', who: actor.name, amount: actor.empower });
        if (actor.weaken) events?.push({ type: 'weakenUsed', who: actor.name, amount: actor.weaken });
        actor.empower = 0;
        actor.weaken = 0;
      }
      out.damageDealt += dealDamage(foe, Math.max(0, amount), events, { pierce: fx.pierce });
      if (foe.hp <= 0) break;
    }
    if (fx.drain && out.damageDealt > 0) healDuelist(actor, out.damageDealt, events);
  }
  if (fx.shield) gainShield(actor, fx.shield, events);
  if (fx.heal) healDuelist(actor, fx.heal, events);
  if (fx.weaken) { foe.weaken += fx.weaken; events?.push({ type: 'weaken', who: foe.name, amount: fx.weaken }); }
  if (fx.burn) { foe.burn += fx.burn; events?.push({ type: 'burn', who: foe.name, amount: fx.burn }); }
  if (fx.empower) { actor.empower += fx.empower; events?.push({ type: 'empower', who: actor.name, amount: fx.empower }); }
  if (fx.energy) { actor.energy += fx.energy; events?.push({ type: 'energy', who: actor.name, amount: fx.energy }); }
  if (fx.draw) { const n = drawCards(actor, fx.draw, events); events?.push({ type: 'draw', who: actor.name, amount: n }); }
  return out;
}

// Play hand[index] for `actor` against `foe`. Returns null when illegal
// (not enough energy / bad index) without touching state.
export function playCardFromHand(actor, foe, index, events) {
  const cardId = actor.hand[index];
  if (!cardId) return null;
  const card = cardById(cardId);
  if (actor.energy < card.cost) return null;
  actor.energy -= card.cost;
  actor.hand.splice(index, 1);
  actor.discard.push(cardId);
  actor.turnPlays.push({ cardId, el: card.el, comboUsed: false });
  events?.push({ type: 'play', who: actor.name, cardId });
  const result = applyEffects(actor, foe, card.fx, events);
  return { card, ...result };
}

// Start-of-turn upkeep: burn ticks, energy refills and grows (3 -> 6 cap),
// one card drawn. Shield persists until broken (readable counterplay).
export function startTurn(duelist, events) {
  duelist.turnPlays = [];
  if (duelist.burn > 0) {
    const tick = duelist.burn;
    duelist.burn = 0;
    events?.push({ type: 'burnTick', who: duelist.name, amount: tick });
    dealDamage(duelist, tick, events, { pierce: true });
  }
  duelist.maxEnergy = Math.min(6, duelist.maxEnergy + 1);
  duelist.energy = duelist.maxEnergy;
  drawCards(duelist, 1, events);
}

export function isDefeated(duelist) { return duelist.hp <= 0; }

// ---- v3: Beacon Charge + weather phases (pure rules, no DOM) ----
// Beacon Charge: +1 per card the Keeper plays, +2 per Keeper combo.
// At BEACON_MAX the Keeper may fire BEACON BLAST for BEACON_DAMAGE
// piercing damage (ignores Shield); firing empties the meter.
export const BEACON_MAX = 6;
export const BEACON_DAMAGE = 7;

// Weather cycles every 3 turns: Calm (1-3) -> Rising Storm (4-6) ->
// Tempest (7-9) -> Calm... Entering a phase applies its effect once,
// announced in the battle log; rain/waves on screen follow the phase.
export const WEATHER_PHASES = [
  { name: 'CALM SEAS', icon: '☀', color: '#19e3ff', effect: 'Keeper heals 2 HP' },
  { name: 'RISING STORM', icon: '🌧', color: '#2dff8f', effect: 'Enemy next attack −2' },
  { name: 'TEMPEST', icon: '⛈', color: '#ffb01f', effect: 'Lightning: both take 2' },
];
export function weatherForTurn(turn) {
  return Math.floor(Math.max(0, turn - 1) / 3) % WEATHER_PHASES.length;
}
