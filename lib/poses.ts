import * as THREE from "three";
import { clamp, smoothstep } from "./store";

export type Pose = {
  /** normalized film progress */
  p: number;
  /** watch group euler rotation (radians, Y is monotonic for continuous spin) */
  rot: [number, number, number];
  /** screen position of the watch's centre, as a fraction of the viewport */
  anchor: [number, number];
  /** watch height as a fraction of the viewport height */
  height: number;
  /** portrait override: where the watch sits and how large it gets */
  mobile?: { anchor: [number, number]; height: number };
  /** key-light multiplier 0..1 for the "emerging from darkness" beat */
  light: number;
};

/**
 * One continuous choreography for the whole film.
 *
 * Framing is expressed the way a camera operator would think about it — where
 * the object sits in the frame and how much of the frame it fills — and is then
 * solved into world units at runtime. That means the watch is never sliced by a
 * viewport edge: wide, square and tall windows all get a composed, whole object.
 *
 * Y rotation increases monotonically so the watch always travels forward
 * through its turns — never a "snap back" when scrubbing upwards. The display
 * only reads when the watch faces the camera (Y at a multiple of 2π:
 * 0, 6.283, 12.566), so every copy act lands on one of those.
 */
export const POSES: Pose[] = [
  // 01 · reveal — whole object on the right, tilted so the case reads as a
  // watch, then settling square-on as the display wakes
  { p: 0.0, rot: [0.14, -0.75, 0.03], anchor: [0.745, 0.5], height: 0.74, light: 0.62 },
  { p: 0.05, rot: [0.09, -0.42, 0.02], anchor: [0.745, 0.5], height: 0.76, light: 0.9 },
  { p: 0.1, rot: [0.0, -0.12, 0.0], anchor: [0.745, 0.5], height: 0.8, light: 1 },
  { p: 0.155, rot: [0.0, 0.06, 0.0], anchor: [0.735, 0.49], height: 0.76, light: 1 },
  // 02 · voice — the largest the watch ever gets, still whole in frame
  { p: 0.2, rot: [0.02, 0.22, 0.0], anchor: [0.725, 0.5], height: 0.86, light: 1 },
  { p: 0.27, rot: [-0.02, 0.1, 0.0], anchor: [0.72, 0.5], height: 0.84, light: 1 },
  // 03 · people — steps left and up, clear of the copy at the foot
  { p: 0.32, rot: [0.06, 0.9, 0.0], anchor: [0.68, 0.34], height: 0.48, light: 1 },
  // 04 · hand-off — the full turn happens under the photograph
  { p: 0.37, rot: [0.05, 2.2, 0.0], anchor: [0.56, 0.5], height: 0.64, light: 0.98 },
  { p: 0.41, rot: [0.02, 4.6, 0.0], anchor: [0.52, 0.5], height: 0.66, light: 0.96 },
  { p: 0.44, rot: [0.0, 6.283, 0.0], anchor: [0.64, 0.5], height: 0.68, light: 1 },
  // 05 · memory — square-on, display carrying the remembered conversation
  { p: 0.5, rot: [0.0, 6.283, 0.0], anchor: [0.74, 0.5], height: 0.68, light: 1 },
  { p: 0.56, rot: [0.01, 6.5, 0.0], anchor: [0.74, 0.48], height: 0.66, light: 1 },
  // 06 · wayfinding — second full turn behind the map
  { p: 0.61, rot: [0.02, 9.4, 0.0], anchor: [0.64, 0.44], height: 0.54, light: 1 },
  { p: 0.68, rot: [0.0, 12.566, 0.0], anchor: [0.72, 0.5], height: 0.72, light: 1 },
  // 07 · reminders
  { p: 0.74, rot: [0.0, 12.45, 0.0], anchor: [0.74, 0.5], height: 0.64, light: 1 },
  // 08 · language — smaller, clear of the live demo column
  { p: 0.78, rot: [-0.01, 12.62, 0.0], anchor: [0.75, 0.44], height: 0.52, mobile: { anchor: [0.5, 0.16], height: 0.26 }, light: 1 },
  { p: 0.84, rot: [0.0, 12.5, 0.0], anchor: [0.75, 0.44], height: 0.5, mobile: { anchor: [0.5, 0.16], height: 0.26 }, light: 1 },
  { p: 0.89, rot: [0.01, 12.66, 0.0], anchor: [0.73, 0.47], height: 0.6, light: 1 },
  // 09 · closer — settles right of the closing copy
  { p: 0.94, rot: [0.03, 12.55, 0.0], anchor: [0.72, 0.5], height: 0.6, light: 1 },
  { p: 1.0, rot: [0.02, 12.72, 0.0], anchor: [0.71, 0.5], height: 0.62, light: 1 },
];

/** Local-space extent of the whole watch, straps included. */
const BOUNDS_MIN = new THREE.Vector3(-0.98, -1.86, -1.68);
const BOUNDS_MAX = new THREE.Vector3(1.12, 1.78, 0.33);

