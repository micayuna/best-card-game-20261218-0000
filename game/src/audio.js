// Procedural WebAudio sound: every cue is synthesized, no audio files.
// The context is created lazily on the first user gesture; the game runs
// silently (and identically) when audio is unavailable or muted.
let ctx = null;
let muted = false;
let volume = 0.7;

export function setMuted(value) { muted = !!value; }
export function isMuted() { return muted; }
export function setVolume(value) { volume = Math.max(0, Math.min(1, value)); }
export function getVolume() { return volume; }

function audioContext() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch { return null; }
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.2, slideTo = null, delay = 0) {
  if (muted || volume <= 0) return;
  const ac = audioContext();
  if (!ac) return;
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
  amp.gain.setValueAtTime(gain * volume, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noiseBurst(dur, gain = 0.15, delay = 0) {
  if (muted || volume <= 0) return;
  const ac = audioContext();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const amp = ac.createGain();
  amp.gain.setValueAtTime(gain * volume, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(amp).connect(ac.destination);
  src.start(t0);
}

export const sfx = {
  draw()    { noiseBurst(0.12, 0.08); tone(660, 0.1, 'triangle', 0.08, 880); },
  play()    { tone(392, 0.14, 'triangle', 0.16, 587); noiseBurst(0.08, 0.06); },
  attack()  { tone(220, 0.22, 'sawtooth', 0.16, 70); noiseBurst(0.18, 0.14); },
  defense() { tone(330, 0.25, 'sine', 0.16, 495); tone(495, 0.3, 'sine', 0.1, null, 0.07); },
  heal()    { [523, 659, 784].forEach((f, i) => tone(f, 0.22, 'sine', 0.12, null, i * 0.08)); },
  combo()   { [440, 554, 659, 880].forEach((f, i) => tone(f, 0.3, 'triangle', 0.18, null, i * 0.07)); noiseBurst(0.3, 0.1, 0.05); },
  hurt()    { tone(160, 0.25, 'square', 0.12, 90); },
  denied()  { tone(140, 0.16, 'square', 0.1, 110); },
  enemyTurn() { tone(196, 0.3, 'triangle', 0.14, 147); },
  victory() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.45, 'triangle', 0.18, null, i * 0.13)); },
  defeat()  { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.5, 'sine', 0.16, null, i * 0.18)); },
  click()   { tone(740, 0.06, 'triangle', 0.08); },
};
