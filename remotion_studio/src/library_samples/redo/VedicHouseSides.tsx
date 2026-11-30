/**
 * Vedic house side ranges. Left: a lower two-storey wing that comes forward from the front block, drawn in
 * perspective (its sunlit courtyard face recedes into the house; its end faces us). Right: the series compound
 * wall (BaidikBariDay) running out from the shaded end of the house. Ground-locked.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import {
  ArchDefs, ArchRing, BrickPattern, CREAM, CREAM_LIT, CREAM_SHADE, Damp, DeepArch, Mottle, Peepal, Plaster, ShutterWindow, Streaks,
} from "./VedicHouseKit";

const EYE = 600;
/** where the wing meets the front block, and its near corner */
const FAR_X = 412;
const K_NEAR = 1.2;
/** screen point on the wing's courtyard face: t 0 (far) to 1 (near), v = world height line at the far end */
const P = (t: number, v: number): [number, number] => {
  const k = 1 + (K_NEAR - 1) * t;
  return [FAR_X - (k - 1) * 1060, EYE + (v - EYE) * k];
};
const NEAR_X = P(1, EYE)[0];
const d = (pts: Array<[number, number]>) => `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`;
const strip = (v0: number, v1: number, out = 0) => {
  const a = P(0, v0);
  const b = P(1, v0);
  const c = P(1, v1);
  const e = P(0, v1);
  return d([a, [b[0] - out, b[1]], [c[0] - out, c[1]], e]);
};
/** a round-headed opening lying on the receding face */
const faceArch = (t0: number, t1: number, base: number, spring: number, rise: number, grow = 0) => {
  const tm = (t0 + t1) / 2;
  const half = (t1 - t0) / 2 + grow / 220;
  const top = Array.from({ length: 13 }, (_, i) => {
    const a = Math.PI * (i / 12);
    return P(tm - Math.cos(a) * half, spring - Math.sin(a) * (rise + grow));
  });
  return d([P(tm - half, base), ...top, P(tm + half, base)]);
};

/* heights at the far end of the wing: it stands a little lower than the front block */
const W = { top: 306, band: 446, floor: 872, foot: 922 };

