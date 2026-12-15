// Twin Harbor: Spot the Difference — game state and input.
// Click either picture where it differs from its twin. Found
// differences ring on both panels; the counter says how many remain.
// Keys: H hint, arrows + Enter to mark with the keyboard, R restart.
import { LEVELS, diffSpot } from "./scenes.js";
import { paintPanel, PANEL_W, PANEL_H } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width, H = canvas.height;
const LEFT = { x: 24, y: 92 };
const RIGHT = { x: W - 24 - PANEL_W, y: 92 };

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const state = {
  level: 0, found: new Set(), mistakes: 0, score: 0, streak: 0,
  timeLeft: 0, screen: "title", message: "", hint: null,
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2 }, lastTick: 0, flash: null,
};

function startLevel(i) {
  state.level = i;
  state.found = new Set();
  state.timeLeft = LEVELS[i].time;
  state.screen = "play";
  state.hint = null;
  state.message = "Find " + LEVELS[i].diffs.length + " differences";
}

function remaining() { return LEVELS[state.level].diffs.length - state.found.size; }

function mark(px, py) {
  if (state.screen !== "play") return;
  const level = LEVELS[state.level];
  for (let i = 0; i < level.diffs.length; i++) {
    if (state.found.has(i)) continue;
    const s = diffSpot(level, level.diffs[i]);
    if (Math.hypot(px - s.x, py - s.y) <= s.r) {
      state.found.add(i);
      state.streak++;
      const streakBonus = state.streak >= 3 ? (state.streak - 2) * 25 : 0;
      state.score += 100 + Math.floor(state.timeLeft / 5) + streakBonus;
      state.message = "Found: " + level.diffs[i].label + " — " + remaining() + " to go" +
        (streakBonus ? " (streak +" + streakBonus + ")" : "");
      state.flash = { x: s.x, y: s.y, t: 0 };
      if (remaining() === 0) {
        state.score += Math.floor(state.timeLeft) * 5;
        state.screen = state.level + 1 < LEVELS.length ? "clear" : "win";
      }
      return;
    }
  }
  state.mistakes++;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.message = "Not there — minus 5 seconds";
  state.flash = { x: px, y: py, t: 0, miss: true };
}

function giveHint() {
  if (state.screen !== "play" || remaining() === 0) return;
  const level = LEVELS[state.level];
  const i = level.diffs.findIndex((_, j) => !state.found.has(j));
  state.hint = { ...diffSpot(level, level.diffs[i]), t: 0 };
  state.score = Math.max(0, state.score - 30);
  state.message = "Hint: look inside the pulsing ring (−30)";
}

canvas.addEventListener("pointerdown", (ev) => {
  const r = canvas.getBoundingClientRect();
  const x = (ev.clientX - r.left) * (W / r.width);
  const y = (ev.clientY - r.top) * (H / r.height);
  if (state.screen === "title") { startLevel(0); return; }
  if (state.screen === "clear") { startLevel(state.level + 1); return; }
  if (state.screen === "win" || state.screen === "over") { state.score = 0; state.mistakes = 0; startLevel(0); return; }
  for (const p of [LEFT, RIGHT]) {
    if (x >= p.x && x < p.x + PANEL_W && y >= p.y && y < p.y + PANEL_H) mark(x - p.x, y - p.y);
  }
});

addEventListener("keydown", (ev) => {
  const step = ev.shiftKey ? 4 : 16;
  if (ev.key === "h" || ev.key === "H") giveHint();
  else if (ev.key === "r" || ev.key === "R") { state.score = 0; state.mistakes = 0; startLevel(0); }
  else if (ev.key === "ArrowLeft") state.cursor.x = Math.max(0, state.cursor.x - step);
  else if (ev.key === "ArrowRight") state.cursor.x = Math.min(PANEL_W, state.cursor.x + step);
  else if (ev.key === "ArrowUp") state.cursor.y = Math.max(0, state.cursor.y - step);
  else if (ev.key === "ArrowDown") state.cursor.y = Math.min(PANEL_H, state.cursor.y + step);
  else if (ev.key === "Enter") {
    if (state.screen === "play") mark(state.cursor.x, state.cursor.y);
    else if (state.screen === "clear") startLevel(state.level + 1);
    else { state.score = 0; state.mistakes = 0; startLevel(0); }
  }
});

function ring(x, y, r, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}

