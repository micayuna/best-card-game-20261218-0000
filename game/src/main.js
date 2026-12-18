// BRINEBOUND controller: owns match state, turn flow, input (click,
// drag-and-drop, keyboard) and screen routing. Rules live in combat.js,
// combo.js and ai.js; this file only orchestrates them.
import { buildDeck, seededRng, cardById, CARDS } from './cards.js';
import { detectCombo } from './combo.js';
import { makeDuelist, playCardFromHand, applyEffects, startTurn, drawCards, isDefeated, dealDamage, healDuelist, BEACON_MAX, BEACON_DAMAGE, WEATHER_PHASES, weatherForTurn } from './combat.js';
import { DIFFICULTIES, CAMPAIGN, planEnemyTurn, computeIntent } from './ai.js';
import { sfx, setMuted } from './audio.js';
import { spawnPopup, comboBurst, shakeElement, flashElement, startParticles } from './effects.js';
import { titleScreenHtml, rulesScreenHtml, galleryScreenHtml, battleScreenHtml, resultScreenHtml } from './ui.js';
import { applyShotState } from './shots.js';

const SAVE_KEY = 'brinebound-save-v1';
const stage = document.getElementById('stage');
const app = document.getElementById('app');

function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; }
}
function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      wins: state.stats.wins, losses: state.stats.losses,
      bestChain: state.stats.bestChain, highestDamage: state.stats.highestDamage,
      campaignWins: state.campaignWins, muted: state.muted,
    }));
  } catch { /* game runs identically without save */ }
}

const save = loadSave();
const state = {
  screen: 'title',
  difficulty: 'normal',
  muted: !!save.muted,
  campaignWins: Math.min(3, save.campaignWins || 0),
  campaignIndex: Math.min(2, save.campaignWins || 0),
  enemyKind: 'herald',
  player: null, enemy: null, intent: null,
  log: [], turn: 1, phase: 'player', charge: 0, weather: 0,
  selectedIndex: -1, lastPlayed: [],
  comboBanner: null, shotPopup: null,
  fast: false,
  stats: {
    combos: 0, chain: 0, blasts: 0, bestChain: save.bestChain || 0,
    damageDealt: 0, cardsPlayed: 0, highestHit: 0,
    wins: save.wins || 0, losses: save.losses || 0,
    highestDamage: save.highestDamage || 0,
  },
};
setMuted(state.muted);
let rng = seededRng(1);
const delay = (ms) => new Promise((r) => setTimeout(r, state.fast ? 0 : ms));

function logLine(text) {
  state.log.push(text);
  if (state.log.length > 30) state.log.shift();
}

function refreshIntent() {
  // Stable preview: same enemy hand + turn => same telegraph.
  const previewRng = seededRng(1000 + state.turn * 17 + state.enemy.hand.length * 131 + state.enemy.hp);
  state.intent = computeIntent(state.enemy, state.player, state.difficulty, previewRng);
}

export function newGame(campaignIndex = state.campaignIndex, seed = (Math.random() * 1e9) | 0) {
  state.campaignIndex = Math.max(0, Math.min(2, campaignIndex));
  const foe = CAMPAIGN[state.campaignIndex];
  const diff = DIFFICULTIES[state.difficulty];
  rng = seededRng(seed);
  state.player = makeDuelist('Beacon Keeper', 'Keeper of the Last Light', 30);
  state.enemy = makeDuelist(foe.name, foe.title, diff.enemyHp + foe.hpBonus);
  // Player moves first at 3 energy; enemy maxEnergy starts at 2 so its
  // first upkeep grows to 3 — neither side is ever an energy ahead.
  state.enemy.maxEnergy = 2;
  state.enemyKind = foe.kind;
  state.player.deck = buildDeck(rng);
  state.enemy.deck = buildDeck(rng);
  drawCards(state.player, 5);
  drawCards(state.enemy, 5);
  state.turn = 1;
  state.charge = 0;
  state.weather = weatherForTurn(1);
  state.phase = 'player';
  state.selectedIndex = -1;
  state.lastPlayed = [];
  state.comboBanner = null;
  state.shotPopup = null;
  state.log = [`${foe.name} rises from the deep. Keep the light burning, Keeper!`];
  Object.assign(state.stats, { combos: 0, chain: 0, blasts: 0, damageDealt: 0, cardsPlayed: 0, highestHit: 0 });
  refreshIntent();
  state.screen = 'battle';
  render();
  return state;
}

