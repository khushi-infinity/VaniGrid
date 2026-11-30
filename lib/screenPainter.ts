import type { ScreenState } from "./store";

type Ctx = CanvasRenderingContext2D;

export const SCREEN_W = 640;
export const SCREEN_H = 800;

const PAD = 58;
const FONT = '"Inter Tight", "Inter", ui-sans-serif, system-ui, sans-serif';

type TextOpts = {
  size?: number;
  weight?: number | string;
  color?: string;
  track?: number;
  align?: CanvasTextAlign;
  font?: string;
};

function txt(ctx: Ctx, s: string, x: number, y: number, o: TextOpts = {}) {
  ctx.save();
  ctx.font = `${o.weight ?? 400} ${o.size ?? 16}px ${o.font ?? FONT}`;
  ctx.fillStyle = o.color ?? "#ffffff";
  ctx.textBaseline = "alphabetic";
  const track = o.track ?? 0;

  if (!track) {
    ctx.textAlign = o.align ?? "left";
    ctx.fillText(s, x, y);
    ctx.restore();
    return;
  }

  const chars = [...s];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + track * (chars.length - 1);
  let cx = o.align === "center" ? x - total / 2 : o.align === "right" ? x - total : x;
  ctx.textAlign = "left";
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y);
    cx += widths[i] + track;
  });
  ctx.restore();
}

function line(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, color = "#1f1f1f", w = 1) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function roundRect(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | null,
  stroke?: string,
  lw = 1,
) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