export const VedicHouseWing: React.FC<{ f: number }> = ({ f }) => {
  const uid = `vhw${useId().replace(/:/g, "")}`;
  /** the end that faces us is drawn flat at the near depth */
  const k = K_NEAR;
  const yy = (v: number) => EYE + (v - EYE) * k;
  const X0 = -760;
  return (
    <g>
      <defs>
        <BrickPattern id={`${uid}-lit`} base="#d28a5e" />
        <BrickPattern id={`${uid}-end`} base="#b86e48" />
        <ArchDefs uid={uid} />
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a1608" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#3a1608" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* the corner where the two ranges meet lies in shade */}
      <rect x={FAR_X - 2} y={W.band - 200} width={34} height={W.floor - W.band + 200} fill="#3a1608" opacity={0.28} />

      {/* courtyard face, in the sun */}
      <path d={strip(W.top, W.floor)} fill={`url(#${uid}-lit)`} />
      <path d={strip(W.top + 14, W.top + 52)} fill="#3a1608" opacity={0.2} />
      {[[0.08, 0.36], [0.52, 0.86]].map(([a, b], i) => (
        <g key={a}>
          {/* upper window with green shutters */}
          <path d={faceArch(a + 0.02, b - 0.02, 424, 358, 30, 7)} fill={CREAM} />
          <path d={faceArch(a + 0.02, b - 0.02, 420, 358, 30)} fill="#24140c" />
          <path d={d([P(a + 0.025, 358), P((a + b) / 2 - 0.006, 358), P((a + b) / 2 - 0.006, 420), P(a + 0.025, 420)])} fill="#557a60" />
          {i === 0 && <path d={d([P((a + b) / 2 + 0.006, 358), P(b - 0.025, 358), P(b - 0.025, 420), P((a + b) / 2 + 0.006, 420)])} fill="#4a6c56" />}
          {Array.from({ length: 6 }, (_, j) => (
            <path key={j} d={`M ${P(a + 0.04, 364 + j * 10).join(" ")} L ${P((a + b) / 2 - 0.02, 364 + j * 10).join(" ")}`} stroke="#2a4234" strokeWidth={2.4} />
          ))}
          <path d={d([P(a - 0.02, 421), P(b + 0.02, 421), P(b + 0.02, 431), P(a - 0.02, 431)])} fill={CREAM} />
          {/* ground arch: ring, reveal, the veranda behind */}
          <path d={faceArch(a, b, W.floor - 4, 640, 62, 18)} fill="#ad6240" />
          {Array.from({ length: 9 }, (_, j) => {
            const th = Math.PI * ((j + 0.5) / 9);
            const tm = (a + b) / 2;
            const half = (b - a) / 2;
            const p0 = P(tm - Math.cos(th) * half, 640 - Math.sin(th) * 62);
            const p1 = P(tm - Math.cos(th) * (half + 0.08), 640 - Math.sin(th) * 80);
            return <path key={j} d={`M ${p0.join(" ")} L ${p1.join(" ")}`} stroke="#e2a276" strokeWidth={2} opacity={0.8} />;
          })}
          <path d={faceArch(a, b, W.floor - 4, 640, 62, 18)} fill="none" stroke={CREAM} strokeWidth={5} />
          <path d={faceArch(a, b, W.floor - 4, 640, 62)} fill="#c0764e" />
          <path d={faceArch(a + 0.075, b - 0.008, W.floor - 4, 650, 52, -5)} fill="#3a1f11" />
          <path d={faceArch(a + 0.15, b - 0.05, W.floor - 22, 690, 36, -8)} fill="#8a5a3c" />
          <path d={faceArch(a + 0.18, b - 0.075, W.floor - 22, 694, 30, -12)} fill="#1c0f08" />
          <path d={d([P(a + 0.075, W.floor - 4), P(a + 0.12, W.floor - 24), P(b - 0.03, W.floor - 24), P(b - 0.008, W.floor - 4)])} fill="#8a5a3c" />
          {[a - 0.03, b + 0.03].map((t) => (
            <path key={t} d={d([P(t - 0.055, 638), P(t + 0.055, 638), P(t + 0.055, 650), P(t - 0.055, 650)])} fill={CREAM} />
          ))}
        </g>
      ))}
      <path d={strip(W.band, W.band + 22, 3)} fill={CREAM} />
      <path d={strip(W.band, W.band + 6, 4)} fill={CREAM_LIT} />
      <path d={strip(W.band + 22, W.band + 40)} fill="#3a1608" opacity={0.3} />
      <path d={strip(W.top - 4, W.top + 16, 5)} fill={CREAM} />
      <path d={strip(W.top - 4, W.top + 2, 6)} fill={CREAM_LIT} />
      <path d={strip(W.top - 42, W.top - 4)} fill="#c67c54" />
      <path d={strip(W.top - 52, W.top - 40, 5)} fill={CREAM} />
      <path d={strip(W.floor - 6, W.floor + 8, 5)} fill={CREAM} />
      <path d={strip(W.floor + 8, W.foot)} fill="#a45e3c" />
      <path d={strip(W.floor + 8, W.floor + 18)} fill="#3a1608" opacity={0.28} />

      {/* the end of the wing, facing us */}
      <rect x={X0} y={yy(W.top)} width={NEAR_X - X0} height={yy(W.floor) - yy(W.top)} fill={`url(#${uid}-end)`} />
      <rect x={NEAR_X - 12} y={yy(W.top - 42)} width={12} height={yy(W.foot) - yy(W.top - 42)} fill="#eaa876" />
      <Mottle x0={-460} x1={NEAR_X} y0={yy(W.top)} y1={yy(W.floor)} n={30} seed={301} />
      <Plaster x={NEAR_X - 66} y={yy(500)} w={34} h={42} seed={51} o={0.55} />
      <Plaster x={-120} y={yy(840)} w={54} h={40} seed={57} o={0.5} />
      <Plaster x={-250} y={yy(360)} w={60} h={36} seed={63} o={0.5} />
      <Streaks x0={-420} x1={NEAR_X - 20} y={yy(W.top + 14)} n={14} len={110} seed={83} />
      <Streaks x0={-420} x1={NEAR_X - 20} y={yy(W.band + 22)} n={12} len={96} seed={91} />
      {[-48, -262, -480].map((cx, i) => (
        <g key={cx}>
          <ShutterWindow cx={cx} base={yy(424)} w={80} h={150} open={i === 1 ? 1 : 0} />
          <DeepArch uid={uid} cx={cx} base={yy(W.floor) - 4} spring={yy(626)} r={86} back={i === 0 ? "window" : "door"} seed={31 + i} depth={0.9} />
          <ArchRing cx={cx} spring={yy(626)} r={86} t={19} seed={201 + i * 13} />
        </g>
      ))}
      {[
        { v: W.band, h: 26 },
        { v: W.top - 4, h: 24 },
      ].map((c) => (
        <g key={c.v}>
          <rect x={X0} y={yy(c.v) + c.h} width={NEAR_X - X0} height={30} fill={`url(#${uid}-eave)`} />
          <rect x={X0} y={yy(c.v)} width={NEAR_X - X0 + 7} height={c.h} fill={CREAM} />
          <rect x={X0} y={yy(c.v)} width={NEAR_X - X0 + 12} height={7} fill={CREAM_LIT} />
          <rect x={X0} y={yy(c.v) + c.h - 6} width={NEAR_X - X0 + 4} height={6} fill={CREAM_SHADE} />
        </g>
      ))}
      <rect x={X0} y={yy(W.top - 42)} width={NEAR_X - X0} height={yy(W.top - 4) - yy(W.top - 42)} fill="#bd744e" />
      <rect x={X0} y={yy(W.top - 52)} width={NEAR_X - X0 + 7} height={13} fill={CREAM} />
      {[NEAR_X - 16, -150, -370].map((px) => (
        <g key={px}>
          <rect x={px - 13} y={yy(W.top - 66)} width={26} height={yy(W.top - 4) - yy(W.top - 66)} fill="#c97f56" />
          <rect x={px - 13} y={yy(W.top - 66)} width={8} height={yy(W.top - 4) - yy(W.top - 66)} fill="#8a4a30" opacity={0.5} />
          <rect x={px - 18} y={yy(W.top - 74)} width={36} height={12} fill={CREAM} />
          <path d={`M ${px - 11} ${yy(W.top - 74)} q 11 -22 22 0 Z`} fill="#bd704a" />
        </g>
      ))}
      <Peepal x={NEAR_X - 96} y={yy(W.top - 52)} s={0.86} f={f + 31} />
      <rect x={X0} y={yy(W.floor) - 6} width={NEAR_X - X0 + 8} height={18} fill={CREAM} />
      <rect x={X0} y={yy(W.floor) + 12} width={NEAR_X - X0} height={yy(W.foot) - yy(W.floor) - 12} fill={`url(#${uid}-end)`} />
      <rect x={X0} y={yy(W.floor) + 12} width={NEAR_X - X0} height={14} fill="#3a1608" opacity={0.3} />
      <Damp x0={X0 + 200} x1={NEAR_X} y={yy(W.foot) - 2} seed={95} h={40} />
    </g>
  );
};

