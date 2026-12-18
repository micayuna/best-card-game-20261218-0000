// Screen builders v4: cover title, deck draft, campaign sea-chart map,
// 96-card gallery with filters, rules, battle table, relic draft and the
// split VICTORY | DEFEAT result. Each returns HTML for the 1280x720
// stage; main.js owns state and events (data-action / data-hand-index).
import { CARDS, ELEMENTS, FAMILIES, RARITIES, cardById, cardsOfFamily } from './cards.js';
import { COMBO_LIST } from './combo.js';
import { DIFFICULTIES, CAMPAIGN, SEAS } from './ai.js';
import { RELICS, relicById, restHealAmount } from './relics.js';
import { cardHtml, cardBackHtml, titleSceneSvg, battleSceneSvg, seaMapSvg, figureSvg, portraitSvg, elementBadgeSvg } from './render.js';
import { BEACON_MAX, WEATHER_PHASES, weatherForTurn } from './combat.js';
import { blastDamage } from './relics.js';

const esc = (s) => String(s).replace(/[&<>\"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function hpBarHtml(d, cls = '') {
  const pct = Math.max(0, Math.round((d.hp / d.maxHp) * 100));
  const shieldPct = Math.min(100 - pct, Math.round((d.shield / d.maxHp) * 100));
  return `<div class="hpbar ${cls}"><div class="hpfill" style="width:${pct}%"></div>
    <div class="shieldfill" style="left:${pct}%;width:${shieldPct}%"></div>
    <span class="hptext">HP ${d.hp}/${d.maxHp}${d.shield ? ` · SHIELD ${d.shield}` : ''}</span></div>`;
}

export function energyPipsHtml(d) {
  const pips = Array.from({ length: 6 }, (_, i) =>
    `<span class="pip ${i < d.energy ? 'pip-on' : i < d.maxEnergy ? 'pip-spent' : 'pip-locked'}"></span>`).join('');
  return `<div class="energy" title="Energy ${d.energy}/${d.maxEnergy}"><span class="energy-label">⚡ ${d.energy}/${d.maxEnergy}</span>${pips}</div>`;
}

// Readable status chips: every active status with its number + meaning.
export function statusChipsHtml(d) {
  const chips = [];
  if (d.shield) chips.push(`<span class="chip chip-shield" title="Absorbs damage">🛡 SHIELD ${d.shield}</span>`);
  if (d.burn) chips.push(`<span class="chip chip-burn" title="Takes ${d.burn} pierce at turn start, then -1">🔥 BURN ${d.burn}</span>`);
  if (d.soak) chips.push(`<span class="chip chip-soak" title="Every hit taken deals +1">💧 SOAK ${d.soak} · +1/hit</span>`);
  if (d.gustlock) chips.push(`<span class="chip chip-gust" title="-1 Energy at turn start">🌀 GUST-LOCK ${d.gustlock} · −1⚡</span>`);
  if (d.weaken) chips.push(`<span class="chip chip-weaken" title="Next attack reduced">▼ WEAKENED −${d.weaken}</span>`);
  if (d.empower) chips.push(`<span class="chip chip-empower" title="Next attack boosted">▲ EMPOWERED +${d.empower}</span>`);
  return chips.length ? `<div class="chips">${chips.join('')}</div>` : '<div class="chips"><span class="chip chip-none">NO STATUS</span></div>';
}

export function nodeStripHtml(state, cls = '', beatenCount = state.campaignIndex) {
  const nodes = CAMPAIGN.map((foe, i) => {
    const st = i < beatenCount ? 'beaten' : i === beatenCount ? 'current' : 'locked';
    return `<div class="node node-${st}" title="${i + 1}. ${esc(foe.name)} — ${st.toUpperCase()}">
      ${portraitSvg(foe.kind, 30, foe.sea + 1)}<small>${i + 1}</small></div>`;
  }).join('<span class="node-link"></span>');
  return `<div class="node-strip ${cls}">${nodes}</div>`;
}

export function relicTrayHtml(state, cls = '') {
  if (!state.relics.length) {
    return `<div class="relic-tray ${cls}"><div class="tray-title">🏺 RELICS 0/18 — win a foe to draft</div></div>`;
  }
  const items = state.relics.map((id) => {
    const r = relicById(id);
    return `<span class="relic-chip" style="--rc:${r.color}" title="${esc(r.name)} — ${esc(r.desc)}">${r.icon} ${esc(r.name)}</span>`;
  }).join('');
  return `<div class="relic-tray ${cls}"><div class="tray-title">🏺 RELICS ${state.relics.length}/18</div><div class="relic-chips">${items}</div></div>`;
}

function deckCountsHtml(deckIds) {
  const counts = FAMILIES.map((el) => {
    const n = deckIds.filter((id) => cardById(id).el === el).length;
    return `<span class="fam-count" style="--el:${ELEMENTS[el].color}">${elementBadgeSvg(el, 18)} ${ELEMENTS[el].name} ×${n}</span>`;
  }).join('');
  const curve = [0, 1, 2, 3, 4, 5].map((cost) => {
    const n = deckIds.filter((id) => cardById(id).cost === cost).length;
    return `<span class="curve-cell"><small>${cost}⚡</small><b>${n}</b></span>`;
  }).join('');
  return `<div class="deck-counts">${counts}<span class="curve">${curve}</span></div>`;
}

// ---- COVER / TITLE ------------------------------------------------------
export function titleScreenHtml(state) {
  const legendaries = CARDS.filter((c) => c.rarity === 'legendary');
  const diffButtons = Object.entries(DIFFICULTIES).map(([key, d]) =>
    `<button class="btn diff ${state.difficulty === key ? 'btn-active' : ''}" data-action="difficulty" data-value="${key}">${d.label}<small>${d.blurb}</small></button>`).join('');
  const runActive = state.deck.length >= 12 && state.campaignIndex < 9;
  return `<div class="screen title-screen">
    ${titleSceneSvg()}
    <div class="cover-top">
      <div class="title-kicker">TACTICAL CARD CAMPAIGN · 96 CARDS · 12 COMBOS · 9 FOES · 18 RELICS · 3 SEAS</div>
      <h1 class="game-title">BRINEBOUND</h1>
      <div class="game-subtitle">— THE LAST BEACON —</div>
      <div class="feature-strip">
        <span>🃏 96 CARDS · 4 FAMILIES</span><span>✦ 12 COMBOS</span><span>⚔ 9 FOES · 3 SEAS</span>
        <span>🏺 18 RELICS</span><span>🔥💧🌀 STATUS</span><span>👁 ENEMY HAND REVEALED</span><span>🔆 BEACON BLAST</span>
      </div>
    </div>
    <div class="cover-cards">${legendaries.map((c) => cardHtml(c, { cls: 'card-cover' })).join('')}</div>
    <div class="cover-bottom">
      <div class="cover-row">
        <div class="diff-row">${diffButtons}</div>
        <button class="btn btn-hero" data-action="start">${runActive ? `⚔ CONTINUE · FOE ${state.campaignIndex + 1}/9` : '⚔ START CAMPAIGN · DRAFT DECK'}</button>
        <div class="title-actions">
          <button class="btn" data-action="map">🗺 MAP · 9 FOES</button>
          <button class="btn" data-action="gallery">🃏 COLLECTION · 96</button>
          <button class="btn" data-action="rules">📜 RULES</button>
          <button class="btn" data-action="mute">${state.muted ? '🔇 OFF' : '🔊 ON'}</button>
        </div>
      </div>
      <div class="cover-meta">
        ${nodeStripHtml(state, 'node-strip-cover')}
        <span class="title-stats">Record <b>${state.stats.wins}W – ${state.stats.losses}L</b> · Best chain <b>×${state.stats.bestChain}</b> · Highest hit <b>${state.stats.highestDamage}</b> · Campaign best <b>${state.bestCampaign}/9 foes</b></span>
      </div>
    </div>
  </div>`;
}

// ---- DECK DRAFT ----------------------------------------------------------
export function draftScreenHtml(state) {
  const draft = state.draft;
  const picked = draft.picks;
  const done = picked.length >= 12;
  const offer = done ? '' : draft.offer.map((card, i) =>
    cardHtml(card, { cls: 'card-draft', attrs: `data-draft-index="${i}" role="button" title="Pick ${esc(card.name)}"` })).join('');
  const deckList = picked.map((id) => {
    const c = cardById(id);
    return `<span class="deck-chip" style="--el:${ELEMENTS[c.el].color}" title="${esc(c.text)}">${c.cost}⚡ ${esc(c.name)}</span>`;
  }).join('');
  return `<div class="screen panel-screen draft-screen">${battleSceneSvg(1).replace('battle-bg', 'panel-bg')}
    <div class="panel-head">
      <h2 class="panel-title">🃏 DRAFT YOUR DECK — PICK ${Math.min(12, picked.length + 1)}/12</h2>
      <div class="panel-sub">Choose 1 of 3 from the 96-card collection · rarity-weighted offers · combos need family pairs</div>
    </div>
    ${done
      ? `<div class="draft-done">⚓ DECK COMPLETE — 12 CARDS READY TO SAIL</div>`
      : `<div class="draft-offer">${offer}</div>`}
    <div class="draft-deck">
      <div class="draft-deck-head"><b>YOUR DECK ${picked.length}/12</b>${deckCountsHtml(picked)}</div>
      <div class="deck-chips">${deckList || '<span class="deck-empty">No picks yet — click a card above.</span>'}</div>
    </div>
    <div class="draft-combos">${COMBO_LIST.map((c) => `<div class="draft-combo" style="--combo:${c.color}"><b>✦ ${c.name}</b>${c.pair} · ${c.bonus}</div>`).join('')}</div>
    <div class="panel-actions">
      ${done ? '<button class="btn btn-hero" data-action="draft-done">🗺 TO THE SEA CHART →</button>' : ''}
      <button class="btn" data-action="draft-quick">⚡ QUICK DECK (AUTO 12)</button>
      <button class="btn" data-action="draft-restart">↻ RESTART DRAFT</button>
      <button class="btn" data-action="back">⌂ MAIN MENU</button>
    </div>
  </div>`;
}

// ---- CAMPAIGN MAP ---------------------------------------------------------
export function mapScreenHtml(state) {
  const seas = SEAS.map((sea, seaIdx) => {
    const foes = CAMPAIGN.map((foe, i) => ({ foe, i })).filter(({ foe }) => foe.sea === seaIdx);
    const nodes = foes.map(({ foe, i }) => {
      const st = i < state.campaignIndex ? 'beaten' : i === state.campaignIndex ? 'current' : 'locked';
      const tag = st === 'beaten' ? '✓ BEATEN' : st === 'current' ? '▶ SAIL HERE' : '🔒 LOCKED';
      const clickable = st === 'current' && state.deck.length >= 12;
      return `<div class="map-node map-${st}" ${clickable ? 'data-action="sail" role="button"' : ''} title="${esc(foe.name)}">
        <div class="map-portrait">${portraitSvg(foe.kind, 84, foe.sea + 1)}</div>
        <b>${i + 1}. ${esc(foe.name)}</b>
        <small>${esc(foe.title)}</small>
        <span class="map-family" style="--el:${ELEMENTS[foe.family].color}">${elementBadgeSvg(foe.family, 16)} ${ELEMENTS[foe.family].name} DECK · +${foe.hpBonus} HP</span>
        ${foe.trait ? `<span class="map-trait">★ ${esc(foe.trait.label)}</span>` : '<span class="map-trait">★ No trait — learn the duel</span>'}
        <span class="map-tag">${tag}</span>
      </div>`;
    }).join('<div class="map-route"></div>');
    return `<div class="sea-band" style="--sea:${sea.color}">
      <div class="sea-name">${sea.name}</div><div class="sea-nodes">${nodes}</div></div>`;
  }).join('');
  const foe = CAMPAIGN[Math.min(8, state.campaignIndex)];
  return `<div class="screen map-screen">
    ${seaMapSvg()}
    <div class="map-head">
      <h2 class="panel-title">🗺 CAMPAIGN — LIGHT THE THREE SEAS · 9 FOES</h2>
      <div class="map-meta">
        <span>❤ Keeper HP <b>${state.campaignHp}/${state.campaignMaxHp}</b></span>
        <span>🃏 Deck <b>${state.deck.length}/12</b></span>
        <span>🏺 Relics <b>${state.relics.length}/18</b></span>
        <span>⚔ Next: <b>${esc(foe.name)}</b></span>
      </div>
    </div>
    <div class="map-bands">${seas}</div>
    <div class="panel-actions map-actions">
      ${state.deck.length >= 12
        ? `<button class="btn btn-hero" data-action="sail">⚔ SAIL TO FOE ${state.campaignIndex + 1} · ${esc(foe.name).toUpperCase()}</button>`
        : '<button class="btn btn-hero" data-action="start">🃏 DRAFT A DECK FIRST</button>'}
      <button class="btn" data-action="gallery">🃏 COLLECTION · 96</button>
      <button class="btn" data-action="back">⌂ MAIN MENU</button>
    </div>
  </div>`;
}

// ---- GALLERY ---------------------------------------------------------------
export function galleryScreenHtml(state) {
  const filter = state.galleryFilter || 'all';
  const rarity = state.galleryRarity || 'all';
  let cards = CARDS;
  if (filter !== 'all') cards = cards.filter((c) => c.el === filter);
  if (rarity !== 'all') cards = cards.filter((c) => c.rarity === rarity);
  const famTabs = ['all', ...FAMILIES].map((el) => {
    const label = el === 'all' ? `ALL · 96` : `${ELEMENTS[el].name} · 24`;
    return `<button class="btn btn-tab ${filter === el ? 'btn-active' : ''}" data-action="gallery-filter" data-value="${el}">${el === 'all' ? '🃏' : elementBadgeSvg(el, 16)} ${label}</button>`;
  }).join('');
  const rarTabs = ['all', ...Object.keys(RARITIES)].map((r) =>
    `<button class="btn btn-tab ${rarity === r ? 'btn-active' : ''}" data-action="gallery-rarity" data-value="${r}">${r === 'all' ? 'ALL RARITIES' : `${RARITIES[r].label} · ${CARDS.filter((c) => c.rarity === r).length}`}</button>`).join('');
  return `<div class="screen panel-screen gallery-screen">
    <div class="panel-head">
      <h2 class="panel-title">🃏 COLLECTION — 96 PLAYABLE CARDS</h2>
      <div class="panel-sub">4 families × 24 · 48 common · 28 rare · 16 epic · 4 legendary · showing <b>${cards.length}</b></div>
    </div>
    <div class="gallery-tabs">${famTabs}</div>
    <div class="gallery-tabs">${rarTabs}</div>
    <div class="gallery-grid">${cards.map((c) => cardHtml(c, { cls: 'card-gallery' })).join('') || '<div class="deck-empty">No cards match.</div>'}</div>
    <div class="panel-actions"><button class="btn btn-hero" data-action="back">← BACK</button></div>
  </div>`;
}

// ---- RULES ------------------------------------------------------------------
export function rulesScreenHtml() {
  const combos = COMBO_LIST.map((c) =>
    `<div class="rule-combo" style="--combo:${c.color}"><b>${c.name}</b><small>${c.pair}</small><span>${c.bonus}</span></div>`).join('');
  const elements = FAMILIES.map((el) => {
    const e = ELEMENTS[el];
    return `<div class="rule-element" style="--el:${e.color}">${elementBadgeSvg(el, 30)}<div><b>${e.name} · 24</b><small>${e.role}</small></div></div>`;
  }).join('');
  return `<div class="screen panel-screen rules-screen">
    <h2 class="panel-title">📜 HOW TO KEEP THE LIGHT</h2>
    <div class="rules-grid">
      <div class="rule-box"><h3>THE CAMPAIGN</h3>
        <p><b>Draft a 12-card deck</b> (pick 1 of 3, twelve times) from <b>96 cards</b>, then sail the
        sea chart: <b>9 foes across 3 seas</b>, each with a family deck and a trait. After every win,
        <b>draft 1 of 18 relics</b> and rest <b>+10 HP</b>. Keeper HP carries between foes.</p>
        <p>Energy <b>3 → 6</b>, hand <b>5</b>, draw 1 per turn. Play by <b>click</b>, <b>drag</b> or keys
        <b>1–8</b>; <b>Space</b> ends turn, <b>B</b> fires Beacon Blast.</p></div>
      <div class="rule-box"><h3>READ THE DUEL</h3>
        <p>The beacon reveals the <b>enemy hand face-up</b> and its <b>intent</b> (ATTACK / GUARD /
        CHARGE / RECOVER / CURSE / COMBO). Counter the real cards.</p>
        <p><b>Status:</b> 🔥 Burn ticks piercing then −1 · 💧 Soak = +1 damage per hit taken ·
        🌀 Gust-Lock = −1 Energy at turn start. <b>Beacon Blast:</b> charge +1/card, +2/combo,
        at 6/6 deal 7 pierce. <b>Weather</b> shifts every 3 turns.</p>
        <div class="rule-elements">${elements}</div></div>
      <div class="rule-box rule-wide"><h3>12 COMBOS — TWO FAMILIES IN ONE TURN (EITHER ORDER) + CHAIN COMBOS</h3>
        <div class="rule-combos">${combos}</div></div>
    </div>
    <button class="btn btn-hero" data-action="back">← BACK</button>
  </div>`;
}

// ---- BATTLE ------------------------------------------------------------------
function duelistPlateHtml(d, kind, tier) {
  return `<div class="plate">
    <div class="portrait">${portraitSvg(kind, 76, tier)}</div>
    <div class="plate-info">
      <div class="plate-name">${esc(d.name)} <small>${esc(d.title)}</small></div>
      ${hpBarHtml(d)}
      ${statusChipsHtml(d)}
    </div></div>`;
}

export function battleScreenHtml(state) {
  const { player, enemy, intent, log, turn, phase, stats } = state;
  const foe = CAMPAIGN[state.campaignIndex];
  // Open-hand duel: enemy hand face-up, LARGE — name, cost and effect readable.
  const enemyHand = enemy.hand.map((id) => cardHtml(cardById(id), { cls: 'card-enemy' })).join('');
  const hand = player.hand.map((id, i) => {
    const card = cardById(id);
    return cardHtml(card, {
      cls: 'card-hand',
      affordable: phase === 'player' && player.energy >= card.cost,
      selected: state.selectedIndex === i,
      key: i + 1,
      attrs: `data-hand-index="${i}" draggable="true" tabindex="0"`,
    });
  }).join('');
  const chain = player.turnPlays.map((p) => {
    const c = cardById(p.cardId);
    return `<span class="chain-chip ${p.comboUsed ? 'chain-used' : ''}" style="--el:${ELEMENTS[c.el].color}">${elementBadgeSvg(c.el, 16)} ${esc(c.name)}</span>`;
  }).join('<span class="chain-plus">+</span>');
  const logHtml = log.slice(-2).map((line) => `<div class="log-line">${esc(line)}</div>`).join('');
  const weather = WEATHER_PHASES[state.weather ?? weatherForTurn(turn)];
  const shiftsAt = turn + (3 - ((turn - 1) % 3));
  const charge = Math.min(BEACON_MAX, state.charge || 0);
  const blast = blastDamage(state.relics, 7);
  const chargePips = Array.from({ length: BEACON_MAX }, (_, i) =>
    `<span class="charge-pip ${i < charge ? 'charge-on' : ''}"></span>`).join('');
  const logChips = [
    ['TURN', turn], ['CHAIN', `×${stats.chain}`], ['DAMAGE', stats.damageDealt],
    ['COMBOS', stats.combos], ['CARDS', stats.cardsPlayed], ['BEST HIT', stats.highestHit],
    ['CHARGE', `${charge}/${BEACON_MAX}`], ['BLASTS', stats.blasts || 0],
  ].map(([k, v]) => `<span class="log-chip"><small>${k}</small><b>${v}</b></span>`).join('');
  return `<div class="screen battle-screen">${battleSceneSvg(state.weather ?? weatherForTurn(turn))}
    <div class="battle-top">
      ${duelistPlateHtml(enemy, state.enemyKind, foe.sea + 1)}
      <div class="intent intent-${intent.kind.toLowerCase()}" title="${esc(intent.detail)}">
        <div class="intent-label">⚠ INTENT · ${esc(intent.stance)} · FOE ${state.campaignIndex + 1}/9</div>
        <div class="intent-main">${esc(intent.label)}</div>
        <div class="intent-detail">${esc(intent.detail)}</div>
        ${foe.trait ? `<div class="intent-trait">★ ${esc(foe.trait.label)}</div>` : ''}
      </div>
      <div class="enemy-side">
        <div class="enemy-hand" title="Enemy hand revealed by the beacon light">${enemyHand}</div>
        <div class="pile-label">👁 ENEMY HAND REVEALED ${enemy.hand.length} · DECK ${enemy.deck.length} · DISCARD ${enemy.discard.length}</div>
      </div>
    </div>
    <div class="battle-table">
      <div class="combo-guide"><div class="log-title">✦ 12 COMBOS</div>
        ${COMBO_LIST.map((c) => `<div class="guide-row"><b style="color:${c.color}">${c.name}</b><span>${c.pair}</span></div>`).join('')}
        <div class="guide-foot">🔆 <b>BLAST</b> ${blast} pierce · ⛈ weather/3t · 🔥💧🌀 status</div>
      </div>
      <div class="table-center">
        <div class="arena-head">
          <div class="turn-banner">${phase === 'player' ? `YOUR TURN ${turn}` : phase === 'enemy' ? 'ENEMY TURN…' : ''}</div>
          <div class="weather-chip" style="--wx:${weather.color}">${weather.icon} ${weather.name} · ${weather.effect} · shifts t${shiftsAt}</div>
        </div>
        <div class="arena">
          <figure class="arena-figure figure-keeper">${figureSvg('keeper', 2)}<figcaption>BEACON KEEPER · HP ${player.hp}/${player.maxHp}</figcaption></figure>
          <div class="arena-mid">
            <div class="chain-row">${chain || '<span class="chain-hint">Play 2 families in one turn → COMBO</span>'}</div>
            <div class="combo-stats">Combos <b>${stats.combos}</b> · Chain <b>×${stats.chain}</b> · Damage <b>${stats.damageDealt}</b></div>
            <div class="played-row">${state.lastPlayed.map((id) => cardHtml(cardById(id), { cls: 'card-played' })).join('')}</div>
            <div class="charge-box ${charge >= BEACON_MAX ? 'charge-ready' : ''}">
              <div class="charge-label"><span>🔆 BEACON CHARGE <b>${charge}/${BEACON_MAX}</b></span><small>+1/card · +2/combo</small></div>
              <div class="charge-meter"><div class="charge-fill" style="width:${Math.round((charge / BEACON_MAX) * 100)}%"></div></div>
              <div class="charge-row"><span class="charge-pips">${chargePips}</span>
              <button class="btn btn-blast" data-action="beacon-blast" ${charge < BEACON_MAX || phase !== 'player' ? 'disabled' : ''}>🔆 BLAST · ${blast} PIERCE [B]</button></div>
            </div>
          </div>
          <figure class="arena-figure figure-enemy">${figureSvg(state.enemyKind, foe.sea + 1)}<figcaption>${esc(enemy.name).toUpperCase()} · HP ${enemy.hp}/${enemy.maxHp}</figcaption></figure>
        </div>
      </div>
      <div class="battle-side">
        <div class="side-box"><div class="log-title">🗺 ${esc(SEAS[foe.sea].name.replace('SEA ', 'SEA '))} · FOE ${state.campaignIndex + 1}/9</div>${nodeStripHtml(state)}</div>
        ${relicTrayHtml(state, 'side-box')}
        <div class="battle-log side-box"><div class="log-title">BATTLE LOG</div>${logHtml}
          <div class="log-chips">${logChips}</div>
        </div>
      </div>
    </div>
    <div class="battle-bottom">
      <div class="player-side">
        ${duelistPlateHtml(player, 'keeper', 2)}
        <div class="player-under">
          ${energyPipsHtml(player)}
          <div class="pile-row">
            <div class="pile">${cardBackHtml('back-pile')}<span>DECK ${player.deck.length}</span></div>
            <div class="pile">${player.discard.length ? cardHtml(cardById(player.discard[player.discard.length - 1]), { cls: 'card-pile' }) : cardBackHtml('back-pile dim')}<span>DISCARD ${player.discard.length}</span></div>
          </div>
          <div class="deck-proof">🃏 DRAFTED DECK ${state.deck.length}${deckCountsHtml(state.deck)}</div>
        </div>
      </div>
      <div class="hand" id="hand">${hand || '<div class="hand-empty">No cards — end your turn</div>'}</div>
      <div class="turn-controls">
        <button class="btn btn-end" data-action="end-turn" ${phase !== 'player' ? 'disabled' : ''}>END<br>TURN ⏭</button>
        <button class="btn btn-small" data-action="mute">${state.muted ? 'SOUND OFF' : 'SOUND ON'}</button>
        <button class="btn btn-small" data-action="quit">✕ QUIT</button>
      </div>
    </div>
  </div>`;
}

// ---- RELIC DRAFT ---------------------------------------------------------------
export function relicScreenHtml(state) {
  const beaten = CAMPAIGN[state.campaignIndex - 1] || CAMPAIGN[0];
  const next = CAMPAIGN[state.campaignIndex];
  const offer = state.relicOffer.map((relic, i) => `
    <div class="relic-card" data-relic-index="${i}" role="button" style="--rc:${relic.color}" title="Claim ${esc(relic.name)}">
      <div class="relic-icon">${relic.icon}</div>
      <div class="relic-name">${esc(relic.name)}</div>
      <div class="relic-desc">${esc(relic.desc)}</div>
      <div class="relic-claim">CLAIM RELIC</div>
    </div>`).join('');
  return `<div class="screen panel-screen relic-screen">${battleSceneSvg(2).replace('battle-bg', 'panel-bg')}
    <div class="panel-head">
      <h2 class="panel-title">🏺 ${esc(beaten.name).toUpperCase()} FALLS — DRAFT A RELIC</h2>
      <div class="panel-sub">Rest +${restHealAmount(state.relics)} HP · Keeper HP <b>${state.campaignHp}/${state.campaignMaxHp}</b> · Relics ${state.relics.length}/18 · Next foe: <b>${next ? `${esc(next.name)} (${esc(SEAS[next.sea].name)})` : '—'}</b></div>
    </div>
    ${nodeStripHtml(state, 'node-strip-big')}
    <div class="relic-offer">${offer}</div>
    ${relicTrayHtml(state, 'relic-tray-wide')}
    <div class="panel-actions">
      <button class="btn" data-action="relic-skip">SKIP RELIC · REST +${restHealAmount(state.relics) + 4} HP INSTEAD</button>
      <button class="btn" data-action="map">🗺 SEA CHART</button>
    </div>
  </div>`;
}

// ---- RESULT: split VICTORY | DEFEAT, both full screens in one render ---------
export function resultScreenHtml(state, won) {
  const s = state.stats;
  const foe = CAMPAIGN[state.campaignIndex];
  const campaignDone = won && state.campaignIndex >= 8;
  const keeperStats = [
    ['Final HP', `${state.player.hp}/${state.player.maxHp}`],
    ['Damage dealt', s.damageDealt], ['Cards played', s.cardsPlayed],
    ['Combos fired', s.combos], ['Best chain', `×${s.bestChain}`],
    ['Highest hit', s.highestHit],
  ].map(([k, v]) => `<div class="result-row"><span>${k}</span><b>${v}</b></div>`).join('');
  const foeStats = [
    ['Final HP', `${Math.max(0, state.enemy.hp)}/${state.enemy.maxHp}`],
    ['Foe', `${state.campaignIndex + 1} of 9`],
    ['Sea', SEAS[foe.sea].name.split('·')[1].trim()],
    ['Deck family', ELEMENTS[foe.family].name],
    ['Trait', foe.trait ? foe.trait.label.split(':')[0] : 'None'],
    ['Turns', state.turn],
  ].map(([k, v]) => `<div class="result-row"><span>${k}</span><b>${v}</b></div>`).join('');
  const half = (side) => {
    const isKeeper = side === 'keeper';
    const sideWon = isKeeper === won;
    return `<div class="result-half ${sideWon ? 'half-win' : 'half-lose'} ${isKeeper ? 'half-keeper' : 'half-foe'}">
      <div class="result-figure">${figureSvg(isKeeper ? 'keeper' : state.enemyKind, isKeeper ? 2 : foe.sea + 1)}</div>
      <div class="result-verdict">${sideWon ? '🏆 VICTORY' : '🌑 DEFEAT'}</div>
      <div class="result-name">${isKeeper ? 'Beacon Keeper' : esc(foe.name)}</div>
      <div class="result-sub">${isKeeper ? 'Keeper of the Last Light' : esc(foe.title)}</div>
      <div class="result-stats">${isKeeper ? keeperStats : foeStats}</div>
    </div>`;
  };
  return `<div class="screen result-screen ${won ? 'result-win' : 'result-lose'}">
    ${half('keeper')}
    <div class="result-vs">VS</div>
    ${half('foe')}
    <div class="result-bottom">
      <div class="result-lore">${campaignDone
        ? '🌟 ALL THREE SEAS ARE LIT — the last beacon stands eternal, Keeper. Campaign complete!'
        : won
          ? `The beacon burns brighter. Draft a relic, rest, and sail on — ${8 - state.campaignIndex} foes remain.`
          : 'The light gutters… but a Keeper always relights it. Study the revealed hand and intent, then sail again.'}</div>
      ${nodeStripHtml(state, 'node-strip-result', won ? state.campaignIndex + 1 : state.campaignIndex)}
      <div class="result-actions">
        ${won && !campaignDone ? '<button class="btn btn-hero" data-action="claim-relic">🏺 DRAFT RELIC + REST →</button>' : ''}
        ${campaignDone ? '<button class="btn btn-hero" data-action="new-campaign">↻ NEW CAMPAIGN</button>' : ''}
        ${!won ? '<button class="btn btn-hero" data-action="try-again">↻ TRY AGAIN</button>' : ''}
        <button class="btn" data-action="map">🗺 SEA CHART</button>
        <button class="btn" data-action="back">⌂ MAIN MENU</button>
      </div>
    </div>
  </div>`;
}
