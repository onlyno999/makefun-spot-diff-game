// Scene data for Twin Harbor: Spot the Difference.
// Each level is a list of painted elements on a 560x420 panel, plus a
// list of differences. A difference mutates one element on the right
// panel only: recolor it, remove it, move it, resize it, or add an
// element that exists only on the right (add: true).

const el = (kind, x, y, w, h, color, extra = {}) => ({ kind, x, y, w, h, color, ...extra });

export const LEVELS = [
  {
    name: "Harbor at Dawn",
    sky: ["#f7c873", "#fde8c8"],
    ground: "#2e6f8e",
    groundY: 300,
    time: 150,
    elements: [
      el("sun", 470, 62, 54, 54, "#ffdf6b"),
      el("cloud", 90, 58, 110, 30, "#fff4e0"),
      el("cloud", 300, 42, 84, 24, "#fff4e0"),
      el("cloud", 180, 96, 70, 20, "#ffe9c9"),
      el("bird", 150, 130, 26, 10, "#5b4a68"),
      el("bird", 205, 112, 22, 9, "#5b4a68"),
      el("bird", 390, 120, 24, 10, "#5b4a68"),
      el("lighthouse", 486, 150, 44, 160, "#e4572e"),
      el("house", 40, 218, 92, 82, "#f2e3c6", { roof: "#b54434" }),
      el("house", 150, 232, 76, 68, "#dfe9e4", { roof: "#3f6d8e" }),
      el("house", 244, 224, 84, 76, "#f6d8b8", { roof: "#7a4a8e" }),
      el("tree", 356, 226, 44, 74, "#3e7d4e"),
      el("tree", 414, 240, 36, 60, "#4c8a58"),
      el("boat", 96, 322, 96, 34, "#c0392b", { sail: "#fff8ea" }),
      el("boat", 268, 338, 78, 28, "#2471a3", { sail: "#fdebd0" }),
      el("boat", 412, 318, 64, 24, "#7d3c98", { sail: "#ffffff" }),
      el("wave", 30, 372, 60, 8, "#7fb8cc"),
      el("wave", 190, 386, 72, 8, "#7fb8cc"),
      el("wave", 340, 374, 58, 8, "#7fb8cc"),
      el("wave", 470, 390, 64, 8, "#7fb8cc"),
      el("lamp", 140, 252, 10, 48, "#34495e"),
      el("lamp", 336, 252, 10, 48, "#34495e"),
      el("crate", 64, 282, 26, 18, "#a9743f"),
      el("crate", 96, 286, 20, 14, "#8a5a2e"),
      el("buoy", 222, 356, 16, 16, "#e74c3c"),
    ],
    diffs: [
      { i: 0, dx: 0, dy: 26, label: "the sun sits lower" },
      { i: 4, remove: true, label: "a bird is missing" },
      { i: 7, color: "#2471a3", label: "the lighthouse changed colour" },
      { i: 9, roof: "#c0392b", label: "a roof changed colour" },
      { i: 13, sail: "#f9e79f", label: "a sail turned yellow" },
      { i: 15, remove: true, label: "the purple boat is gone" },
      { i: 20, color: "#f39c12", label: "a lamp glows amber" },
      { add: el("buoy", 452, 352, 16, 16, "#27ae60"), label: "an extra green buoy" },
    ],
  },
  {
    name: "Market Morning",
    sky: ["#a8d8ea", "#eaf7fd"],
    ground: "#c9a876",
    groundY: 318,
    time: 140,
    elements: [
      el("sun", 66, 56, 48, 48, "#ffd93d"),
      el("cloud", 210, 52, 96, 26, "#ffffff"),
      el("cloud", 420, 76, 80, 22, "#ffffff"),
      el("house", 24, 150, 110, 168, "#f7dcb9", { roof: "#a93226" }),
      el("house", 420, 142, 116, 176, "#d5e8d4", { roof: "#6c3483" }),
      el("house", 232, 168, 96, 150, "#fdebd0", { roof: "#1a5276" }),
      el("stall", 52, 252, 118, 66, "#e67e22", { awning: "#c0392b" }),
      el("stall", 218, 258, 124, 60, "#f1c40f", { awning: "#2471a3" }),
      el("stall", 392, 252, 118, 66, "#27ae60", { awning: "#7d3c98" }),
      el("crate", 70, 330, 30, 22, "#a9743f"),
      el("crate", 108, 334, 26, 18, "#8a5a2e"),
      el("crate", 252, 332, 30, 22, "#a9743f"),
      el("crate", 438, 330, 30, 22, "#a9743f"),
      el("barrel", 182, 324, 26, 34, "#7e5109"),
      el("barrel", 356, 324, 26, 34, "#7e5109"),
      el("tree", 160, 196, 40, 66, "#229954"),
      el("lamp", 200, 238, 10, 80, "#2c3e50"),
      el("lamp", 352, 238, 10, 80, "#2c3e50"),
      el("bird", 300, 104, 24, 10, "#566573"),
      el("bird", 348, 88, 20, 8, "#566573"),
      el("flag", 280, 128, 34, 22, "#e74c3c"),
      el("flag", 84, 118, 30, 20, "#2471a3"),
      el("cat", 316, 352, 34, 20, "#5d4037"),
      el("wave", 40, 386, 70, 7, "#b7956b"),
      el("wave", 300, 392, 80, 7, "#b7956b"),
    ],
    diffs: [
      { i: 1, dx: 34, dy: 0, label: "a cloud drifted right" },
      { i: 6, awning: "#2471a3", label: "the orange stall got a blue awning" },
      { i: 8, remove: true, label: "the green stall is gone" },
      { i: 13, color: "#922b21", label: "a barrel turned red" },
      { i: 15, scale: 1.35, label: "the tree grew" },
      { i: 19, remove: true, label: "a bird is missing" },
      { i: 20, color: "#27ae60", label: "the flag turned green" },
      { i: 22, dx: -46, dy: 0, label: "the cat moved left" },
      { add: el("crate", 476, 334, 26, 18, "#8a5a2e"), label: "an extra crate" },
    ],
  },
  {
    name: "Garden Dusk",
    sky: ["#7d6ba8", "#e8c8e0"],
    ground: "#3d6b4f",
    groundY: 312,
    time: 130,
    elements: [
      el("sun", 492, 70, 44, 44, "#ffb347"),
      el("cloud", 110, 62, 92, 24, "#d9c8ec"),
      el("cloud", 330, 46, 76, 20, "#d9c8ec"),
      el("bird", 220, 110, 24, 10, "#3b2d4f"),
      el("bird", 268, 92, 20, 8, "#3b2d4f"),
      el("house", 36, 190, 104, 122, "#efe0cc", { roof: "#6e2c3e" }),
      el("tree", 176, 176, 52, 136, "#2e6b45"),
      el("tree", 452, 186, 46, 126, "#35754d"),
      el("tree", 330, 206, 38, 106, "#2e6b45"),
      el("fence", 150, 286, 260, 26, "#8a6a45"),
      el("flower", 70, 348, 18, 18, "#e74c3c"),
      el("flower", 116, 366, 16, 16, "#f39c12"),
      el("flower", 196, 352, 18, 18, "#ec87bf"),
      el("flower", 262, 372, 16, 16, "#ffffff"),
      el("flower", 330, 350, 18, 18, "#e74c3c"),
      el("flower", 404, 368, 16, 16, "#f39c12"),
      el("flower", 470, 350, 18, 18, "#ec87bf"),
      el("lamp", 150, 250, 10, 62, "#2c2440"),
      el("lamp", 398, 250, 10, 62, "#2c2440"),
      el("cat", 238, 330, 34, 20, "#2c2440"),
      el("crate", 486, 330, 28, 20, "#7a5a35"),
      el("wave", 60, 398, 66, 7, "#4c8464"),
      el("wave", 380, 402, 72, 7, "#4c8464"),
      el("flag", 88, 156, 30, 20, "#c0392b"),
    ],
    diffs: [
      { i: 0, color: "#ff7f50", label: "the sun deepened to coral" },
      { i: 3, remove: true, label: "a bird is missing" },
      { i: 5, roof: "#2471a3", label: "the roof turned blue" },
      { i: 6, scale: 0.78, label: "the tall tree shrank" },
      { i: 10, color: "#ffffff", label: "a red flower turned white" },
      { i: 13, remove: true, label: "a white flower is gone" },
      { i: 16, color: "#e74c3c", label: "a pink flower turned red" },
      { i: 17, color: "#f7dc6f", label: "a lamp lit up" },
      { i: 19, dx: 52, dy: 0, label: "the cat moved right" },
      { add: el("flower", 438, 388, 16, 16, "#ffffff"), label: "an extra white flower" },
    ],
  },
];

