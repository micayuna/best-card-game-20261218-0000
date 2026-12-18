// Screen builders: title, rules, gallery, battle table and result screens.
// Each returns HTML for the 1280x720 stage; main.js owns state and events
// (buttons carry data-action, cards carry data-hand-index).
import { CARDS, ELEMENTS, cardById } from './cards.js';
import { COMBO_LIST } from './combo.js';
import { DIFFICULTIES, CAMPAIGN } from './ai.js';
import { cardHtml, cardBackHtml, lighthouseSceneSvg, battleSceneSvg, figureSvg, portraitSvg, elementBadgeSvg } from './render.js';
import { BEACON_MAX, BEACON_DAMAGE, WEATHER_PHASES, weatherForTurn } from './combat.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function hpBarHtml(d, cls) {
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

export function statusChipsHtml(d) {
  const chips = [];
  if (d.shield) chips.push(`<span class="chip chip-shield">🛡 SHIELD ${d.shield}</span>`);
  if (d.weaken) chips.push(`<span class="chip chip-weaken">▼ WEAKENED −${d.weaken}</span>`);
  if (d.empower) chips.push(`<span class="chip chip-empower">▲ EMPOWERED +${d.empower}</span>`);
  if (d.burn) chips.push(`<span class="chip chip-burn">🔥 BURN ${d.burn}</span>`);
  return chips.length ? `<div class="chips">${chips.join('')}</div>` : '';
}

export function titleScreenHtml(state) {
  const showcase = ['leviathan-rise', 'inferno-beacon', 'cyclone-crown'].map((id) => cardById(id));
  const diffButtons = Object.entries(DIFFICULTIES).map(([key, d]) =>
    `<button class="btn diff ${state.difficulty === key ? 'btn-active' : ''}" data-action="difficulty" data-value="${key}">${d.label}<small>${d.blurb}</small></button>`).join('');
  const campaign = CAMPAIGN.map((foe, i) =>
    `<div class="campaign-step ${i < state.campaignWins ? 'done' : i === state.campaignWins ? 'next' : ''}">
       ${portraitSvg(foe.kind, 44)}<div><b>${i + 1}. ${foe.name}</b><small>${foe.title}</small></div>
       <span>${i < state.campaignWins ? '✓ BEATEN' : i === state.campaignWins ? 'NEXT' : 'LOCKED'}</span></div>`).join('');
  return `<div class="screen title-screen">
    <div class="title-art">${lighthouseSceneSvg()}</div>
    <div class="title-panel">
      <div class="title-kicker">TACTICAL CARD BATTLE · 24 CARDS · 6 COMBOS · 3 FOES</div>
      <h1 class="game-title">BRINEBOUND</h1>
      <div class="game-subtitle">— THE LAST BEACON —</div>
      <p class="title-lore">You are the <b>Beacon Keeper</b> — chain Tide, Ember and Gale
      into combos, counter the enemy intent, keep the light burning.</p>
      <div class="feature-strip"><span>🃏 24 CARDS</span><span>✦ 6 COMBOS</span><span>⚔ 3 FOES</span><span>🔆 BEACON BLAST</span><span>⛈ 3 WEATHERS</span><span>👁 HAND REVEALED</span></div>
      <div class="title-cards">${showcase.map((c) => cardHtml(c, { cls: 'card-showcase' })).join('')}</div>
      <div class="diff-row">${diffButtons}</div>
      <button class="btn btn-hero" data-action="start">⚔ START BATTLE</button>
      <div class="title-actions">
        <button class="btn" data-action="rules">📜 RULES</button>
        <button class="btn" data-action="gallery">🃏 COLLECTION · 24</button>
        <button class="btn" data-action="mute">${state.muted ? '🔇 SOUND OFF' : '🔊 SOUND ON'}</button>
      </div>
      <div class="campaign-box"><div class="campaign-title">CAMPAIGN — LIGHT THE THREE SEAS</div>${campaign}</div>
      <div class="title-stats">Record <b>${state.stats.wins}W – ${state.stats.losses}L</b> · Best combo chain <b>×${state.stats.bestChain}</b> · Highest damage <b>${state.stats.highestDamage}</b></div>
    </div>
  </div>`;
}