/** Top status strip shared by every screen. */
function chrome(ctx: Ctx, label: string, battery = 0.72) {
  ctx.save();
  ctx.strokeStyle = "#8f8f8f";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(PAD + 5, 62, 4.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  txt(ctx, label, PAD + 20, 67, {
    size: 11,
    weight: 500,
    color: "#8b8b8b",
    track: 3.2,
  });

  // battery ticks
  const bx = SCREEN_W - PAD;
  for (let i = 0; i < 4; i++) {
    const h = 4 + i * 3;
    ctx.save();
    ctx.fillStyle = i / 3 < battery ? "#d8d8d8" : "#2d2d2d";
    ctx.fillRect(bx - 22 + i * 6, 66 - h, 3, h);
    ctx.restore();
  }
}

function homeBar(ctx: Ctx) {
  roundRect(ctx, SCREEN_W / 2 - 46, SCREEN_H - 40, 92, 3, 2, "#2b2b2b");
}

function waveform(
  ctx: Ctx,
  cy: number,
  amp: number,
  t: number,
  opts: { color?: string; width?: number; bars?: number; dim?: boolean } = {},
) {
  const bars = opts.bars ?? 25;
  const width = opts.width ?? SCREEN_W - PAD * 2;
  const gap = width / bars;
  const bw = Math.max(2.5, gap * 0.26);
  const x0 = (SCREEN_W - width) / 2 + gap / 2;
  ctx.save();
  for (let i = 0; i < bars; i++) {
    const n =
      Math.sin(i * 1.37 + t * 2.6) * 0.5 +
      Math.sin(i * 0.53 - t * 1.9) * 0.32 +
      Math.sin(i * 2.7 + t * 3.4) * 0.18;
    const env = Math.sin((i / (bars - 1)) * Math.PI) ** 0.7;
    const h = Math.max(3, Math.abs(n) * amp * env);
    const x = x0 + i * gap - bw / 2;
    ctx.fillStyle = opts.color ?? "#f4f4f4";
    ctx.globalAlpha = (opts.dim ? 0.5 : 0.85) * (0.45 + 0.55 * Math.abs(n));
    roundRect(ctx, x, cy - h / 2, bw, h, bw / 2, ctx.fillStyle);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function micGlyph(ctx: Ctx, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  // capsule
  roundRect(ctx, -14, -34, 28, 52, 14, null, "#ffffff", 3);
  // cradle
  ctx.beginPath();
  ctx.arc(0, 0, 27, 0.12 * Math.PI, 0.88 * Math.PI);
  ctx.stroke();
  // stem
  ctx.beginPath();
  ctx.moveTo(0, 27);
  ctx.lineTo(0, 40);
  ctx.stroke();
  ctx.restore();
}

function clockScreen(ctx: Ctx, t: number) {
  const now = new Date();
  const hh = now.getHours();
  const mm = String(now.getMinutes()).padStart(2, "0");
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;

  chrome(ctx, "VANIGRID");

  txt(ctx, `${hour12}:${mm}`, PAD, 300, {
    size: 158,
    weight: 300,
    color: "#f7f7f7",
    track: -5,
  });

  const date = now
    .toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })
    .toUpperCase();
  txt(ctx, date, PAD + 3, 348, { size: 15, weight: 500, color: "#8a8a8a", track: 3.4 });

  line(ctx, PAD, 396, SCREEN_W - PAD, 396, "#232323");

  txt(ctx, "NEXT", PAD, 438, { size: 10, weight: 600, color: "#666666", track: 3.6 });
  txt(ctx, "Dr. Sharma", PAD, 482, { size: 30, weight: 400, color: "#f0f0f0", track: -0.4 });
  txt(ctx, "11:00 AM · Clinic, 2nd floor", PAD, 512, {
    size: 15,
    weight: 400,
    color: "#8c8c8c",
  });

  line(ctx, PAD, 556, SCREEN_W - PAD, 556, "#1b1b1b");

  txt(ctx, "Priya", PAD, 598, { size: 22, weight: 400, color: "#dcdcdc" });
  txt(ctx, "Call at 6:00 PM", SCREEN_W - PAD, 598, {
    size: 14,
    weight: 400,
    color: "#8c8c8c",
    align: "right",
  });

  line(ctx, PAD, 640, SCREEN_W - PAD, 640, "#1b1b1b");

  waveform(ctx, 712, 26, t, { bars: 17, dim: true, color: "#8f8f8f" });

  homeBar(ctx);
}

function listeningScreen(ctx: Ctx, t: number) {
  chrome(ctx, "VANIGRID");
  txt(ctx, "LISTENING", SCREEN_W / 2, 190, {
    size: 12,
    weight: 500,
    color: "#7c7c7c",
    track: 7.5,
    align: "center",
  });

  // breathing halo
  ctx.save();
  ctx.strokeStyle = "#ffffff";
  ctx.globalAlpha = 0.07 + Math.abs(Math.sin(t * 1.1)) * 0.08;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 332, 104 + Math.sin(t * 1.1) * 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  micGlyph(ctx, SCREEN_W / 2, 320, 1.15);
  waveform(ctx, 540, 64, t);
  txt(ctx, "Speak naturally", SCREEN_W / 2, 654, {
    size: 14,
    weight: 400,
    color: "#666666",
    track: 1.2,
    align: "center",
  });
  homeBar(ctx);
}

function processingScreen(ctx: Ctx, t: number) {
  chrome(ctx, "VANIGRID");
  txt(ctx, "THINKING", SCREEN_W / 2, 190, {
    size: 12,
    weight: 500,
    color: "#7c7c7c",
    track: 7.5,
    align: "center",
  });

  ctx.save();
  ctx.strokeStyle = "#262626";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 370, 52, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#ffffff";
  ctx.lineCap = "round";
  const a = t * 2.4;
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 370, 52, a, a + 1.5);
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 3; i++) {
    const o = 0.25 + 0.75 * Math.max(0, Math.sin(t * 3 - i * 0.7));
    ctx.save();
    ctx.globalAlpha = o;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(SCREEN_W / 2 - 22 + i * 22, 490, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  homeBar(ctx);
}

function speakingScreen(ctx: Ctx, t: number) {
  chrome(ctx, "VANIGRID");
  txt(ctx, "SPEAKING", SCREEN_W / 2, 190, {
    size: 12,
    weight: 500,
    color: "#7c7c7c",
    track: 7.5,
    align: "center",
  });

  waveform(ctx, 300, 92, t, { bars: 29 });

  line(ctx, PAD + 40, 452, SCREEN_W - PAD - 40, 452, "#1c1c1c");

  txt(ctx, "“", SCREEN_W / 2, 520, {
    size: 74,
    weight: 300,
    color: "#3d3d3d",
    align: "center",
  });

  txt(ctx, "I'll take care of it.", SCREEN_W / 2, 600, {
    size: 30,
    weight: 400,
    color: "#f2f2f2",
    track: -0.3,
    align: "center",
  });

  txt(ctx, "Vani · your companion", SCREEN_W / 2, 646, {
    size: 13,
    weight: 400,
    color: "#767676",
    track: 1,
    align: "center",
  });

  homeBar(ctx);
}

function memoryScreen(ctx: Ctx, t: number) {
  chrome(ctx, "VANIGRID", 0.5);

  txt(ctx, "MEMORY", PAD, 132, { size: 11, weight: 600, color: "#6f6f6f", track: 4 });
  txt(ctx, "12 SAVED", SCREEN_W - PAD, 132, {
    size: 10,
    weight: 500,
    color: "#4f4f4f",
    track: 2.4,
    align: "right",
  });

  txt(ctx, "Priya", PAD, 208, { size: 54, weight: 300, color: "#f6f6f6", track: -1.4 });
  txt(ctx, "Daughter · Mumbai", PAD, 240, { size: 15, weight: 400, color: "#858585" });

  // highlighted commitment
  roundRect(ctx, PAD - 16, 288, SCREEN_W - PAD * 2 + 32, 118, 18, "#141414", "#2c2c2c", 1);
  txt(ctx, "Call this evening", PAD + 4, 332, {
    size: 22,
    weight: 400,
    color: "#f0f0f0",
  });
  txt(ctx, "6:00 PM", PAD + 4, 366, { size: 15, weight: 400, color: "#9a9a9a" });
  ctx.save();
  ctx.fillStyle = Math.sin(t * 2.2) > 0 ? "#f4f4f4" : "#5c5c5c";
  ctx.beginPath();
  ctx.arc(SCREEN_W - PAD - 22, 340, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const rows: [string, string][] = [
    ["Birthday", "12 March"],
    ["Prefers morning calls", "Before 10 AM"],
    ["Walks in the park", "Every day, 7 AM"],
  ];
  rows.forEach(([a, b], i) => {
    const y = 470 + i * 66;
    line(ctx, PAD, y - 24, SCREEN_W - PAD, y - 24, "#191919");
    txt(ctx, a, PAD, y, { size: 18, weight: 400, color: "#c9c9c9" });
    txt(ctx, b, SCREEN_W - PAD, y, {
      size: 13,
      weight: 400,
      color: "#6f6f6f",
      align: "right",
    });
  });

  txt(ctx, "“Yesterday, you mentioned calling Priya.”", SCREEN_W / 2, 704, {
    size: 14,
    weight: 400,
    color: "#7e7e7e",
    align: "center",
  });

  homeBar(ctx);
}

function navScreen(ctx: Ctx, t: number) {
  chrome(ctx, "NAVIGATION", 0.9);

  txt(ctx, "11:02", PAD, 136, { size: 13, weight: 500, color: "#8f8f8f", track: 2 });
  txt(ctx, "ARRIVAL", SCREEN_W - PAD, 136, {
    size: 10,
    weight: 500,
    color: "#5f5f5f",
    track: 2.6,
    align: "right",
  });

  // route map
  ctx.save();
  ctx.strokeStyle = "#1e1e1e";
  ctx.lineWidth = 1;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(PAD, 180 + i * 74);
    ctx.lineTo(SCREEN_W - PAD, 180 + i * 74);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(PAD + i * 104, 180);
    ctx.lineTo(PAD + i * 104, 540);
    ctx.stroke();
  }
  ctx.restore();

  const path = new Path2D();
  path.moveTo(200, 540);
  path.lineTo(200, 400);
  path.quadraticCurveTo(200, 356, 244, 356);
  path.lineTo(398, 356);
  path.quadraticCurveTo(440, 356, 440, 314);
  path.lineTo(440, 236);

  ctx.save();
  ctx.strokeStyle = "#f4f4f4";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const dash = 900;
  ctx.setLineDash([dash * 0.86, dash]);
  ctx.lineDashOffset = -((t * 40) % dash);
  ctx.stroke(path);
  ctx.restore();

  // start dot
  ctx.save();
  ctx.fillStyle = "#f4f4f4";
  ctx.beginPath();
  ctx.arc(200, 540, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  ctx.arc(200, 540, 16, 0, Math.PI * 2);
  ctx.strokeStyle = "#f4f4f4";
  ctx.stroke();
  ctx.restore();

  // destination pin
  ctx.save();
  ctx.strokeStyle = "#f4f4f4";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(440, 222, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(440, 222, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#f4f4f4";
  ctx.fill();
  ctx.restore();

  line(ctx, PAD, 600, SCREEN_W - PAD, 600, "#1e1e1e");

  txt(ctx, "Continue", PAD, 650, { size: 40, weight: 300, color: "#f6f6f6", track: -1 });
  txt(ctx, "straight · 100 m", PAD, 686, { size: 20, weight: 400, color: "#8a8a8a" });

  txt(ctx, "Home", SCREEN_W - PAD, 652, {
    size: 20,
    weight: 400,
    color: "#c8c8c8",
    align: "right",
  });
  txt(ctx, "on the left", SCREEN_W - PAD, 676, {
    size: 12,
    weight: 400,
    color: "#7a7a7a",
    align: "right",
  });

  homeBar(ctx);
}

function reminderScreen(ctx: Ctx, t: number) {
  chrome(ctx, "REMINDER", 0.64);

  txt(ctx, "REMINDER", SCREEN_W / 2, 190, {
    size: 12,
    weight: 500,
    color: "#7c7c7c",
    track: 7.5,
    align: "center",
  });

  // vibration: rings leaving the centre
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const phase = ((t * 0.55 + i / 3) % 1);
    ctx.strokeStyle = "#ffffff";
    ctx.globalAlpha = 0.22 * (1 - phase);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(SCREEN_W / 2, 350, 46 + phase * 74, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // bell
  ctx.save();
  ctx.strokeStyle = "#f4f4f4";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 348, 27, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(SCREEN_W / 2 - 40, 348);
  ctx.lineTo(SCREEN_W / 2 + 40, 348);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(SCREEN_W / 2, 360, 4, 0, Math.PI);
  ctx.stroke();
  ctx.restore();

  txt(ctx, "Take your", SCREEN_W / 2, 486, {
    size: 34,
    weight: 300,
    color: "#f2f2f2",
    track: -0.6,
    align: "center",
  });
  txt(ctx, "glasses", SCREEN_W / 2, 528, {
    size: 34,
    weight: 300,
    color: "#f2f2f2",
    track: -0.6,
    align: "center",
  });
  txt(ctx, "Before you leave home", SCREEN_W / 2, 568, {
    size: 14,
    weight: 400,
    color: "#7e7e7e",
    track: 0.6,
    align: "center",
  });

  line(ctx, PAD, 620, SCREEN_W - PAD, 620, "#1e1e1e");

  const rows: [string, string][] = [
    ["Dr. Sharma", "11:00 AM"],
    ["Call Priya", "6:00 PM"],
    ["Morning walk", "7:00 AM"],
  ];
  rows.forEach(([a, b], i) => {
    const y = 666 + i * 44;
    txt(ctx, a, PAD, y, { size: 17, weight: 400, color: "#cfcfcf" });
    txt(ctx, b, SCREEN_W - PAD, y, {
      size: 13,
      weight: 400,
      color: "#6f6f6f",
      align: "right",
    });
  });

  homeBar(ctx);
}

const SCRIPT_FONT =
  '"Noto Sans Kannada", "Kannada Sangam MN", "Noto Sans Devanagari", "Devanagari Sangam MN", "Noto Sans Tamil", "Tamil Sangam MN", system-ui, sans-serif';

function languageScreen(ctx: Ctx, t: number) {
  chrome(ctx, "VANIGRID", 0.8);

  txt(ctx, "SIX LANGUAGES", SCREEN_W / 2, 190, {
    size: 12,
    weight: 500,
    color: "#7c7c7c",
    track: 7,
    align: "center",
  });

  waveform(ctx, 300, 88, t, { bars: 27 });

  line(ctx, PAD, 400, SCREEN_W - PAD, 400, "#1c1c1c");

  const scripts: [string, string][] = [
    ["ಕನ್ನಡ", "Kannada"],
    ["हिन्दी", "Hindi"],
    ["தமிழ்", "Tamil"],
    ["తెలుగు", "Telugu"],
  ];
  scripts.forEach(([native, label], i) => {
    const y = 462 + i * 74;
    txt(ctx, native, PAD, y, {
      size: 30,
      weight: 400,
      color: "#f2f2f2",
      font: SCRIPT_FONT,
    });
    txt(ctx, label.toUpperCase(), SCREEN_W - PAD, y - 4, {
      size: 10,
      weight: 500,
      color: "#6b6b6b",
      track: 2.6,
      align: "right",
    });
  });

  txt(ctx, "... and Malayalam, English", SCREEN_W / 2, 764, {
    size: 13,
    weight: 400,
    color: "#6f6f6f",
    track: 0.4,
    align: "center",
  });

  homeBar(ctx);
}

function summaryScreen(ctx: Ctx, t: number) {
  chrome(ctx, "VANIGRID");

  txt(ctx, "VaniGrid", SCREEN_W / 2, 300, {
    size: 68,
    weight: 400,
    color: "#f7f7f7",
    track: -2.2,
    align: "center",
  });
  txt(ctx, "EVERYDAY COMPANION", SCREEN_W / 2, 342, {
    size: 11,
    weight: 500,
    color: "#757575",
    track: 6,
    align: "center",
  });

  line(ctx, SCREEN_W / 2 - 34, 400, SCREEN_W / 2 + 34, 400, "#2a2a2a");

  txt(ctx, "Good evening, Meera", SCREEN_W / 2, 470, {
    size: 24,
    weight: 300,
    color: "#dcdcdc",
    track: 0.4,
    align: "center",
  });

  waveform(ctx, 590, 46, t, { bars: 21, dim: true });

  txt(ctx, "Listening when you need it", SCREEN_W / 2, 678, {
    size: 13,
    weight: 400,
    color: "#6b6b6b",
    track: 1.4,
    align: "center",
  });

  homeBar(ctx);
}

function drawState(ctx: Ctx, state: ScreenState, t: number) {
  switch (state) {
    case "clock":
      return clockScreen(ctx, t);
    case "listening":
      return listeningScreen(ctx, t);
    case "processing":
      return processingScreen(ctx, t);
    case "speaking":
      return speakingScreen(ctx, t);
    case "memory":
      return memoryScreen(ctx, t);
    case "nav":
      return navScreen(ctx, t);
    case "reminder":
      return reminderScreen(ctx, t);
    case "language":
      return languageScreen(ctx, t);
    case "summary":
      return summaryScreen(ctx, t);
    default:
      return;
  }
}

/** Paints one frame, cross-fading between the previous and next screen state. */
export function paintScreen(
  ctx: Ctx,
  time: number,
  state: ScreenState,
  prev: ScreenState | null,
  blend: number,
) {
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  if (prev && prev !== state && blend < 1) {
    ctx.globalAlpha = 1 - blend;
    drawState(ctx, prev, time);
    ctx.globalAlpha = blend;
    drawState(ctx, state, time);
  } else {
    drawState(ctx, state, time);
  }
  ctx.globalAlpha = 1;
}
