// BRINEBOUND controller v4: campaign flow (draft -> sea chart -> battle
// -> relic draft -> next foe), match state, turn flow, input (click,
// drag-and-drop, keyboard) and screen routing. Rules live in combat.js,
// combo.js, ai.js and relics.js; this file only orchestrates them.
import { seededRng, cardById, CARDS, draftOffer, buildFoeDeck, buildQuickDeck, shuffle } from './cards.js';
import { detectCombos } from './combo.js';
import { makeDuelist, playCardFromHand, applyEffects, startTurn, drawCards, isDefeated, dealDamage, healDuelist, gainShield, BEACON_MAX, BEACON_DAMAGE, WEATHER_PHASES, weatherForTurn } from './combat.js';
import { DIFFICULTIES, CAMPAIGN, planEnemyTurn, computeIntent } from './ai.js';
import { RELICS, relicById, hasRelic, relicOffer, applyRelicMods, onRelicPick, battleStartRelics, blastDamage, restHealAmount, comboChargeBonus, comboHeal } from './relics.js';
import { sfx, setMuted } from './audio.js';
import { spawnPopup, comboBurst, shakeElement, flashElement, startParticles } from './effects.js';
import { titleScreenHtml, draftScreenHtml, mapScreenHtml, rulesScreenHtml, galleryScreenHtml, battleScreenHtml, relicScreenHtml, resultScreenHtml } from './ui.js';
import { applyShotState } from './shots.js';

const SAVE_KEY = 'brinebound-save-v2';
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
      bestCampaign: state.bestCampaign, muted: state.muted,
    }));
  } catch { /* game runs identically without save */ }
}

const save = loadSave();
const state = {
  screen: 'title',
  difficulty: 'normal',
  muted: !!save.muted,
  bestCampaign: save.bestCampaign || 0,
  // campaign run
  campaignIndex: 0, deck: [], relics: [],
  campaignHp: 30, campaignMaxHp: 30, foeStartHp: 30,
  draft: { offer: [], picks: [] },
  relicOffer: [],
  galleryFilter: 'all', galleryRarity: 'all',
  // battle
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
  if (state.log.length > 40) state.log.shift();
}

function refreshIntent() {
  const previewRng = seededRng(1000 + state.turn * 17 + state.enemy.hand.length * 131 + state.enemy.hp);
  state.intent = computeIntent(state.enemy, state.player, state.difficulty, previewRng);
}

// ---- campaign flow --------------------------------------------------------
export function newCampaign(seed = (Math.random() * 1e9) | 0) {
  rng = seededRng(seed);
  state.campaignIndex = 0;
  state.deck = [];
  state.relics = [];
  state.campaignHp = 30;
  state.campaignMaxHp = 30;
  state.draft = { offer: draftOffer(rng), picks: [] };
  state.screen = 'draft';
  render();
  return state;
}

export function draftPick(index) {
  if (state.screen !== 'draft' || state.draft.picks.length >= 12) return false;
  const card = state.draft.offer[index];
  if (!card) return false;
  state.draft.picks.push(card.id);
  sfx.play();
  if (state.draft.picks.length >= 12) {
    state.deck = [...state.draft.picks];
    sfx.combo();
  } else {
    state.draft.offer = draftOffer(rng);
  }
  render();
  return true;
}

export function draftQuick() {
  state.draft.picks = buildQuickDeck(rng);
  state.deck = [...state.draft.picks];
  sfx.combo();
  render();
  return true;
}