export const VedicCompoundWall: React.FC<{ f: number }> = ({ f }) => {
  const uid = `vhc${useId().replace(/:/g, "")}`;
  const X0 = 1588;
  const X1 = 2760;
  const top = 752;
  const base = 890;
  return (
    <g>
      <defs>
        <BrickPattern id={`${uid}-brick`} base="#c47c56" />
      </defs>
      <rect x={X0} y={top} width={X1 - X0} height={base - top} fill={`url(#${uid}-brick)`} />
      <Mottle x0={X0} x1={X1} y0={top} y1={base} n={26} seed={331} />
      {/* the house throws its corner's shade away to the left; the wall's own foot stays damp */}
      <Plaster x={1720} y={822} w={52} h={30} seed={111} o={0.55} />
      <Plaster x={2060} y={796} w={42} h={26} seed={117} o={0.5} />
      <Streaks x0={X0} x1={X1} y={top + 10} n={26} len={70} seed={121} />
      <rect x={X0} y={top - 3} width={X1 - X0} height={14} fill={CREAM} />
      <rect x={X0} y={top - 5} width={X1 - X0} height={5} fill={CREAM_LIT} />
      <rect x={X0} y={top + 11} width={X1 - X0} height={14} fill="#3a1608" opacity={0.28} />
      <path d={`M ${X0} ${top - 5} ${Array.from({ length: 60 }, (_, i) => `q 10 ${-5 - hash(i) * 7} 20 0`).join(" ")} Z`} fill="#8a5034" opacity={0.7} />
      {[1750, 1982, 2230, 2480].map((px) => (
        <g key={px}>
          <rect x={px - 22} y={top - 24} width={9} height={base - top + 24} fill="#4a1e0c" opacity={0.28} />
          <rect x={px - 14} y={top - 24} width={30} height={base - top + 24} fill="#c9825a" />
          <rect x={px + 9} y={top - 24} width={7} height={base - top + 24} fill="#eaa876" />
          <rect x={px - 19} y={top - 34} width={40} height={12} fill={CREAM} />
          <path d={`M ${px - 12} ${top - 34} q 13 -24 26 0 Z`} fill="#b46a46" />
          <circle cx={px + 1} cy={top - 48} r={5} fill={CREAM} />
        </g>
      ))}
      <rect x={X0} y={base - 12} width={X1 - X0} height={14} fill="#9a5a3a" />
      <Damp x0={X0} x1={X1} y={base - 1} seed={131} h={36} />
      <Peepal x={1886} y={top - 2} s={0.6} f={f + 5} />
    </g>
  );
};
