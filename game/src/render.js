// All artwork is original procedural SVG drawn by code: card motifs,
// portraits, the great lighthouse, compass rose and parchment table.
// No external images, fonts or URLs anywhere.
import { ELEMENTS } from './cards.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// One symbolic motif per card, drawn in the element colour on a deep field.
export function cardArtSvg(card, w = 120, h = 84) {
  const c = ELEMENTS[card.el].color;
  const gold = '#f5c542';
  const motifs = {
    'shield-wave': `<path d="M60 8 L92 20 V48 Q92 70 60 80 Q28 70 28 48 V20 Z" fill="none" stroke="${c}" stroke-width="5"/><path d="M38 44 q8-9 16 0 q8 9 16 0 q8-9 12 0" fill="none" stroke="${gold}" stroke-width="4" stroke-linecap="round"/><path d="M42 58 q7-8 14 0 q7 8 14 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'mist': `<path d="M22 30 q14-12 30-2 q16 10 34 0 M18 48 q16-12 34-2 q16 10 36 0 M26 64 q14-10 28-2 q14 8 30 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="88" cy="20" r="8" fill="${gold}"/>`,
    'mend': `<path d="M60 74 C30 52 26 30 40 20 C50 13 60 20 60 30 C60 20 70 13 80 20 C94 30 90 52 60 74Z" fill="${c}" opacity=".85"/><path d="M60 30 v22 M49 41 h22" stroke="#06202e" stroke-width="6" stroke-linecap="round"/>`,
    'lock': `<rect x="38" y="38" width="44" height="36" rx="6" fill="none" stroke="${c}" stroke-width="5"/><path d="M46 38 v-8 a14 14 0 0 1 28 0 v8" fill="none" stroke="${gold}" stroke-width="5"/><circle cx="60" cy="54" r="6" fill="${gold}"/><path d="M60 58 v8" stroke="${gold}" stroke-width="5" stroke-linecap="round"/>`,
    'kraken': `<ellipse cx="60" cy="30" rx="20" ry="17" fill="${c}"/><circle cx="52" cy="28" r="4" fill="#06202e"/><circle cx="68" cy="28" r="4" fill="#06202e"/><path d="M44 44 q-14 12-8 28 M56 47 q-6 14 2 27 M68 47 q6 14-2 27 M78 43 q14 12 8 28" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
    'lighthouse': `<path d="M52 78 L56 34 h8 L68 78Z" fill="#e8f6ff"/><path d="M54 58 h12 M55 44 h10" stroke="#ff4d3d" stroke-width="6"/><rect x="53" y="24" width="14" height="11" fill="${gold}"/><path d="M67 29 L98 16 L98 42Z M53 29 L22 16 L22 42Z" fill="${gold}" opacity=".45"/><path d="M30 78 q10-7 20 0 q10 7 20 0 q10-7 20 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'vortex': `<path d="M60 14 a30 30 0 1 1-24 40 a22 22 0 1 0 18-28 a14 14 0 1 1-11 17" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="44" r="5" fill="${gold}"/>`,
    'leviathan': `<path d="M14 58 q16-26 40-24 q26 2 40 18 l14-12 q2 16-8 24 q-26 14-52 8 q-22-4-34-14Z" fill="${c}"/><circle cx="86" cy="50" r="4" fill="#06202e"/><path d="M38 36 l8-14 8 13 M58 35 l8-13 7 12" fill="${gold}"/><path d="M20 76 q10-7 20 0 q10 7 20 0 q10-7 20 0 q10 7 20 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'spear': `<path d="M60 6 L70 30 L60 40 L50 30Z" fill="${gold}"/><path d="M60 40 V80" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M60 52 q-16 4-18 20 q14-2 18-12 q4 10 18 12 q-2-16-18-20Z" fill="${c}"/>`,
    'wake': `<path d="M18 66 q22-34 44-34 q20 0 36 22 q-18 6-30-6 q-20-20-50 18Z" fill="${c}"/><path d="M26 78 q12-8 24 0 q12 8 24 0 q12-8 22 0" fill="none" stroke="${gold}" stroke-width="4" stroke-linecap="round"/><circle cx="88" cy="22" r="7" fill="${gold}"/>`,
    'furnace': `<path d="M60 10 q20 22 14 40 q-4 14-14 14 q-10 0-14-14 q-6-18 14-40Z" fill="${c}"/><path d="M60 34 q10 12 6 22 q-2 7-6 7 q-4 0-6-7 q-4-10 6-22Z" fill="${gold}"/><path d="M34 78 h52" stroke="${gold}" stroke-width="5" stroke-linecap="round"/>`,
    'breaker': `<path d="M38 14 h44 v24 l-14 10 14 12 v16 H38 V60 l14-12-14-10Z" fill="none" stroke="${c}" stroke-width="5"/><path d="M60 14 l-8 20 14 12-12 14 8 16" fill="none" stroke="${gold}" stroke-width="5" stroke-linejoin="round"/>`,
    'cinder': `<circle cx="60" cy="46" r="17" fill="${c}"/><circle cx="60" cy="46" r="9" fill="${gold}"/><path d="M60 12 v12 M60 68 v12 M26 46 h12 M82 46 h12 M36 22 l8 8 M76 62 l8 8 M84 22 l-8 8 M44 62 l-8 8" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    'magma': `<path d="M28 78 L48 30 h24 L92 78Z" fill="#5a2a18"/><path d="M48 30 q6 14 12 0 q6 14 12 0 l4 14 q-16 8-32 0Z" fill="${c}"/><path d="M60 44 q-4 16 4 24" fill="none" stroke="${gold}" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="16" r="4" fill="${gold}"/><circle cx="76" cy="12" r="3" fill="${c}"/>`,
    'phoenix': `<path d="M60 78 q-4-24 0-40 q4 16 0 40Z" fill="${gold}"/><path d="M58 44 Q30 44 18 18 q26 2 40 18 M62 44 Q90 44 102 18 q-26 2-40 18" fill="${c}"/><circle cx="60" cy="30" r="7" fill="${c}"/><path d="M60 24 l14-8-6 12Z" fill="${gold}"/>`,
    'inferno': `<path d="M52 80 L56 40 h8 L68 80Z" fill="#ffe9d6"/><rect x="53" y="30" width="14" height="11" fill="${gold}"/><path d="M60 30 q-22-6-26-24 q14 4 20 12 q0-14 8-22 q6 10 4 20 q6-8 18-10 q-4 18-24 24Z" fill="${c}"/><path d="M30 80 q10-7 20 0 q10 7 20 0 q10-7 20 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'windstep': `<path d="M20 34 h52 a12 12 0 1 0-12-14 M14 52 h66 a12 12 0 1 1-12 14" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M84 66 l14 8-16 4Z" fill="${gold}"/>`,
    'crosswind': `<path d="M18 28 q30-14 62-4 M102 24 l-14-4 4 13Z M102 58 q-30 14-62 4 M18 62 l14 4-4-13Z" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="43" r="6" fill="${gold}"/>`,
    'signal': `<path d="M60 78 V38" stroke="${gold}" stroke-width="6" stroke-linecap="round"/><path d="M60 38 l34 10-34 12Z" fill="${c}"/><path d="M38 30 a26 26 0 0 1 0-18 M26 38 a40 40 0 0 1 0-34" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    'skyhook': `<path d="M60 8 v34 a18 18 0 1 1-18-18" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M60 8 l-10 14 h20Z" fill="${gold}"/><path d="M28 78 q10-7 20 0 q10 7 20 0 q10-7 20 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    'gust': `<path d="M24 70 Q60 60 88 22 L96 14 L90 30 Q66 72 30 80Z" fill="${c}"/><path d="M30 74 Q58 62 84 30" fill="none" stroke="${gold}" stroke-width="4" stroke-linecap="round"/>`,
    'veil': `<path d="M60 10 q26 12 30 34 q3 22-30 34 q-33-12-30-34 q4-22 30-34Z" fill="${c}" opacity=".35"/><path d="M60 10 q26 12 30 34 q3 22-30 34 q-33-12-30-34 q4-22 30-34Z" fill="none" stroke="${c}" stroke-width="4"/><path d="M42 44 q9-9 18 0 q9 9 18 0" fill="none" stroke="${gold}" stroke-width="4" stroke-linecap="round"/>`,
    'drain': `<circle cx="60" cy="42" r="24" fill="none" stroke="${c}" stroke-width="5"/><path d="M60 24 a18 18 0 1 1-14 26 a12 12 0 1 0 10-17" fill="none" stroke="${gold}" stroke-width="5" stroke-linecap="round"/><path d="M60 66 v12 M52 72 l8 8 8-8" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    'cyclone': `<path d="M26 22 h68 M34 38 h52 M44 54 h34 M54 70 h14" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M60 70 l0 12" stroke="${gold}" stroke-width="5" stroke-linecap="round"/>`,
  };
  return `<svg viewBox="0 0 120 84" width="${w}" height="${h}" aria-hidden="true"><rect width="120" height="84" fill="#07182b"/><circle cx="60" cy="42" r="34" fill="${c}" opacity=".14"/>${motifs[card.art] || motifs['vortex']}</svg>`;
}

