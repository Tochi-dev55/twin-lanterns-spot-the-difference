// Twin Lanterns — a spot-the-difference game in three scenes.
// Click a difference in either picture. Wrong clicks cost five seconds,
// hints ring one unfound difference, and each scene is against the clock.
import { LEVELS, PANEL } from './scenes.js';
import { paintScene } from './draw.js';
import { playClick, playFound, playHint, playWin, playWrong, toggleMute } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = 1280;
const H = 720;
const PANELS = [
  { x: 40, y: 104 },
  { x: 660, y: 104 },
];
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  screen: 'title', // title | play | clear | over | complete
  level: 0,
  found: new Set(),
  score: 0,
  combo: 0,
  mistakes: 0,
  hints: 3,
  timeLeft: LEVELS[0].seconds,
  message: '',
  messageUntil: 0,
  hintId: null,
  hintUntil: 0,
  marks: [], // {x, y, panel, kind, at}
  particles: [],
  cursor: { panel: 0, x: PANEL.w / 2, y: PANEL.h / 2, shown: false },
  muted: false,
  lastTick: performance.now(),
  startedAt: 0,
};

function level() {
  return LEVELS[state.level];
}
function remaining() {
  return level().diffs.length - state.found.size;
}
function say(text, ms = 2600) {
  state.message = text;
  state.messageUntil = performance.now() + ms;
}

function startLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.combo = 0;
  state.mistakes = 0;
  state.hints = 3;
  state.timeLeft = LEVELS[index].seconds;
  state.hintId = null;
  state.marks = [];
  state.particles = [];
  if (!keepScore) state.score = 0;
  state.screen = 'play';
  state.startedAt = performance.now();
  say(`${LEVELS[index].name} — find ${LEVELS[index].diffs.length} differences.`, 3200);
}

function burst(x, y, panel) {
  const origin = PANELS[panel];
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 40 + Math.random() * 130;
    state.particles.push({
      x: origin.x + x, y: origin.y + y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40,
      life: 0.75, max: 0.75,
      colour: ['#ffd98a', '#ff9d76', '#9be7c4', '#fdf6e3'][i % 4],
    });
  }
}

function markAt(panel, x, y) {
  if (state.screen !== 'play') return;
  const now = performance.now();
  const hit = level().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6,
  );
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    if (state.hintId === hit.id) state.hintId = null;
    state.marks.push({ x: hit.x, y: hit.y, panel, kind: 'found', at: now });
    burst(hit.x, hit.y, panel);
    playFound(state.combo);
    if (remaining() === 0) {
      const bonus = Math.round(state.timeLeft) * 5;
      state.score += bonus;
      state.screen = state.level === LEVELS.length - 1 ? 'complete' : 'clear';
      playWin();
      say(`Scene clear! Time bonus +${bonus}.`, 5000);
    } else {
      say(`Found: ${hit.label}. +${gained} — ${remaining()} to go.`);
    }
  } else {
    const already = level().diffs.some(
      (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6,
    );
    if (already) {
      say('That one is already ringed.');
      return;
    }
    state.mistakes += 1;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.score = Math.max(0, state.score - 25);
    state.marks.push({ x, y, panel, kind: 'wrong', at: now });
    playWrong();
    say('Not a difference — five seconds gone.');
    if (state.timeLeft <= 0) timeUp();
  }
}

function timeUp() {
  state.screen = 'over';
  say(`Time! ${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden.`, 6000);
}

function useHint() {
  if (state.screen !== 'play') return;
  if (state.hints <= 0) {
    say('No hints left in this scene.');
    return;
  }
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hints -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 50);
  playHint();
  say('A lantern flickers near one of them…');
}