// The right panel's elements: base elements with this level's
// differences applied, plus any right-only additions.
export function rightElements(level) {
  const out = level.elements.map((e) => ({ ...e }));
  for (const d of level.diffs) {
    if (d.add) { out.push({ ...d.add }); continue; }
    const e = out[d.i];
    if (d.remove) e.removed = true;
    if (d.color) e.color = d.color;
    if (d.roof) e.roof = d.roof;
    if (d.awning) e.awning = d.awning;
    if (d.sail) e.sail = d.sail;
    if (d.dx) e.x += d.dx;
    if (d.dy) e.y += d.dy;
    if (d.scale) {
      const cx = e.x + e.w / 2, cy = e.y + e.h;
      e.w *= d.scale; e.h *= d.scale;
      e.x = cx - e.w / 2; e.y = cy - e.h;
    }
  }
  return out;
}

// Where a difference is, in panel coordinates, for click tests,
// markers and hints. Removed elements mark their old spot.
export function diffSpot(level, d) {
  const e = d.add ? d.add : level.elements[d.i];
  let { x, y, w, h } = e;
  if (d.dx) x += d.dx;
  if (d.dy) y += d.dy;
  if (d.scale) { const cx = x + w / 2, cy = y + h; w *= d.scale; h *= d.scale; x = cx - w / 2; y = cy - h; }
  return { x: x + w / 2, y: y + h / 2, r: Math.max(26, Math.min(52, Math.max(w, h) * 0.62)) };
}