// Element badge: distinct shape per element (triangle / diamond / circle).
export function elementBadgeSvg(el, size = 26) {
  const e = ELEMENTS[el];
  const shape = el === 'tide'
    ? `<path d="M13 2 L24 22 H2Z" fill="${e.color}"/>`
    : el === 'ember'
      ? `<path d="M13 1 L25 13 L13 25 L1 13Z" fill="${e.color}"/>`
      : `<circle cx="13" cy="13" r="11" fill="${e.color}"/>`;
  return `<svg viewBox="0 0 26 26" width="${size}" height="${size}" aria-hidden="true">${shape}<text x="13" y="17" text-anchor="middle" font-size="11" font-weight="900" fill="#04121f">${e.symbol}</text></svg>`;
}

// A premium collectible card: antique-gold frame, big cost gem, element
// shape badge, symbolic art, name and readable effect text.
export function cardHtml(card, opts = {}) {
  const e = ELEMENTS[card.el];
  const cls = ['card', `el-${card.el}`, opts.cls || '', opts.affordable === false ? 'unaffordable' : '', opts.selected ? 'selected' : ''].join(' ');
  const attrs = opts.attrs || '';
  return `<div class="${cls}" ${attrs} title="${esc(card.name)} — ${esc(card.text)}" style="--el:${e.color};--eldeep:${e.deep}">
    <div class="card-cost" aria-label="cost ${card.cost}">${card.cost}</div>
    <div class="card-badge">${elementBadgeSvg(card.el, 24)}</div>
    <div class="card-name">${esc(card.name)}</div>
    <div class="card-art">${cardArtSvg(card)}</div>
    <div class="card-el">${e.name} · ${e.role.split(' ')[0]}</div>
    <div class="card-text">${esc(card.text)}</div>
    ${opts.key ? `<div class="card-key">${opts.key}</div>` : ''}
  </div>`;
}

