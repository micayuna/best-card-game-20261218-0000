// Enemy AI v4 + campaign: 9 foes across 3 seas, each with a family-biased
// deck and (from foe 2 on) a real trait. The AI reads the board and picks
// a line of plays; its intent is computed BEFORE the player commits, so
// big attacks can be countered with shield / weaken / status.
import { cardById } from './cards.js';
import { comboFor } from './combo.js';

export const DIFFICULTIES = {
  easy:   { label: 'EASY',   enemyHp: 26, enemyEnergyBonus: 0, skill: 0.45, blurb: '26 HP · forgiving' },
  normal: { label: 'NORMAL', enemyHp: 30, enemyEnergyBonus: 0, skill: 0.8,  blurb: '30 HP · fair duel' },
  hard:   { label: 'HARD',   enemyHp: 36, enemyEnergyBonus: 1, skill: 1.0,  blurb: '36 HP · +1⚡ ruthless' },
};

export const SEAS = [
  { name: 'SEA I · THE SHALLOWS', color: '#19e3ff' },
  { name: 'SEA II · THE TEMPEST', color: '#2dff8f' },
  { name: 'SEA III · THE LIGHTLESS DEEP', color: '#c05cff' },
];

// trait: applied for real at battle start (or per enemy turn for regen).
export const CAMPAIGN = [
  { name: 'Drowned Herald',  title: 'Voice of the Sunken Bell',   sea: 0, family: 'tide',  hpBonus: 0,  kind: 'herald',   trait: null },
  { name: 'Brine Corsair',   title: 'Captain of the Wreck Fleet', sea: 0, family: 'gale',  hpBonus: 3,  kind: 'corsair',  trait: { id: 'guard', label: 'Corsair Guard: starts +4 Shield' } },
  { name: 'Mother of Eels',  title: 'She Who Nests in Wrecks',    sea: 0, family: 'abyss', hpBonus: 5,  kind: 'eel',      trait: { id: 'soak-aura', label: 'Brine Aura: you start Soaked 1' } },
  { name: 'Storm Revenant',  title: 'The Gale That Would Not Die', sea: 1, family: 'gale', hpBonus: 7,  kind: 'revenant', trait: { id: 'gust-aura', label: 'Tempest Aura: you start Gust-Locked 1' } },
  { name: 'Ember Leviathan', title: 'The Sea That Burns',         sea: 1, family: 'ember', hpBonus: 9,  kind: 'leviathan', trait: { id: 'burn-aura', label: 'Cinder Aura: you start Burning 1' } },
  { name: 'The Hollow Bell', title: 'It Tolls Under Water',       sea: 1, family: 'abyss', hpBonus: 11, kind: 'bell',     trait: { id: 'guard6', label: 'Bronze Hide: starts +6 Shield' } },
  { name: 'Kraken Matriarch', title: 'Mother of a Thousand Arms', sea: 2, family: 'tide',  hpBonus: 13, kind: 'kraken',   trait: { id: 'guard8', label: 'Ancient Hide: starts +8 Shield' } },
  { name: 'Worldfire Phoenix', title: 'It Has Died a Hundred Times', sea: 2, family: 'ember', hpBonus: 15, kind: 'phoenix', trait: { id: 'regen', label: 'Rebirth: heals 2 each of its turns' } },
  { name: 'Abyssal Warden',  title: 'Keeper of the Lightless Deep', sea: 2, family: 'abyss', hpBonus: 18, kind: 'warden', trait: { id: 'warden', label: 'Warden: +6 Shield, +1 Energy every turn' } },
];

// Score one card in context. Higher = more attractive right now.
export function scoreCard(card, me, foe, lastElement) {
  const fx = card.fx;
  let score = 0;
  const myHpFrac = me.hp / me.maxHp;
  const foeHpFrac = foe.hp / foe.maxHp;
  if (fx.dmg) {
    let dmg = fx.dmg * (fx.hits || 1) + me.empower - me.weaken + (foe.soak > 0 ? (fx.hits || 1) : 0);
    if (foe.shield > 0 && !fx.pierce) dmg = Math.max(0, dmg - foe.shield * 0.6);
    score += Math.max(0, dmg) * 2.2;
    if (dmg >= foe.hp + foe.shield) score += 60;          // lethal
    if (foeHpFrac < 0.35) score += 6;                      // aggression when foe is low
  }
  if (fx.breakShield && foe.shield >= 3) score += foe.shield * 1.6;
  if (fx.shield) score += fx.shield * (myHpFrac < 0.45 ? 2.0 : 1.1);
  if (fx.heal) score += Math.min(fx.heal, me.maxHp - me.hp) * (myHpFrac < 0.5 ? 2.4 : 0.7);
  if (fx.weaken) score += fx.weaken * 1.3;
  if (fx.burn) score += fx.burn * 1.7;
  if (fx.soak) score += fx.soak * 1.6;
  if (fx.gustlock) score += fx.gustlock * 2.2;
  if (fx.empower) score += fx.empower * 1.4;
  if (fx.draw) score += fx.draw * 2.4;
  if (fx.energy) score += fx.energy * 2.0;
  if (fx.drain) score += 3;
  if (fx.cleanse && (me.burn + me.soak + me.gustlock + me.weaken) >= 3) score += 5;
  if (lastElement && comboFor(lastElement, card.el)) score += 7;
  if (foe.shield >= 5 && (fx.pierce || fx.breakShield)) score += 6;
  if (me.weaken >= 3 && !fx.dmg) score += 4;
  score -= card.cost * 0.35;
  return score;
}

