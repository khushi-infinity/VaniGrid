export type ScreenState =
  | "off"
  | "clock"
  | "listening"
  | "processing"
  | "speaking"
  | "memory"
  | "nav"
  | "reminder"
  | "language"
  | "summary";

/** Immutable-ish shared scroll state, written by ScrollTrigger, read by R3F. */
export const scrollState = {
  progress: 0,
  velocity: 0,
};

/** Screen override owned by the conversation demo (marketing simulation). */
export const demoState: { screen: ScreenState | null } = { screen: null };

type Listener = (p: number) => void;
const listeners = new Set<Listener>();

export function setProgress(p: number) {
  scrollState.progress = p;
  for (const l of listeners) l(p);
}

export function subscribeScroll(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/**
 * Act map for the film (progress → 0..1):
 *  01 reveal 0 — 0.14      (paper)
 *  02 voice 0.14 — 0.27    (ink)
 *  03 people 0.27 — 0.37   (paper)
 *  04 hand-off 0.37 — 0.44 (ink, full-bleed photograph)
 *  05 memory 0.44 — 0.56   (paper)
 *  06 wayfinding 0.56 — 0.68 (ink)
 *  07 reminders 0.68 — 0.78 (paper)
 *  08 language 0.78 — 0.89 (ink)
 *  09 closer 0.89 — 1      (paper)
 */
export function screenAt(p: number): ScreenState {
  if (p < 0.085) return "off";
  if (p < 0.135) return "clock";
  if (p < 0.165) return "listening";
  if (p < 0.2) return "processing";
  if (p < 0.27) return "speaking";
  if (p < 0.44) return "clock";
  if (p < 0.56) return "memory";
  if (p < 0.68) return "nav";
  if (p < 0.78) return "reminder";
  if (p < 0.89) return "language";
  return "summary";
}

export function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

export function smoothstep(t: number) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

/** The ink in use at a given frame — drives nav chrome and any global UI. */
export function toneAt(p: number): "dark" | "light" {
  const black: [number, number][] = [
    [0.14, 0.275],
    [0.37, 0.445],
    [0.56, 0.685],
    [0.78, 0.892],
  ];
  for (const [a, b] of black) if (p >= a && p < b) return "light";
  return "dark";
}

export function sceneIndexAt(p: number) {
  const cuts = [0, 0.14, 0.27, 0.37, 0.44, 0.56, 0.68, 0.78, 0.89];
  let idx = 0;
  for (let i = 0; i < cuts.length; i++) if (p >= cuts[i]) idx = i;
  return idx;
}