export function rulesScreenHtml() {
  const combos = COMBO_LIST.map((c) =>
    `<div class="rule-combo" style="--combo:${c.color}"><b>${c.name}</b><span>${c.bonus}</span></div>`).join('');
  const elements = Object.entries(ELEMENTS).map(([key, e]) =>
    `<div class="rule-element" style="--el:${e.color}">${elementBadgeSvg(key, 30)}<div><b>${e.name}</b><small>${e.role}</small></div></div>`).join('');
  return `<div class="screen panel-screen">
    <h2 class="panel-title">📜 HOW TO KEEP THE LIGHT</h2>
    <div class="rules-grid">
      <div class="rule-box"><h3>THE DUEL</h3>
        <p>Both duelists start at <b>30 HP</b> with a <b>24-card deck</b> and <b>5 cards</b> in hand.
        Energy starts at <b>3</b>, grows by 1 each turn to <b>6</b>, and refills. Draw 1 card per turn.
        Reduce the enemy to <b>0 HP</b> before your light goes out.</p>
        <p>Play cards by <b>clicking</b>, <b>dragging</b> them to the table, or pressing <b>1–8</b>.
        <b>Space</b> ends your turn. Shield absorbs damage until shattered.</p>
        <p><b>Beacon Charge</b> +1 per card, +2 per combo — at <b>6/6</b> fire <b>BEACON BLAST</b>
        (key <b>B</b>) for <b>7 piercing damage</b>. <b>Weather</b> shifts every 3 turns:
        Calm Seas heals you 2, Rising Storm weakens the enemy, Tempest lightning hits both for 2.</p></div>
      <div class="rule-box"><h3>READ THE INTENT</h3>
        <p>The enemy telegraphs its next turn: <b>ATTACK ≈n</b>, <b>GUARD</b>, <b>CHARGE</b>,
        <b>RECOVER</b> or <b>COMBO</b> — and the beacon light reveals its
        <b>whole hand face-up</b> (name + cost). Counter the real cards — raise Shield
        before a heavy hit, weaken its attack, pierce its Guard, or race its recovery.</p>
        <div class="rule-elements">${elements}</div></div>
      <div class="rule-box rule-wide"><h3>COMBO ENGINE — PLAY TWO ELEMENTS IN ONE TURN</h3>
        <p>Any two cards played in the same turn fuse by element (either order).
        Each card joins only one combo, so plan the chain: three cards can fire a second combo.</p>
        <div class="rule-combos">${combos}</div></div>
    </div>
    <button class="btn btn-hero" data-action="back">← BACK</button>
  </div>`;
}

export function galleryScreenHtml() {
  const groups = Object.keys(ELEMENTS).map((el) => {
    const cards = CARDS.filter((c) => c.el === el);
    return `<div class="gallery-group"><h3 style="color:${ELEMENTS[el].color}">${elementBadgeSvg(el, 22)} ${ELEMENTS[el].name} — ${ELEMENTS[el].role}</h3>
      <div class="gallery-row">${cards.map((c) => cardHtml(c, { cls: 'card-gallery' })).join('')}</div></div>`;
  }).join('');
  return `<div class="screen panel-screen gallery-screen">
    <h2 class="panel-title">🃏 COLLECTION — ALL 24 CARDS</h2>
    ${groups}
    <button class="btn btn-hero" data-action="back">← BACK</button>
  </div>`;
}

function duelistPlateHtml(d, kind, extra = '') {
  return `<div class="plate">
    <div class="portrait">${portraitSvg(kind, 84)}</div>
    <div class="plate-info">
      <div class="plate-name">${esc(d.name)} <small>${esc(d.title)}</small></div>
      ${hpBarHtml(d, '')}
      ${statusChipsHtml(d)}
      ${extra}
    </div></div>`;
}