function showEvents(events, actorIsPlayer) {
  for (const ev of events) {
    const onEnemy = ev.who === state.enemy.name;
    if (ev.type === 'damage' && ev.amount > 0) {
      spawnPopup(stage, `-${ev.amount}`, 'damage', onEnemy ? 30 : 30, onEnemy ? 13 : 64);
      flashElement(app.querySelector(onEnemy ? '.battle-top .portrait' : '.battle-bottom .portrait'));
      if (actorIsPlayer) {
        state.stats.damageDealt += ev.amount;
        state.stats.highestHit = Math.max(state.stats.highestHit, ev.amount);
        state.stats.highestDamage = Math.max(state.stats.highestDamage, ev.amount);
      }
    } else if (ev.type === 'damage' && ev.blocked > 0) {
      spawnPopup(stage, `🛡 BLOCKED ${ev.blocked}`, 'shield', 30, onEnemy ? 13 : 64);
    } else if (ev.type === 'heal') {
      spawnPopup(stage, `+${ev.amount} HP`, 'heal', 20, onEnemy ? 13 : 64);
    } else if (ev.type === 'shield') {
      spawnPopup(stage, `🛡 +${ev.amount}`, 'shield', 40, onEnemy ? 13 : 64);
    } else if (ev.type === 'breakShield') {
      spawnPopup(stage, '💥 SHIELD SHATTERED', 'damage', 30, onEnemy ? 13 : 64);
    } else if (ev.type === 'burnTick') {
      spawnPopup(stage, `🔥 BURN -${ev.amount}`, 'damage', 30, onEnemy ? 13 : 64);
    }
  }
}

function describePlay(actorName, card, events) {
  const bits = [];
  for (const ev of events) {
    if (ev.type === 'damage' && ev.amount > 0) bits.push(`${ev.amount} damage`);
    if (ev.type === 'shield') bits.push(`+${ev.amount} Shield`);
    if (ev.type === 'heal') bits.push(`healed ${ev.amount}`);
    if (ev.type === 'weaken') bits.push(`weakened −${ev.amount}`);
    if (ev.type === 'burn') bits.push(`Burn ${ev.amount}`);
    if (ev.type === 'draw' && ev.amount > 0) bits.push(`drew ${ev.amount}`);
    if (ev.type === 'energy') bits.push(`+${ev.amount} Energy`);
    if (ev.type === 'breakShield') bits.push('shattered Shield');
  }
  return `${actorName} played ${card.name}${bits.length ? ': ' + bits.join(', ') : ''}.`;
}

// Shared resolution for both duelists: card effect, then combo check.
function resolvePlay(actor, foe, handIndex, actorIsPlayer) {
  const events = [];
  const result = playCardFromHand(actor, foe, handIndex, events);
  if (!result) return null;
  const { card } = result;
  logLine(describePlay(actorIsPlayer ? 'You' : actor.name, card, events));
  if (actorIsPlayer) {
    state.stats.cardsPlayed++;
    state.lastPlayed = [...state.lastPlayed, card.id].slice(-3);
    gainCharge(1);
  }
  showEvents(events, actorIsPlayer);
  if (card.fx.dmg) sfx.attack(); else if (card.fx.shield) sfx.defense();
  else if (card.fx.heal) sfx.heal(); else sfx.play();

  const hit = detectCombo(actor.turnPlays);
  if (hit && !isDefeated(foe)) {
    const comboEvents = [];
    applyEffects(actor, foe, hit.combo.fx, comboEvents);
    logLine(`COMBO ${hit.combo.name}! ${hit.combo.bonus}.`);
    if (actorIsPlayer) {
      state.stats.combos++;
      gainCharge(2);
      state.stats.chain++;
      state.stats.bestChain = Math.max(state.stats.bestChain, state.stats.chain);
    }
    showEvents(comboEvents, actorIsPlayer);
    comboBurst(stage, hit.combo, cardById(hit.partnerCardId).name, card.name);
    sfx.combo();
  }
  return result;
}