function drawPanel(origin, side, now) {
  ctx.save();
  ctx.translate(origin.x, origin.y);
  ctx.beginPath(); ctx.rect(0, 0, PANEL_W, PANEL_H); ctx.clip();
  paintPanel(ctx, LEVELS[state.level], side);
  const level = LEVELS[state.level];
  for (const i of state.found) {
    const s = diffSpot(level, level.diffs[i]);
    ring(s.x, s.y, s.r * 0.72, "#ff4757", 4);
    ring(s.x, s.y, s.r * 0.72 + 5, "rgba(255,255,255,0.85)", 2);
  }
  if (state.hint) {
    const pulse = 1 + Math.sin(now / 160) * 0.14;
    ring(state.hint.x, state.hint.y, state.hint.r * pulse, "#ffd93d", 4);
  }
  if (state.flash) {
    const t = state.flash.t;
    ring(state.flash.x, state.flash.y, 14 + t * 60, state.flash.miss ? "rgba(120,120,120,0.9)" : "rgba(46,204,113,0.95)", 4);
  }
  if (side === "left" && state.screen === "play") {
    ctx.strokeStyle = "rgba(44,36,64,0.75)"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(state.cursor.x - 12, state.cursor.y); ctx.lineTo(state.cursor.x + 12, state.cursor.y);
    ctx.moveTo(state.cursor.x, state.cursor.y - 12); ctx.lineTo(state.cursor.x, state.cursor.y + 12);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = "#2c2440"; ctx.lineWidth = 3;
  ctx.strokeRect(origin.x, origin.y, PANEL_W, PANEL_H);
}

function text(str, x, y, size, color, align = "center", weight = "bold") {
  ctx.fillStyle = color;
  ctx.font = weight + " " + size + "px Georgia, serif";
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
}

function draw(now) {
  ctx.fillStyle = "#241d38";
  ctx.fillRect(0, 0, W, H);
  const level = LEVELS[state.level];
  text("Twin Harbor — Spot the Difference", W / 2, 40, 30, "#f7dc6f");
  text(level.name + "  ·  Level " + (state.level + 1) + " of " + LEVELS.length, W / 2, 68, 17, "#d9c8ec", "center", "normal");
  drawPanel(LEFT, "left", now);
  drawPanel(RIGHT, "right", now);
  const by = LEFT.y + PANEL_H + 38;
  text("Found " + state.found.size + " / " + level.diffs.length + "   ·   " + remaining() + " remaining",
    LEFT.x, by, 21, "#ffffff", "left");
  const mins = Math.floor(state.timeLeft / 60), secs = Math.floor(state.timeLeft % 60);
  text("Time " + mins + ":" + String(secs).padStart(2, "0"),
    W / 2, by, 21, state.timeLeft < 20 && state.screen === "play" ? "#ff6b6b" : "#ffffff");
  text("Score " + state.score + "   ·   Misses " + state.mistakes, W - 24, by, 21, "#ffffff", "right");
  text(state.message, W / 2, by + 34, 17, "#a8e6cf", "center", "italic");
  text("Click either picture where it differs · H hint · arrows + Enter mark · R restart",
    W / 2, by + 62, 14, "#9a8fb5", "center", "normal");

  if (state.screen !== "play") {
    ctx.fillStyle = "rgba(24,18,40,0.72)";
    ctx.fillRect(0, 0, W, H);
    if (state.screen === "title") {
      text("Twin Harbor", W / 2, 240, 64, "#f7dc6f");
      text("Spot the Difference", W / 2, 292, 34, "#ffffff");
      text("Two pictures, almost twins. Click every place they differ", W / 2, 348, 20, "#d9c8ec", "center", "normal");
      text("before the clock runs out. Three scenes: dawn, market, dusk.", W / 2, 378, 20, "#d9c8ec", "center", "normal");
      text("Click or press Enter to play", W / 2, 448, 24, "#a8e6cf");
    } else if (state.screen === "clear") {
      text("Scene complete!", W / 2, 300, 52, "#a8e6cf");
      text("Every difference found. Score " + state.score, W / 2, 352, 24, "#ffffff", "center", "normal");
      text("Click for the next scene", W / 2, 420, 24, "#f7dc6f");
    } else if (state.screen === "win") {
      text("Harbor master!", W / 2, 300, 56, "#f7dc6f");
      text("All three scenes solved. Final score " + state.score +
        " with " + state.mistakes + " misses.", W / 2, 354, 23, "#ffffff", "center", "normal");
      text("Click to play again", W / 2, 424, 24, "#a8e6cf");
    } else {
      text("The light faded…", W / 2, 300, 52, "#ff6b6b");
      text(remaining() + " differences stayed hidden. Score " + state.score, W / 2, 352, 24, "#ffffff", "center", "normal");
      text("Click to try again", W / 2, 420, 24, "#f7dc6f");
    }
  }
}

function frame(now) {
  if (!state.lastTick) state.lastTick = now;
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.screen === "play" && !shot) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.screen = "over"; }
  }
  if (state.flash) { state.flash.t += dt; if (state.flash.t > 0.55) state.flash = null; }
  draw(now);
  requestAnimationFrame(frame);
}

// Screenshot scenes (?shot=play|hint|win) pose the real game state so
// the cover shows markers found, several still hidden, and the counter.
if (shot === "play" || shot === "hint" || shot === "win") {
  startLevel(shot === "win" ? 2 : 0);
  const level = LEVELS[state.level];
  const preFound = shot === "win" ? level.diffs.length : 3;
  for (let i = 0; i < preFound; i++) state.found.add(i);
  state.score = shot === "win" ? 2840 : 430;
  state.mistakes = shot === "win" ? 2 : 1;
  state.timeLeft = shot === "win" ? 41 : 96;
  state.message = shot === "win"
    ? "Found: " + level.diffs[level.diffs.length - 1].label + " — 0 to go"
    : "Found: " + level.diffs[2].label + " — " + remaining() + " to go";
  if (shot === "hint") giveHint();
  if (shot === "win") state.screen = "win";
}
requestAnimationFrame(frame);
