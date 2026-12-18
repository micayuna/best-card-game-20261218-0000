// Relics v4: 18 draftable relics. After each foe falls the Keeper drafts
// 1 of 3; every relic has a real, testable effect wired into main.js /
// combat.js (battle-start, card-play, combo, blast, rest and pick hooks).
export const RELICS = [
  { id: 'brass-lantern', name: 'Brass Lantern', icon: '🔆', color: '#ffb01f', desc: 'Start each battle with +2 Beacon Charge.' },
  { id: 'iron-keel',     name: 'Iron Keel',     icon: '⚓', color: '#9fd4ef', desc: '+6 Max HP (heal 6 now).' },
  { id: 'storm-sail',    name: 'Storm Sail',    icon: '⛵', color: '#2dff8f', desc: 'Draw +1 card on turn 1 of each battle.' },
  { id: 'ember-core',    name: 'Ember Core',    icon: '🔥', color: '#ff6a1f', desc: 'Your Burn applies +1.' },
  { id: 'brine-chalice', name: 'Brine Chalice', icon: '🍷', color: '#19e3ff', desc: 'Your Soak applies +1.' },
  { id: 'gale-feather',  name: 'Gale Feather',  icon: '🪶', color: '#2dff8f', desc: 'Your Gust-Lock applies +1.' },
  { id: 'coral-plate',   name: 'Coral Plate',   icon: '🪸', color: '#ff8a5c', desc: 'Your Shield gains +1.' },
  { id: 'dawn-pearl',    name: 'Dawn Pearl',    icon: '🦪', color: '#ffe9b0', desc: 'Your Heal effects +1.' },
  { id: 'kraken-tooth',  name: 'Kraken Tooth',  icon: '🦷', color: '#c05cff', desc: 'All your damage +1.' },
  { id: 'beacon-prism',  name: 'Beacon Prism',  icon: '🔶', color: '#ffd95c', desc: 'Beacon Blast deals +3 damage.' },
  { id: 'tide-compass',  name: 'Tide Compass',  icon: '🧭', color: '#19b8ff', desc: 'Combos grant +1 extra Charge.' },
  { id: 'phoenix-ash',   name: 'Phoenix Ash',   icon: '🐦', color: '#ff4d1f', desc: 'Heal 3 whenever you fire a combo.' },
  { id: 'warden-key',    name: 'Warden Key',    icon: '🗝', color: '#c05cff', desc: 'Shield cap 40. Start battle +6 Shield.' },
  { id: 'eel-coil',      name: 'Eel Coil',      icon: '⚡', color: '#ffe98a', desc: '+1 Energy on turn 1 of each battle.' },
  { id: 'sunken-bell',   name: 'Sunken Bell',   icon: '🔔', color: '#7a5cff', desc: 'Enemy starts each battle Weakened −3.' },
  { id: 'void-mirror',   name: 'Void Mirror',   icon: '🪞', color: '#c05cff', desc: 'Enemy starts each battle Soaked 2.' },
  { id: 'harbor-heart',  name: 'Harbor Heart',  icon: '❤', color: '#ff5c8a', desc: 'Rest between foes heals +6 more. Heal 4 now.' },
  { id: 'spectrum-lens', name: 'Spectrum Lens', icon: '🌈', color: '#ffffff', desc: 'First card of each family per turn: +1 Charge.' },
];
export const relicById = (id) => RELICS.find((r) => r.id === id);
export const hasRelic = (owned, id) => owned.includes(id);

// Draft offer: 3 distinct relics the Keeper does not already own.
export function relicOffer(rng, owned = [], count = 3) {
  const pool = RELICS.filter((r) => !owned.includes(r.id));
  const offer = [];
  let guard = 0;
  while (offer.length < Math.min(count, pool.length) && guard++ < 200) {
    const relic = pool[Math.floor(rng() * pool.length)];
    if (!offer.some((r) => r.id === relic.id)) offer.push(relic);
  }
  return offer;
}

// Permanent combat modifiers from owned relics (combat.js reads mods).
export function applyRelicMods(player, owned) {
  player.mods = {
    burnPlus: hasRelic(owned, 'ember-core') ? 1 : 0,
    soakPlus: hasRelic(owned, 'brine-chalice') ? 1 : 0,
    gustPlus: hasRelic(owned, 'gale-feather') ? 1 : 0,
    shieldPlus: hasRelic(owned, 'coral-plate') ? 1 : 0,
    healPlus: hasRelic(owned, 'dawn-pearl') ? 1 : 0,
    dmgPlus: hasRelic(owned, 'kraken-tooth') ? 1 : 0,
    shieldCap: hasRelic(owned, 'warden-key') ? 40 : 24,
  };
  return player.mods;
}

// Instant effect when a relic is drafted. Returns a log line.
export function onRelicPick(relicId, campaign) {
  // campaign: {maxHp, hp} carried between foes.
  if (relicId === 'iron-keel') { campaign.maxHp += 6; campaign.hp = Math.min(campaign.maxHp, campaign.hp + 6); return 'Iron Keel: Max HP +6.'; }
  if (relicId === 'harbor-heart') { campaign.hp = Math.min(campaign.maxHp, campaign.hp + 4); return 'Harbor Heart: healed 4.'; }
  return `${relicById(relicId).name} claimed.`;
}

// Battle-start hook. Mutates a small context {player, enemy, charge}
// and returns {charge, lines} for the battle log.
export function battleStartRelics(owned, player, enemy, drawCardsFn) {
  const lines = [];
  let charge = 0;
  if (hasRelic(owned, 'brass-lantern')) { charge += 2; lines.push('Brass Lantern: +2 Charge.'); }
  if (hasRelic(owned, 'storm-sail')) { drawCardsFn(player, 1); lines.push('Storm Sail: drew +1 card.'); }
  if (hasRelic(owned, 'warden-key')) { player.shield += 6; lines.push('Warden Key: +6 Shield.'); }
  if (hasRelic(owned, 'eel-coil')) { player.energy += 1; lines.push('Eel Coil: +1 Energy.'); }
  if (hasRelic(owned, 'sunken-bell')) { enemy.weaken += 3; lines.push('Sunken Bell: enemy Weakened −3.'); }
  if (hasRelic(owned, 'void-mirror')) { enemy.soak = Math.min(4, enemy.soak + 2); lines.push('Void Mirror: enemy Soaked 2.'); }
  return { charge, lines };
}

export function blastDamage(owned, base) {
  return base + (hasRelic(owned, 'beacon-prism') ? 3 : 0);
}
export function restHealAmount(owned) {
  return 10 + (hasRelic(owned, 'harbor-heart') ? 6 : 0);
}
export function comboChargeBonus(owned) {
  return hasRelic(owned, 'tide-compass') ? 1 : 0;
}
export function comboHeal(owned) {
  return hasRelic(owned, 'phoenix-ash') ? 3 : 0;
}