export function cardBackHtml(cls = '') {
  return `<div class="card-back ${cls}" aria-hidden="true">
    <svg viewBox="0 0 80 112" width="100%" height="100%">
      <rect width="80" height="112" fill="#0a2540"/>
      <circle cx="40" cy="52" r="26" fill="none" stroke="#f5c542" stroke-width="2"/>
      <path d="M40 26 L46 46 L66 52 L46 58 L40 78 L34 58 L14 52 L34 46Z" fill="#f5c542"/>
      <path d="M36 92 L38 74 h4 L44 92Z" fill="#e8f6ff"/><rect x="37" y="66" width="6" height="6" fill="#ffd95c"/>
      <path d="M10 100 q8-6 15 0 q8 6 15 0 q8-6 15 0 q8 6 15 0" fill="none" stroke="#19e3ff" stroke-width="2.5" stroke-linecap="round"/>
    </svg></div>`;
}

// The great lighthouse: hero subject of the title screen, beam sweeping a
// storm sea with a kraken silhouette and the three element sigils.
export function lighthouseSceneSvg() {
  return `<svg class="hero-scene" viewBox="0 0 640 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04101f"/><stop offset=".55" stop-color="#0a2a4a"/><stop offset="1" stop-color="#0d3d5c"/></linearGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe98a" stop-opacity=".95"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></linearGradient>
      <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c9"/><stop offset=".4" stop-color="#ffd95c"/><stop offset="1" stop-color="#ffd95c" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="640" height="720" fill="url(#sky)"/>
    ${Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 61) % 380}" r="${1 + (i % 3) * 0.7}" fill="#cfefff" opacity="${0.35 + (i % 5) * 0.12}"/>`).join('')}
    <circle cx="540" cy="96" r="42" fill="#eaf7ff"/><circle cx="524" cy="84" r="38" fill="#0a2a4a" opacity=".55"/>
    <polygon points="318,208 640,96 640,330" fill="url(#beam)" opacity=".8"/>
    <polygon points="322,208 0,110 0,310" fill="url(#beam)" opacity=".5"/>
    <ellipse cx="120" cy="120" rx="95" ry="24" fill="#0d3d5c" opacity=".85"/>
    <ellipse cx="520" cy="64" rx="110" ry="22" fill="#0d3d5c" opacity=".8"/>
    <ellipse cx="90" cy="430" rx="80" ry="18" fill="#0a2f4d" opacity=".7"/>
    <path d="M250 720 L282 250 h76 L390 720Z" fill="#123a5c"/>
    <path d="M282 250 h76 l8 90 h-92Z" fill="#e8f6ff"/><path d="M274 340 h92 l8 96 h-108Z" fill="#ff4d3d"/>
    <path d="M266 436 h108 l9 104 h-126Z" fill="#e8f6ff"/><path d="M257 540 h126 l10 110 h-146Z" fill="#ff4d3d"/>
    <rect x="292" y="196" width="56" height="54" rx="6" fill="#2b1c08" stroke="#f5c542" stroke-width="4"/>
    <circle cx="320" cy="223" r="52" fill="url(#lamp)"/><circle cx="320" cy="223" r="17" fill="#fff3b0"/>
    <path d="M282 196 L320 150 L358 196Z" fill="#8a2404" stroke="#f5c542" stroke-width="3"/>
    <rect x="306" y="470" width="28" height="44" rx="12" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
    <rect x="310" y="596" width="24" height="36" rx="10" fill="#ffd95c" opacity=".9"/>
    <path d="M120 720 q40-70 110-58 l30 58Z M380 720 l34-52 q76-16 116 52Z" fill="#06182b"/>
    <path d="M0 660 q60-26 120 0 q60 26 120 0 q60-26 120 0 q60 26 120 0 q60-26 120 0 q30 13 40 6 V720 H0Z" fill="#07304d"/>
    <path d="M0 686 q60-24 120 0 q60 24 120 0 q60-24 120 0 q60 24 120 0 q60-24 120 0 q30 12 40 6" fill="none" stroke="#19e3ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M96 668 q-26-40-6-78 q16 30 34 38 q-20 8-28 40Z M556 672 q28-44 4-84 q-14 34-34 42 q22 8 30 42Z" fill="#0d4a66"/>
    <circle cx="104" cy="612" r="5" fill="#19e3ff"/><circle cx="548" cy="616" r="5" fill="#ff6a1f"/>
  </svg>`;
}

// Detailed portraits: hooded Beacon Keeper with lantern vs sea creatures.
export function portraitSvg(kind, size = 96) {
  const art = {
    keeper: `<circle cx="48" cy="48" r="46" fill="#0a2a4a"/><path d="M48 10 q30 8 30 40 l6 38 H12 l6-38 q0-32 30-40Z" fill="#144a75"/><path d="M48 16 q22 6 22 32 q0 22-22 26 q-22-4-22-26 q0-26 22-32Z" fill="#f2c894"/><path d="M26 44 q22-20 44 0 l-4-22 q-18-10-36 0Z" fill="#0d3d5c"/><circle cx="39" cy="50" r="3.4" fill="#12212e"/><circle cx="57" cy="50" r="3.4" fill="#12212e"/><path d="M36 66 q12 10 24 0 q-2 14-12 16 q-10-2-12-16Z" fill="#e8e2d4"/><rect x="70" y="58" width="15" height="20" rx="3" fill="#2b1c08" stroke="#f5c542" stroke-width="2.4"/><circle cx="77.5" cy="68" r="5" fill="#ffd95c"/><path d="M70 58 q7-9 15 0" fill="none" stroke="#f5c542" stroke-width="2.4"/><path d="M20 88 q28-12 56 0" stroke="#f5c542" stroke-width="3" fill="none"/>`,
    herald: `<circle cx="48" cy="48" r="46" fill="#06283d"/><ellipse cx="48" cy="42" rx="24" ry="27" fill="#0f6a8a"/><circle cx="38" cy="40" r="5" fill="#aef4ff"/><circle cx="58" cy="40" r="5" fill="#aef4ff"/><circle cx="38" cy="40" r="2.2" fill="#04121f"/><circle cx="58" cy="40" r="2.2" fill="#04121f"/><path d="M36 60 q12 8 24 0" stroke="#aef4ff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 66 q-14 10-10 24 M42 70 q-6 12 0 22 M56 70 q6 12 0 22 M70 66 q14 10 10 24" stroke="#0f6a8a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M48 8 l6 12 h-12Z" fill="#f5c542"/>`,
    revenant: `<circle cx="48" cy="48" r="46" fill="#06382a"/><path d="M48 8 q28 14 24 44 q-3 26-24 36 q-21-10-24-36 q-4-30 24-44Z" fill="#0a7a4d" opacity=".9"/><circle cx="37" cy="42" r="5" fill="#c9ffe2"/><circle cx="59" cy="42" r="5" fill="#c9ffe2"/><path d="M34 62 q14-8 28 0" stroke="#c9ffe2" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M18 30 q-12 4-14 16 q12-2 18-10 M78 30 q12 4 14 16 q-12-2-18-10" fill="#2dff8f"/><path d="M30 84 q18-10 36 0" stroke="#2dff8f" stroke-width="3" fill="none"/>`,
    warden: `<circle cx="48" cy="48" r="46" fill="#2a0d2e"/><path d="M20 30 q28-22 56 0 l6 30 q-34 18-68 0Z" fill="#5c1a6e"/><circle cx="36" cy="44" r="6" fill="#ff5c8a"/><circle cx="60" cy="44" r="6" fill="#ff5c8a"/><circle cx="36" cy="44" r="2.6" fill="#1a051f"/><circle cx="60" cy="44" r="2.6" fill="#1a051f"/><path d="M30 66 l8 10 7-9 7 10 7-10 8 9" fill="none" stroke="#ffe9f2" stroke-width="4" stroke-linejoin="round"/><path d="M48 6 l8 16 h-16Z M24 14 l12 10-14 4Z M72 14 L60 24 l14 4Z" fill="#f5c542"/>`,
  };
  return `<svg viewBox="0 0 96 96" width="${size}" height="${size}" aria-hidden="true">${art[kind] || art.keeper}</svg>`;
}

// Compass rose + parchment chart that forms the nautical battle table.
export function compassSvg(size = 300) {
  const points = Array.from({ length: 8 }, (_, i) => {
    const long = i % 2 === 0;
    return `<path d="M150 150 L${150 + (long ? 14 : 9)} ${150 - (long ? 132 : 84)} L150 ${150 - 26} L${150 - (long ? 14 : 9)} ${150 - (long ? 132 : 84)}Z" fill="${long ? '#f5c542' : '#19e3ff'}" opacity="${long ? 0.95 : 0.75}" transform="rotate(${i * 45} 150 150)"/>`;
  }).join('');
  return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" aria-hidden="true">
    <circle cx="150" cy="150" r="142" fill="none" stroke="#f5c542" stroke-width="3" opacity=".8"/>
    <circle cx="150" cy="150" r="112" fill="none" stroke="#19e3ff" stroke-width="2" opacity=".5"/>
    ${points}<circle cx="150" cy="150" r="24" fill="#0a2540" stroke="#f5c542" stroke-width="3"/>
    <text x="150" y="160" text-anchor="middle" font-size="24" font-weight="900" fill="#ffd95c">N</text>
  </svg>`;
}