// ---- input --------------------------------------------------------------
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}
canvas.addEventListener('pointerdown', (event) => {
  const p = canvasPoint(event);
  if (state.screen === 'title') {
    // level cards
    for (let i = 0; i < LEVELS.length; i++) {
      const cx = 70 + i * 300;
      if (p.x > cx && p.x < cx + 270 && p.y > 430 && p.y < 560) {
        playClick();
        startLevel(i, false);
        return;
      }
    }
    playClick();
    startLevel(0, false);
    return;
  }
  if (state.screen === 'clear') { playClick(); startLevel(state.level + 1); return; }
  if (state.screen === 'over') { playClick(); startLevel(state.level); return; }
  if (state.screen === 'complete') { playClick(); state.screen = 'title'; return; }
  for (let i = 0; i < PANELS.length; i++) {
    const o = PANELS[i];
    if (p.x >= o.x && p.x <= o.x + PANEL.w && p.y >= o.y && p.y <= o.y + PANEL.h) {
      state.cursor = { panel: i, x: p.x - o.x, y: p.y - o.y, shown: false };
      markAt(i, p.x - o.x, p.y - o.y);
      return;
    }
  }
});
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { state.muted = toggleMute(); say(state.muted ? 'Sound off.' : 'Sound on.'); return; }
  if (state.screen === 'title') {
    if (['1', '2', '3', '4'].includes(key)) startLevel(Number(key) - 1, false);
    else if (key === 'enter' || key === ' ') startLevel(0, false);
    return;
  }
  if (key === 'r') { startLevel(state.level, state.screen !== 'complete'); return; }
  if (state.screen === 'clear' && (key === 'enter' || key === 'n' || key === ' ')) { startLevel(state.level + 1); return; }
  if (state.screen === 'over' && (key === 'enter' || key === ' ')) { startLevel(state.level); return; }
  if (state.screen !== 'play') return;
  if (key === 'h') { useHint(); return; }
  const step = event.shiftKey ? 42 : 16;
  const cur = state.cursor;
  if (key === 'arrowleft') { cur.x = Math.max(0, cur.x - step); cur.shown = true; event.preventDefault(); }
  if (key === 'arrowright') { cur.x = Math.min(PANEL.w, cur.x + step); cur.shown = true; event.preventDefault(); }
  if (key === 'arrowup') { cur.y = Math.max(0, cur.y - step); cur.shown = true; event.preventDefault(); }
  if (key === 'arrowdown') { cur.y = Math.min(PANEL.h, cur.y + step); cur.shown = true; event.preventDefault(); }
  if (key === 'tab') { cur.panel = 1 - cur.panel; cur.shown = true; event.preventDefault(); }
  if (key === 'enter' || key === ' ') { markAt(cur.panel, cur.x, cur.y); event.preventDefault(); }
});