const CORNERS: THREE.Vector3[] = [];
for (const x of [BOUNDS_MIN.x, BOUNDS_MAX.x]) {
  for (const y of [BOUNDS_MIN.y, BOUNDS_MAX.y]) {
    for (const z of [BOUNDS_MIN.z, BOUNDS_MAX.z]) {
      CORNERS.push(new THREE.Vector3(x, y, z));
    }
  }
}

const FOV = 26;
const TAN_V = Math.tan((FOV * Math.PI) / 360);
const euler = new THREE.Euler();
const quat = new THREE.Quaternion();
const tmp = new THREE.Vector3();

export type SampledPose = {
  pos: [number, number, number];
  rot: [number, number, number];
  cam: [number, number, number];
  look: [number, number, number];
  light: number;
};

type Projection = {
  w: number;
  h: number;
  cx: number;
  cy: number;
};

/** Project the rotated bounds at distance d; returns NDC spans and centre. */
function project(rotated: THREE.Vector3[], d: number, aspect: number, ox: number, oy: number): Projection {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const q of rotated) {
    const depth = Math.max(0.35, d - q.z);
    const x = (ox + q.x) / (depth * TAN_V * aspect);
    const y = (oy + q.y) / (depth * TAN_V);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  return { w: maxX - minX, h: maxY - minY, cx: (maxX + minX) / 2, cy: (maxY + minY) / 2 };
}

/**
 * Solve the camera distance and the group offset so the whole watch fills the
 * requested fraction of the viewport and the requested point in the frame,
 * on any aspect ratio.
 */
function frame(
  rot: [number, number, number],
  anchorX: number,
  anchorY: number,
  height: number,
  aspect: number,
): { pos: [number, number, number]; cam: [number, number, number]; look: [number, number, number] } {
  euler.set(rot[0], rot[1], rot[2], "XYZ");
  quat.setFromEuler(euler);
  const rotated = CORNERS.map((c) => tmp.copy(c).applyQuaternion(quat).clone());

  const targetX = anchorX * 2 - 1;
  const targetY = 1 - anchorY * 2;
  const wantH = Math.max(0.06, height) * 2;
  // never let the object run into an edge: keep a little air on both sides
  const wantW = Math.min(4 * (anchorX - 0.02), 4 * (0.98 - anchorX));

  // height is monotonically decreasing with distance
  let lo = 2.5;
  let hi = 90;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (project(rotated, mid, aspect, 0, 0).h > wantH) lo = mid;
    else hi = mid;
  }
  let d = hi;

  // an unusually tall window is width-bound rather than height-bound
  if (project(rotated, d, aspect, 0, 0).w > wantW) {
    lo = d;
    hi = 240;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (project(rotated, mid, aspect, 0, 0).w > wantW) lo = mid;
      else hi = mid;
    }
    d = hi;
  }

  // offset the object so its projected centre lands on the anchor
  let ox = 0;
  let oy = 0;
  let halfW = d * TAN_V * aspect;
  let halfH = d * TAN_V;
  for (let i = 0; i < 4; i++) {
    const m = project(rotated, d, aspect, ox, oy);
    ox += (targetX - m.cx) * halfW;
    oy += (targetY - m.cy) * halfH;
    halfW = d * TAN_V * aspect;
    halfH = d * TAN_V;
  }

  return {
    pos: [ox, oy, 0],
    cam: [0, 0, d],
    look: [0, 0, 0],
  };
}

/** Sample the choreography with eased interpolation between keys. */
export function samplePose(p: number, mobile = false, aspect = 16 / 9): SampledPose {
  const a0 = Number.isFinite(aspect) && aspect > 0.1 ? aspect : 16 / 9;
  const clamped = Math.min(1, Math.max(0, p));
  let i = 0;
  while (i < POSES.length - 1 && clamped > POSES[i + 1].p) i++;

  const a = POSES[i];
  const b = POSES[Math.min(i + 1, POSES.length - 1)];
  const span = Math.max(1e-5, b.p - a.p);
  const t = smoothstep((clamped - a.p) / span);

  const mix = (u: number, v: number) => u + (v - u) * t;
  const rot: [number, number, number] = [
    mix(a.rot[0], b.rot[0]),
    mix(a.rot[1], b.rot[1]),
    mix(a.rot[2], b.rot[2]),
  ];
  const light = mix(a.light, b.light);

  let anchorX = mix(a.anchor[0], b.anchor[0]);
  let anchorY = mix(a.anchor[1], b.anchor[1]);
  let height = mix(a.height, b.height);

  if (mobile) {
    // Portrait gets its own composition: the watch owns the top of the frame
    // and the copy keeps the lower band, rather than shrinking the desktop one.
    const ma = a.mobile ?? b.mobile;
    const mb = b.mobile ?? a.mobile;
    anchorX = 0.5 + (anchorX - 0.5) * 0.15;
    anchorY = mix(ma?.anchor[1] ?? 0.32, mb?.anchor[1] ?? 0.32);
    height = clamp(mix(ma?.height ?? 0.36, mb?.height ?? 0.36), 0.2, 0.46);
  }

  const { pos, cam, look } = frame(rot, anchorX, anchorY, height, a0);

  return { pos, rot, cam, look, light };
}