function gainCharge(n) {
  const before = state.charge;
  state.charge = Math.min(BEACON_MAX, state.charge + n);
  if (before < BEACON_MAX && state.charge >= BEACON_MAX) {
    logLine(`BEACON CHARGE FULL ${BEACON_MAX}/${BEACON_MAX} — BEACON BLAST ready (${BEACON_DAMAGE} piercing damage)!`);
  }
}

// Fire the charged beacon: BEACON_DAMAGE piercing damage, meter empties.
// Only on the Keeper's turn with a full meter; returns false otherwise.
export function beaconBlast() {
  if (state.screen !== 'battle' || state.phase !== 'player' || state.charge < BEACON_MAX) return false;
  state.charge = 0;
  state.stats.blasts++;
  const events = [];
  dealDamage(state.enemy, BEACON_DAMAGE, events, { pierce: true });
  logLine(`BEACON BLAST! The lighthouse beam deals ${BEACON_DAMAGE} piercing damage to ${state.enemy.name}.`);
  showEvents(events, true);
  sfx.combo();
  if (!checkBattleEnd()) { refreshIntent(); render(); }
  return true;
}

// Entering a new weather phase applies its effect once (see combat.js).
function applyWeatherPhase() {
  const w = WEATHER_PHASES[state.weather];
  const events = [];
  if (state.weather === 0) healDuelist(state.player, 2, events);
  else if (state.weather === 1) state.enemy.weaken += 2;
  else { dealDamage(state.player, 2, events, { pierce: true }); dealDamage(state.enemy, 2, events, { pierce: true }); }
  logLine(`WEATHER: ${w.name} — ${w.effect}.`);
  showEvents(events, true);
}

function checkBattleEnd() {
  if (isDefeated(state.enemy)) {
    state.phase = 'over';
    state.stats.wins++;
    state.campaignWins = Math.max(state.campaignWins, state.campaignIndex + 1);
    persistSave();
    sfx.victory();
    state.screen = 'victory';
    render();
    return true;
  }
  if (isDefeated(state.player)) {
    state.phase = 'over';
    state.stats.losses++;
    persistSave();
    sfx.defeat();
    state.screen = 'defeat';
    render();
    return true;
  }
  return false;
}

export function playCard(handIndex) {
  if (state.screen !== 'battle' || state.phase !== 'player') return false;
  const cardId = state.player.hand[handIndex];
  if (!cardId) return false;
  const card = cardById(cardId);
  if (state.player.energy < card.cost) {
    sfx.denied();
    shakeElement(app.querySelector(`[data-hand-index="${handIndex}"]`));
    logLine(`Not enough Energy for ${card.name} (cost ${card.cost}).`);
    render();
    return false;
  }
  state.selectedIndex = -1;
  resolvePlay(state.player, state.enemy, handIndex, true);
  if (!checkBattleEnd()) {
    refreshIntent();
    render();
  }
  return true;
}

export async function endTurn() {
  if (state.screen !== 'battle' || state.phase !== 'player') return false;
  state.phase = 'enemy';
  state.selectedIndex = -1;
  sfx.enemyTurn();
  logLine('— Enemy turn —');
  render();
  await delay(550);

  const upkeep = [];
  startTurn(state.enemy, upkeep);
  state.enemy.energy += DIFFICULTIES[state.difficulty].enemyEnergyBonus;
  showEvents(upkeep, false);
  if (checkBattleEnd()) return true;
  render();
  await delay(350);

  const plan = planEnemyTurn(state.enemy, state.player, state.difficulty, rng);
  for (const cardId of plan) {
    if (isDefeated(state.player) || isDefeated(state.enemy)) break;
    const idx = state.enemy.hand.indexOf(cardId);
    if (idx < 0) continue;
    if (state.enemy.energy < cardById(cardId).cost) continue;
    resolvePlay(state.enemy, state.player, idx, false);
    render();
    await delay(700);
  }
  if (checkBattleEnd()) return true;

  state.turn++;
  const newWeather = weatherForTurn(state.turn);
  const weatherChanged = newWeather !== state.weather;
  state.weather = newWeather;
  state.stats.chain = 0;
  state.lastPlayed = [];
  const playerUpkeep = [];
  startTurn(state.player, playerUpkeep);
  showEvents(playerUpkeep, true);
  if (checkBattleEnd()) return true;
  if (weatherChanged) { applyWeatherPhase(); if (checkBattleEnd()) return true; }
  state.phase = 'player';
  sfx.draw();
  logLine(`— Your turn ${state.turn}: Energy ${state.player.energy}/${state.player.maxEnergy} —`);
  refreshIntent();
  render();
  return true;
}

