/**
 * Shared geometry of the shrine verandah (library place 07). One perspective for floor, ceiling and pillars:
 * the eye is at (VPX, EYE); the house wall meets the verandah floor at BACK_Y; the front edge is FRONT_Y.
 */
export const VPX = 700;
export const EYE = 430;
export const BACK_Y = 846;
export const FRONT_Y = 985;
/** how much larger a thing at the front edge is than the same thing at the back wall */
export const NEAR_K = (FRONT_Y - EYE) / (BACK_Y - EYE);
/** project a point given at the back wall to the front edge plane */
export const toFront = (x: number, y: number): [number, number] => [VPX + (x - VPX) * NEAR_K, EYE + (y - EYE) * NEAR_K];
/** screen x, at floor height y, of the floor line that meets the back wall at xb */
export const floorX = (xb: number, y: number) => VPX + (xb - VPX) * ((y - EYE) / (BACK_Y - EYE));

/** where the house wall ends: the back corner of the verandah */
export const BACK_CORNER = 1250;
export const FRONT_CORNER = floorX(BACK_CORNER, FRONT_Y);
export const CEIL_BACK = 322;

/** the shrine room's door in the back wall */
export const DOOR = { cx: 842, r: 180, spring: 596, crown: 424 } as const;

export const doorPath = (grow = 0, dx = 0, base = BACK_Y) => {
  const { cx, r, spring, crown } = DOOR;
  const rx = r + grow;
  const ry = spring - crown + grow;
  return `M ${cx - rx + dx} ${base} L ${cx - rx + dx} ${spring} A ${rx} ${ry} 0 0 1 ${cx + rx + dx} ${spring} L ${cx + rx + dx} ${base} Z`;
};

/** Balak sits just inside the opening, on its sill, right of the khat. */
export const SHRINE_SEAT = { x: 972, y: 860 } as const;
/** Charu stands on the verandah floor, left of the door. */
export const SHRINE_CHARU = { x: 486, y: 922 } as const;
