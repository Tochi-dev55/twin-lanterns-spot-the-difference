// Tiny WebAudio chimes: no audio files, everything is synthesized.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function playFound(combo = 1) {
  const base = 660 + Math.min(combo, 8) * 40;
  tone(base, 0, 0.22, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.11);
}

export function playWrong() {
  tone(150, 0, 0.22, 'triangle', 0.1);
  tone(118, 0.05, 0.26, 'triangle', 0.09);
}

export function playHint() {
  tone(1180, 0, 0.16, 'sine', 0.07);
  tone(1560, 0.1, 0.22, 'sine', 0.06);
}

export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'sine', 0.12));
}

export function playClick() {
  tone(880, 0, 0.08, 'sine', 0.05);
}
