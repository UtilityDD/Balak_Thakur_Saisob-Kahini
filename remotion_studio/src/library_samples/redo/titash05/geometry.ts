/**
 * Shared edges for the Titash bank. Parent-owned. Agents import this and do not edit it.
 * t = 0 is the near lip (wide, low on screen). t = 1 is the far shore.
 * u = 0 is the left end of an edge, u = 1 the right end.
 */
export const TITASH_GROUND = 930;

export const nearLip = (u: number) => ({
  x: 620 + (2680 - 620) * u,
  y: 760 + (900 - 760) * u,
});

export const FAR_X0 = -80;
export const FAR_X1 = 2400;
export const farX = (u: number) => FAR_X0 + (FAR_X1 - FAR_X0) * u;

/** Wavy far waterline. The earth face sits just above this. The water starts on this line. */
export const shoreY = (x: number) => 448 + Math.sin(x * 0.0075) * 14 + Math.sin(x * 0.019) * 7;

export const waterPoint = (t: number, u: number) => {
  const n = nearLip(u);
  const fx = farX(u);
  return { x: n.x + (fx - n.x) * t, y: n.y + (shoreY(fx) - n.y) * t };
};

export const TITASH = {
  ground: TITASH_GROUND,
  landing: { x: 1080, y: 840 },
  boat: { x: 1620, y: 830 },
  boy: { x: 860, y: TITASH_GROUND },
  hut: { x: 160, y: TITASH_GROUND - 4 },
  mango: { x: 1860, y: TITASH_GROUND + 10, s: 0.58 },
  nearPalm: { x: -30, y: TITASH_GROUND, h: 520, lean: 50, seed: 21 },
  farPalms: [
    { x: 240, h: 230, lean: 24, seed: 2 },
    { x: 720, h: 270, lean: -18, seed: 5 },
    { x: 1680, h: 200, lean: 14, seed: 8 },
  ],
  farHutX: 1100,
  /** skip reeds and flowers here so they do not cover the boy, the steps or the boat */
  clear: [
    [780, 1000],
    [1000, 1320],
    [1450, 1980],
  ] as const,
} as const;