export function startBattle(campaignIndex = state.campaignIndex, seed = (Math.random() * 1e9) | 0) {
  state.campaignIndex = Math.max(0, Math.min(8, campaignIndex));
  const foe = CAMPAIGN[state.campaignIndex];
  const diff = DIFFICULTIES[state.difficulty];
  rng = seededRng(seed);
  if (state.deck.length < 12) state.deck = buildQuickDeck(rng);
  state.foeStartHp = state.campaignHp;
  state.player = makeDuelist('Beacon Keeper', 'Keeper of the Last Light', state.campaignMaxHp);
  state.player.hp = Math.max(1, Math.min(state.campaignMaxHp, state.campaignHp));
  applyRelicMods(state.player, state.relics);
  state.enemy = makeDuelist(foe.name, foe.title, diff.enemyHp + foe.hpBonus);
  state.enemy.maxEnergy = 2; // first upkeep grows to 3 — neither side ahead
  state.enemyKind = foe.kind;
  state.player.deck = shuffle(state.deck, rng);
  state.enemy.deck = buildFoeDeck(rng, foe.family);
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
  state.log = [`Foe ${state.campaignIndex + 1}/9: ${foe.name} rises. Keep the light burning, Keeper!`];
  // Foe trait (real, announced).
  if (foe.trait) {
    const t = foe.trait.id;
    if (t === 'guard') state.enemy.shield += 4;
    else if (t === 'guard6' || t === 'warden') state.enemy.shield += 6;
    else if (t === 'guard8') state.enemy.shield += 8;
    else if (t === 'soak-aura') state.player.soak += 1;
    else if (t === 'gust-aura') state.player.gustlock += 1;
    else if (t === 'burn-aura') state.player.burn += 1;
    logLine(`★ Trait — ${foe.trait.label}.`);
  }
  // Relic battle-start hook.
  const start = battleStartRelics(state.relics, state.player, state.enemy, (d, n) => drawCards(d, n));
  state.charge = Math.min(BEACON_MAX, start.charge);
  for (const line of start.lines) logLine(`🏺 ${line}`);
  Object.assign(state.stats, { combos: 0, chain: 0, blasts: 0, damageDealt: 0, cardsPlayed: 0, highestHit: 0 });
  refreshIntent();
  state.screen = 'battle';
  render();
  return state;
}

// After a win: rest, then relic draft (or campaign complete).
export function claimRelicScreen() {
  const heal = restHealAmount(state.relics);
  state.campaignHp = Math.min(state.campaignMaxHp, state.campaignHp + heal);
  state.relicOffer = relicOffer(rng, state.relics);
  state.screen = 'relic';
  render();
  return state;
}

export function pickRelic(index) {
  const relic = state.relicOffer[index];
  if (!relic) return false;
  state.relics.push(relic.id);
  const campaign = { maxHp: state.campaignMaxHp, hp: state.campaignHp };
  onRelicPick(relic.id, campaign);
  state.campaignMaxHp = campaign.maxHp;
  state.campaignHp = campaign.hp;
  sfx.combo();
  state.screen = 'map';
  render();
  return true;
}

export function skipRelic() {
  state.campaignHp = Math.min(state.campaignMaxHp, state.campaignHp + 4);
  sfx.heal();
  state.screen = 'map';
  render();
  return true;
}

// ---- battle resolution ------------------------------------------------------
function showEvents(events, actorIsPlayer) {
  for (const ev of events) {
    const onEnemy = ev.who === state.enemy.name;
    const y = onEnemy ? 15 : 66;
    if (ev.type === 'damage' && ev.amount > 0) {
      spawnPopup(stage, `-${ev.amount}`, 'damage', onEnemy ? 72 : 28, y);
      flashElement(app.querySelector(onEnemy ? '.figure-enemy' : '.figure-keeper'));
      if (actorIsPlayer) {
        state.stats.damageDealt += ev.amount;
        state.stats.highestHit = Math.max(state.stats.highestHit, ev.amount);
        state.stats.highestDamage = Math.max(state.stats.highestDamage, ev.amount);
      }
    } else if (ev.type === 'damage' && ev.blocked > 0) {
      spawnPopup(stage, `🛡 BLOCKED ${ev.blocked}`, 'shield', onEnemy ? 72 : 28, y);
    } else if (ev.type === 'heal') spawnPopup(stage, `+${ev.amount} HP`, 'heal', onEnemy ? 66 : 22, y);
    else if (ev.type === 'shield' && ev.amount > 0) spawnPopup(stage, `🛡 +${ev.amount}`, 'shield', onEnemy ? 78 : 34, y);
    else if (ev.type === 'breakShield') spawnPopup(stage, '💥 SHIELD SHATTERED', 'damage', onEnemy ? 72 : 28, y);
    else if (ev.type === 'burnTick') spawnPopup(stage, `🔥 BURN -${ev.amount}`, 'damage', onEnemy ? 72 : 28, y);
    else if (ev.type === 'gustlockTick') spawnPopup(stage, '🌀 GUST-LOCK −1⚡', 'shield', onEnemy ? 72 : 28, y);
    else if (ev.type === 'burn') spawnPopup(stage, `🔥 BURN ${ev.amount}`, 'damage', onEnemy ? 72 : 28, y);
    else if (ev.type === 'soak') spawnPopup(stage, `💧 SOAK ${ev.amount}`, 'shield', onEnemy ? 72 : 28, y);
    else if (ev.type === 'gustlock') spawnPopup(stage, `🌀 GUST-LOCK ${ev.amount}`, 'shield', onEnemy ? 72 : 28, y);
  }
}

