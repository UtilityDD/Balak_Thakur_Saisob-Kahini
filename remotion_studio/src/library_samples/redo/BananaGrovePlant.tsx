/**
 * The grove's own banana plant: a thick pseudostem of wrapped sheaths, arching paddle leaves with a pale midrib,
 * side veins and wind tears, dry leaves hanging low, a heavy bunch with the purple mocha, and young suckers.
 * Feet at (x, y), h = ground to the top of the crown (about). Sun from the right.
 * Only the leaves and the bunch breathe (about 1 degree); stems stand still.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

type Pt = [number, number];

/** mix a hex colour toward the pale distance green */
const veil = (hex: string, k: number) => {
  const to = [158, 182, 140];
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return `rgb(${c.map((v, i) => Math.round(v + (to[i] - v) * k)).join(",")})`;
};

/** [shaded half, lit half, midrib, vein] */
const TONES = [
  ["#3f7648", "#5c9650", "#b6cc74", "#33582c"],
  ["#548c4a", "#7cae54", "#c8d880", "#43682c"],
  ["#6b9c4c", "#98c05c", "#d9e290", "#55742c"],
  ["#83a84a", "#b4cc68", "#e6e89c", "#687a2c"],
];
const INK = "#4c4a22";
const DRY = ["#7a5a2c", "#a8834a", "#d0b074", "#5c4220"];

const q = (a: Pt, c: Pt, b: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};
const P = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

/**
 * One leaf from (0,0): the midrib is a quadratic curve a -> c -> b. The two blade halves are built from the
 * midrib's normals; wind tears cut V notches almost to the rib.
 */