// ---- drawing ------------------------------------------------------------
function text(str, x, y, size, colour, align = 'center', weight = '') {
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(str, x, y);
}
function panelFrame(origin, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.beginPath();
  ctx.roundRect(origin.x - 6, origin.y - 6, PANEL.w + 12, PANEL.h + 12, 16);
  ctx.fillStyle = '#fdf6e3';
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, PANEL.w, PANEL.h, 11);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  paintScene(ctx, level(), label === 'right', performance.now());
  ctx.restore();
  text(label === 'left' ? 'the scene' : 'the twin', origin.x + PANEL.w / 2, origin.y + PANEL.h + 30, 17, '#a99bd0');
}
function drawMarkers(now) {
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    for (const origin of PANELS) {
      const pulse = 1 + Math.sin(now / 420) * 0.05;
      ctx.beginPath();
      ctx.arc(origin.x + d.x, origin.y + d.y, d.r * 0.82 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#37e08b';
      ctx.lineWidth = 4.5;
      ctx.shadowColor = 'rgba(55,224,139,.8)';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(origin.x + d.x, origin.y + d.y, d.r * 0.82 * pulse + 6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253,246,227,.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  if (state.hintId && now < state.hintUntil) {
    const d = level().diffs.find((x) => x.id === state.hintId);
    if (d) {
      for (const origin of PANELS) {
        const r = d.r + 26 + Math.sin(now / 160) * 9;
        ctx.beginPath();
        ctx.arc(origin.x + d.x, origin.y + d.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,217,138,.95)';
        ctx.lineWidth = 3.5;
        ctx.setLineDash([9, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }
  for (const m of state.marks) {
    if (m.kind !== 'wrong') continue;
    const age = (now - m.at) / 1000;
    if (age > 0.9) continue;
    const origin = PANELS[m.panel];
    const x = origin.x + m.x + Math.sin(age * 40) * 3 * (1 - age);
    const y = origin.y + m.y;
    ctx.strokeStyle = `rgba(230,70,60,${1 - age})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
  }
  if (state.cursor.shown && state.screen === 'play') {
    const origin = PANELS[state.cursor.panel];
    const x = origin.x + state.cursor.x;
    const y = origin.y + state.cursor.y;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 24, y); ctx.lineTo(x - 8, y);
    ctx.moveTo(x + 8, y); ctx.lineTo(x + 24, y);
    ctx.moveTo(x, y - 24); ctx.lineTo(x, y - 8);
    ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 24);
    ctx.stroke();
  }
}
function drawHud(now) {
  const lv = level();
  text('🏮 Twin Lanterns', 44, 40, 30, '#ffd98a', 'left', 'bold');
  text(`${state.level + 1} · ${lv.name}`, 44, 74, 19, '#cfc4ea', 'left');
  // found counter, big and central
  const total = lv.diffs.length;
  ctx.beginPath();
  ctx.roundRect(470, 14, 340, 62, 31);
  ctx.fillStyle = 'rgba(253,246,227,.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,138,.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(`${state.found.size} of ${total} found`, 640, 36, 27, '#fdf6e3', 'center', 'bold');
  text(remaining() === 0 ? 'all found!' : `${remaining()} still hiding`, 640, 62, 16, '#ffd98a');
  // pips
  for (let i = 0; i < total; i++) {
    ctx.beginPath();
    ctx.arc(640 - (total - 1) * 13 + i * 26, 92, 7, 0, Math.PI * 2);
    ctx.fillStyle = i < state.found.size ? '#37e08b' : 'rgba(253,246,227,.22)';
    ctx.fill();
  }
  // timer
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, '0');
  const urgent = state.timeLeft <= 20 && state.screen === 'play';
  text(`⏳ ${mm}:${ss}`, 1236, 36, 30, urgent ? '#ff7a6b' : '#fdf6e3', 'right', 'bold');
  const frac = Math.max(0, state.timeLeft / lv.seconds);
  ctx.beginPath();
  ctx.roundRect(986, 58, 250, 10, 5);
  ctx.fillStyle = 'rgba(253,246,227,.16)';
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(986, 58, 250 * frac, 10, 5);
  ctx.fillStyle = urgent ? '#e6463c' : '#37e08b';
  ctx.fill();
  text(`Score ${state.score}   ·   Hints ${'🏮'.repeat(state.hints)}${'·'.repeat(3 - state.hints)}`, 1236, 88, 18, '#cfc4ea', 'right');
  if (state.combo >= 2 && state.screen === 'play') {
    text(`🔥 ${state.combo} in a row`, 44, 88, 18, '#ff9d76', 'left', 'bold');
  }
  if (state.message && now < state.messageUntil) {
    ctx.beginPath();
    ctx.roundRect(340, 664, 600, 42, 21);
    ctx.fillStyle = 'rgba(20,16,33,.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,217,138,.5)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    text(state.message, 640, 686, 19, '#fdf6e3');
  }
}
function overlay(title, lines, prompt) {
  ctx.fillStyle = 'rgba(16,12,28,.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.beginPath();
  ctx.roundRect(340, 190, 600, 330, 24);
  ctx.fillStyle = '#241b3f';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,138,.65)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  text(title, 640, 258, 46, '#ffd98a', 'center', 'bold');
  lines.forEach((ln, i) => text(ln, 640, 322 + i * 36, 22, '#e9e2fb'));
  const pulse = 0.75 + Math.sin(performance.now() / 380) * 0.25;
  ctx.globalAlpha = pulse;
  text(prompt, 640, 470, 21, '#9be7c4', 'center', 'bold');
  ctx.globalAlpha = 1;
}
function drawTitle() {
  // backdrop: the harbor scene, dimmed
  ctx.save();
  ctx.globalAlpha = 0.5;
  for (const [i, origin] of PANELS.entries()) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(origin.x, origin.y, PANEL.w, PANEL.h, 11);
    ctx.clip();
    ctx.translate(origin.x, origin.y);
    paintScene(ctx, LEVELS[0], i === 1, performance.now());
    ctx.restore();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(16,12,28,.55)';
  ctx.fillRect(0, 0, W, H);
  text('🏮 Twin Lanterns 🏮', 640, 128, 64, '#ffd98a', 'center', 'bold');
  text('Two pictures, near enough twins. Spot every difference hiding between them.', 640, 182, 23, '#e9e2fb');
  text('Click in either picture · wrong clicks cost 5 seconds · H for a hint', 640, 218, 19, '#a99bd0');
  LEVELS.forEach((lv, i) => {
    const cx = 70 + i * 300;
    ctx.beginPath();
    ctx.roundRect(cx, 430, 270, 130, 18);
    ctx.fillStyle = 'rgba(36,27,63,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,217,138,.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
    text(`${i + 1}. ${lv.name}`, cx + 135, 468, 23, '#fdf6e3', 'center', 'bold');
    text(`${lv.diffs.length} differences · ${Math.floor(lv.seconds / 60)}:${String(lv.seconds % 60).padStart(2, '0')}`, cx + 135, 502, 18, '#ffd98a');
    text(lv.sub.split('—')[0].trim(), cx + 135, 532, 15, '#a99bd0');
  });
  text('Click a scene, or press 1–4', 640, 606, 20, '#9be7c4', 'center', 'bold');
}
function draw(now) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#241b3f');
  bg.addColorStop(1, '#141021');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  if (state.screen === 'title') {
    drawTitle();
    return;
  }
  panelFrame(PANELS[0], 'left');
  panelFrame(PANELS[1], 'right');
  drawMarkers(now);
  // particles
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = p.colour;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawHud(now);
  if (state.screen === 'clear') {
    overlay('Scene clear! 🎉', [
      `Every difference in ${level().name} found.`,
      `Score ${state.score} · ${state.mistakes} wrong click${state.mistakes === 1 ? '' : 's'}`,
      `Next: ${LEVELS[state.level + 1].name} — ${LEVELS[state.level + 1].diffs.length} differences.`,
    ], 'Click or press Enter for the next scene');
  } else if (state.screen === 'over') {
    overlay('The lanterns dim…', [
      `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${level().name}.`,
      `Score ${state.score}`,
    ], 'Click or press Enter to try this scene again');
  } else if (state.screen === 'complete') {
    overlay('All four scenes clear! 🏆', [
      'Harbor, market, night garden and winter village — every twin unmasked.',
      `Final score ${state.score}`,
    ], 'Click to return to the title');
  }
}

// ---- staged scenes for screenshots (?shot=…) ----------------------------
function stageShot(name) {
  if (name === 'play') {
    startLevel(0, false);
    state.score = 350;
    state.timeLeft = 107;
    for (const d of level().diffs.slice(0, 3)) state.found.add(d.id);
    state.hintId = level().diffs[4].id;
    state.hintUntil = performance.now() + 60000;
    say('Found: a missing gull. +125 — 4 to go.', 60000);
  } else if (name === 'market') {
    startLevel(1, false);
    state.score = 720;
    state.timeLeft = 138;
    for (const d of level().diffs.slice(0, 4)) state.found.add(d.id);
    say('Found: the tower clock. +150 — 4 to go.', 60000);
  } else if (name === 'garden') {
    startLevel(2, false);
    state.score = 1180;
    state.timeLeft = 164;
    for (const d of level().diffs.slice(0, 5)) state.found.add(d.id);
    say('Found: the owl’s eyes. +175 — 4 to go.', 60000);
  } else if (name === 'winter') {
    startLevel(3, false);
    state.score = 1640;
    state.timeLeft = 191;
    for (const d of level().diffs.slice(0, 6)) state.found.add(d.id);
    say('Found: the snowman’s scarf. +200 — 4 to go.', 60000);
  } else if (name === 'end') {
    startLevel(0, false);
    state.score = 1425;
    state.timeLeft = 64;
    for (const d of level().diffs) state.found.add(d.id);
    state.screen = 'clear';
    say('Scene clear! Time bonus +320.', 60000);
  }
}
if (shot) stageShot(shot);

// ---- main loop ----------------------------------------------------------
function frame(now) {
  const dt = Math.min(0.05, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.screen === 'play' && !shot) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      timeUp();
    }
  }
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
  draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