function describePlay(actorName, card, events) {
  const bits = [];
  for (const ev of events) {
    if (ev.type === 'damage' && ev.amount > 0) bits.push(`${ev.amount} damage`);
    else if (ev.type === 'shield' && ev.amount > 0) bits.push(`+${ev.amount} Shield`);
    else if (ev.type === 'heal') bits.push(`healed ${ev.amount}`);
    else if (ev.type === 'weaken') bits.push(`weakened −${ev.amount}`);
    else if (ev.type === 'burn') bits.push(`Burn ${ev.amount}`);
    else if (ev.type === 'soak') bits.push(`Soak ${ev.amount}`);
    else if (ev.type === 'gustlock') bits.push(`Gust-Lock ${ev.amount}`);
    else if (ev.type === 'draw' && ev.amount > 0) bits.push(`drew ${ev.amount}`);
    else if (ev.type === 'energy') bits.push(`+${ev.amount} Energy`);
    else if (ev.type === 'breakShield') bits.push('shattered Shield');
    else if (ev.type === 'cleanse' && ev.amount > 0) bits.push('cleansed statuses');
  }
  return `${actorName} played ${card.name}${bits.length ? ': ' + bits.join(', ') : ''}.`;
}

function gainCharge(n) {
  const before = state.charge;
  state.charge = Math.min(BEACON_MAX, state.charge + n);
  if (before < BEACON_MAX && state.charge >= BEACON_MAX) {
    logLine(`BEACON CHARGE FULL ${BEACON_MAX}/${BEACON_MAX} — BLAST ready (${blastDamage(state.relics, BEACON_DAMAGE)} pierce)!`);
  }
}

// Shared resolution for both duelists: card effect, then combo checks.
function resolvePlay(actor, foe, handIndex, actorIsPlayer) {
  const events = [];
  const result = playCardFromHand(actor, foe, handIndex, events);
  if (!result) return null;
  const { card } = result;
  logLine(describePlay(actorIsPlayer ? 'You' : actor.name, card, events));
  if (actorIsPlayer) {
    state.stats.cardsPlayed++;
    state.lastPlayed = [...state.lastPlayed, card.id].slice(-3);
    gainCharge(1 + (result.charge || 0));
    // Spectrum Lens: first card of each family this turn +1 Charge.
    if (hasRelic(state.relics, 'spectrum-lens')) {
      const families = actor.turnPlays.filter((p) => p.el === card.el).length;
      if (families === 1) { gainCharge(1); logLine('🌈 Spectrum Lens: +1 Charge.'); }
    }
  }
  showEvents(events, actorIsPlayer);
  if (card.fx.dmg) sfx.attack(); else if (card.fx.shield) sfx.defense();
  else if (card.fx.heal) sfx.heal(); else sfx.play();

  for (const hit of detectCombos(actor)) {
    if (isDefeated(foe)) break;
    const comboEvents = [];
    const out = applyEffects(actor, foe, hit.combo.fx, comboEvents);
    logLine(`✦ COMBO ${hit.combo.name}! ${hit.combo.bonus}.`);
    if (actorIsPlayer) {
      state.stats.combos++;
      state.stats.chain++;
      state.stats.bestChain = Math.max(state.stats.bestChain, state.stats.chain);
      gainCharge(2 + comboChargeBonus(state.relics) + (out.charge || 0));
      const heal = comboHeal(state.relics);
      if (heal > 0) { healDuelist(actor, heal, comboEvents); logLine(`🐦 Phoenix Ash: healed ${heal}.`); }
    }
    showEvents(comboEvents, actorIsPlayer);
    comboBurst(stage, hit.combo, cardById(hit.partnerCardId).name, card.name);
    sfx.combo();
  }
  return result;
}

