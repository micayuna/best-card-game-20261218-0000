// Combat resolution v4: pure state mutation, no DOM. Both duelists share
// the same shape, so the player and the AI resolve through identical rules.
//
// Status effects (all readable as chips, all tick for real):
//   BURN n      at the start of the victim's turn it takes n piercing
//               damage, then Burn drops by 1 (Burn 3 ticks 3, 2, 1).
//   SOAK n      every damaging hit against the victim deals +1 (shield can
//               still block it); Soak drops by 1 at victim turn start.
//   GUST-LOCK n at the start of the victim's turn its energy refill is
//               reduced by 1 and one stack is consumed (n = locked turns).
//   WEAKEN n    victim's next attack deals n less. EMPOWER n: +n instead.
import { cardById } from './cards.js';

export function makeDuelist(name, title, hp) {
  return {
    name, title, hp, maxHp: hp, shield: 0,
    energy: 3, maxEnergy: 3,
    deck: [], hand: [], discard: [],
    weaken: 0, burn: 0, soak: 0, gustlock: 0, empower: 0,
    turnPlays: [], comboFlags: {},
    // Relic/trait modifiers (player relics, foe traits) — all optional.
    mods: { burnPlus: 0, soakPlus: 0, gustPlus: 0, shieldPlus: 0, healPlus: 0, dmgPlus: 0, shieldCap: 24 },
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

// Damage goes through shield first unless pierce. Soak adds +1 to every
// damaging hit (before shield). Returns HP damage dealt.
export function dealDamage(target, amount, events, opts = {}) {
  let dmg = Math.max(0, Math.round(amount));
  if (dmg > 0 && target.soak > 0 && !opts.noSoak) {
    dmg += 1;
    events?.push({ type: 'soakHit', who: target.name, amount: 1 });
  }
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
  const cap = duelist.mods?.shieldCap ?? 24;
  const before = duelist.shield;
  duelist.shield = Math.min(cap, duelist.shield + Math.max(0, amount));
  events?.push({ type: 'shield', who: duelist.name, amount: duelist.shield - before });
}

// Apply one card/combo/relic effect block. Attack modifiers (weaken /
// empower) are consumed by the first damaging hit, then cleared.
export function applyEffects(actor, foe, fx, events) {
  const out = { damageDealt: 0, charge: 0 };
  const mods = actor.mods || {};
  if (fx.breakShield && foe.shield > 0) {
    events?.push({ type: 'breakShield', who: foe.name, amount: foe.shield });
    foe.shield = 0;
  }
  if (fx.dmg) {
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++) {
      let amount = fx.dmg + (mods.dmgPlus || 0);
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
  if (fx.shield) gainShield(actor, fx.shield + (mods.shieldPlus || 0), events);
  if (fx.heal) healDuelist(actor, fx.heal + (mods.healPlus || 0), events);
  if (fx.weaken) { foe.weaken += fx.weaken; events?.push({ type: 'weaken', who: foe.name, amount: fx.weaken }); }
  if (fx.burn) { const n = fx.burn + (mods.burnPlus || 0); foe.burn += n; events?.push({ type: 'burn', who: foe.name, amount: n }); }
  if (fx.soak) { const n = fx.soak + (mods.soakPlus || 0); foe.soak = Math.min(4, foe.soak + n); events?.push({ type: 'soak', who: foe.name, amount: n }); }
  if (fx.gustlock) { const n = fx.gustlock + (mods.gustPlus || 0); foe.gustlock += n; events?.push({ type: 'gustlock', who: foe.name, amount: n }); }
  if (fx.empower) { actor.empower += fx.empower; events?.push({ type: 'empower', who: actor.name, amount: fx.empower }); }
  if (fx.energy) { actor.energy += fx.energy; events?.push({ type: 'energy', who: actor.name, amount: fx.energy }); }
  if (fx.charge) { out.charge += fx.charge; events?.push({ type: 'charge', who: actor.name, amount: fx.charge }); }
  if (fx.cleanse) {
    const stripped = actor.burn + actor.soak + actor.gustlock + actor.weaken;
    actor.burn = 0; actor.soak = 0; actor.gustlock = 0; actor.weaken = 0;
    events?.push({ type: 'cleanse', who: actor.name, amount: stripped });
  }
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

// Start-of-turn upkeep: Burn ticks (piercing, then -1), Soak decays by 1,
// Gust-Lock eats 1 energy, energy refills and grows (3 -> 6 cap), draw 1.
// Shield persists until broken (readable counterplay).
export function startTurn(duelist, events) {
  duelist.turnPlays = [];
  duelist.comboFlags = {};
  if (duelist.burn > 0) {
    const tick = duelist.burn;
    duelist.burn = Math.max(0, duelist.burn - 1);
    events?.push({ type: 'burnTick', who: duelist.name, amount: tick });
    dealDamage(duelist, tick, events, { pierce: true, noSoak: true });
    if (duelist.hp <= 0) return;
  }
  if (duelist.soak > 0) {
    duelist.soak -= 1;
    events?.push({ type: 'soakTick', who: duelist.name, amount: duelist.soak });
  }
  duelist.maxEnergy = Math.min(6, duelist.maxEnergy + 1);
  duelist.energy = duelist.maxEnergy;
  if (duelist.gustlock > 0) {
    duelist.gustlock -= 1;
    duelist.energy = Math.max(0, duelist.energy - 1);
    events?.push({ type: 'gustlockTick', who: duelist.name, amount: duelist.gustlock });
  }
  drawCards(duelist, 1, events);
}

export function isDefeated(duelist) { return duelist.hp <= 0; }

// ---- Beacon Charge + weather phases (pure rules, no DOM) ----
// Beacon Charge: +1 per card the Keeper plays, +2 per Keeper combo, plus
// card/combo/relic charge effects. At BEACON_MAX fire BEACON BLAST for
// BEACON_DAMAGE piercing damage; firing empties the meter.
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