export const BananaLeaf: React.FC<{
  c: Pt; b: Pt; w: number; seed: number; tone: number; haze?: number; dry?: boolean; tears?: number; veins?: boolean;
}> = ({ c, b, w, seed, tone, haze = 0, dry, tears = 4, veins = true }) => {
  const a: Pt = [0, 0];
  const cols = (dry ? DRY : TONES[tone % TONES.length]).map((v) => veil(v, haze));
  const N = 26;
  const START = 0.24; // bare leaf stalk before the blade
  const spine = Array.from({ length: N + 1 }, (_, i) => q(a, c, b, START + (i / N) * (1 - START)));
  const nrm = spine.map((_, i) => {
    const p0 = spine[Math.max(0, i - 1)];
    const p1 = spine[Math.min(N, i + 1)];
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l] as Pt;
  });
  const width = (t: number) => w * Math.pow(Math.max(0, Math.sin(Math.PI * (0.04 + t * 0.945))), 0.55);
  const half = (side: 1 | -1) => {
    const notch = new Map<number, number>();
    const count = Math.max(0, Math.round(tears * (0.4 + hash(seed * 3 + side) * 0.9)));
    for (let k = 0; k < count; k++) notch.set(4 + Math.floor(hash(seed * 7 + k * 5 + side * 2) * (N - 7)), 0.12 + hash(seed + k * 9 + side) * 0.35);
    const at = (i: number, r: number, shift = 0): Pt => {
      const j = Math.min(N, Math.max(0, i + shift));
      const wd = width(j / N) * r * (side > 0 ? 1 : 0.92);
      return [spine[j][0] + nrm[j][0] * wd * side, spine[j][1] + nrm[j][1] * wd * side];
    };
    let d = `M ${P(spine[0])}`;
    for (let i = 1; i < N; i++) {
      const depth = notch.get(i);
      const ripple = 0.88 + hash(seed + i * 11 + side * 3) * 0.17 + (i % 2) * 0.035;
      if (depth !== undefined) {
        // a tear runs forward along a vein, in toward the midrib
        d += ` L ${P(at(i, ripple))} L ${P(at(i, depth, -2))} L ${P(at(i, 0.97, 0.45 > hash(seed + i) ? 1 : 0))}`;
      } else {
        d += ` L ${P(at(i, ripple))}`;
      }
    }
    d += ` L ${P(spine[N])}`;
    for (let i = N - 1; i >= 0; i--) d += ` L ${P(spine[i])}`;
    return `${d} Z`;
  };
  // the half whose normal looks up and to the sun is the lit one
  const m = nrm[Math.floor(N / 2)];
  const litSide: 1 | -1 = m[0] * 0.5 - m[1] >= 0 ? 1 : -1;
  let veinD = "";
  if (veins) {
    for (let i = 2; i < N - 3; i += 2) {
      for (const side of [1, -1] as const) {
        const j = i + 3;
        const wd = width(j / N) * 0.84 * side;
        const end: Pt = [spine[j][0] + nrm[j][0] * wd, spine[j][1] + nrm[j][1] * wd];
        const mid: Pt = [spine[i + 1][0] + nrm[i + 1][0] * wd * 0.55, spine[i + 1][1] + nrm[i + 1][1] * wd * 0.55];
        veinD += `M ${P(spine[i])} Q ${P(mid)} ${P(end)} `;
      }
    }
  }
  const halves = [half(litSide === 1 ? -1 : 1), half(litSide)];
  // watercolour washes: slanting patches that follow the veins, so they stay inside the blade
  const wash = (side: 1 | -1, i0: number, len: number, r0: number, r1: number) => {
    const at = (i: number, r: number): Pt => {
      const j = Math.min(N, i);
      const wd = width(j / N) * r * side;
      return [spine[j][0] + nrm[j][0] * wd, spine[j][1] + nrm[j][1] * wd];
    };
    const inner = Array.from({ length: len + 1 }, (_, k) => at(i0 + k, r0));
    const outer = Array.from({ length: len + 1 }, (_, k) => at(i0 + k + 3, r1)).reverse();
    return `M ${[...inner, ...outer].map(P).join(" L ")} Z`;
  };
  const washes = dry ? [] : [0, 1, 2, 3, 4].map((k) => {
    const side: 1 | -1 = k % 2 ? litSide : (-litSide as 1 | -1);
    const i0 = 2 + Math.floor(hash(seed * 2.1 + k * 7) * (N - 11));
    const warm = k % 2 === 1;
    return { d: wash(side, i0, 2 + Math.floor(hash(seed + k) * 5), 0.08 + hash(seed + k * 3) * 0.3, 0.72 + hash(seed + k * 5) * 0.18), fill: veil(warm ? (k === 3 ? "#e4dc82" : "#c2d672") : "#35704e", haze) };
  });
  return (
    <g>
      <path d={halves[0]} fill={cols[0]} />
      <path d={halves[1]} fill={cols[1]} />
      {washes.map((m, i) => <path key={i} d={m.d} fill={m.fill} opacity={0.42} />)}
      <path d={halves.join(" ")} fill="none" stroke={veil(INK, haze)} strokeWidth={1.15} strokeLinejoin="round" opacity={0.62} />
      {veins && <path d={veinD} fill="none" stroke={cols[3]} strokeWidth={Math.max(0.8, w * 0.018)} opacity={0.42} />}
      <path d={`M ${P(spine[0])} Q ${P(c)} ${P(b)}`} fill="none" stroke={cols[2]} strokeWidth={Math.max(1.5, w * 0.07)} strokeLinecap="round" opacity={0.86} />
      <path d={`M ${P(a)} Q ${P([c[0] * START, c[1] * START])} ${P(spine[0])}`} fill="none" stroke={veil(INK, haze)} strokeWidth={Math.max(3.4, w * 0.2)} strokeLinecap="round" opacity={0.75} />
      <path d={`M ${P(a)} Q ${P([c[0] * START, c[1] * START])} ${P(spine[0])}`} fill="none" stroke={veil(dry ? "#b09050" : "#9cb455", haze)} strokeWidth={Math.max(2.2, w * 0.13)} strokeLinecap="round" />
    </g>
  );
};