export function beaconBlast() {
  if (state.screen !== 'battle' || state.phase !== 'player' || state.charge < BEACON_MAX) return false;
  state.charge = 0;
  state.stats.blasts++;
  const dmg = blastDamage(state.relics, BEACON_DAMAGE);
  const events = [];
  dealDamage(state.enemy, dmg, events, { pierce: true });
  logLine(`🔆 BEACON BLAST! The lighthouse beam deals ${dmg} piercing damage to ${state.enemy.name}.`);
  showEvents(events, true);
  sfx.combo();
  if (!checkBattleEnd()) { refreshIntent(); render(); }
  return true;
}

function applyWeatherPhase() {
  const w = WEATHER_PHASES[state.weather];
  const events = [];
  if (state.weather === 0) healDuelist(state.player, 2, events);
  else if (state.weather === 1) state.enemy.weaken += 2;
  else { dealDamage(state.player, 2, events, { pierce: true, noSoak: true }); dealDamage(state.enemy, 2, events, { pierce: true, noSoak: true }); }
  logLine(`WEATHER: ${w.name} — ${w.effect}.`);
  showEvents(events, true);
}

function checkBattleEnd() {
  if (isDefeated(state.enemy)) {
    state.phase = 'over';
    state.stats.wins++;
    state.campaignHp = Math.max(1, state.player.hp);
    state.bestCampaign = Math.max(state.bestCampaign, state.campaignIndex + 1);
    persistSave();
    sfx.victory();
    state.screen = 'victory';
    render();
    return true;
  }
  if (isDefeated(state.player)) {
    state.phase = 'over';
    state.stats.losses++;
    state.campaignHp = state.foeStartHp; // retry restores pre-foe HP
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
  if (!checkBattleEnd()) { refreshIntent(); render(); }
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
  const foe = CAMPAIGN[state.campaignIndex];
  if (foe.trait?.id === 'warden') state.enemy.energy += 1;
  if (foe.trait?.id === 'regen' && state.enemy.hp > 0) {
    healDuelist(state.enemy, 2, upkeep);
    logLine('★ Rebirth: Worldfire Phoenix heals 2.');
  }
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
    await delay(650);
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

// ---- rendering + input ---------------------------------------------------------
export function render() {
  const screens = {
    title: () => titleScreenHtml(state),
    draft: () => draftScreenHtml(state),
    map: () => mapScreenHtml(state),
    rules: () => rulesScreenHtml(),
    gallery: () => galleryScreenHtml(state),
    battle: () => battleScreenHtml(state),
    relic: () => relicScreenHtml(state),
    victory: () => resultScreenHtml(state, true),
    defeat: () => resultScreenHtml(state, false),
  };
  app.innerHTML = (screens[state.screen] || screens.title)();
  if (state.comboBanner) {
    const el = document.createElement('div');
    el.className = 'combo-burst combo-static';
    el.style.setProperty('--combo', state.comboBanner.combo.color);
    el.innerHTML = `<div class="combo-cards"><span>${state.comboBanner.partner}</span><b>+</b><span>${state.comboBanner.played}</span></div>
      <div class="combo-name">✦ ${state.comboBanner.combo.name}!</div>
      <div class="combo-bonus">${state.comboBanner.combo.bonus}</div>`;
    stage.appendChild(el);
  }
  if (state.shotPopup) {
    const el = document.createElement('div');
    el.className = 'popup popup-damage popup-static';
    el.textContent = state.shotPopup;
    el.style.left = '67%';
    el.style.top = '33%';
    stage.appendChild(el);
  }
}

function handleAction(action, value) {
  sfx.click();
  if (action === 'start') {
    if (state.deck.length >= 12 && state.campaignIndex < 9) { state.screen = 'map'; render(); }
    else newCampaign();
  } else if (action === 'new-campaign') newCampaign();
  else if (action === 'draft-quick') draftQuick();
  else if (action === 'draft-restart') newCampaign();
  else if (action === 'draft-done') { state.screen = 'map'; render(); }
  else if (action === 'map') { state.screen = 'map'; render(); }
  else if (action === 'sail') startBattle(state.campaignIndex);
  else if (action === 'claim-relic') {
    state.campaignIndex = Math.min(8, state.campaignIndex + 1);
    claimRelicScreen();
  } else if (action === 'relic-skip') skipRelic();
  else if (action === 'try-again') startBattle(state.campaignIndex);
  else if (action === 'rules') { state.screen = 'rules'; render(); }
  else if (action === 'gallery') { state.screen = 'gallery'; render(); }
  else if (action === 'gallery-filter') { state.galleryFilter = value; render(); }
  else if (action === 'gallery-rarity') { state.galleryRarity = value; render(); }
  else if (action === 'back') { state.screen = 'title'; render(); }
  else if (action === 'difficulty') { state.difficulty = value; render(); }
  else if (action === 'mute') { state.muted = !state.muted; setMuted(state.muted); persistSave(); render(); }
  else if (action === 'end-turn') endTurn();
  else if (action === 'beacon-blast') beaconBlast();
  else if (action === 'quit') { state.screen = 'title'; render(); }
}

app.addEventListener('click', (event) => {
  const draftEl = event.target.closest('[data-draft-index]');
  if (draftEl) { draftPick(Number(draftEl.dataset.draftIndex)); return; }
  const relicEl = event.target.closest('[data-relic-index]');
  if (relicEl) { pickRelic(Number(relicEl.dataset.relicIndex)); return; }
  const button = event.target.closest('[data-action]');
  if (button && !button.disabled) { handleAction(button.dataset.action, button.dataset.value); return; }
  const cardEl = event.target.closest('[data-hand-index]');
  if (cardEl) {
    const index = Number(cardEl.dataset.handIndex);
    if (state.selectedIndex === index) playCard(index);
    else { state.selectedIndex = index; sfx.draw(); render(); }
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
  if (state.screen === 'draft' && event.key >= '1' && event.key <= '3') { draftPick(Number(event.key) - 1); return; }
  if (state.screen === 'relic' && event.key >= '1' && event.key <= '3') { pickRelic(Number(event.key) - 1); return; }
  if (state.screen !== 'battle' || state.phase !== 'player') return;
  if (event.key >= '1' && event.key <= '8') playCard(Number(event.key) - 1);
  else if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); endTurn(); }
  else if (event.key === 'b' || event.key === 'B') beaconBlast();
  else if (event.key === 'Escape') { state.selectedIndex = -1; render(); }
});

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
  applyShotState(state, { startBattle, newCampaign }, shot);
  render();
} else {
  render();
}

// Deterministic hooks for automated playtests (also handy in devtools).
window.__brinebound = {
  state, newCampaign, draftPick, draftQuick, startBattle, playCard, endTurn,
  beaconBlast, pickRelic, skipRelic, claimRelicScreen, render,
  cards: CARDS, relics: RELICS, campaign: CAMPAIGN,
  setScreen(screen) { state.screen = screen; render(); },
  setFast(value) { state.fast = !!value; },
  setDifficulty(value) { state.difficulty = value; },
};
