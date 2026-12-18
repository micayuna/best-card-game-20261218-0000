// All artwork is original procedural SVG drawn by code: layered card
// motifs, large detailed duelists (armour, cloaks, weapons, auras), the
// giant storm lighthouse, kraken, campaign sea-chart and battle arena.
// No external images, fonts or URLs anywhere.
import { ELEMENTS, RARITIES } from './cards.js';

const esc = (s) => String(s).replace(/[&<>\"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GOLD = '#f5c542';

// ---- card motifs -------------------------------------------------------
// One symbolic motif per art key, drawn in the family colour on a deep
// field; each card layers a primary + secondary motif, so all 96 cards
// carry distinct artwork.
function motif(key, c) {
  const g = GOLD;
  const M = {
    'shield-wave': `<path d="M60 6 L94 19 V48 Q94 72 60 82 Q26 72 26 48 V19Z" fill="${c}" opacity=".28"/><path d="M60 6 L94 19 V48 Q94 72 60 82 Q26 72 26 48 V19Z" fill="none" stroke="${c}" stroke-width="5"/><path d="M36 42 q8-10 16 0 q8 10 16 0 q8-10 16 0 M40 58 q7-8 14 0 q7 8 14 0" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>`,
    'mist': `<path d="M18 28 q16-13 32-2 q16 11 36 0 M14 46 q18-13 36-2 q18 11 38 0 M22 64 q16-11 30-2 q14 9 32 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="92" cy="18" r="9" fill="${g}"/>`,
    'mend': `<path d="M60 76 C28 53 24 30 39 19 C50 12 60 20 60 31 C60 20 70 12 81 19 C96 30 92 53 60 76Z" fill="${c}"/><path d="M60 30 v24 M48 42 h24" stroke="#06202e" stroke-width="7" stroke-linecap="round"/>`,
    'heart': `<path d="M60 78 C24 54 20 28 38 16 C50 9 60 18 60 30 C60 18 70 9 82 16 C100 28 96 54 60 78Z" fill="${c}"/><path d="M38 34 q10-12 22-4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
    'lock': `<rect x="36" y="38" width="48" height="38" rx="7" fill="${c}" opacity=".3"/><rect x="36" y="38" width="48" height="38" rx="7" fill="none" stroke="${c}" stroke-width="5"/><path d="M46 38 v-9 a14 14 0 0 1 28 0 v9" fill="none" stroke="${g}" stroke-width="6"/><circle cx="60" cy="55" r="7" fill="${g}"/><path d="M60 59 v9" stroke="${g}" stroke-width="6" stroke-linecap="round"/>`,
    'kraken': `<ellipse cx="60" cy="30" rx="23" ry="20" fill="${c}"/><circle cx="51" cy="28" r="4.5" fill="#06202e"/><circle cx="69" cy="28" r="4.5" fill="#06202e"/><path d="M42 46 q-16 12-9 30 M55 49 q-7 15 2 29 M67 49 q7 15-2 29 M79 45 q16 12 9 30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="36" cy="66" r="3" fill="${g}"/><circle cx="86" cy="66" r="3" fill="${g}"/>`,
    'tentacle': `<path d="M34 82 q-6-30 14-44 q18-13 34-4 q14 8 8 22 q-5 12-18 9 q-11-3-8-14" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><circle cx="44" cy="58" r="3.4" fill="${g}"/><circle cx="58" cy="44" r="3.4" fill="${g}"/><circle cx="74" cy="40" r="3" fill="${g}"/>`,
    'lighthouse': `<path d="M50 80 L55 34 h10 L70 80Z" fill="#e8f6ff"/><path d="M52 60 h16 M53.5 45 h13" stroke="#ff4d3d" stroke-width="7"/><rect x="52" y="22" width="16" height="13" fill="${g}"/><path d="M68 28 L102 13 L102 43Z M52 28 L18 13 L18 43Z" fill="${g}" opacity=".45"/><path d="M26 80 q11-8 22 0 q11 8 22 0 q11-8 22 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'vortex': `<path d="M60 12 a32 32 0 1 1-26 43 a23 23 0 1 0 19-30 a15 15 0 1 1-12 18" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="44" r="6" fill="${g}"/>`,
    'leviathan': `<path d="M10 58 q18-28 44-26 q28 2 42 20 l16-14 q2 18-9 27 q-28 15-56 8 q-24-4-37-15Z" fill="${c}"/><circle cx="90" cy="50" r="4.5" fill="#06202e"/><path d="M36 34 l9-16 9 15 M60 33 l9-15 8 14" fill="${g}"/><path d="M16 78 q11-8 22 0 q11 8 22 0 q11-8 22 0 q11-8 22 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'spear': `<path d="M60 4 L72 30 L60 42 L48 30Z" fill="${g}"/><path d="M60 42 V82" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M60 54 q-18 4-20 22 q15-2 20-13 q5 11 20 13 q-2-18-20-22Z" fill="${c}"/>`,
    'wake': `<path d="M14 68 q24-38 48-38 q22 0 40 24 q-20 7-33-7 q-22-22-55 21Z" fill="${c}"/><path d="M22 80 q13-9 26 0 q13 9 26 0 q13-9 24 0" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/><circle cx="94" cy="20" r="8" fill="${g}"/>`,
    'furnace': `<path d="M60 8 q22 24 15 44 q-4 15-15 15 q-11 0-15-15 q-7-20 15-44Z" fill="${c}"/><path d="M60 34 q11 13 7 24 q-2 8-7 8 q-5 0-7-8 q-4-11 7-24Z" fill="${g}"/><path d="M32 80 h56" stroke="${g}" stroke-width="6" stroke-linecap="round"/>`,
    'breaker': `<path d="M36 12 h48 v26 l-15 11 15 13 v16 H36 V62 l15-13-15-11Z" fill="${c}" opacity=".3"/><path d="M36 12 h48 v26 l-15 11 15 13 v16 H36 V62 l15-13-15-11Z" fill="none" stroke="${c}" stroke-width="5"/><path d="M60 12 l-9 22 15 13-13 15 9 16" fill="none" stroke="${g}" stroke-width="6" stroke-linejoin="round"/>`,
    'cinder': `<circle cx="60" cy="44" r="19" fill="${c}"/><circle cx="60" cy="44" r="10" fill="${g}"/><path d="M60 8 v13 M60 67 v13 M24 44 h13 M83 44 h13 M34 18 l9 9 M77 61 l9 9 M86 18 l-9 9 M43 61 l-9 9" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
    'magma': `<path d="M24 80 L47 28 h26 L96 80Z" fill="#5a2a18"/><path d="M47 28 q6 15 13 0 q6 15 13 0 l5 16 q-18 9-36 0Z" fill="${c}"/><path d="M60 44 q-5 18 4 27" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="14" r="4.5" fill="${g}"/><circle cx="80" cy="10" r="3.5" fill="${c}"/>`,
    'phoenix': `<path d="M60 80 q-5-26 0-44 q5 18 0 44Z" fill="${g}"/><path d="M58 46 Q28 46 14 16 q28 2 44 20 M62 46 Q92 46 106 16 q-28 2-44 20" fill="${c}"/><circle cx="60" cy="30" r="8" fill="${c}"/><path d="M60 23 l16-9-7 14Z" fill="${g}"/>`,
    'wing': `<path d="M22 72 Q30 30 78 14 q14-5 24-2 q-6 10-16 15 q10 0 16 4 q-14 12-34 14 q8 4 10 10 q-26 14-56 17Z" fill="${c}"/><path d="M30 66 Q52 40 88 26" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>`,
    'inferno': `<path d="M50 82 L55 40 h10 L70 82Z" fill="#ffe9d6"/><rect x="52" y="28" width="16" height="13" fill="${g}"/><path d="M60 30 q-24-7-28-27 q15 4 21 13 q0-15 9-24 q6 11 4 22 q7-9 20-11 q-5 20-26 27Z" fill="${c}"/><path d="M26 82 q11-8 22 0 q11 8 22 0 q11-8 22 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'windstep': `<path d="M16 32 h56 a13 13 0 1 0-13-15 M10 52 h72 a13 13 0 1 1-13 15" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M88 68 l16 9-18 4Z" fill="${g}"/>`,
    'crosswind': `<path d="M14 26 q34-16 68-4 M104 22 l-16-4 5 15Z M104 60 q-34 16-68 4 M16 64 l16 4-5-15Z" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="43" r="7" fill="${g}"/>`,
    'signal': `<path d="M60 82 V36" stroke="${g}" stroke-width="7" stroke-linecap="round"/><path d="M60 36 l38 11-38 13Z" fill="${c}"/><path d="M36 28 a28 28 0 0 1 0-20 M22 38 a44 44 0 0 1 0-38" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
    'skyhook': `<path d="M60 6 v36 a19 19 0 1 1-19-19" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M60 6 l-11 15 h22Z" fill="${g}"/><path d="M24 80 q11-8 22 0 q11 8 22 0 q11-8 22 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'gust': `<path d="M20 74 Q60 62 92 20 L102 10 L95 30 Q68 76 28 84Z" fill="${c}"/><path d="M28 76 Q58 64 88 28" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`,
    'veil': `<path d="M60 8 q28 13 32 37 q3 24-32 37 q-35-13-32-37 q4-24 32-37Z" fill="${c}" opacity=".35"/><path d="M60 8 q28 13 32 37 q3 24-32 37 q-35-13-32-37 q4-24 32-37Z" fill="none" stroke="${c}" stroke-width="4"/><path d="M40 44 q10-10 20 0 q10 10 20 0" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`,
    'drain': `<circle cx="60" cy="42" r="26" fill="none" stroke="${c}" stroke-width="6"/><path d="M60 22 a20 20 0 1 1-16 29 a13 13 0 1 0 11-19" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/><path d="M60 68 v13 M51 74 l9 9 9-9" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
    'cyclone': `<path d="M22 20 h76 M31 37 h58 M42 54 h38 M53 71 h16" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M60 71 v12" stroke="${g}" stroke-width="6" stroke-linecap="round"/>`,
    'wave': `<path d="M8 62 q14-34 40-36 q24-2 34 16 q8 15-4 24 q-11 8-20-2 q-8-9 2-16" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M14 78 q12-8 24 0 q12 8 24 0 q12-8 24 0 q10-7 20-2" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="22" r="5" fill="${c}"/><circle cx="84" cy="12" r="3.5" fill="${g}"/>`,
    'shell': `<path d="M60 78 L26 44 a40 34 0 0 1 68 0Z" fill="${c}" opacity=".85"/><path d="M60 78 L38 26 M60 78 L60 18 M60 78 L82 26" stroke="#06202e" stroke-width="4" opacity=".55"/><circle cx="60" cy="72" r="8" fill="${g}"/>`,
    'coral': `<path d="M60 82 V40 M60 56 q-20-2-26-22 M60 48 q20-4 24-26 M38 82 q-4-16 6-26 M84 82 q4-18-6-28" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cx="34" cy="30" r="6" fill="${g}"/><circle cx="86" cy="18" r="6" fill="${g}"/><circle cx="60" cy="34" r="6" fill="${g}"/>`,
    'bell': `<path d="M60 12 a8 8 0 1 1 0 .1 M60 20 q26 6 28 34 l4 16 H28 l4-16 q2-28 28-34Z" fill="${c}"/><rect x="24" y="68" width="72" height="7" rx="3" fill="${g}"/><circle cx="60" cy="82" r="6" fill="${g}"/><path d="M44 36 q-6 14-4 28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
    'moon': `<path d="M78 12 a34 34 0 1 0 20 52 a27 27 0 1 1-20-52Z" fill="${c}"/><circle cx="88" cy="24" r="4" fill="${g}"/><circle cx="100" cy="44" r="3" fill="${g}"/>`,
    'eye': `<path d="M12 44 Q60 6 108 44 Q60 82 12 44Z" fill="${c}" opacity=".3"/><path d="M12 44 Q60 6 108 44 Q60 82 12 44Z" fill="none" stroke="${c}" stroke-width="5"/><circle cx="60" cy="44" r="17" fill="${c}"/><circle cx="60" cy="44" r="8" fill="#12041f"/><circle cx="66" cy="38" r="3.5" fill="#fff"/>`,
    'fang': `<path d="M28 14 q6 34 22 52 q4-30-2-52Z M92 14 q-6 34-22 52 q-4-30 2-52Z" fill="#f4fbff"/><path d="M22 14 h76" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M52 74 q8 8 16 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    'crown': `<path d="M22 66 L16 28 l24 18 L60 16 l20 30 24-18-6 38Z" fill="${g}"/><rect x="22" y="66" width="76" height="10" rx="4" fill="${c}"/><circle cx="60" cy="50" r="7" fill="${c}"/><circle cx="38" cy="56" r="5" fill="#ff5c8a"/><circle cx="82" cy="56" r="5" fill="#19e3ff"/>`,
    'bolt': `<path d="M68 6 L34 50 h22 L46 82 L88 34 H62Z" fill="${g}"/><path d="M68 6 L34 50 h22 L46 82 L88 34 H62Z" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,
    'orb': `<circle cx="60" cy="44" r="27" fill="${c}" opacity=".85"/><circle cx="49" cy="33" r="9" fill="#fff" opacity=".75"/><path d="M26 66 a40 40 0 0 0 68 0" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`,
    'star': `<path d="M60 6 L70 34 L100 34 L76 52 L85 82 L60 64 L35 82 L44 52 L20 34 L50 34Z" fill="${g}"/><circle cx="60" cy="46" r="8" fill="${c}"/>`,
    'anchor': `<circle cx="60" cy="16" r="8" fill="none" stroke="${g}" stroke-width="6"/><path d="M60 24 V74 M36 38 h48 M28 56 q4 22 32 22 q28 0 32-22 M28 56 l-6-12 M28 56 l13-4 M92 56 l6-12 M92 56 l-13-4" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
  return M[key] || M.vortex;
}

// Family backdrop scene + GIANT family emblem behind every card's motif:
// Tide = moonlit waves + wave-triangle, Ember = volcano flames + flame-
// diamond, Gale = storm clouds + wind-circle, Abyss = void eye +
// tentacles + void-star. The emblem fills the art window; the card's own
// motif sits large in front, secondary motif layered behind.
function familyBackdrop(el, c) {
  if (el === 'tide') return `
    <circle cx="98" cy="16" r="11" fill="#eaf7ff"/><circle cx="93" cy="12" r="10" fill="#0a3050" opacity=".45"/>
    <path d="M60 4 L112 78 H8Z" fill="${c}" opacity=".20"/>
    <path d="M60 4 L112 78 H8Z" fill="none" stroke="${c}" stroke-width="3" opacity=".75"/>
    <path d="M0 66 q15-10 30 0 q15 10 30 0 q15-10 30 0 q15 10 30 0 V84 H0Z" fill="#046a8a" opacity=".85"/>
    <path d="M0 74 q15-9 30 0 q15 9 30 0 q15-9 30 0 q15 9 30 0" fill="none" stroke="#aef4ff" stroke-width="3"/>
    <circle cx="18" cy="24" r="3" fill="#aef4ff"/><circle cx="30" cy="14" r="2.2" fill="#aef4ff"/>`;
  if (el === 'ember') return `
    <path d="M60 2 L112 42 L60 82 L8 42Z" fill="${c}" opacity=".20"/>
    <path d="M60 2 L112 42 L60 82 L8 42Z" fill="none" stroke="${c}" stroke-width="3" opacity=".75"/>
    <path d="M14 84 L38 46 h14 L66 84Z M62 84 L84 52 h12 L112 84Z" fill="#3a1402" opacity=".9"/>
    <path d="M38 46 q7 9 14 0 l3 10 q-10 5-20 0Z" fill="#ff6a1f"/>
    <path d="M10 84 q6-20 16-24 q-2 12 4 18 q4-14 14-18 q-4 14 2 24Z M76 84 q5-16 14-20 q-1 10 4 15 q4-11 12-14 q-3 11 2 19Z" fill="#ff4d1f" opacity=".85"/>
    <circle cx="24" cy="18" r="3" fill="#ffb01f"/><circle cx="98" cy="14" r="2.4" fill="#ffb01f"/><circle cx="86" cy="28" r="2" fill="#ffe98a"/>`;
  if (el === 'gale') return `
    <circle cx="60" cy="42" r="39" fill="${c}" opacity=".18"/>
    <circle cx="60" cy="42" r="39" fill="none" stroke="${c}" stroke-width="3" opacity=".75"/>
    <circle cx="60" cy="42" r="30" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="7 8" opacity=".6"/>
    <ellipse cx="24" cy="18" rx="24" ry="9" fill="#0a4a34"/><ellipse cx="98" cy="14" rx="26" ry="9" fill="#0a4a34"/>
    <ellipse cx="104" cy="70" rx="24" ry="8" fill="#06382a"/><ellipse cx="16" cy="74" rx="22" ry="8" fill="#06382a"/>
    <path d="M6 36 q30-12 54-4 M114 50 q-30 12-54 4" fill="none" stroke="#c9ffe2" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M96 30 l-14 22 h10 L84 72 L108 44 H96Z" fill="#ffe98a" opacity=".9"/>`;
  return `
    <path d="M60 2 L70 30 L100 30 L76 48 L85 80 L60 62 L35 80 L44 48 L20 30 L50 30Z" fill="${c}" opacity=".22"/>
    <path d="M60 2 L70 30 L100 30 L76 48 L85 80 L60 62 L35 80 L44 48 L20 30 L50 30Z" fill="none" stroke="${c}" stroke-width="3" opacity=".8"/>
    <path d="M8 84 q-4-26 12-38 M112 84 q4-26-12-38" fill="none" stroke="#3a0d5c" stroke-width="11" stroke-linecap="round"/>
    <circle cx="14" cy="58" r="3" fill="#e2b8ff"/><circle cx="106" cy="58" r="3" fill="#e2b8ff"/>
    <circle cx="20" cy="16" r="2.4" fill="#e2b8ff"/><circle cx="100" cy="12" r="3" fill="#e2b8ff"/><circle cx="88" cy="24" r="2" fill="#fff"/>`;
}

export function cardArtSvg(card, w = 120, h = 84) {
  const e = ELEMENTS[card.el];
  const c = e.color;
  return `<svg viewBox="0 0 120 84" width="${w}" height="${h}" aria-hidden="true">
    <defs><linearGradient id="ag-${card.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${e.deep}"/><stop offset=".55" stop-color="#0a2540"/><stop offset="1" stop-color="#04121f"/></linearGradient>
      <radialGradient id="ah-${card.id}" cx=".5" cy=".45" r=".55">
      <stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
    <rect width="120" height="84" fill="url(#ag-${card.id})"/>
    ${familyBackdrop(card.el, c)}
    <rect width="120" height="84" fill="url(#ah-${card.id})"/>
    <g transform="translate(70,38) scale(.46)" opacity=".6">${motif(card.art2 || 'star', GOLD)}</g>
    <g transform="translate(-7,-6) scale(1.12)">${motif(card.art, c)}</g>
  </svg>`;
}

// Family badge: distinct shape per family (triangle/diamond/circle/star).
export function elementBadgeSvg(el, size = 26) {
  const e = ELEMENTS[el];
  const shape = el === 'tide'
    ? `<path d="M13 2 L24 22 H2Z" fill="${e.color}"/>`
    : el === 'ember'
      ? `<path d="M13 1 L25 13 L13 25 L1 13Z" fill="${e.color}"/>`
      : el === 'gale'
        ? `<circle cx="13" cy="13" r="11" fill="${e.color}"/>`
        : `<path d="M13 1 L16 9 L24 9 L18 14 L20 23 L13 18 L6 23 L8 14 L2 9 L10 9Z" fill="${e.color}"/>`;
  return `<svg viewBox="0 0 26 26" width="${size}" height="${size}" aria-hidden="true">${shape}<text x="13" y="17" text-anchor="middle" font-size="10" font-weight="900" fill="#04121f">${e.symbol}</text></svg>`;
}

// A premium collectible card: rarity frame + pips, big cost gem, family
// shape badge, layered art, name and readable generated effect text.
export function cardHtml(card, opts = {}) {
  const e = ELEMENTS[card.el];
  const r = RARITIES[card.rarity];
  const cls = ['card', `el-${card.el}`, `rar-${card.rarity}`, opts.cls || '',
    opts.affordable === false ? 'unaffordable' : '', opts.selected ? 'selected' : '',
    opts.picked ? 'picked' : ''].join(' ');
  const attrs = opts.attrs || '';
  const pips = '◆'.repeat(r.pips);
  return `<div class="${cls}" ${attrs} title="${esc(card.name)} — ${esc(card.text)}" style="--el:${e.color};--eldeep:${e.deep};--rar:${r.color}">
    <div class="card-cost" aria-label="cost ${card.cost}">${card.cost}</div>
    <div class="card-badge">${elementBadgeSvg(card.el, 24)}</div>
    <div class="card-name">${esc(card.name)}</div>
    <div class="card-art">${cardArtSvg(card)}</div>
    <div class="card-el">${e.name} · <span class="card-rar">${r.label} ${pips}</span></div>
    <div class="card-text">${esc(card.text)}</div>
    ${opts.key ? `<div class="card-key">${opts.key}</div>` : ''}
    ${opts.foot ? `<div class="card-foot">${opts.foot}</div>` : ''}
  </div>`;
}

export function cardBackHtml(cls = '') {
  return `<div class="card-back ${cls}" aria-hidden="true">
    <svg viewBox="0 0 80 112" width="100%" height="100%">
      <rect width="80" height="112" fill="#0a2540"/>
      <circle cx="40" cy="50" r="27" fill="none" stroke="#f5c542" stroke-width="2"/>
      <circle cx="40" cy="50" r="21" fill="none" stroke="#19e3ff" stroke-width="1.4" opacity=".6"/>
      <path d="M40 24 L47 44 L67 50 L47 56 L40 76 L33 56 L13 50 L33 44Z" fill="#f5c542"/>
      <path d="M35 94 L38 74 h4 L45 94Z" fill="#e8f6ff"/><rect x="36.5" y="66" width="7" height="7" fill="#ffd95c"/>
      <path d="M8 102 q8-6 16 0 q8 6 16 0 q8-6 16 0 q8 6 16 0" fill="none" stroke="#19e3ff" stroke-width="2.5" stroke-linecap="round"/>
    </svg></div>`;
}

// ---- large detailed duelists -------------------------------------------
// viewBox 260x340. Every figure: layered cloak/body, armour or hide,
// weapon, glowing aura rings and a ground shadow — built to fill the
// arena centre at ~320px tall. figureInner is reused inside the title
// scene, result halves and portraits.
function aura(color, tier = 1) {
  const rings = tier >= 3
    ? `<circle cx="130" cy="168" r="124" fill="none" stroke="${color}" stroke-width="3" opacity=".5" stroke-dasharray="10 14"/>
       <circle cx="130" cy="168" r="108" fill="none" stroke="${color}" stroke-width="2" opacity=".35"/>`
    : tier === 2
      ? `<circle cx="130" cy="168" r="118" fill="none" stroke="${color}" stroke-width="3" opacity=".45" stroke-dasharray="10 14"/>`
      : `<circle cx="130" cy="168" r="112" fill="none" stroke="${color}" stroke-width="2.5" opacity=".35" stroke-dasharray="8 14"/>`;
  return `<circle cx="130" cy="168" r="126" fill="${color}" opacity=".10"/>${rings}
    <ellipse cx="130" cy="326" rx="96" ry="13" fill="#000" opacity=".5"/>`;
}
const sparks = (color, n = 10) => Array.from({ length: n }, (_, i) =>
  `<circle cx="${28 + (i * 53) % 210}" cy="${40 + (i * 71) % 250}" r="${2 + (i % 3)}" fill="${color}" opacity="${0.45 + (i % 4) * 0.14}"/>`).join('');

function keeperInner(tier) {
  return `${aura('#ffb01f', tier)}${sparks('#ffd95c', 12)}
  <path d="M130 34 q74 12 82 96 l18 188 q-100 24-200 0 l18-188 q8-84 82-96Z" fill="#0d3d5c"/>
  <path d="M130 34 q74 12 82 96 l18 188 q-50 12-100 12Z" fill="#082a44"/>
  <path d="M38 306 q92 26 184 0" fill="none" stroke="#f5c542" stroke-width="7"/>
  <path d="M70 150 q-10 84 4 158 M190 150 q10 84-4 158" fill="none" stroke="#19e3ff" stroke-width="5" opacity=".6"/>
  <path d="M84 128 h92 l10 96 q-56 20-112 0Z" fill="#2a5a86"/>
  <path d="M84 128 h92 l4 40 H80Z" fill="#3d7ab0"/>
  <path d="M130 128 v104 M92 168 h76 M96 200 h68" stroke="#0d2c46" stroke-width="5" opacity=".7"/>
  <circle cx="130" cy="176" r="21" fill="#0a2540" stroke="#f5c542" stroke-width="4"/>
  <path d="M124 190 L127 164 h6 L136 190Z" fill="#e8f6ff"/><rect x="125" y="156" width="10" height="9" fill="#ffd95c"/>
  <path d="M137 160 L152 152 L152 168Z M123 160 L108 152 L108 168Z" fill="#ffd95c" opacity=".8"/>
  <ellipse cx="76" cy="136" rx="30" ry="22" fill="#3d7ab0" stroke="#f5c542" stroke-width="4"/>
  <ellipse cx="184" cy="136" rx="30" ry="22" fill="#3d7ab0" stroke="#f5c542" stroke-width="4"/>
  <path d="M58 146 q18 10 36 0 M166 146 q18 10 36 0" fill="none" stroke="#0d2c46" stroke-width="4"/>
  <path d="M86 112 q44 20 88 0 l8 24 q-52 24-104 0Z" fill="#ff6a1f"/>
  <path d="M96 132 q-14 34-6 62 l18-4 q-6-30 2-52Z" fill="#e0520f"/>
  <path d="M130 40 q48 8 48 58 q0 46-48 54 q-48-8-48-54 q0-50 48-58Z" fill="#f2c894"/>
  <path d="M80 96 q50-56 100 0 l-10-50 q-40-22-80 0Z" fill="#0a2f4d"/>
  <path d="M80 96 q50-36 100 0" fill="none" stroke="#f5c542" stroke-width="6"/>
  <circle cx="130" cy="58" r="9" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
  <circle cx="112" cy="102" r="6" fill="#12212e"/><circle cx="148" cy="102" r="6" fill="#12212e"/>
  <path d="M100 88 q12-7 24 0 M136 88 q12-7 24 0" stroke="#5a3a1a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M96 130 q34 26 68 0 q-5 44-34 52 q-29-8-34-52Z" fill="#e8e2d4"/>
  <path d="M114 138 q16 10 32 0" stroke="#8a6a42" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="88" y="228" width="84" height="19" rx="7" fill="#3a2410"/>
  <rect x="119" y="227" width="22" height="21" rx="5" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
  <rect x="66" y="244" width="34" height="42" rx="8" fill="#8a5a1e" stroke="#f5c542" stroke-width="3"/>
  <circle cx="83" cy="265" r="7" fill="#ffd95c"/>
  <path d="M168 248 l26 44-10 8-24-42Z" fill="#c9d9e8" stroke="#5c86a8" stroke-width="3"/>
  <circle cx="52" cy="216" r="46" fill="#144a75" stroke="#f5c542" stroke-width="6"/>
  <circle cx="52" cy="216" r="34" fill="none" stroke="#19e3ff" stroke-width="4" opacity=".8"/>
  <path d="M44 240 L48 198 h8 L60 240Z" fill="#e8f6ff"/><path d="M46 222 h12" stroke="#ff4d3d" stroke-width="6"/>
  <rect x="46" y="188" width="12" height="11" fill="#ffd95c"/>
  <path d="M196 150 q34-20 42-64 l20 10 q-12 56-52 76Z" fill="#144a75"/>
  <circle cx="248" cy="92" r="13" fill="#f2c894"/>
  <path d="M240 326 L252 66" stroke="#6e4d12" stroke-width="9" stroke-linecap="round"/>
  <circle cx="254" cy="46" r="42" fill="#ffd95c" opacity=".30"/>
  <rect x="234" y="22" width="40" height="52" rx="8" fill="#2b1c08" stroke="#f5c542" stroke-width="5"/>
  <circle cx="254" cy="48" r="14" fill="#fff3b0"/>
  <path d="M234 22 q20-20 40 0" fill="none" stroke="#f5c542" stroke-width="5"/>
  <path d="M92 312 h38 l5 16 H87Z M140 312 h38 l5 16 h-48Z" fill="#2b1c08"/>`;
}

function heraldInner(tier) {
  return `${aura('#19e3ff', tier)}${sparks('#aef4ff', 10)}
  <path d="M130 118 q66 10 72 92 l12 104 q-84 22-168 0 l12-104 q6-82 72-92Z" fill="#0a3d5c"/>
  <path d="M130 118 q66 10 72 92 l12 104 q-42 11-84 11Z" fill="#06283d"/>
  <path d="M54 300 q76 22 152 0" fill="none" stroke="#19e3ff" stroke-width="6" opacity=".8"/>
  <path d="M64 150 q-42 12-52 56 l24 10 q10-34 42-46Z M196 150 q38 16 44 60 l-26 8 q-6-36-34-50Z" fill="#0f6a8a"/>
  <path d="M16 208 l-12 30 M32 216 l-5 32 M242 212 l14 28 M226 220 l7 30" stroke="#19e3ff" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="130" cy="84" rx="66" ry="70" fill="#0f6a8a"/>
  <ellipse cx="130" cy="84" rx="66" ry="70" fill="none" stroke="#19e3ff" stroke-width="5" opacity=".7"/>
  <path d="M84 40 q-22-20-40-12 q10 22 32 27 M176 40 q22-20 40-12 q-10 22-32 27" fill="#19e3ff" opacity=".85"/>
  <circle cx="104" cy="80" r="14" fill="#aef4ff"/><circle cx="156" cy="80" r="14" fill="#aef4ff"/>
  <circle cx="104" cy="80" r="6" fill="#04121f"/><circle cx="156" cy="80" r="6" fill="#04121f"/>
  <path d="M104 122 q26 16 52 0" stroke="#aef4ff" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M130 2 l17 32 h-34Z" fill="#f5c542"/><circle cx="130" cy="46" r="11" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
  <circle cx="130" cy="192" r="23" fill="#0a2540" stroke="#f5c542" stroke-width="5"/>
  <path d="M130 176 v32 M114 192 h32" stroke="#ffd95c" stroke-width="6" stroke-linecap="round"/>
  <path d="M84 168 q46 18 92 0" fill="none" stroke="#f5c542" stroke-width="5"/>
  <path d="M72 306 q-28 22-10 34 q20 10 32-12 M112 314 q-10 24 10 30 q20-4 14-30 M148 314 q-4 26 16 30 q20-8 10-34 M188 306 q26 20 10 36 q-20 10-32-14" fill="none" stroke="#0f6a8a" stroke-width="16" stroke-linecap="round"/>
  <circle cx="82" cy="328" r="5" fill="#aef4ff"/><circle cx="126" cy="334" r="5" fill="#aef4ff"/><circle cx="170" cy="334" r="5" fill="#aef4ff"/>`;
}

function corsairInner(tier) {
  return `${aura('#2dff8f', tier)}${sparks('#c9ffe2', 9)}
  <path d="M196 250 q44 8 52 58 l-34 6 q-4-36-28-52Z" fill="#0f6a8a"/>
  <path d="M130 116 q62 8 70 84 l14 112 q-84 22-168 0 l14-112 q8-76 70-84Z" fill="#7a1f2b"/>
  <path d="M130 116 q62 8 70 84 l14 112 q-42 11-84 11Z" fill="#571420"/>
  <path d="M104 128 h52 l8 120 h-68Z" fill="#e8e2d4"/>
  <path d="M130 128 v120" stroke="#8a6a42" stroke-width="5"/>
  <circle cx="112" cy="160" r="6" fill="#f5c542"/><circle cx="112" cy="192" r="6" fill="#f5c542"/><circle cx="148" cy="160" r="6" fill="#f5c542"/><circle cx="148" cy="192" r="6" fill="#f5c542"/>
  <ellipse cx="66" cy="140" rx="30" ry="18" fill="#f5c542"/><ellipse cx="194" cy="140" rx="30" ry="18" fill="#f5c542"/>
  <path d="M48 150 q-36 30-30 78 l26 6 q2-46 24-66Z" fill="#571420"/>
  <path d="M30 232 a20 20 0 1 1 22 26" fill="none" stroke="#c9d9e8" stroke-width="9" stroke-linecap="round"/>
  <path d="M200 148 q36-24 40-72 l22 8 q-8 60-48 84Z" fill="#7a1f2b"/>
  <circle cx="252" cy="80" r="12" fill="#9fd4ef"/>
  <path d="M246 88 L214 6 q26 44 40 74Z" fill="#dceeff" stroke="#5c86a8" stroke-width="3"/>
  <rect x="234" y="78" width="26" height="10" rx="4" fill="#f5c542" transform="rotate(24 247 83)"/>
  <path d="M130 34 q56 4 62 52 q4 40-30 56 l-64 0 q-34-16-30-56 q6-48 62-52Z" fill="#5c86a8"/>
  <path d="M92 108 q38 26 76 0 l-6 26 q-32 16-64 0Z" fill="#eaf6ff"/>
  <path d="M100 116 l8 16 8-14 8 16 8-15 8 15 8-14 8 13" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="102" cy="80" r="8" fill="#04121f"/>
  <circle cx="160" cy="80" r="15" fill="#12212e"/><path d="M96 52 L176 96" stroke="#12212e" stroke-width="7"/>
  <path d="M56 58 q74-44 148 0 l-14 22 q-60-30-120 0Z" fill="#12212e"/>
  <path d="M56 58 q74-44 148 0" fill="none" stroke="#f5c542" stroke-width="6"/>
  <circle cx="130" cy="34" r="13" fill="#f5c542"/><path d="M124 34 h12 M130 28 v12" stroke="#7a5510" stroke-width="4"/>
  <rect x="90" y="252" width="80" height="18" rx="6" fill="#3a2410"/>
  <rect x="119" y="251" width="22" height="20" rx="5" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
  <path d="M92 314 h36 l5 15 H87Z M140 314 h36 l5 15 h-46Z" fill="#12212e"/>`;
}

function eelInner(tier) {
  return `${aura('#c05cff', tier)}${sparks('#e2b8ff', 12)}
  <path d="M36 318 q90-30 150-8 q44 16 40-22 q-4-34-56-36 q-70-3-96-40 q-24-34 6-58" fill="none" stroke="#3a0d5c" stroke-width="46" stroke-linecap="round"/>
  <path d="M36 318 q90-30 150-8 q44 16 40-22 q-4-34-56-36 q-70-3-96-40 q-24-34 6-58" fill="none" stroke="#5c1a8a" stroke-width="34" stroke-linecap="round"/>
  <path d="M60 306 q70-22 118-8 M110 252 q52 2 84 16 M84 196 q22 30 58 40" fill="none" stroke="#c05cff" stroke-width="6" opacity=".8"/>
  <circle cx="92" cy="292" r="7" fill="#ffd95c"/><circle cx="150" cy="282" r="6" fill="#ffd95c"/><circle cx="196" cy="258" r="6" fill="#ffd95c"/><circle cx="96" cy="222" r="6" fill="#ffd95c"/>
  <path d="M66 170 q-34-8-48 16 q24 12 44 2 M118 140 q-16-30-44-32 q10 26 34 34" fill="#c05cff" opacity=".85"/>
  <path d="M78 158 q-6-56 44-76 q52-20 84 16 q28 32 6 62 q-20 28-62 26 q-56-2-72-28Z" fill="#5c1a8a"/>
  <path d="M78 158 q-6-56 44-76 q52-20 84 16 q10 12 12 26 q-66-30-140 34Z" fill="#7a2ab0"/>
  <path d="M96 168 q44 22 96 4 l-10 26 q-40 12-76-4Z" fill="#2a0d3e"/>
  <path d="M104 176 l9 20 9-17 9 19 9-18 9 17 9-15" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
  <circle cx="126" cy="118" r="13" fill="#ffe98a"/><circle cx="126" cy="118" r="6" fill="#12041f"/>
  <circle cx="178" cy="112" r="10" fill="#ffe98a"/><circle cx="178" cy="112" r="5" fill="#12041f"/>
  <path d="M104 66 l10-26 12 22 12-28 12 26 12-22 10 24 q-34 12-68 4Z" fill="#ff8a5c"/>
  <path d="M40 120 l-18 34 20-4-14 30 M228 150 l18 30-20-2 12 26" fill="none" stroke="#ffe98a" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 330 q24-14 48 0 q24 14 48 0 q24-14 48 0 q24 14 48 0" fill="none" stroke="#19e3ff" stroke-width="5" stroke-linecap="round"/>`;
}

function revenantInner(tier) {
  return `${aura('#2dff8f', tier)}${sparks('#c9ffe2', 12)}
  <path d="M130 24 q70 22 64 112 q-3 74 24 118 l-38-18-14 42-20-38-18 44-18-42-22 36-10-48-36 16 q26-52 24-118 q-4-84 64-104Z" fill="#0a7a4d"/>
  <path d="M130 24 q70 22 64 112 q-3 74 24 118 l-38-18-14 42-20-38 q-16-112-16-216Z" fill="#06382a" opacity=".8"/>
  <path d="M130 40 q48 14 45 68 q-3 46-45 58 q-42-12-45-58 q-3-54 45-68Z" fill="#04241a"/>
  <circle cx="108" cy="100" r="11" fill="#c9ffe2"/><circle cx="152" cy="100" r="11" fill="#c9ffe2"/>
  <circle cx="108" cy="100" r="5" fill="#04241a"/><circle cx="152" cy="100" r="5" fill="#04241a"/>
  <path d="M104 140 q26-14 52 0" stroke="#2dff8f" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M76 66 q-36-22-60-4 q24 28 56 28 M184 66 q36-22 60-4 q-24 28-56 28" fill="#2dff8f"/>
  <path d="M74 172 q-50 6-72 44 l20 14 q20-30 58-38Z" fill="#0a7a4d"/>
  <path d="M6 218 l-8 34 M26 230 l2 34 M48 236 l12 28" stroke="#c9ffe2" stroke-width="8" stroke-linecap="round"/>
  <path d="M186 172 q44 12 56 54 l-22 12 q-12-34-46-46Z" fill="#0a7a4d"/>
  <path d="M240 228 l10 32 M220 238 l0 34" stroke="#c9ffe2" stroke-width="8" stroke-linecap="round"/>
  <circle cx="130" cy="208" r="24" fill="#04241a" stroke="#2dff8f" stroke-width="5"/>
  <path d="M112 208 q18-15 36 0 q-18 15-36 0Z" fill="none" stroke="#c9ffe2" stroke-width="5"/>
  <circle cx="130" cy="208" r="6" fill="#c9ffe2"/>
  <path d="M40 278 q50-22 94-6 M146 296 q56 10 92-20 M30 146 q42-24 82-14" fill="none" stroke="#2dff8f" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <path d="M92 256 q38 16 76 0" fill="none" stroke="#ffd95c" stroke-width="6"/>
  <path d="M100 184 q-8 54 5 102 M160 184 q8 54-5 102" fill="none" stroke="#2dff8f" stroke-width="5" opacity=".7"/>`;
}

function leviathanInner(tier) {
  return `${aura('#ff6a1f', tier)}${sparks('#ffb01f', 14)}
  <path d="M196 236 q48 22 44 84 l-40-16 q-2-40-22-58Z" fill="#8a2404"/>
  <path d="M64 300 q-8-104 30-168 q34-58 92-58 q62 0 62 62 q0 54-44 84 q-62 42-140 80Z" fill="#a83a0c"/>
  <path d="M64 300 q-8-104 30-168 q34-58 92-58 q30 0 46 18 q-84 8-128 84 q-28 48-40 124Z" fill="#c9501a"/>
  <path d="M84 268 q40-66 96-92 M96 300 q44-52 96-70" fill="none" stroke="#ffb01f" stroke-width="6" opacity=".85"/>
  <path d="M120 210 l18 26 M158 186 l16 24 M96 244 l20 20" stroke="#ffe98a" stroke-width="6" stroke-linecap="round"/>
  <path d="M150 96 q58-30 96-6 q-18 40-62 48 q-30 5-44-14Z" fill="#8a2404"/>
  <path d="M158 132 q44 18 82 2 l-14 30 q-36 10-64-8Z" fill="#3a1402"/>
  <path d="M168 140 l10 22 10-19 10 21 10-18 9 15" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
  <circle cx="196" cy="104" r="11" fill="#ffe98a"/><circle cx="196" cy="104" r="5" fill="#2b0d02"/>
  <path d="M150 78 q-8-44-40-62 q34-6 58 22 M196 66 q6-40 34-58 q2 34-20 58" fill="#5a2a18"/>
  <path d="M92 160 q-48-16-72 18 q36 22 72 8 M108 216 q-52 2-72 40 q40 10 72-16" fill="#ff6a1f" opacity=".9"/>
  <path d="M64 300 q30 26 78 22 l-16 18 q-52 2-76-26Z" fill="#8a2404"/>
  <circle cx="130" cy="240" r="17" fill="#2b0d02" stroke="#ffb01f" stroke-width="4"/>
  <path d="M130 226 q12 14 0 28 q-12-14 0-28Z" fill="#ffb01f"/>
  <path d="M26 330 q26-14 52 0 q26 14 52 0 q26-14 52 0 q26 14 52 0" fill="none" stroke="#ff8a5c" stroke-width="5" stroke-linecap="round"/>`;
}

function bellInner(tier) {
  return `${aura('#c05cff', tier)}${sparks('#e2b8ff', 10)}
  <path d="M52 150 q-44 18-48 70 l26 8 q6-40 36-56Z M208 150 q44 18 48 70 l-26 8 q-6-40-36-56Z" fill="#6e4d12"/>
  <path d="M8 222 l-6 32 M28 230 l2 32 M250 222 l6 32 M232 230 l-2 32" stroke="#c9d9e8" stroke-width="8" stroke-linecap="round"/>
  <path d="M130 30 a16 16 0 1 1 0 .1" fill="none" stroke="#f5c542" stroke-width="9"/>
  <path d="M130 52 q74 14 82 96 l12 92 H36 l12-92 q8-82 82-96Z" fill="#8a6414"/>
  <path d="M130 52 q74 14 82 96 l12 92 h-94Z" fill="#6e4d12"/>
  <path d="M66 92 q-12 62-8 128" fill="none" stroke="#ffe98a" stroke-width="7" opacity=".55" stroke-linecap="round"/>
  <rect x="28" y="236" width="204" height="20" rx="8" fill="#f5c542"/>
  <path d="M52 240 q78 44 156 0 q-10 62-78 62 q-68 0-78-62Z" fill="#12041f"/>
  <circle cx="102" cy="272" r="10" fill="#c05cff"/><circle cx="158" cy="272" r="10" fill="#c05cff"/>
  <path d="M104 296 q26-14 52 0" stroke="#c05cff" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="130" cy="318" r="15" fill="#6e4d12" stroke="#f5c542" stroke-width="4"/>
  <path d="M84 120 q46-20 92 0 M76 168 q54-22 108 0" fill="none" stroke="#3a2a08" stroke-width="6" opacity=".7"/>
  <circle cx="92" cy="142" r="9" fill="#0f6a8a"/><circle cx="172" cy="196" r="11" fill="#0f6a8a"/><circle cx="84" cy="208" r="7" fill="#19e3ff"/>
  <path d="M130 96 l10 22-10 22-10-22Z" fill="#c05cff"/>
  <path d="M40 120 q-18 40-12 84 M220 120 q18 40 12 84" fill="none" stroke="#5c86a8" stroke-width="6" stroke-dasharray="8 8"/>`;
}

function krakenInner(tier) {
  return `${aura('#19e3ff', tier)}${sparks('#aef4ff', 10)}
  <path d="M44 238 q-40 30-26 78 q10 26 36 18 q22-8 14-34 M84 262 q-24 36-4 64 q16 20 36 6 q16-14 2-36 M176 262 q24 36 4 64 q-16 20-36 6 q-16-14-2-36 M216 238 q40 30 26 78 q-10 26-36 18 q-22-8-14-34" fill="none" stroke="#0f6a8a" stroke-width="24" stroke-linecap="round"/>
  <circle cx="34" cy="300" r="6" fill="#aef4ff"/><circle cx="76" cy="318" r="6" fill="#aef4ff"/><circle cx="184" cy="318" r="6" fill="#aef4ff"/><circle cx="226" cy="300" r="6" fill="#aef4ff"/>
  <path d="M130 26 q84 6 92 92 q6 76-36 118 q-56 30-112 0 q-42-42-36-118 q8-86 92-92Z" fill="#0f6a8a"/>
  <path d="M130 26 q84 6 92 92 q6 76-36 118 q-28 15-56 15Z" fill="#0a4a66"/>
  <path d="M66 84 q64-40 128 0" fill="none" stroke="#19e3ff" stroke-width="6" opacity=".8"/>
  <circle cx="94" cy="140" r="17" fill="#aef4ff"/><circle cx="166" cy="140" r="17" fill="#aef4ff"/>
  <circle cx="94" cy="140" r="8" fill="#04121f"/><circle cx="166" cy="140" r="8" fill="#04121f"/>
  <path d="M72 112 q22-14 44 0 M144 112 q22-14 44 0" stroke="#06283d" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M104 196 q26 20 52 0 l-10 30 q-16 10-32 0Z" fill="#06283d"/>
  <path d="M112 202 l8 16 8-13 8 15 8-13" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path d="M84 44 l12-30 16 24 18-34 18 34 16-24 12 30 q-46 16-92 0Z" fill="#f5c542"/>
  <circle cx="130" cy="34" r="8" fill="#ff5c8a"/><circle cx="98" cy="40" r="6" fill="#19e3ff"/><circle cx="162" cy="40" r="6" fill="#19e3ff"/>
  <circle cx="76" cy="196" r="8" fill="#19e3ff" opacity=".8"/><circle cx="188" cy="210" r="10" fill="#19e3ff" opacity=".7"/><circle cx="130" cy="88" r="7" fill="#aef4ff"/>
  <path d="M30 168 q-26 8-30 36 M230 168 q26 8 30 36" fill="none" stroke="#0f6a8a" stroke-width="18" stroke-linecap="round"/>`;
}

function phoenixInner(tier) {
  return `${aura('#ffb01f', tier)}${sparks('#ffe98a', 16)}
  <path d="M130 240 q-14 52-44 84 q30-6 44-34 q14 28 44 34 q-30-32-44-84Z" fill="#ff4d1f"/>
  <path d="M130 252 q-8 40-26 64 q16-8 26-28 q10 20 26 28 q-18-24-26-64Z" fill="#ffb01f"/>
  <path d="M104 150 Q40 130 8 52 q52 4 88 44 M156 150 Q220 130 252 52 q-52 4-88 44" fill="#c93a0c"/>
  <path d="M108 168 Q52 158 22 96 q46 8 80 46 M152 168 Q208 158 238 96 q-46 8-80 46" fill="#ff6a1f"/>
  <path d="M112 186 Q66 184 40 140 q38 10 68 38 M148 186 Q194 184 220 140 q-38 10-68 38" fill="#ffb01f"/>
  <path d="M130 108 q40 10 42 66 q2 62-42 84 q-44-22-42-84 q2-56 42-66Z" fill="#e0520f"/>
  <path d="M130 140 q26 8 27 44 q1 40-27 56 q-28-16-27-56 q1-36 27-44Z" fill="#ffb01f"/>
  <circle cx="130" cy="196" r="15" fill="#fff3b0"/>
  <path d="M130 62 q34 6 34 40 q0 30-34 36 q-34-6-34-36 q0-34 34-40Z" fill="#ff6a1f"/>
  <path d="M130 66 q-6-40-34-56 q30-4 44 24 q6-30 30-42 q2 32-18 52 q18-12 36-8 q-14 24-40 30Z" fill="#ffb01f"/>
  <circle cx="116" cy="100" r="7" fill="#2b0d02"/><circle cx="144" cy="100" r="7" fill="#2b0d02"/>
  <path d="M130 108 l26 12-26 14-10-13Z" fill="#f5c542"/>
  <path d="M104 258 l-14 30 M156 258 l14 30" stroke="#f5c542" stroke-width="8" stroke-linecap="round"/>
  <path d="M84 292 l-16 10 M92 288 l-8 16 M176 292 l16 10 M168 288 l8 16" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/>`;
}

function wardenInner(tier) {
  return `${aura('#c05cff', tier)}${sparks('#e2b8ff', 14)}
  <path d="M130 60 q84 16 90 108 l14 148 q-104 24-208 0 l14-148 q6-92 90-108Z" fill="#24082e"/>
  <path d="M130 60 q84 16 90 108 l14 148 q-52 12-104 12Z" fill="#17041f"/>
  <path d="M38 300 q92 24 184 0" fill="none" stroke="#c05cff" stroke-width="7"/>
  <path d="M80 140 h100 l12 108 q-62 22-124 0Z" fill="#3a1250"/>
  <path d="M80 140 h100 l5 44 H75Z" fill="#5c1a6e"/>
  <path d="M130 140 v116 M90 186 h80 M94 220 h72" stroke="#17041f" stroke-width="6" opacity=".8"/>
  <circle cx="130" cy="200" r="23" fill="#ff5c8a"/><circle cx="130" cy="200" r="11" fill="#ffe9f2"/>
  <ellipse cx="66" cy="148" rx="38" ry="28" fill="#5c1a6e" stroke="#f5c542" stroke-width="5"/>
  <ellipse cx="194" cy="148" rx="38" ry="28" fill="#5c1a6e" stroke="#f5c542" stroke-width="5"/>
  <path d="M40 132 l-16-26 M66 124 l-6-32 M220 132 l16-26 M194 124 l6-32" stroke="#f5c542" stroke-width="8" stroke-linecap="round"/>
  <path d="M44 170 q-34 34-26 84 l28 6 q0-48 24-70Z M216 170 q34 34 26 84 l-28 6 q0-48-24-70Z" fill="#3a1250"/>
  <path d="M20 256 l-8 30 M40 262 l0 30 M240 256 l8 30 M220 262 l0 30" stroke="#ffe9f2" stroke-width="8" stroke-linecap="round"/>
  <path d="M130 36 q52 8 52 62 q0 50-52 58 q-52-8-52-58 q0-54 52-62Z" fill="#2a0d3e"/>
  <path d="M78 84 q52-40 104 0 l-8-40 q-44-20-88 0Z" fill="#5c1a6e"/>
  <path d="M84 52 q-34-30-58-26 q14 30 44 40 M176 52 q34-30 58-26 q-14 30-44 40" fill="#f5c542"/>
  <path d="M130 8 l14 34 h-28Z" fill="#f5c542"/>
  <circle cx="108" cy="98" r="9" fill="#ff5c8a"/><circle cx="152" cy="98" r="9" fill="#ff5c8a"/>
  <path d="M96 132 l12 18 11-15 11 17 11-17 11 15 12-18" fill="none" stroke="#ffe9f2" stroke-width="7" stroke-linejoin="round"/>
  <path d="M196 326 L214 150 l14 4-8 172Z" fill="#c9d9e8" stroke="#5c86a8" stroke-width="3"/>
  <rect x="196" y="138" width="42" height="12" rx="5" fill="#f5c542" transform="rotate(6 217 144)"/>
  <circle cx="222" cy="130" r="10" fill="#c05cff"/>
  <rect x="88" y="254" width="84" height="19" rx="7" fill="#17041f"/>
  <rect x="119" y="253" width="22" height="21" rx="5" fill="#c05cff" stroke="#f5c542" stroke-width="3"/>
  <path d="M92 314 h38 l5 15 H87Z M140 314 h38 l5 15 h-48Z" fill="#17041f"/>`;
}

const FIGURES = {
  keeper: keeperInner, herald: heraldInner, corsair: corsairInner, eel: eelInner,
  revenant: revenantInner, leviathan: leviathanInner, bell: bellInner,
  kraken: krakenInner, phoenix: phoenixInner, warden: wardenInner,
};
export function figureInner(kind, tier = 1) {
  return (FIGURES[kind] || keeperInner)(tier);
}
export function figureSvg(kind, tier = 1) {
  return `<svg class="figure-svg" viewBox="0 0 260 340" aria-hidden="true">${figureInner(kind, tier)}</svg>`;
}

// Portrait = tight crop of the same detailed figure (head + shoulders).
const PORTRAIT_CROP = {
  keeper: '52 0 156 156', herald: '48 0 164 164', corsair: '52 0 156 156',
  eel: '44 0 190 190', revenant: '52 0 156 156', leviathan: '84 0 176 176',
  bell: '48 0 164 164', kraken: '44 0 172 172', phoenix: '52 0 156 156', warden: '48 0 164 164',
};
export function portraitSvg(kind, size = 96, tier = 1) {
  return `<svg viewBox="${PORTRAIT_CROP[kind] || PORTRAIT_CROP.keeper}" width="${size}" height="${size}" aria-hidden="true">
    <rect x="-60" y="-60" width="420" height="420" fill="#0a2540"/>${figureInner(kind, tier)}</svg>`;
}

// ---- scenes -------------------------------------------------------------
function skyDefs(p) {
  return `<defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#03101f"/><stop offset=".42" stop-color="#0a3050"/>
      <stop offset=".72" stop-color="#0d5a78"/><stop offset=".88" stop-color="#e8762c"/><stop offset="1" stop-color="#0d3d5c"/></linearGradient>
    <linearGradient id="${p}beamL" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#ffe98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></linearGradient>
    <linearGradient id="${p}beamR" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffe98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></linearGradient>
    <radialGradient id="${p}lamp" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff6c9"/><stop offset=".38" stop-color="#ffd95c"/><stop offset="1" stop-color="#ffd95c" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d5a7a"/><stop offset="1" stop-color="#03182b"/></linearGradient>
  </defs>`;
}
const starField = (n, w, h, seed = 29) => Array.from({ length: n }, (_, i) =>
  `<circle cx="${(i * 173 + seed) % w}" cy="${(i * 67 + 11) % h}" r="${0.9 + (i % 3) * 0.8}" fill="#d9f4ff" opacity="${0.3 + (i % 5) * 0.13}"/>`).join('');
const rainField = (n, w = 1280, h = 600) => Array.from({ length: n }, (_, i) => {
  const x = (i * 137 + 41) % w, y = (i * 89 + 23) % h, len = 16 + (i % 4) * 7;
  return `<line x1="${x}" y1="${y}" x2="${x - 8}" y2="${y + len}" stroke="#aef4ff" stroke-width="2" opacity="${0.14 + (i % 3) * 0.1}" stroke-linecap="round"/>`;
}).join('');
const foamLine = (y, amp, op, w = 1280) =>
  `<path d="M-20 ${y} ${Array.from({ length: Math.ceil(w / 100) + 1 }, (_, i) => `q50 ${i % 2 ? amp : -amp} 100 0`).join(' ')}" fill="none" stroke="#bdf1ff" stroke-width="4" stroke-linecap="round" opacity="${op}"/>`;
function ship(x, y, s, sail, lamp) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0 0 l14-52 4 52Z M24 0 l32-40-2 40Z" fill="${sail}"/>
    <path d="M-18 0 h92 l-15 20 H0Z" fill="#3a2410"/><rect x="16" y="-62" width="5" height="64" fill="#2b1c08"/>
    <circle cx="62" cy="-8" r="6" fill="${lamp}"/></g>`;
}
function lighthouse(cx, top, base, w) {
  const h = base - top, seg = h / 5;
  const stripes = Array.from({ length: 5 }, (_, i) => {
    const y = top + seg * i, ww = w * (0.72 + i * 0.07);
    return `<path d="M${cx - ww / 2} ${y} h${ww} l${w * 0.035} ${seg} h${-ww - w * 0.07}Z" fill="${i % 2 ? '#e8f6ff' : '#ff4d3d'}"/>`;
  }).join('');
  return `<g>
    <path d="M${cx - w * 0.62} ${base} L${cx - w * 0.36} ${top} h${w * 0.72} L${cx + w * 0.62} ${base}Z" fill="#123a5c"/>
    ${stripes}
    <path d="M${cx} ${top} V${base}" stroke="#0a2540" stroke-width="5" opacity=".3"/>
    <rect x="${cx - w * 0.42}" y="${top - 18}" width="${w * 0.84}" height="20" rx="6" fill="#2b1c08" stroke="#f5c542" stroke-width="3"/>
    <rect x="${cx - w * 0.3}" y="${top - 74}" width="${w * 0.6}" height="58" rx="8" fill="#2b1c08" stroke="#f5c542" stroke-width="4"/>
    <circle cx="${cx}" cy="${top - 45}" r="${w * 0.62}" fill="url(#tlamp)"/>
    <circle cx="${cx}" cy="${top - 45}" r="${w * 0.17}" fill="#fff3b0" stroke="#ffb01f" stroke-width="4"/>
    <path d="M${cx - w * 0.38} ${top - 74} L${cx} ${top - 124} L${cx + w * 0.38} ${top - 74}Z" fill="#8a2404" stroke="#f5c542" stroke-width="3"/>
    <rect x="${cx - 15}" y="${top + h * 0.52}" width="30" height="48" rx="14" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
    <rect x="${cx - 12}" y="${top + h * 0.78}" width="25" height="38" rx="11" fill="#ffd95c" opacity=".92"/>
    <path d="M${cx - w * 0.5} ${top + h * 0.3} h${w} M${cx - w * 0.56} ${top + h * 0.66} h${w * 1.12}" stroke="#0a2540" stroke-width="4" opacity=".35"/>
  </g>`;
}

// COVER scene (1280x720, full frame): giant lighthouse centre, kraken
// tentacles wrapping its rock, the Keeper huge at left foreground, the
// Abyssal Warden huge at right, storm sea + ships + rain. Title text and
// controls overlay this in ui.js — no empty half anywhere.
export function titleSceneSvg() {
  return `<svg class="cover-scene" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${skyDefs('t')}
    <rect width="1280" height="720" fill="url(#tsky)"/>
    ${starField(110, 1280, 340)}
    <circle cx="1120" cy="92" r="46" fill="#eaf7ff"/><circle cx="1102" cy="78" r="42" fill="#0a3050" opacity=".5"/>
    <g fill="#0d3d5c" opacity=".92">
      <ellipse cx="170" cy="78" rx="220" ry="42"/><ellipse cx="420" cy="52" rx="180" ry="36"/>
      <ellipse cx="900" cy="58" rx="210" ry="38"/><ellipse cx="1180" cy="150" rx="170" ry="34"/>
      <ellipse cx="90" cy="190" rx="150" ry="30"/>
    </g>
    <g fill="#123a5c" opacity=".85">
      <ellipse cx="280" cy="122" rx="170" ry="28"/><ellipse cx="1010" cy="112" rx="180" ry="28"/>
    </g>
    <path d="M250 120 L206 238 h38 L182 368 L316 208 h-44 L336 120Z" fill="#ffe98a" opacity=".85"/>
    <polygon points="640,196 0,300 0,520" fill="url(#tbeamL)" opacity=".55"/>
    <polygon points="640,196 1280,290 1280,510" fill="url(#tbeamR)" opacity=".55"/>
    <polygon points="640,196 120,430 300,560" fill="url(#tbeamL)" opacity=".35"/>
    <polygon points="640,196 1160,430 980,560" fill="url(#tbeamR)" opacity=".35"/>
    ${ship(120, 512, 1.15, '#dceeff', '#ffb01f')}
    ${ship(1030, 500, 1.3, '#ffe9d6', '#2dff8f')}
    ${ship(880, 540, 0.8, '#dceeff', '#ff5c8a')}
    <rect x="0" y="520" width="1280" height="200" fill="url(#tsea)" opacity=".94"/>
    ${foamLine(548, 16, .75)}${foamLine(596, 20, .6)}${foamLine(652, 24, .5)}
    <path d="M330 720 q30-120 150-138 l320 0 q120 18 150 138Z" fill="#06182b"/>
    <path d="M420 640 l60-44 52 44Z M760 632 l64-50 56 50Z" fill="#0d3050"/>
    ${lighthouse(640, 268, 640, 215)}
    <path d="M470 660 q-70-16-84-84 q-10-54 34-76 M810 660 q70-16 84-84 q10-54-34-76" fill="none" stroke="#0f6a8a" stroke-width="34" stroke-linecap="round"/>
    <path d="M520 690 q-44-60-16-118 M760 690 q44-60 16-118" fill="none" stroke="#0a4a66" stroke-width="28" stroke-linecap="round"/>
    <circle cx="404" cy="560" r="9" fill="#aef4ff"/><circle cx="876" cy="560" r="9" fill="#aef4ff"/>
    <circle cx="492" cy="612" r="8" fill="#aef4ff"/><circle cx="788" cy="612" r="8" fill="#aef4ff"/>
    <ellipse cx="640" cy="676" rx="330" ry="30" fill="#04121f" opacity=".85"/>
    <ellipse cx="640" cy="668" rx="330" ry="30" fill="none" stroke="#f5c542" stroke-width="3" opacity=".5"/>
    <g transform="translate(28,238) scale(1.32)">${figureInner('keeper', 2)}</g>
    <g transform="translate(918,238) scale(1.32)">${figureInner('warden', 3)}</g>
    ${rainField(70)}
  </svg>`;
}

// Battle arena background: storm lighthouse centre-frame behind the
// duelists, kraken tentacles at the edges, layered sea, ships, buoys,
// rain density follows the weather phase.
export function battleSceneSvg(weather = 1) {
  const rainCount = [18, 64, 128][weather] ?? 64;
  const waveH = [10, 16, 24][weather] ?? 16;
  const bolt = weather === 2
    ? `<path d="M238 92 L196 196 h34 L176 306 L292 168 h-40 L300 92Z" fill="#ffe98a" opacity=".9"/>
       <path d="M1064 74 L1030 162 h28 L1016 252 L1112 140 h-34 L1128 74Z" fill="#ffe98a" opacity=".75"/>` : '';
  return `<svg class="battle-bg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${skyDefs('t')}
    <rect width="1280" height="720" fill="url(#tsky)"/>
    ${starField(80, 1280, 300, 41)}
    <circle cx="486" cy="92" r="34" fill="#eaf7ff"/><circle cx="470" cy="80" r="30" fill="#0a3050" opacity=".5"/>
    <g fill="#0d3d5c" opacity=".92">
      <ellipse cx="150" cy="82" rx="200" ry="40"/><ellipse cx="1130" cy="76" rx="210" ry="42"/>
      <ellipse cx="640" cy="38" rx="240" ry="36"/>
    </g>
    <g fill="#123a5c" opacity=".85">
      <ellipse cx="220" cy="124" rx="160" ry="28"/><ellipse cx="1065" cy="122" rx="170" ry="30"/>
    </g>
    ${bolt}
    <polygon points="640,190 20,300 150,470" fill="url(#tbeamL)" opacity=".5"/>
    <polygon points="640,190 1260,300 1130,470" fill="url(#tbeamR)" opacity=".5"/>
    ${lighthouse(640, 262, 560, 150)}
    ${ship(70, 452, 0.95, '#dceeff', '#ffb01f')}
    ${ship(1060, 446, 1.0, '#dceeff', '#2dff8f')}
    <rect x="0" y="472" width="1280" height="248" fill="url(#tsea)" opacity=".92"/>
    ${foamLine(496, waveH, .75)}${foamLine(542, waveH + 4, .6)}${foamLine(598, waveH + 8, .5)}${foamLine(660, waveH + 10, .42)}
    <path d="M6 560 q-30-70 22-118 M1274 560 q30-70-22-118" fill="none" stroke="#0f6a8a" stroke-width="26" stroke-linecap="round"/>
    <circle cx="22" cy="486" r="7" fill="#aef4ff"/><circle cx="1258" cy="486" r="7" fill="#aef4ff"/>
    <ellipse cx="640" cy="540" rx="470" ry="48" fill="#071e33" opacity=".9"/>
    <ellipse cx="640" cy="532" rx="470" ry="48" fill="none" stroke="#f5c542" stroke-width="3" opacity=".55"/>
    <ellipse cx="640" cy="532" rx="404" ry="38" fill="none" stroke="#19e3ff" stroke-width="2" opacity=".4"/>
    <g>
      <path d="M398 524 l14-32 14 32Z" fill="#ff6a1f"/><circle cx="412" cy="482" r="9" fill="#ffb01f"/>
      <path d="M852 524 l14-32 14 32Z" fill="#047a3d"/><circle cx="866" cy="482" r="9" fill="#2dff8f"/>
    </g>
    ${rainField(rainCount)}
  </svg>`;
}

// Campaign sea-chart backdrop: three sea bands, dotted sailing route,
// islands, compass rose, kraken doodle — nodes are drawn by ui.js.
export function seaMapSvg() {
  return `<svg class="map-bg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${skyDefs('t')}
    <rect width="1280" height="720" fill="#07263e"/>
    <rect y="0" width="1280" height="240" fill="#0a4a66" opacity=".55"/>
    <rect y="240" width="1280" height="240" fill="#06382a" opacity=".45"/>
    <rect y="480" width="1280" height="240" fill="#2a0d3e" opacity=".55"/>
    ${foamLine(120, 12, .3)}${foamLine(360, 12, .3)}${foamLine(600, 12, .3)}
    ${starField(60, 1280, 700, 53)}
    <g opacity=".9">
      <path d="M90 640 q60-54 130-40 l44 40Z" fill="#06182b"/><path d="M1040 110 q66-58 140-42 l46 42Z" fill="#06182b"/>
      <path d="M150 612 l34-30 26 30Z M1100 84 l36-32 28 32Z" fill="#0d3050"/>
    </g>
    ${ship(150, 420, 0.9, '#dceeff', '#ffb01f')}
    ${ship(1020, 640, 1.0, '#ffe9d6', '#ff5c8a')}
    <g transform="translate(1130,560)" opacity=".85">
      <circle r="62" fill="none" stroke="#f5c542" stroke-width="3"/>
      <circle r="44" fill="none" stroke="#19e3ff" stroke-width="2" opacity=".6"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M0 0 L7 ${i % 2 ? -38 : -58} L0 -14 L-7 ${i % 2 ? -38 : -58}Z" fill="${i % 2 ? '#19e3ff' : '#f5c542'}" transform="rotate(${i * 45})"/>`).join('')}
      <text y="8" text-anchor="middle" font-size="22" font-weight="900" fill="#ffd95c">N</text>
    </g>
    <path d="M120 180 q-26-44-4-84 q16 32 36 40 q-22 8-32 44Z" fill="#0f6a8a"/>
    <circle cx="128" cy="122" r="6" fill="#19e3ff"/>
    ${rainField(36)}
  </svg>`;
}
