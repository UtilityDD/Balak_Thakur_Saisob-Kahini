/**
 * Medinimandal lane: the one perspective every part shares. The eye line is world y 596. `s` is the depth scale:
 * 1 at Balak's depth (ground y 930), smaller going away. `v` is a height above the ground in px at s = 1.
 */
export const HY = 596;
const DROP = 334;

export type Pt = [number, number];

/** the old brick boundary wall on the right */
export const wallPt = (s: number, v = 0): Pt => [470 + 960 * s, HY + DROP * s - v * s];
/** the bamboo fence on the left */
export const fencePt = (s: number, v = 0): Pt => [520 - 440 * s, HY + DROP * s - v * s];

/** equal steps in real distance: Z metres from the camera, 9 m at s = 1 */
export const sOfZ = (z: number) => 9 / z;
export const zOfS = (s: number) => 9 / s;

export const poly = (pts: Pt[]) => `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`;
export const line = (pts: Pt[]) => `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")}`;

/** gate opening along the wall */
export const GATE_FAR = 0.888;
export const GATE_NEAR = 1.118;
export const MEDINI_LANE_STAND = { x: 1450, y: 941 } as const;