export function battleScreenHtml(state) {
  const { player, enemy, intent, log, turn, phase, stats } = state;
  // Open-hand duel: the beacon light reveals the enemy hand face-up, so the
  // player counters real cards (name + cost readable), not just the intent.
  const enemyHand = enemy.hand.map((id) => cardHtml(cardById(id), { cls: 'card-enemy' })).join('');
  const hand = player.hand.map((id, i) => {
    const card = cardById(id);
    return cardHtml(card, {
      cls: 'card-hand',
      affordable: phase === 'player' && player.energy >= card.cost,
      selected: state.selectedIndex === i,
      key: i + 1,
      attrs: `data-hand-index="${i}" draggable="true"`,
    });
  }).join('');
  const chain = player.turnPlays.map((p) => {
    const c = cardById(p.cardId);
    return `<span class="chain-chip ${p.comboUsed ? 'chain-used' : ''}" style="--el:${ELEMENTS[c.el].color}">${elementBadgeSvg(c.el, 18)} ${esc(c.name)}</span>`;
  }).join('<span class="chain-plus">+</span>');
  const logHtml = log.slice(-4).map((line) => `<div class="log-line">${esc(line)}</div>`).join('');
  const intentCls = `intent-${intent.kind.toLowerCase()}`;
  const weather = WEATHER_PHASES[state.weather ?? weatherForTurn(turn)];
  const shiftsAt = turn + (3 - ((turn - 1) % 3));
  const charge = Math.min(BEACON_MAX, state.charge || 0);
  const chargePips = Array.from({ length: BEACON_MAX }, (_, i) =>
    `<span class="charge-pip ${i < charge ? 'charge-on' : ''}"></span>`).join('');
  const ladder = CAMPAIGN.map((foe, i) => {
    const st = i === state.campaignIndex ? 'current' : i < state.campaignWins ? 'beaten' : 'locked';
    const tag = st === 'current' ? '▶ CURRENT' : st === 'beaten' ? '✓ BEATEN' : '🔒 LOCKED';
    return `<div class="ladder-step ladder-${st}">${portraitSvg(foe.kind, 30)}<div><b>${i + 1}. ${esc(foe.name)}</b><small>${tag}</small></div></div>`;
  }).join('<span class="ladder-arrow">➜</span>');
  const logChips = [
    ['TURN', turn], ['CHAIN', `×${stats.chain}`], ['DAMAGE', stats.damageDealt],
    ['COMBOS', stats.combos], ['CARDS', stats.cardsPlayed], ['BEST HIT', stats.highestHit],
    ['YOUR SHIELD', player.shield], ['FOE SHIELD', enemy.shield],
    ['CHARGE', `${charge}/${BEACON_MAX}`], ['BLASTS', stats.blasts || 0],
  ].map(([k, v]) => `<span class="log-chip"><small>${k}</small><b>${v}</b></span>`).join('');
  return `<div class="screen battle-screen">${battleSceneSvg(state.weather ?? weatherForTurn(turn))}
    <div class="battle-top">
      ${duelistPlateHtml(enemy, state.enemyKind)}
      <div class="intent ${intentCls}" title="${esc(intent.detail)}">
        <div class="intent-label">⚠ INTENT · ${esc(intent.stance)}</div>
        <div class="intent-main">${esc(intent.label)}</div>
        <div class="intent-detail">${esc(intent.detail)}</div>
      </div>
      <div class="enemy-side">
        <div class="enemy-hand" title="Enemy hand revealed by the beacon light">${enemyHand}</div>
        <div class="pile-label">👁 ENEMY HAND REVEALED ${enemy.hand.length} · DECK ${enemy.deck.length} · DISCARD ${enemy.discard.length}</div>
      </div>
    </div>
    <div class="battle-table">
      <div class="combo-guide"><div class="log-title">ELEMENT COMBOS · 6</div>
        ${COMBO_LIST.map((c) => `<div class="guide-row"><b style="color:${c.color}">${c.name}</b><span>${c.bonus}</span></div>`).join('')}
        <div class="guide-foot">🔆 <b>BEACON BLAST</b> · ${BEACON_DAMAGE} pierce<br>⛈ <b>WEATHER</b> shifts every 3 turns<br>👁 Hand + intent revealed</div>
      </div>
      <div class="table-center">
        <div class="arena-head">
          <div class="turn-banner">${phase === 'player' ? `YOUR TURN ${turn}` : phase === 'enemy' ? 'ENEMY TURN…' : ''}</div>
          <div class="weather-chip" style="--wx:${weather.color}" title="Weather shifts every 3 turns">${weather.icon} ${weather.name} · ${weather.effect} · shifts turn ${shiftsAt}</div>
        </div>
        <div class="ladder" title="Campaign ladder">${ladder}</div>
        <div class="arena">
          <figure class="arena-figure figure-keeper">${figureSvg('keeper')}<figcaption>BEACON KEEPER · HP ${player.hp}/${player.maxHp}</figcaption></figure>
          <div class="arena-mid">
            <div class="chain-row">${chain || '<span class="chain-hint">Play 2 elements in one turn to fire a COMBO</span>'}</div>
            <div class="combo-stats">Combos <b>${stats.combos}</b> · Chain <b>×${stats.chain}</b> · Damage <b>${stats.damageDealt}</b></div>
            <div class="played-row">${state.lastPlayed.map((id) => cardHtml(cardById(id), { cls: 'card-played' })).join('')}</div>
            <div class="charge-box ${charge >= BEACON_MAX ? 'charge-ready' : ''}">
              <div class="charge-label"><span>🔆 BEACON CHARGE <b>${charge}/${BEACON_MAX}</b></span><small>+1/card · +2/combo</small></div>
              <div class="charge-meter"><div class="charge-fill" style="width:${Math.round((charge / BEACON_MAX) * 100)}%"></div></div>
              <div class="charge-row"><span class="charge-pips">${chargePips}</span>
              <button class="btn btn-blast" data-action="beacon-blast" ${charge < BEACON_MAX || phase !== 'player' ? 'disabled' : ''}>🔆 BEACON BLAST · ${BEACON_DAMAGE} PIERCE</button></div>
            </div>
          </div>
          <figure class="arena-figure figure-enemy">${figureSvg(state.enemyKind)}<figcaption>${esc(enemy.name).toUpperCase()} · HP ${enemy.hp}/${enemy.maxHp}</figcaption></figure>
        </div>
      </div>
      <div class="battle-log"><div class="log-title">BATTLE LOG</div>${logHtml}
        <div class="log-intent">⚠ INTENT <b>${esc(intent.label)}</b> · ${esc(intent.stance)}<br><small>${esc(intent.detail)}</small></div>
        <div class="log-chips">${logChips}</div>
        <div class="log-weather" style="--wx:${weather.color}">${weather.icon} ${weather.name} · shifts turn ${shiftsAt}</div>
      </div>
    </div>
    <div class="battle-bottom">
      <div class="player-side">
        ${duelistPlateHtml(player, 'keeper')}
        ${energyPipsHtml(player)}
        <div class="pile-row">
          <div class="pile">${cardBackHtml('back-pile')}<span>DECK ${player.deck.length}</span></div>
          <div class="pile">${player.discard.length ? cardHtml(cardById(player.discard[player.discard.length - 1]), { cls: 'card-pile' }) : cardBackHtml('back-pile dim')}<span>DISCARD ${player.discard.length}</span></div>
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

export function resultScreenHtml(state, won) {
  const s = state.stats;
  const foe = CAMPAIGN[state.campaignIndex];
  const nextFoe = CAMPAIGN[state.campaignIndex + 1];
  const rows = [
    ['Final HP', `${state.player.hp}/${state.player.maxHp}`],
    ['Damage dealt', s.damageDealt],
    ['Cards played', s.cardsPlayed],
    ['Combos fired', s.combos],
    ['Best chain', `×${s.bestChain}`],
    ['Highest single hit', s.highestHit],
    ['Beacon Blasts fired', s.blasts || 0],
    ['Turns', state.turn],
    ['Lifetime record', `${state.stats.wins}W – ${state.stats.losses}L`],
  ].map(([k, v]) => `<div class="result-row"><span>${k}</span><b>${v}</b></div>`).join('');
  // Versus result: both duelists' outcomes on one screen — the winner's
  // VICTORY plate beside the loser's DEFEAT plate, whichever side you are on.
  const versus = `
      <div class="result-versus">
        <div class="versus-plate ${won ? 'versus-win' : 'versus-lose'}">
          ${portraitSvg('keeper', 52)}
          <div><b>Beacon Keeper</b><span>${won ? '🏆 VICTORY' : '🌑 DEFEAT'} · HP ${state.player.hp}/${state.player.maxHp}</span></div>
        </div>
        <div class="versus-vs">VS</div>
        <div class="versus-plate ${won ? 'versus-lose' : 'versus-win'}">
          ${portraitSvg(state.enemyKind, 52)}
          <div><b>${esc(foe.name)}</b><span>${won ? '🌑 DEFEAT' : '🏆 VICTORY'} · HP ${Math.max(0, state.enemy.hp)}/${state.enemy.maxHp}</span></div>
        </div>
      </div>`;
  return `<div class="screen result-screen ${won ? 'result-win' : 'result-lose'}">
    <div class="result-art">${lighthouseSceneSvg()}</div>
    <div class="result-panel">
      <div class="result-kicker">${won ? `⚓ ${esc(foe.name)} IS DRIVEN BACK TO THE DEEP` : `🌑 ${esc(foe.name)} SNUFFS THE FLAME`}</div>
      <h2 class="result-title">${won ? 'VICTORY!' : 'DEFEAT'}</h2>
      ${versus}
      <p class="result-lore">${won
        ? (nextFoe ? `The beacon burns brighter. Next: <b>${esc(nextFoe.name)}</b>, ${esc(nextFoe.title)}.` : 'All three seas are lit. The last beacon stands eternal, Keeper.')
        : 'The light gutters… but a Keeper always relights it. Study the intent, chain your combos, and sail again.'}</p>
      <div class="result-stats">${rows}</div>
      <div class="result-actions">
        ${won && nextFoe ? '<button class="btn btn-hero" data-action="next-foe">⚔ NEXT FOE</button>' : ''}
        <button class="btn btn-hero" data-action="play-again">${won ? '↻ PLAY AGAIN' : '↻ TRY AGAIN'}</button>
        <button class="btn" data-action="back">⌂ MAIN MENU</button>
      </div>
    </div>
  </div>`;
}