export function render() {
  const screens = {
    title: () => titleScreenHtml(state),
    rules: () => rulesScreenHtml(),
    gallery: () => galleryScreenHtml(),
    battle: () => battleScreenHtml(state),
    victory: () => resultScreenHtml(state, true),
    defeat: () => resultScreenHtml(state, false),
  };
  app.innerHTML = (screens[state.screen] || screens.title)();
  if (state.comboBanner) {
    const el = document.createElement('div');
    el.className = 'combo-burst combo-static';
    el.style.setProperty('--combo', state.comboBanner.combo.color);
    el.innerHTML = `<div class="combo-cards"><span>${state.comboBanner.partner}</span><b>+</b><span>${state.comboBanner.played}</span></div>
      <div class="combo-name">${state.comboBanner.combo.name}!</div>
      <div class="combo-bonus">${state.comboBanner.combo.bonus}</div>`;
    stage.appendChild(el);
  }
  if (state.shotPopup) {
    const el = document.createElement('div');
    el.className = 'popup popup-damage popup-static';
    el.textContent = state.shotPopup;
    el.style.left = '30%';
    el.style.top = '13%';
    stage.appendChild(el);
  }
}

function handleAction(action, value) {
  sfx.click();
  if (action === 'start') newGame(Math.min(2, state.campaignWins));
  else if (action === 'rules') { state.screen = 'rules'; render(); }
  else if (action === 'gallery') { state.screen = 'gallery'; render(); }
  else if (action === 'back') { state.screen = 'title'; render(); }
  else if (action === 'difficulty') { state.difficulty = value; render(); }
  else if (action === 'mute') { state.muted = !state.muted; setMuted(state.muted); persistSave(); render(); }
  else if (action === 'end-turn') endTurn();
  else if (action === 'beacon-blast') beaconBlast();
  else if (action === 'quit') { state.screen = 'title'; render(); }
  else if (action === 'play-again') newGame(state.campaignIndex);
  else if (action === 'next-foe') newGame(state.campaignIndex + 1);
}

app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (button && !button.disabled) { handleAction(button.dataset.action, button.dataset.value); return; }
  const cardEl = event.target.closest('[data-hand-index]');
  if (cardEl) {
    const index = Number(cardEl.dataset.handIndex);
    if (state.selectedIndex === index) playCard(index);       // click again = play
    else { state.selectedIndex = index; sfx.draw(); render(); } // first click = select/enlarge
  }
});

let dragIndex = -1;
app.addEventListener('dragstart', (event) => {
  const cardEl = event.target.closest('[data-hand-index]');
  if (cardEl) { dragIndex = Number(cardEl.dataset.handIndex); event.dataTransfer?.setData('text/plain', String(dragIndex)); }
});
app.addEventListener('dragover', (event) => {
  if (event.target.closest('.battle-table, .battle-top')) event.preventDefault();
});
app.addEventListener('drop', (event) => {
  if (dragIndex >= 0 && event.target.closest('.battle-table, .battle-top')) {
    event.preventDefault();
    playCard(dragIndex);
    dragIndex = -1;
  }
});

document.addEventListener('keydown', (event) => {
  if (state.screen !== 'battle' || state.phase !== 'player') return;
  if (event.key >= '1' && event.key <= '8') playCard(Number(event.key) - 1);
  else if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); endTurn(); }
  else if (event.key === 'b' || event.key === 'B') beaconBlast();
  else if (event.key === 'Escape') { state.selectedIndex = -1; render(); }
});

// Scale the fixed 1280x720 stage to any window while keeping proportions.
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();
startParticles(document.getElementById('particles'));

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  applyShotState(state, { newGame }, shot);
  render();
} else {
  render();
}

// Deterministic hooks for automated playtests (also handy in devtools).
window.__brinebound = {
  state, newGame, playCard, endTurn, beaconBlast, render, cards: CARDS,
  setScreen(screen) { state.screen = screen; render(); },
  setFast(value) { state.fast = !!value; },
};