/** The bunch: a bent stalk, tiers of upturned fingers, a bare rachis and the purple mocha. Origin at the crown. */
export const BananaBunch: React.FC<{ s: number; side: 1 | -1; haze?: number; ripe?: boolean }> = ({ s, side, haze = 0, ripe }) => {
  const v = (c: string) => veil(c, haze);
  const skin = ripe ? ["#b9a52e", "#e2c843", "#f2e07a"] : ["#6f8f2c", "#9ab83e", "#c3d768"];
  return (
    <g transform={`scale(${(s * side).toFixed(3)}, ${s.toFixed(3)})`}>
      <path d="M 0 0 C 26 -14 48 2 50 34 L 52 168 Q 53 190 58 204" fill="none" stroke={v("#6c7c30")} strokeWidth={9} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((tier) => {
        const ty = 42 + tier * 23;
        const k = 1 - tier * 0.095;
        return (
          <g key={tier} transform={`translate(51, ${ty}) scale(${k.toFixed(2)})`}>
            {[-3, 3, -2, 2, -1, 1, 0].map((i) => (
              <g key={i} transform={`translate(${i * 9}, ${4 - Math.abs(i) * 2.2}) rotate(${i * 13})`}>
                <path d="M -4.5 6 C -10 -2 -8 -18 1 -26 C 4 -24 3 -22 3 -20 C 0 -12 4 -2 6 4 Q 1 11 -4.5 6 Z" fill={v(skin[(i + 3 + tier) % 2])} stroke={v(skin[0])} strokeWidth={1.1} />
                <path d="M 1 3 C -3 -5 -4 -14 0 -21" fill="none" stroke={v(skin[2])} strokeWidth={2} opacity={0.8} strokeLinecap="round" />
                <circle cx={2} cy={-24} r={1.8} fill={v("#4a3a18")} />
              </g>
            ))}
          </g>
        );
      })}
      {/* the mocha: layered purple bracts, one curled open over a row of small pale flowers */}
      <g transform="translate(58, 204)">
        <path d="M 0 2 C -12 -13 -30 -8 -34 12 C -24 5 -18 14 -6 12 Z" fill={v("#7a2c40")} stroke={v("#3c1626")} strokeWidth={1.2} />
        <path d="M -4 1 C -13 -8 -25 -4 -29 8 C -20 3 -15 9 -8 8 Z" fill={v("#b04a46")} />
        <path d="M -3 -2 C -22 8 -22 34 2 68 C 24 36 24 8 7 -2 Z" fill={v("#6e2748")} />
        <path d="M 5 0 C 20 10 22 34 2 68 C 10 40 12 18 5 0 Z" fill={v("#9a3a5c")} />
        <path d="M -8 4 C -16 20 -10 42 2 68 M -1 2 C -6 22 -4 44 2 68" fill="none" stroke={v("#4a1830")} strokeWidth={1.6} opacity={0.75} />
        <path d="M 8 8 C 20 5 28 15 26 30 C 21 22 17 24 11 32 Z" fill={v("#7c2c4a")} />
        <path d="M 11 12 C 20 10 28 17 29 25 C 22 20 17 22 12 27 Z" fill={v("#c4584e")} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={10 + i * 3.5} y1={5 + i * 1.5} x2={13 + i * 4.5} y2={14 + i * 3} stroke={v("#f4e29a")} strokeWidth={2.6} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

/** leaf fan: angle from straight up (deg), length and half width (parts of h), droop of the tip */
const FAN = [
  { a: -22, l: 0.5, w: 0.1, d: 0.1, t: 0, lift: 0.0 },
  { a: 30, l: 0.52, w: 0.1, d: 0.14, t: 0, lift: 0.01 },
  { a: -74, l: 0.54, w: 0.098, d: 0.62, t: 1, lift: -0.01 },
  { a: 80, l: 0.52, w: 0.095, d: 0.66, t: 0, lift: -0.02 },
  { a: -46, l: 0.57, w: 0.112, d: 0.36, t: 2, lift: 0.0 },
  { a: 50, l: 0.55, w: 0.108, d: 0.4, t: 1, lift: -0.01 },
  { a: -9, l: 0.47, w: 0.092, d: 0.05, t: 2, lift: 0.02 },
  { a: 11, l: 0.4, w: 0.06, d: 0.02, t: 3, lift: 0.03 },
  { a: 62, l: 0.44, w: 0.09, d: 0.86, t: 2, lift: -0.04 },
  { a: -58, l: 0.42, w: 0.088, d: 0.9, t: 1, lift: -0.04 },
];

const leafShape = (h: number, a: number, l: number, droop: number) => {
  const r = (a * Math.PI) / 180;
  const L = h * l;
  const dx = Math.sin(r);
  const dy = -Math.cos(r);
  const c: Pt = [dx * L * 0.66, dy * L * 0.66 - L * 0.1];
  const b: Pt = [dx * L * 0.99 + Math.sign(dx) * droop * L * 0.08, dy * L * 0.86 + droop * L * 0.74];
  return { c, b };
};

const Stem: React.FC<{ h: number; top: number; bw: number; lean: number; seed: number; haze: number }> = ({ h, top, bw, lean, seed, haze }) => {
  const v = (c: string) => veil(c, haze);
  const tw = bw * 0.56;
  const cx = (t: number) => lean * t * t;
  const wd = (t: number) => bw + (tw - bw) * t + (t < 0.08 ? (0.08 - t) * bw * 3 : 0);
  const strip = (u0: number, u1: number, t1 = 1) => {
    const ts = Array.from({ length: 11 }, (_, i) => (i / 10) * t1);
    return `M ${ts.map((t) => `${(cx(t) + wd(t) * u0).toFixed(1)} ${(-top * t).toFixed(1)}`).join(" L ")} L ${[...ts].reverse().map((t) => `${(cx(t) + wd(t) * u1).toFixed(1)} ${(-top * t).toFixed(1)}`).join(" L ")} Z`;
  };
  const body = ["#8a9a42", "#96a04a", "#7e9440"][seed % 3];
  return (
    <g>
      <path d={strip(-1, 1)} fill={v(body)} stroke={v("#4c4a22")} strokeWidth={1.6} />
      <path d={strip(-1, -0.45)} fill={v("#4f6428")} />
      <path d={strip(0.18, 0.72)} fill={v("#b9bd62")} />
      <path d={strip(0.5, 0.64, 0.96)} fill={v("#dcd78c")} opacity={0.8} />
      {/* wrapped sheaths: each ends higher up in a long slanting edge */}
      {[0.2, 0.38, 0.55, 0.72, 0.86].map((t, i) => {
        const side = (i + seed) % 2 ? 1 : -1;
        const y = -top * (t + (hash(seed + i) - 0.5) * 0.08);
        const x = cx(t);
        const rr = wd(t);
        const rise = top * 0.12;
        return (
          <g key={i}>
            <path d={`M ${x - side * rr} ${y + rise * 0.5} Q ${x} ${y + rise * 0.28} ${x + side * rr * 0.96} ${y - rise * 0.5} L ${x + side * rr * 0.96} ${y - rise * 0.34} Q ${x} ${y + rise * 0.46} ${x - side * rr} ${y + rise * 0.66} Z`} fill={v(i % 2 ? "#6a5a2a" : "#566a28")} opacity={0.55} />
            <path d={`M ${x - side * rr} ${y + rise * 0.48} Q ${x} ${y + rise * 0.26} ${x + side * rr * 0.96} ${y - rise * 0.52}`} fill="none" stroke={v("#d8cf84")} strokeWidth={Math.max(1, bw * 0.05)} opacity={0.55} />
          </g>
        );
      })}
      {/* brown blotches and the dry papery foot */}
      {Array.from({ length: 12 }, (_, i) => {
        const t = 0.05 + hash(seed * 5 + i) * 0.7;
        return <ellipse key={i} cx={cx(t) + (hash(seed + i * 7) - 0.6) * wd(t) * 1.4} cy={-top * t} rx={bw * (0.08 + hash(i + seed) * 0.12)} ry={bw * (0.25 + hash(i * 3 + seed) * 0.5)} fill={v("#6e4a26")} opacity={0.4} />;
      })}
      <path d={strip(-1, -0.2, 0.2)} fill={v("#8a6a36")} opacity={0.38} />
      {[0.22, 0.46].map((t, i) => {
        const side = (i + seed) % 2 ? 1 : -1;
        const yy = -top * (t + (hash(seed * 3 + i) - 0.5) * 0.08);
        const x = cx(t) + side * wd(t) * 0.5;
        const L = h * (0.045 + hash(seed + i * 13) * 0.03);
        return (
          <g key={`peel${i}`}>
            <path d={`M ${x - side * bw * 0.5} ${yy + L * 0.75} Q ${x + side * bw * 0.45} ${yy + L * 0.25} ${x + side * bw * 0.58} ${yy - L * 0.55} Q ${x + side * bw * 0.1} ${yy - L * 0.3} ${x - side * bw * 0.3} ${yy - L * 0.05} Z`} fill={v(i % 2 ? "#b28c50" : "#c4a868")} stroke={v("#4c4a22")} strokeWidth={1.1} />
            <path d={`M ${x - side * bw * 0.35} ${yy + L * 0.55} Q ${x} ${yy + L * 0.1} ${x + side * bw * 0.55} ${yy - L * 0.4}`} fill="none" stroke={v("#7a5628")} strokeWidth={1} opacity={0.7} />
          </g>
        );
      })}
      <path d={`M ${-bw * 1.2} 2 Q ${-bw * 0.9} ${-h * 0.07} ${-bw * 0.55} ${-h * 0.13} Q ${-bw * 0.4} ${-h * 0.05} ${-bw * 0.1} ${-h * 0.025} Q ${bw * 0.2} ${-h * 0.09} ${bw * 0.75} ${-h * 0.11} Q ${bw * 0.85} ${-h * 0.04} ${bw * 1.25} 2 Z`} fill={v("#7c5c2e")} />
      <path d={`M ${bw * 0.2} 0 Q ${bw * 0.4} ${-h * 0.06} ${bw * 0.75} ${-h * 0.1} Q ${bw * 0.85} ${-h * 0.04} ${bw * 1.2} 2 Z`} fill={v("#b08c50")} />
    </g>
  );
};

export const GroveBanana: React.FC<{
  x: number; y: number; h: number; f?: number; seed?: number;
  /** 0 near, up to about 0.6 far */
  haze?: number;
  /** 1 or -1: hang a bunch on that side */
  bunch?: 1 | -1;
  ripe?: boolean;
  /** a young shoot at the foot on that side */
  sucker?: 1 | -1;
  shadow?: boolean;
  veins?: boolean;
  /** low young leaves wrapped round the foot */
  skirt?: boolean;
}> = ({ x, y, h, f = 0, seed = 1, haze = 0, bunch, ripe, sucker, shadow = true, veins = true, skirt }) => {
  const v = (c: string) => veil(c, haze);
  const top = h * (0.58 + hash(seed * 1.7) * 0.07);
  const bw = h * (0.048 + hash(seed * 2.9) * 0.012);
  const lean = (hash(seed * 4.3) - 0.5) * h * 0.09;
  const crownTilt = (hash(seed * 9.7) - 0.5) * 24;
  const leaf = (i: number) => {
    const L = FAN[i];
    const a = L.a + (hash(seed * 11 + i) - 0.5) * 28 + crownTilt;
    const len = L.l * (0.82 + hash(seed * 13 + i * 3) * 0.34);
    const sway = noise2D(`grove-leaf-${seed}`, f * 0.022, i * 0.7) * 1.1;
    const shape = leafShape(h, a, len, L.d * (0.75 + hash(seed * 17 + i) * 0.65));
    return (
      <g key={i} transform={`translate(${(lean + (L.a / 100) * bw * 0.5).toFixed(1)}, ${(-top - h * L.lift).toFixed(1)}) rotate(${sway.toFixed(2)})`}>
        <BananaLeaf c={shape.c} b={shape.b} w={h * L.w * (0.9 + hash(seed + i * 5) * 0.22)} seed={seed * 31 + i} tone={Math.min(3, L.t + (hash(seed * 5.5) > 0.5 ? 1 : 0))} haze={haze} tears={i >= 6 ? 1 : 4} veins={veins} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x}, ${y})`}>
      {shadow && <ellipse cx={-h * 0.03} cy={3} rx={h * 0.17} ry={h * 0.024} fill="#1f2c0e" opacity={0.34} />}
      {/* back leaves behind the stem */}
      {[0, 1, 2, 3].map(leaf)}
      <Stem h={h} top={top + h * 0.03} bw={bw} lean={lean} seed={seed} haze={haze} />
      {/* a dry leaf folded down along the stem */}
      {hash(seed * 6.1) > 0.35 && (
        <g transform={`translate(${lean * 0.8}, ${-top * 0.9})`}>
          <BananaLeaf c={[(seed % 2 ? 1 : -1) * h * 0.14, h * 0.02]} b={[(seed % 2 ? 1 : -1) * h * 0.12, h * 0.3]} w={h * 0.045} seed={seed + 77} tone={0} haze={haze} dry tears={5} veins={veins} />
        </g>
      )}
      {[4, 5].map(leaf)}
      {[6, 7].map(leaf)}
      {[8, 9].filter((i) => hash(seed * 8 + i) > 0.4).map(leaf)}
      {/* the crown's knot of leaf bases */}
      <path d={`M ${lean - bw * 0.58} ${-top + h * 0.05} Q ${lean - bw * 0.5} ${-top - h * 0.02} ${lean - bw * 0.15} ${-top - h * 0.05} Q ${lean + bw * 0.5} ${-top - h * 0.02} ${lean + bw * 0.58} ${-top + h * 0.05} Q ${lean} ${-top + h * 0.015} ${lean - bw * 0.58} ${-top + h * 0.05} Z`} fill={v("#a9b556")} />
      {skirt && [{ a: -66, l: 0.24, x: -1.0, y: 0.05 }, { a: 62, l: 0.22, x: 1.0, y: 0.04 }, { a: -26, l: 0.18, x: -0.5, y: 0.02 }].filter((_, i) => hash(seed * 12 + i) > 0.2).map((k, i) => {
        const shape = leafShape(h, k.a + (hash(seed + i * 19) - 0.5) * 22, k.l, 0.55);
        return (
          <g key={`sk${i}`} transform={`translate(${k.x * bw}, ${-h * k.y}) rotate(${(noise2D(`grove-skirt-${seed}`, f * 0.024, i) * 1.1).toFixed(2)})`}>
            <BananaLeaf c={shape.c} b={shape.b} w={h * 0.058} seed={seed * 53 + i} tone={(i + seed) % 3} haze={haze} tears={2} veins={veins} />
          </g>
        );
      })}
      {sucker && (
        <g transform={`translate(${sucker * bw * 2.4}, 3)`}>
          <path d={`M ${-bw * 0.42} 0 L ${-bw * 0.18} ${-h * 0.2} L ${bw * 0.18} ${-h * 0.2} L ${bw * 0.44} 0 Z`} fill={v("#8a9c46")} stroke={v("#4c4a22")} strokeWidth={1.3} />
          <path d={`M ${bw * 0.06} 0 L ${bw * 0.05} ${-h * 0.19} L ${bw * 0.18} ${-h * 0.2} L ${bw * 0.44} 0 Z`} fill={v("#bcc266")} />
          {[{ a: -30, l: 0.27 }, { a: 34, l: 0.24 }, { a: -4, l: 0.25 }, { a: 66, l: 0.17 }].map((k, i) => {
            const shape = leafShape(h, k.a, k.l, Math.abs(k.a) / 110);
            return (
              <g key={i} transform={`translate(0, ${-h * 0.18}) rotate(${(noise2D(`grove-sucker-${seed}`, f * 0.024, i) * 1.2).toFixed(2)})`}>
                <BananaLeaf c={shape.c} b={shape.b} w={h * 0.038} seed={seed * 41 + i} tone={2 + (i % 2)} haze={haze} tears={2} veins={veins} />
              </g>
            );
          })}
        </g>
      )}
      {bunch && (
        <g transform={`translate(${lean + bunch * bw * 0.3}, ${-top * 0.99}) rotate(${(noise2D(`grove-bunch-${seed}`, f * 0.02, 0) * 0.7).toFixed(2)})`}>
          <BananaBunch s={h / 520} side={bunch} haze={haze} ripe={ripe} />
        </g>
      )}
    </g>
  );
};
