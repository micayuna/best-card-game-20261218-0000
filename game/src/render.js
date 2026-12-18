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
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04101f"/><stop offset=".5" stop-color="#0b5a78"/><stop offset=".78" stop-color="#e8762c"/><stop offset="1" stop-color="#0d3d5c"/></linearGradient>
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

// ---- v3: full battle arena scene -------------------------------------
// The duel happens on a rocky islet before the Last Beacon: striped
// lighthouse + twin amber beams centre-frame, storm clouds, rain whose
// density follows the weather phase, layered foaming sea, distant ships,
// glowing buoys and rocky islets. Drawn behind every HUD panel so the
// centre of the battle screen is a scene, never empty blue.
export function battleSceneSvg(weather = 1) {
  const rainCount = [16, 58, 118][weather] ?? 58;
  const rain = Array.from({ length: rainCount }, (_, i) => {
    const x = (i * 137 + 41) % 1280, y = (i * 89 + 23) % 560;
    const len = 16 + (i % 4) * 6;
    return `<line x1="${x}" y1="${y}" x2="${x - 7}" y2="${y + len}" stroke="#aef4ff" stroke-width="2" opacity="${0.16 + (i % 3) * 0.1}" stroke-linecap="round"/>`;
  }).join('');
  const stars = Array.from({ length: 80 }, (_, i) =>
    `<circle cx="${(i * 173 + 29) % 1280}" cy="${(i * 67 + 11) % 300}" r="${0.9 + (i % 3) * 0.7}" fill="#d9f4ff" opacity="${0.3 + (i % 5) * 0.13}"/>`).join('');
  const foam = (y, amp, op) => `<path d="M-20 ${y} ${Array.from({ length: 13 }, (_, i) => `q50 ${i % 2 ? amp : -amp} 100 0`).join(' ')}" fill="none" stroke="#bdf1ff" stroke-width="4" stroke-linecap="round" opacity="${op}"/>`;
  const waveH = [10, 16, 24][weather] ?? 16;
  const bolt = weather === 2
    ? `<path d="M238 92 L196 196 h34 L176 306 L292 168 h-40 L300 92Z" fill="#ffe98a" opacity=".9"/>
       <path d="M1064 74 L1030 162 h28 L1016 252 L1112 140 h-34 L1128 74Z" fill="#ffe98a" opacity=".75"/>` : '';
  return `<svg class="battle-bg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03101f"/><stop offset=".5" stop-color="#0a3050"/><stop offset="1" stop-color="#0d4a66"/></linearGradient>
      <linearGradient id="bbeamL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffe98a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></linearGradient>
      <linearGradient id="bbeamR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe98a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></linearGradient>
      <radialGradient id="blamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c9"/><stop offset=".38" stop-color="#ffd95c"/><stop offset="1" stop-color="#ffd95c" stop-opacity="0"/></radialGradient>
      <linearGradient id="bsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d5a7a"/><stop offset="1" stop-color="#04263e"/></linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#bsky)"/>
    ${stars}
    <circle cx="486" cy="96" r="34" fill="#eaf7ff"/><circle cx="470" cy="84" r="30" fill="#0a3050" opacity=".5"/>
    <g fill="#0d3d5c" opacity=".92">
      <ellipse cx="150" cy="86" rx="190" ry="40"/><ellipse cx="330" cy="62" rx="150" ry="34"/>
      <ellipse cx="1130" cy="80" rx="200" ry="42"/><ellipse cx="950" cy="56" rx="140" ry="32"/>
      <ellipse cx="640" cy="40" rx="230" ry="36"/>
    </g>
    <g fill="#123a5c" opacity=".85">
      <ellipse cx="210" cy="128" rx="150" ry="28"/><ellipse cx="1075" cy="126" rx="160" ry="30"/>
      <ellipse cx="640" cy="84" rx="190" ry="26"/>
    </g>
    ${bolt}
    <polygon points="640,196 30,292 150,452" fill="url(#bbeamL)" opacity=".5"/>
    <polygon points="640,196 1250,292 1130,452" fill="url(#bbeamR)" opacity=".5"/>
    <polygon points="640,196 190,330 280,440" fill="url(#bbeamL)" opacity=".4"/>
    <polygon points="640,196 1090,330 1000,440" fill="url(#bbeamR)" opacity=".4"/>
    <g>
      <path d="M588 548 L606 252 h68 L692 548Z" fill="#e8f6ff"/>
      <path d="M606 252 h68 l5 62 h-78Z" fill="#ff4d3d"/>
      <path d="M601 314 h78 l5 66 h-88Z" fill="#e8f6ff"/>
      <path d="M596 380 h88 l5 68 h-98Z" fill="#ff4d3d"/>
      <path d="M591 448 h98 l4 58 h-106Z" fill="#e8f6ff"/>
      <path d="M588 506 h104 l3 42 h-110Z" fill="#ff4d3d"/>
      <path d="M640 252 L640 548" stroke="#0a2540" stroke-width="4" opacity=".35"/>
      <rect x="596" y="232" width="88" height="20" rx="5" fill="#2b1c08" stroke="#f5c542" stroke-width="3"/>
      <rect x="610" y="182" width="60" height="52" rx="7" fill="#2b1c08" stroke="#f5c542" stroke-width="4"/>
      <circle cx="640" cy="208" r="66" fill="url(#blamp)"/>
      <circle cx="640" cy="208" r="19" fill="#fff3b0" stroke="#ffb01f" stroke-width="4"/>
      <path d="M604 182 L640 138 L676 182Z" fill="#8a2404" stroke="#f5c542" stroke-width="3"/>
      <rect x="626" y="402" width="28" height="46" rx="13" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
      <rect x="629" y="482" width="23" height="36" rx="10" fill="#ffd95c" opacity=".92"/>
    </g>
    <g opacity=".95">
      <path d="M96 452 l16-58 4 58Z M120 452 l34-44-2 44Z" fill="#dceeff"/>
      <path d="M78 452 h96 l-16 22 H96Z" fill="#3a2410"/><rect x="112" y="382" width="5" height="72" fill="#2b1c08"/>
      <circle cx="158" cy="442" r="6" fill="#ffb01f"/>
      <path d="M1118 446 l-14-52-4 52Z M1096 446 l-32-40 2 40Z" fill="#dceeff"/>
      <path d="M1046 446 h92 l-15 21 h-62Z" fill="#3a2410"/><rect x="1100" y="382" width="5" height="66" fill="#2b1c08"/>
      <circle cx="1058" cy="436" r="6" fill="#2dff8f"/>
    </g>
    <rect x="0" y="472" width="1280" height="248" fill="url(#bsea)" opacity=".92"/>
    ${foam(492, waveH, .75)}${foam(536, waveH + 4, .6)}${foam(592, waveH + 8, .5)}${foam(656, waveH + 10, .42)}
    <path d="M0 700 q80-26 160 0 q80 26 160 0 q80-26 160 0 q80 26 160 0 q80-26 160 0 q80 26 160 0 q80-26 160 0 q80 26 160 0 V720 H0Z" fill="#03182b" opacity=".8"/>
    <g>
      <path d="M30 548 q60-64 150-52 l64 52Z" fill="#06182b"/><path d="M1040 548 q66-70 160-54 l70 54Z" fill="#06182b"/>
      <path d="M86 520 l34-30 26 30Z M1112 516 l36-34 28 34Z" fill="#0d3050"/>
    </g>
    <ellipse cx="640" cy="528" rx="452" ry="46" fill="#071e33" opacity=".88"/>
    <ellipse cx="640" cy="520" rx="452" ry="46" fill="none" stroke="#f5c542" stroke-width="3" opacity=".55"/>
    <ellipse cx="640" cy="520" rx="392" ry="36" fill="none" stroke="#19e3ff" stroke-width="2" opacity=".4"/>
    <g>
      <path d="M408 512 l14-30 14 30Z" fill="#ff6a1f"/><circle cx="422" cy="472" r="9" fill="#ffb01f"/><circle cx="422" cy="472" r="20" fill="url(#blamp)" opacity=".8"/>
      <path d="M842 512 l14-30 14 30Z" fill="#047a3d"/><circle cx="856" cy="472" r="9" fill="#2dff8f"/><circle cx="856" cy="472" r="20" fill="url(#blamp)" opacity=".65"/>
    </g>
    ${rain}
  </svg>`;
}

