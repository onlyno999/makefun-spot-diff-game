// Painting one panel of Twin Harbor. Every element kind is drawn with
// plain canvas shapes in a flat storybook style; the same painter
// draws both panels, so only the scene data can differ.
import { rightElements } from "./scenes.js";

export const PANEL_W = 560;
export const PANEL_H = 420;

function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

const PAINTERS = {
  sun(ctx, e) {
    ctx.strokeStyle = e.color; ctx.lineWidth = 4; ctx.lineCap = "round";
    for (let a = 0; a < 8; a++) {
      const t = (a / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(e.x + e.w / 2 + Math.cos(t) * e.w * 0.58, e.y + e.h / 2 + Math.sin(t) * e.h * 0.58);
      ctx.lineTo(e.x + e.w / 2 + Math.cos(t) * e.w * 0.78, e.y + e.h / 2 + Math.sin(t) * e.h * 0.78);
      ctx.stroke();
    }
    circle(ctx, e.x + e.w / 2, e.y + e.h / 2, e.w / 2, e.color);
  },
  cloud(ctx, e) {
    circle(ctx, e.x + e.w * 0.3, e.y + e.h * 0.62, e.h * 0.52, e.color);
    circle(ctx, e.x + e.w * 0.55, e.y + e.h * 0.42, e.h * 0.66, e.color);
    circle(ctx, e.x + e.w * 0.78, e.y + e.h * 0.62, e.h * 0.48, e.color);
    ctx.fillStyle = e.color;
    ctx.fillRect(e.x + e.w * 0.18, e.y + e.h * 0.55, e.w * 0.72, e.h * 0.42);
  },
  bird(ctx, e) {
    ctx.strokeStyle = e.color; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(e.x, e.y + e.h * 0.7);
    ctx.quadraticCurveTo(e.x + e.w * 0.28, e.y - e.h * 0.5, e.x + e.w / 2, e.y + e.h * 0.55);
    ctx.quadraticCurveTo(e.x + e.w * 0.72, e.y - e.h * 0.5, e.x + e.w, e.y + e.h * 0.7);
    ctx.stroke();
  },
  lighthouse(ctx, e) {
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.moveTo(e.x + 6, e.y + e.h); ctx.lineTo(e.x + 12, e.y + 26);
    ctx.lineTo(e.x + e.w - 12, e.y + 26); ctx.lineTo(e.x + e.w - 6, e.y + e.h);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(e.x + 9, e.y + e.h * 0.42, e.w - 18, 14);
    ctx.fillRect(e.x + 7, e.y + e.h * 0.72, e.w - 14, 14);
    ctx.fillStyle = "#2c3e50";
    ctx.fillRect(e.x + 8, e.y + 14, e.w - 16, 14);
    ctx.beginPath();
    ctx.moveTo(e.x + 4, e.y + 16); ctx.lineTo(e.x + e.w / 2, e.y - 6); ctx.lineTo(e.x + e.w - 4, e.y + 16);
    ctx.closePath(); ctx.fill();
    circle(ctx, e.x + e.w / 2, e.y + 21, 6, "#ffe98a");
  },
  house(ctx, e) {
    ctx.fillStyle = e.color;
    ctx.fillRect(e.x, e.y + e.h * 0.3, e.w, e.h * 0.7);
    ctx.fillStyle = e.roof || "#b54434";
    ctx.beginPath();
    ctx.moveTo(e.x - 6, e.y + e.h * 0.34); ctx.lineTo(e.x + e.w / 2, e.y);
    ctx.lineTo(e.x + e.w + 6, e.y + e.h * 0.34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#5d4037";
    ctx.fillRect(e.x + e.w * 0.42, e.y + e.h * 0.62, e.w * 0.18, e.h * 0.38);
    ctx.fillStyle = "#ffe9a8";
    ctx.fillRect(e.x + e.w * 0.12, e.y + e.h * 0.48, e.w * 0.18, e.h * 0.2);
    ctx.fillRect(e.x + e.w * 0.7, e.y + e.h * 0.48, e.w * 0.18, e.h * 0.2);
  },
  tree(ctx, e) {
    ctx.fillStyle = "#6e4a2f";
    ctx.fillRect(e.x + e.w * 0.44, e.y + e.h * 0.62, e.w * 0.13, e.h * 0.38);
    circle(ctx, e.x + e.w / 2, e.y + e.h * 0.3, e.w * 0.46, e.color);
    circle(ctx, e.x + e.w * 0.24, e.y + e.h * 0.48, e.w * 0.3, e.color);
    circle(ctx, e.x + e.w * 0.76, e.y + e.h * 0.48, e.w * 0.3, e.color);
  },
  boat(ctx, e) {
    ctx.strokeStyle = "#5d4037"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(e.x + e.w / 2, e.y - e.h * 1.5); ctx.lineTo(e.x + e.w / 2, e.y + 4); ctx.stroke();
    ctx.fillStyle = e.sail || "#ffffff";
    ctx.beginPath();
    ctx.moveTo(e.x + e.w / 2 + 3, e.y - e.h * 1.45);
    ctx.lineTo(e.x + e.w / 2 + 3, e.y - 2);
    ctx.lineTo(e.x + e.w * 0.88, e.y - 2);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + e.w, e.y);
    ctx.lineTo(e.x + e.w * 0.82, e.y + e.h); ctx.lineTo(e.x + e.w * 0.18, e.y + e.h);
    ctx.closePath(); ctx.fill();
  },
  wave(ctx, e) {
    ctx.strokeStyle = e.color; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(e.x, e.y + e.h / 2);
    ctx.quadraticCurveTo(e.x + e.w * 0.25, e.y - e.h, e.x + e.w / 2, e.y + e.h / 2);
    ctx.quadraticCurveTo(e.x + e.w * 0.75, e.y + e.h * 1.6, e.x + e.w, e.y + e.h / 2);
    ctx.stroke();
  },
  lamp(ctx, e) {
    ctx.fillStyle = "#34495e";
    ctx.fillRect(e.x + e.w / 2 - 2, e.y + 12, 4, e.h - 12);
    circle(ctx, e.x + e.w / 2, e.y + 8, 8, e.color === "#34495e" ? "#f7dc6f" : e.color);
    ctx.strokeStyle = "#34495e"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(e.x + e.w / 2, e.y + 8, 8, 0, Math.PI * 2); ctx.stroke();
  },
  crate(ctx, e) {
    ctx.fillStyle = e.color;
    ctx.fillRect(e.x, e.y, e.w, e.h);
    ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 2;
    ctx.strokeRect(e.x + 1, e.y + 1, e.w - 2, e.h - 2);
    ctx.beginPath();
    ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + e.w, e.y + e.h);
    ctx.moveTo(e.x + e.w, e.y); ctx.lineTo(e.x, e.y + e.h);
    ctx.stroke();
  },
  barrel(ctx, e) {
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.moveTo(e.x + 3, e.y); ctx.lineTo(e.x + e.w - 3, e.y);
    ctx.quadraticCurveTo(e.x + e.w + 3, e.y + e.h / 2, e.x + e.w - 3, e.y + e.h);
    ctx.lineTo(e.x + 3, e.y + e.h);
    ctx.quadraticCurveTo(e.x - 3, e.y + e.h / 2, e.x + 3, e.y);
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(e.x, e.y + e.h * 0.3); ctx.lineTo(e.x + e.w, e.y + e.h * 0.3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(e.x, e.y + e.h * 0.72); ctx.lineTo(e.x + e.w, e.y + e.h * 0.72); ctx.stroke();
  },
  stall(ctx, e) {
    ctx.fillStyle = "#8a6a45";
    ctx.fillRect(e.x + 4, e.y + 22, 6, e.h - 22);
    ctx.fillRect(e.x + e.w - 10, e.y + 22, 6, e.h - 22);
    ctx.fillStyle = e.color;
    ctx.fillRect(e.x, e.y + e.h * 0.55, e.w, e.h * 0.45);
    for (let s = 0; s < 6; s++) {
      ctx.fillStyle = s % 2 ? "#ffffff" : (e.awning || "#c0392b");
      const sw = e.w / 6;
      ctx.beginPath();
      ctx.moveTo(e.x + s * sw, e.y + 24); ctx.lineTo(e.x + s * sw + sw / 2, e.y);
      ctx.lineTo(e.x + (s + 1) * sw, e.y + 24); ctx.closePath(); ctx.fill();
    }
    circle(ctx, e.x + e.w * 0.25, e.y + e.h * 0.48, 7, "#e74c3c");
    circle(ctx, e.x + e.w * 0.5, e.y + e.h * 0.48, 7, "#f39c12");
    circle(ctx, e.x + e.w * 0.75, e.y + e.h * 0.48, 7, "#27ae60");
  },
  flag(ctx, e) {
    ctx.strokeStyle = "#5d4037"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(e.x, e.y + e.h + 26); ctx.lineTo(e.x, e.y); ctx.stroke();
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + e.w, e.y + e.h / 2); ctx.lineTo(e.x, e.y + e.h);
    ctx.closePath(); ctx.fill();
  },
  cat(ctx, e) {
    ctx.fillStyle = e.color;
    ctx.beginPath(); ctx.ellipse(e.x + e.w * 0.45, e.y + e.h * 0.65, e.w * 0.42, e.h * 0.36, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, e.x + e.w * 0.86, e.y + e.h * 0.42, e.h * 0.42, e.color);
    ctx.beginPath();
    ctx.moveTo(e.x + e.w * 0.72, e.y + e.h * 0.18); ctx.lineTo(e.x + e.w * 0.78, e.y - e.h * 0.22); ctx.lineTo(e.x + e.w * 0.88, e.y + e.h * 0.12);
    ctx.moveTo(e.x + e.w * 0.9, e.y + e.h * 0.1); ctx.lineTo(e.x + e.w * 1.0, e.y - e.h * 0.2); ctx.lineTo(e.x + e.w * 1.02, e.y + e.h * 0.24);
    ctx.fill();
    ctx.strokeStyle = e.color; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(e.x + e.w * 0.06, e.y + e.h * 0.6);
    ctx.quadraticCurveTo(e.x - e.w * 0.22, e.y + e.h * 0.2, e.x - e.w * 0.1, e.y - e.h * 0.3);
    ctx.stroke();
  },
  flower(ctx, e) {
    ctx.strokeStyle = "#2e7d4f"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(e.x + e.w / 2, e.y + e.h + 12); ctx.lineTo(e.x + e.w / 2, e.y + e.h / 2); ctx.stroke();
    for (let p = 0; p < 5; p++) {
      const t = (p / 5) * Math.PI * 2 - Math.PI / 2;
      circle(ctx, e.x + e.w / 2 + Math.cos(t) * e.w * 0.34, e.y + e.h / 2 + Math.sin(t) * e.h * 0.34, e.w * 0.3, e.color);
    }
    circle(ctx, e.x + e.w / 2, e.y + e.h / 2, e.w * 0.24, "#f7dc6f");
  },
  fence(ctx, e) {
    ctx.fillStyle = e.color;
    const n = Math.floor(e.w / 26);
    for (let i = 0; i < n; i++) {
      const x = e.x + i * 26;
      ctx.beginPath();
      ctx.moveTo(x, e.y + e.h); ctx.lineTo(x, e.y + 6); ctx.lineTo(x + 7, e.y); ctx.lineTo(x + 14, e.y + 6); ctx.lineTo(x + 14, e.y + e.h);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillRect(e.x, e.y + e.h * 0.35, e.w, 5);
    ctx.fillRect(e.x, e.y + e.h * 0.72, e.w, 5);
  },
  buoy(ctx, e) {
    circle(ctx, e.x + e.w / 2, e.y + e.h / 2, e.w / 2, e.color);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(e.x, e.y + e.h * 0.42, e.w, e.h * 0.2);
  },
};

export function paintPanel(ctx, level, side) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, level.sky[0]);
  grad.addColorStop(1, level.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  ctx.fillStyle = level.ground;
  ctx.fillRect(0, level.groundY, PANEL_W, PANEL_H - level.groundY);
  const elements = side === "right" ? rightElements(level) : level.elements;
  for (const e of elements) {
    if (e.removed) continue;
    (PAINTERS[e.kind] || PAINTERS.crate)(ctx, e);
  }
}
