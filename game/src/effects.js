// DOM effects layer: floating damage numbers, shield flashes, combo burst
// banners and screen shake. Pure presentation — game state never reads it.
export function spawnPopup(stage, text, kind, xPct, yPct) {
  if (!stage) return;
  const el = document.createElement('div');
  el.className = `popup popup-${kind}`;
  el.textContent = text;
  el.style.left = `${xPct}%`;
  el.style.top = `${yPct}%`;
  stage.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

export function damagePopup(stage, amount, onEnemy) {
  spawnPopup(stage, `-${amount}`, 'damage', onEnemy ? 30 : 30, onEnemy ? 12 : 66);
}

export function healPopup(stage, amount, onEnemy) {
  spawnPopup(stage, `+${amount} HP`, 'heal', 22, onEnemy ? 12 : 66);
}

export function shieldPopup(stage, amount, onEnemy) {
  spawnPopup(stage, `🛡 +${amount}`, 'shield', 38, onEnemy ? 12 : 66);
}

export function comboBurst(stage, combo, partnerCard, playedCard) {
  if (!stage) return;
  const el = document.createElement('div');
  el.className = 'combo-burst';
  el.style.setProperty('--combo', combo.color);
  el.innerHTML = `<div class="combo-cards"><span>${partnerCard}</span><b>+</b><span>${playedCard}</span></div>
    <div class="combo-name">${combo.name}!</div>
    <div class="combo-bonus">${combo.bonus}</div>`;
  stage.appendChild(el);
  setTimeout(() => el.classList.add('combo-out'), 1900);
  setTimeout(() => el.remove(), 2400);
}

export function shakeElement(el) {
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth; // restart the animation
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 450);
}

export function flashElement(el, cls = 'hit-flash') {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), 600);
}

// Ambient drifting particles (sea spray / embers / sparks) over the stage.
export function startParticles(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const colors = ['#19e3ff', '#ff6a1f', '#2dff8f', '#ffd95c'];
  const parts = Array.from({ length: 46 }, (_, i) => ({
    x: Math.random() * 1280, y: Math.random() * 720,
    r: 1 + Math.random() * 2.4, vy: -0.15 - Math.random() * 0.4,
    vx: (Math.random() - 0.5) * 0.3, color: colors[i % colors.length],
    a: 0.25 + Math.random() * 0.55,
  }));
  let raf = 0;
  const tick = () => {
    ctx.clearRect(0, 0, 1280, 720);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -6) { p.y = 726; p.x = Math.random() * 1280; }
      if (p.x < -6) p.x = 1286;
      if (p.x > 1286) p.x = -6;
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  };
  tick();
  return () => cancelAnimationFrame(raf);
}