// ---- v3: large arena figures -----------------------------------------
// Full-body duelists facing each other across the islet, each foe with
// its own silhouette. viewBox 220x280; rendered ~200px tall in battle.
export function figureSvg(kind) {
  const keeper = `
    <ellipse cx="104" cy="264" rx="72" ry="13" fill="#000" opacity=".45"/>
    <path d="M104 26 q54 10 58 74 l14 148 q-72 22-144 0 l14-148 q4-64 58-74Z" fill="#144a75"/>
    <path d="M104 26 q54 10 58 74 l14 148 q-36 11-72 11Z" fill="#0d3d5c"/>
    <path d="M46 248 q58 20 116 0" fill="none" stroke="#f5c542" stroke-width="6"/>
    <path d="M70 120 q-8 70 4 124 M138 120 q8 70-4 124" fill="none" stroke="#19e3ff" stroke-width="4" opacity=".65"/>
    <path d="M104 34 q40 8 40 50 q0 40-40 46 q-40-6-40-46 q0-42 40-50Z" fill="#f2c894"/>
    <path d="M62 82 q42-46 84 0 l-8-42 q-34-18-68 0Z" fill="#0a2f4d"/>
    <path d="M62 82 q42-30 84 0" fill="none" stroke="#f5c542" stroke-width="5"/>
    <circle cx="92" cy="88" r="5" fill="#12212e"/><circle cx="120" cy="88" r="5" fill="#12212e"/>
    <path d="M84 76 q8-5 16 0 M112 76 q8-5 16 0" stroke="#5a3a1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M76 112 q28 22 56 0 q-4 36-28 42 q-24-6-28-42Z" fill="#e8e2d4"/>
    <path d="M92 118 q12 8 24 0" stroke="#8a6a42" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M66 146 q38 18 76 0 l6 20 q-44 20-88 0Z" fill="#ff6a1f"/>
    <rect x="70" y="190" width="68" height="16" rx="6" fill="#3a2410"/>
    <rect x="96" y="189" width="18" height="18" rx="4" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
    <path d="M52 150 q-30 26-24 66 l20 6 q2-38 20-56Z" fill="#0d3d5c"/>
    <circle cx="36" cy="222" r="11" fill="#f2c894"/>
    <path d="M150 148 q34-16 44-52 l16 8 q-12 46-48 64Z" fill="#144a75"/>
    <circle cx="202" cy="100" r="11" fill="#f2c894"/>
    <path d="M196 252 L206 62" stroke="#6e4d12" stroke-width="8" stroke-linecap="round"/>
    <circle cx="208" cy="52" r="34" fill="#ffd95c" opacity=".28"/>
    <rect x="192" y="34" width="32" height="42" rx="7" fill="#2b1c08" stroke="#f5c542" stroke-width="4"/>
    <circle cx="208" cy="55" r="11" fill="#fff3b0"/>
    <path d="M192 34 q16-16 32 0" fill="none" stroke="#f5c542" stroke-width="4"/>
    <rect x="44" y="204" width="30" height="36" rx="7" fill="#8a5a1e" stroke="#f5c542" stroke-width="3"/>
    <circle cx="59" cy="222" r="6" fill="#ffd95c"/>
    <path d="M78 252 h30 l4 14 H74Z M116 252 h30 l4 14 h-38Z" fill="#2b1c08"/>`;
  const herald = `
    <ellipse cx="110" cy="264" rx="74" ry="13" fill="#000" opacity=".45"/>
    <path d="M110 96 q52 8 56 72 l10 80 q-66 20-132 0 l10-80 q4-64 56-72Z" fill="#0a3d5c"/>
    <path d="M110 96 q52 8 56 72 l10 80 q-33 10-66 10Z" fill="#06283d"/>
    <path d="M56 112 q-34 10-42 44 l18 8 q8-26 34-36Z M164 112 q30 14 34 48 l-20 6 q-4-28-26-40Z" fill="#0f6a8a"/>
    <path d="M18 158 l-10 22 M30 164 l-4 24 M196 162 l12 20 M184 168 l6 22" stroke="#19e3ff" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="110" cy="66" rx="52" ry="56" fill="#0f6a8a"/>
    <ellipse cx="110" cy="66" rx="52" ry="56" fill="none" stroke="#19e3ff" stroke-width="4" opacity=".7"/>
    <circle cx="88" cy="62" r="11" fill="#aef4ff"/><circle cx="132" cy="62" r="11" fill="#aef4ff"/>
    <circle cx="88" cy="62" r="5" fill="#04121f"/><circle cx="132" cy="62" r="5" fill="#04121f"/>
    <path d="M88 96 q22 14 44 0" stroke="#aef4ff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M110 4 l14 26 h-28Z" fill="#f5c542"/><circle cx="110" cy="38" r="9" fill="#ffd95c" stroke="#7a5510" stroke-width="3"/>
    <path d="M66 34 q-16-14-30-8 q8 16 24 20 M154 34 q16-14 30-8 q-8 16-24 20" fill="#19e3ff" opacity=".8"/>
    <circle cx="110" cy="150" r="17" fill="#0a2540" stroke="#f5c542" stroke-width="4"/>
    <path d="M110 138 v24 M98 150 h24" stroke="#ffd95c" stroke-width="5" stroke-linecap="round"/>
    <path d="M62 238 q-22 18-8 30 q16 8 26-10 M92 246 q-8 20 8 26 q16-4 12-26 M128 246 q-4 22 12 26 q16-6 8-28 M156 238 q20 16 8 30 q-16 8-26-12" fill="none" stroke="#0f6a8a" stroke-width="13" stroke-linecap="round"/>
    <circle cx="70" cy="258" r="4" fill="#aef4ff"/><circle cx="104" cy="264" r="4" fill="#aef4ff"/><circle cx="140" cy="264" r="4" fill="#aef4ff"/>`;
  const revenant = `
    <ellipse cx="110" cy="264" rx="72" ry="13" fill="#000" opacity=".45"/>
    <path d="M110 22 q56 18 52 92 q-2 60 18 96 l-30-14-12 34-16-30-14 34-14-32-18 28-8-38-28 12 q20-42 18-96 q-4-68 52-86Z" fill="#0a7a4d"/>
    <path d="M110 22 q56 18 52 92 q-2 60 18 96 l-30-14-12 34-16-30 q-12-90-12-178Z" fill="#06382a" opacity=".75"/>
    <path d="M110 34 q38 12 36 56 q-2 38-36 48 q-34-10-36-48 q-2-44 36-56Z" fill="#04241a"/>
    <circle cx="92" cy="86" r="9" fill="#c9ffe2"/><circle cx="128" cy="86" r="9" fill="#c9ffe2"/><circle cx="92" cy="86" r="4" fill="#04241a"/><circle cx="128" cy="86" r="4" fill="#04241a"/>
    <path d="M88 116 q22-12 44 0" stroke="#2dff8f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M66 56 q-28-18-48-4 q20 22 44 22 M154 56 q28-18 48-4 q-20 22-44 22" fill="#2dff8f"/>
    <path d="M62 140 q-40 4-58 36 l16 12 q16-24 46-30Z" fill="#0a7a4d"/>
    <path d="M8 178 l-6 26 M24 188 l2 26 M42 192 l10 22" stroke="#c9ffe2" stroke-width="6" stroke-linecap="round"/>
    <path d="M158 140 q36 10 46 44 l-18 10 q-10-28-38-38Z" fill="#0a7a4d"/>
    <circle cx="110" cy="168" r="19" fill="#04241a" stroke="#2dff8f" stroke-width="4"/>
    <path d="M96 168 q14-12 28 0 q-14 12-28 0Z" fill="none" stroke="#c9ffe2" stroke-width="4"/>
    <path d="M34 224 q40-18 76-4 M120 238 q44 8 74-16 M26 120 q34-20 66-12" fill="none" stroke="#2dff8f" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M76 206 q34 14 68 0" fill="none" stroke="#ffd95c" stroke-width="5"/><path d="M84 150 q-6 44 4 84 M136 150 q6 44-4 84" fill="none" stroke="#2dff8f" stroke-width="4" opacity=".7"/>`;
  const warden = `
    <ellipse cx="110" cy="264" rx="76" ry="13" fill="#000" opacity=".5"/>
    <path d="M110 92 q58 6 64 76 l12 82 q-76 20-152 0 l12-82 q6-70 64-76Z" fill="#3a1250"/>
    <path d="M110 92 q58 6 64 76 l12 82 q-38 10-76 10Z" fill="#24082e"/>
    <ellipse cx="52" cy="122" rx="30" ry="24" fill="#5c1a6e" stroke="#f5c542" stroke-width="4"/>
    <ellipse cx="168" cy="122" rx="30" ry="24" fill="#5c1a6e" stroke="#f5c542" stroke-width="4"/>
    <path d="M38 140 q-30 22-28 62 l22 6 q2-38 24-54Z M182 140 q30 22 28 62 l-22 6 q-2-38-24-54Z" fill="#5c1a6e"/>
    <path d="M12 204 l-8 26 M28 210 l0 26 M208 204 l8 26 M192 210 l0 26" stroke="#ffe9f2" stroke-width="7" stroke-linecap="round"/>
    <path d="M58 44 q52-34 104 0 l8 62 q-60 30-120 0Z" fill="#5c1a6e"/>
    <circle cx="86" cy="72" r="10" fill="#ff5c8a"/><circle cx="134" cy="72" r="10" fill="#ff5c8a"/>
    <circle cx="86" cy="72" r="4.5" fill="#1a051f"/><circle cx="134" cy="72" r="4.5" fill="#1a051f"/>
    <path d="M68 104 l12 16 11-14 11 16 11-16 11 14 12-16" fill="none" stroke="#ffe9f2" stroke-width="6" stroke-linejoin="round"/>
    <path d="M110 2 l16 34 h-32Z M52 16 l24 22-30 6Z M168 16 L144 38 l30 6Z" fill="#f5c542"/>
    <path d="M76 150 h68 l8 52 q-42 18-84 0Z" fill="#2a0d2e" stroke="#ff5c8a" stroke-width="4"/>
    <circle cx="110" cy="176" r="15" fill="#ff5c8a"/><circle cx="110" cy="176" r="7" fill="#ffe9f2"/>
    <path d="M60 240 q-20 18-6 30 q16 8 26-12 M160 240 q20 18 6 30 q-16 8-26-12 M96 250 q-6 18 10 24 q16-4 12-24" fill="none" stroke="#5c1a6e" stroke-width="13" stroke-linecap="round"/>`;
  const art = { keeper, herald, revenant, warden };
  return `<svg class="figure-svg" viewBox="0 0 220 280" aria-hidden="true">${art[kind] || keeper}</svg>`;
}
