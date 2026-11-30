/**
 * Shared edges for the Titash bank. One picture: the far shore, the water,
 * the lip, the landing path and the boat all use these numbers so they cannot part.
 * t = 0 is the near lip (wide, low). t = 1 is the far shore.
 * u = 0 is the left end of an edge, u = 1 the right end.
 */
export const TITASH_GROUND = 930;

export const NEAR_X0 = -240;
export const NEAR_SPAN = 3000;
export const FAR_X0 = -300;
export const FAR_X1 = 2680;

export const farX = (u: number) => FAR_X0 + (FAR_X1 - FAR_X0) * u;
export const uAt = (x: number) => (x - NEAR_X0) / NEAR_SPAN;

/** Near lip, low in the frame so the river is the subject and the boy stands just in front of it. */
export const nearLip = (u: number) => ({
  x: NEAR_X0 + NEAR_SPAN * u,
  y: 872 + 28 * u + Math.sin(u * 7.2) * 6 + Math.sin(u * 17 + 0.4) * 3,
});

/** Uneven far waterline. The mud face of the opposite bank sits on this. */
export const shoreY = (x: number) =>
  492 + Math.sin(x * 0.0041) * 20 + Math.sin(x * 0.0113 + 0.8) * 10 + Math.sin(x * 0.021 + 1.4) * 5;

export const waterPoint = (t: number, u: number) => {
  const n = nearLip(u);
  const fx = farX(u);
  return { x: n.x + (fx - n.x) * t, y: n.y + (shoreY(fx) - n.y) * t };
};

/** Closed water shape. Near lip left to right, far shore right to left. */
export const waterPath = () => {
  const a = nearLip(0);
  const b = nearLip(1);
  const pts = [`M ${a.x.toFixed(1)} ${a.y.toFixed(1)}`, `L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`];
  for (let x = farX(1); x > farX(0) + 0.5; x -= 64) pts.push(`L ${x.toFixed(1)} ${shoreY(x).toFixed(1)}`);
  pts.push(`L ${farX(0).toFixed(1)} ${shoreY(farX(0)).toFixed(1)} Z`);
  return pts.join(" ");
};

export const FAR_PALMS = [
  { x: 220, h: 210, lean: 16, seed: 2, back: 28 },
  { x: 560, h: 160, lean: -20, seed: 5, back: 52 },
  { x: 1240, h: 250, lean: 8, seed: 8, back: 6 },
  { x: 2140, h: 150, lean: -12, seed: 11, back: 36 },
] as const;

export const FAR_HUTS = [
  { x: 940, w: 196 },
  { x: 1720, w: 118 },
] as const;

export const TITASH = {
  ground: TITASH_GROUND,
  /** worn earth path meets the pankori here */
  landingX: 1200,
  /** gayali-ghat ferry: hull in the river, keel on the pankori by the landing */
  boatX: 1480,
  boy: { x: 880, y: TITASH_GROUND },
  /** mango kept clear of the ferry */
  mango: { x: 2080, y: TITASH_GROUND + 8, s: 0.48 },
  nearPalm: { x: -20, y: TITASH_GROUND, h: 530, lean: 48, seed: 21 },
  /** reeds and flowers skip the boy, the landing and the boat */
  clear: [
    [820, 1000],
    [1000, 1400],
    [1400, 1780],
  ] as const,
} as const;