// Plan a full turn: greedy best-first with combo awareness. Easy plays a
// random affordable card sometimes; Hard always takes the best line.
export function planEnemyTurn(me, foe, difficulty, rng) {
  const skill = DIFFICULTIES[difficulty]?.skill ?? 0.8;
  const plan = [];
  const simHand = [...me.hand];
  let energy = me.energy;
  let lastElement = null;
  for (let guard = 0; guard < 10; guard++) {
    const affordable = simHand
      .map((id, i) => ({ id, i, card: cardById(id) }))
      .filter((x) => x.card.cost <= energy);
    if (affordable.length === 0) break;
    affordable.sort((a, b) => scoreCard(b.card, me, foe, lastElement) - scoreCard(a.card, me, foe, lastElement));
    const best = affordable[0];
    if (scoreCard(best.card, me, foe, lastElement) <= 0.5 && plan.length > 0) break;
    const pick = (rng() > skill && affordable.length > 1)
      ? affordable[Math.floor(rng() * affordable.length)]
      : best;
    plan.push(pick.id);
    energy -= pick.card.cost;
    lastElement = pick.card.el;
    simHand.splice(simHand.indexOf(pick.id), 1);
    if (pick.card.fx.energy) energy += pick.card.fx.energy;
  }
  return plan;
}

// Telegraph the coming turn from the planned line. The player sees this
// during their own turn and can counter it (shield a big ATTACK, cleanse
// a CURSE, break a GUARD, race a CHARGE, expect the COMBO).
export function computeIntent(me, foe, difficulty, rng) {
  const sim = { ...me, hand: [...me.hand], energy: Math.min(6, me.maxEnergy + 1) + (DIFFICULTIES[difficulty]?.enemyEnergyBonus || 0) };
  const plan = planEnemyTurn(sim, foe, difficulty, rng);
  let damage = 0, shield = 0, heal = 0, draws = 0, status = 0;
  const elements = [];
  for (const id of plan) {
    const fx = cardById(id).fx;
    elements.push(cardById(id).el);
    if (fx.dmg) damage += fx.dmg * (fx.hits || 1) + (foe.soak > 0 ? (fx.hits || 1) : 0);
    if (fx.shield) shield += fx.shield;
    if (fx.heal) heal += fx.heal;
    if (fx.draw) draws += fx.draw;
    if (fx.drain) heal += fx.dmg || 0;
    status += (fx.burn || 0) + (fx.soak || 0) + (fx.gustlock || 0) * 2;
  }
  damage = Math.max(0, damage + me.empower - me.weaken);
  const hasCombo = elements.some((el, i) => i > 0 && comboFor(elements[i - 1], el));
  let kind = 'CHARGE', label = 'CHARGING', detail = 'Gathering strength…';
  if (hasCombo && damage >= 6) { kind = 'COMBO'; label = `COMBO ≈${damage}`; detail = 'Family combo incoming — shield or weaken now!'; }
  else if (damage >= 5) { kind = 'ATTACK'; label = `ATTACK ≈${damage}`; detail = 'Heavy hit coming — raise Shield or weaken it.'; }
  else if (status >= 3) { kind = 'CURSE'; label = 'CURSE INCOMING'; detail = 'Burn / Soak / Gust-Lock coming — cleanse or race it.'; }
  else if (heal >= 4) { kind = 'DRAIN'; label = `RECOVER +${heal}`; detail = 'It will heal — press damage before it does.'; }
  else if (shield >= 5) { kind = 'GUARD'; label = `GUARD +${shield}`; detail = 'Raising Shield — pierce or shatter it.'; }
  else if (damage > 0) { kind = 'ATTACK'; label = `ATTACK ≈${damage}`; detail = 'A probing strike is coming.'; }
  else if (draws > 0) { kind = 'CHARGE'; label = 'CHARGING'; detail = 'Drawing cards, setting up a combo.'; }
  const stance = me.hp / me.maxHp < 0.35 ? 'DEFENSIVE' : (foe.hp / foe.maxHp < 0.35 ? 'AGGRESSIVE' : (hasCombo ? 'COMBO SETUP' : 'WATCHING'));
  return { kind, label, detail, damage, shield, heal, status, stance, planSize: plan.length };
}
