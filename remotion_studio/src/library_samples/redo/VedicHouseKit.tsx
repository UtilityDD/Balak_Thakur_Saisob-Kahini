/**
 * Vedic house parts shared by the front block and the side ranges: the series colours (BaidikBariDay: warm brick,
 * cream bands, arched arcade, green louvred upper windows, terrace railing), brick courses, deep arches and
 * weathering. SVG only; sun from the right.
 */
import React from "react";
import { hash } from "../../cinematic/core/anim";

export const BRICK = "#cd8157";
export const BRICK_LIT = "#dc9668";
export const BRICK_SHADE = "#9a5638";
export const MORTAR = "#9c5532";
export const CREAM = "#eed3ac";
export const CREAM_LIT = "#fbe8c8";
export const CREAM_SHADE = "#b08a68";
export const DEEP = "#2a160d";
export const SHUTTER = "#4a6c56";
export const SHUTTER_DARK = "#2a4234";

/** the one-point perspective used for arch depth: openings recede toward this point */
export const VP = { x: 930, y: 640 };

/** hand-laid thin bricks: low contrast, so the wall reads as brick and not as tiles */
export const BrickPattern: React.FC<{ id: string; base?: string }> = ({ id, base = BRICK }) => (
  <pattern id={id} width={112} height={44} patternUnits="userSpaceOnUse">
    <rect width={112} height={44} fill={base} />
    {Array.from({ length: 4 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => {
        const k = hash(r * 13 + c * 7 + 3);
        const x = c * 28 - (r % 2) * 14;
        return <rect key={`${r}-${c}`} x={x + 1} y={r * 11 + 1} width={26} height={9} fill={k > 0.5 ? "#f2b080" : "#7c3a1e"} opacity={0.05 + Math.abs(k - 0.5) * 0.34} />;
      }),
    )}
    {[0, 11, 22, 33, 44].map((y) => (
      <path key={y} d={`M 0 ${y} H 112`} stroke={MORTAR} strokeWidth={1.1} opacity={0.62} />
    ))}
    {Array.from({ length: 4 }, (_, r) =>
      [0, 1, 2, 3, 4].map((c) => <path key={`${r}${c}`} d={`M ${c * 28 + (r % 2) * 14} ${r * 11} v 11`} stroke={MORTAR} strokeWidth={1} opacity={0.55} />),
    )}
  </pattern>
);

/** round arch outline: foot (cx, base), springing line `spring`, radius r */
export const archPath = (cx: number, base: number, spring: number, r: number) =>
  `M ${cx - r} ${base} L ${cx - r} ${spring} A ${r} ${r} 0 0 1 ${cx + r} ${spring} L ${cx + r} ${base} Z`;

/** a ring of rubbed brick voussoirs with a cream hood mould over it */
export const ArchRing: React.FC<{ cx: number; spring: number; r: number; t?: number; seed: number }> = ({ cx, spring, r, t = 17, seed }) => {
  const n = Math.max(9, Math.round(r / 7));
  const at = (a: number, rr: number) => `${(cx - Math.cos(a) * rr).toFixed(1)} ${(spring - Math.sin(a) * rr).toFixed(1)}`;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a0 = (i / n) * Math.PI;
        const a1 = ((i + 1) / n) * Math.PI;
        const k = hash(seed + i * 5);
        return (
          <path key={i} d={`M ${at(a0, r)} L ${at(a0, r + t)} A ${r + t} ${r + t} 0 0 1 ${at(a1, r + t)} L ${at(a1, r)} A ${r} ${r} 0 0 0 ${at(a0, r)} Z`} fill={k > 0.66 ? BRICK_LIT : k > 0.3 ? "#c0714a" : "#a85f3e"} stroke="#7a4028" strokeWidth={1} />
        );
      })}
      <path d={`M ${cx - r - t - 3} ${spring} A ${r + t + 3} ${r + t + 3} 0 0 1 ${cx + r + t + 3} ${spring}`} fill="none" stroke={CREAM} strokeWidth={6} />
      <path d={`M ${cx} ${spring - r - t - 5} A ${r + t + 5} ${r + t + 5} 0 0 1 ${cx + r + t + 5} ${spring}`} fill="none" stroke={CREAM_LIT} strokeWidth={2} />
      <path d={`M ${cx - r - t + 1} ${spring + 3} A ${r + t} ${r + t} 0 0 1 ${cx + r + t - 3} ${spring}`} fill="none" stroke="#4a2012" strokeWidth={1.4} opacity={0.4} />
    </g>
  );
};

/**
 * A deep veranda arch: the wall's thickness shows as a reveal (the jamb nearest the vanishing point is hidden),
 * and behind it a shaded veranda with a back wall, an inner doorway or window and a floor running back.
 */
export const DeepArch: React.FC<{
  uid: string;
  cx: number;
  base: number;
  spring: number;
  r: number;
  depth?: number;
  back?: "door" | "window" | "hall" | "plain";
  seed: number;
}> = ({ uid, cx, base, spring, r, depth = 1, back = "window", seed }) => {
  const dx = Math.max(-34, Math.min(34, (VP.x - cx) * 0.075)) * depth + (Math.abs(cx - VP.x) < 80 ? 14 : 0);
  const lit = dx > 0; // the left jamb shows; it faces right, into the sun
  const id = `${uid}-a${seed}`;
  const inner = archPath(cx + dx, base - 14, spring + 22, r - 4);
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={archPath(cx, base, spring, r)} />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d={inner} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {/* reveal: the thickness of the wall */}
        <path d={archPath(cx, base, spring, r)} fill={lit ? "#b8714b" : "#6e3a24"} />
        <rect x={cx - r} y={spring - r} width={r * 2} height={r * 0.95} fill="#3a1a0e" opacity={0.42} />
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} d={`M ${cx - r} ${base - i * 24} H ${cx + r}`} stroke="#4a2414" strokeWidth={1.1} opacity={0.34} />
        ))}
        {/* the veranda inside */}
        <g clipPath={`url(#${id}-b)`}>
          <rect x={cx - r - 50} y={spring - r - 20} width={r * 2 + 100} height={base - spring + r + 40} fill={`url(#${uid}-room)`} />
          {back === "door" && (
            <g>
              <path d={archPath(cx + dx * 1.5, base - 30, spring + 84, r * 0.66)} fill="#7a4a30" />
              <path d={archPath(cx + dx * 1.5, base - 30, spring + 90, r * 0.56)} fill="#150b06" />
              {/* the two leaves, open inward */}
              {[-1, 1].map((sd) => {
                const x0 = cx + dx * 1.5 + sd * r * 0.56;
                const x1 = x0 - sd * r * 0.24;
                return (
                  <g key={sd}>
                    <path d={`M ${x0} ${base - 30} L ${x0} ${spring + 90} L ${x1} ${spring + 102} L ${x1} ${base - 44} Z`} fill={sd < 0 ? "#6b4226" : "#4e2f1a"} />
                    {[0.26, 0.52, 0.78].map((k) => (
                      <path key={k} d={`M ${x0} ${spring + 90 + (base - spring - 120) * k} L ${x1} ${spring + 102 + (base - spring - 146) * k}`} stroke="#2a180c" strokeWidth={2.4} />
                    ))}
                  </g>
                );
              })}
              <path d={`M ${cx + dx * 1.5 - r * 0.66} ${base - 30} h ${r * 1.32} v 9 h ${-r * 1.32} Z`} fill="#8a5c3a" />
            </g>
          )}
          {back === "window" && (
            <g transform={`translate(${cx + dx * 1.6}, ${spring + 84})`}>
              <path d={archPath(0, 92, 28, 30)} fill="#8a5a3c" />
              <path d={archPath(0, 86, 28, 23)} fill="#160c07" />
              <rect x={-23} y={28} width={16} height={58} fill={SHUTTER_DARK} />
              {[-8, 2, 12].map((bx) => <rect key={bx} x={bx} y={8} width={3} height={78} fill="#5a3a22" />)}
              <rect x={-34} y={86} width={68} height={7} fill={CREAM_SHADE} opacity={0.75} />
            </g>
          )}
          {back === "hall" && (
            <g transform={`translate(${cx + dx * 1.5}, ${base - 30})`}>
              <path d={archPath(0, 0, -150, r * 0.52)} fill="#8a5538" />
              <path d={archPath(0, 0, -150, r * 0.4)} fill="#1a0e08" />
              <path d={archPath(r * 0.1, 0, -128, r * 0.2)} fill="#74492f" opacity={0.7} />
            </g>
          )}
          {/* floor running back, and a slant of sun reaching in from the right */}
          <path d={`M ${cx - r - 40} ${base} L ${cx - r - 10} ${base - 34} L ${cx + r + 10} ${base - 34} L ${cx + r + 40} ${base} Z`} fill="#8a5a3c" />
          <path d={`M ${cx - r - 20} ${base - 22} H ${cx + r + 20}`} stroke="#5a341e" strokeWidth={1.4} opacity={0.5} />
          <path d={`M ${cx + r * 0.9} ${base} L ${cx + r * 0.1} ${base - 30} L ${cx + r * 0.7} ${base - 32} L ${cx + r * 1.6} ${base} Z`} fill="#f0b478" opacity={0.3} />
          <rect x={cx - r - 50} y={spring - r} width={r * 2 + 100} height={r + 120} fill={`url(#${uid}-shade)`} />
        </g>
        {/* soft inner shadow under the soffit and down the sunward jamb */}
        <path d={`M ${cx - r} ${spring} A ${r} ${r} 0 0 1 ${cx + r} ${spring}`} fill="none" stroke="#1c0c04" strokeWidth={13} opacity={0.34} />
        <path d={`M ${cx + r - 3} ${spring} V ${base}`} stroke="#1c0c04" strokeWidth={9} opacity={0.28} />
      </g>
      <path d={archPath(cx, base, spring, r)} fill="none" stroke="#6a3420" strokeWidth={1.6} />
    </g>
  );
};

/** gradients the deep arches share */
export const ArchDefs: React.FC<{ uid: string }> = ({ uid }) => (
  <>
    <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#4a2a1a" />
      <stop offset="100%" stopColor="#6c422a" />
    </linearGradient>
    <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#100602" stopOpacity={0.72} />
      <stop offset="100%" stopColor="#100602" stopOpacity={0} />
    </linearGradient>
  </>
);

/** upper-storey window: cream hood, arched opening, green louvred shutters (the series house) */
export const ShutterWindow: React.FC<{ cx: number; base: number; w?: number; h?: number; open?: -1 | 0 | 1 }> = ({ cx, base, w = 66, h = 140, open = 0 }) => {
  const r = w / 2;
  const spring = base - h + r;
  const leaf = (sd: -1 | 1, swung: boolean) => {
    const x = sd < 0 ? cx - r + 2 : cx + 1;
    const lw = r - 3;
    return swung ? (
      // swung out against the wall
      <g>
        <path d={`M ${cx + sd * r} ${spring + 2} L ${cx + sd * (r + 19)} ${spring + 9} L ${cx + sd * (r + 19)} ${base - 1} L ${cx + sd * r} ${base - 3} Z`} fill={sd > 0 ? "#5c8268" : SHUTTER} stroke={SHUTTER_DARK} strokeWidth={1.4} />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M ${cx + sd * (r + 2)} ${spring + 12 + i * ((base - spring - 20) / 9)} L ${cx + sd * (r + 17)} ${spring + 17 + i * ((base - spring - 24) / 9)}`} stroke={SHUTTER_DARK} strokeWidth={2} />
        ))}
      </g>
    ) : (
      <g>
        <rect x={x} y={spring} width={lw} height={base - spring - 2} fill={sd > 0 ? "#557a60" : SHUTTER} />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M ${x + 3} ${spring + 8 + i * ((base - spring - 14) / 10)} h ${lw - 6}`} stroke={SHUTTER_DARK} strokeWidth={2.6} />
        ))}
        <rect x={x} y={spring} width={lw} height={base - spring - 2} fill="none" stroke={SHUTTER_DARK} strokeWidth={1.6} />
      </g>
    );
  };
  return (
    <g>
      <path d={archPath(cx - 3, base + 2, spring, r + 9)} fill="#5a2a16" opacity={0.3} />
      <path d={archPath(cx, base, spring, r + 8)} fill={CREAM} />
      <path d={archPath(cx, base, spring, r)} fill="#24140c" />
      {/* fan light over the shutters */}
      {[-60, -30, 0, 30, 60].map((a) => (
        <path key={a} d={`M ${cx} ${spring} L ${cx + Math.sin((a * Math.PI) / 180) * r} ${spring - Math.cos((a * Math.PI) / 180) * r}`} stroke="#4a6c56" strokeWidth={2.6} />
      ))}
      <path d={`M ${cx - r} ${spring} h ${w}`} stroke={CREAM_SHADE} strokeWidth={4} />
      {leaf(-1, open === -1)}
      {leaf(1, open === 1)}
      <path d={`M ${cx - r - 12} ${spring - 4} A ${r + 12} ${r + 12} 0 0 1 ${cx + r + 12} ${spring - 4}`} fill="none" stroke={CREAM_LIT} strokeWidth={4.5} />
      <rect x={cx - r - 14} y={base - 1} width={w + 28} height={9} fill={CREAM} />
      <rect x={cx - r - 14} y={base - 1} width={w + 28} height={2.5} fill={CREAM_LIT} />
      <rect x={cx - r - 11} y={base + 8} width={w + 20} height={5} fill="#5a2a16" opacity={0.34} />
    </g>
  );
};

/** what is left of the old lime plaster: it breaks away course by course, so its edge is stepped */
export const Plaster: React.FC<{ x: number; y: number; w: number; h: number; seed: number; o?: number }> = ({ x, y, w, h, seed, o = 0.6 }) => {
  const rows = Math.max(3, Math.round((h * 2) / 11));
  const runs = Array.from({ length: rows }, (_, i) => {
    const t = (i + 0.5) / rows;
    const half = w * Math.sqrt(Math.max(0.14, 1 - Math.pow(2 * t - 1, 2))) * (0.55 + hash(seed + i * 7) * 0.65);
    const mid = x + Math.sin(i * 0.8 + seed) * w * 0.24;
    return { x0: mid - half, x1: mid + half + (hash(seed + i * 3) - 0.5) * 14, y: y - h + i * 11 };
  });
  return (
    <g>
      {runs.map((r, i) => (
        <g key={i}>
          <rect x={r.x0} y={r.y} width={r.x1 - r.x0} height={11.4} rx={3} fill="#e6caa2" opacity={o * 0.86} />
          <path d={`M ${r.x0 + 3} ${r.y + 11} H ${r.x1 - 3}`} stroke="#a8764e" strokeWidth={0.9} opacity={0.4} />
          {/* a bare brick or two showing through */}
          {hash(seed + i * 19) > 0.56 && <rect x={r.x0 + (r.x1 - r.x0) * hash(seed + i * 23) * 0.7} y={r.y + 1.5} width={22} height={8} rx={1} fill="#b86a44" opacity={0.75} />}
        </g>
      ))}
    </g>
  );
};

/** soft dark and pale blooms on old brickwork, so a long wall is never one flat colour */
export const Mottle: React.FC<{ x0: number; x1: number; y0: number; y1: number; n: number; seed: number }> = ({ x0, x1, y0, y1, n, seed }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const k = hash(seed + i * 17);
      return (
        <ellipse key={i} cx={x0 + 30 + hash(seed + i * 5) * (x1 - x0 - 60)} cy={y0 + 20 + hash(seed + i * 11) * (y1 - y0 - 40)} rx={16 + k * 30} ry={9 + hash(seed + i) * 16} fill={k > 0.5 ? "#6a2c14" : "#f6b888"} opacity={0.09} />
      );
    })}
  </g>
);

/** rain streaks running down from a cornice */
export const Streaks: React.FC<{ x0: number; x1: number; y: number; n: number; len: number; seed: number }> = ({ x0, x1, y, n, len, seed }) => (
  <g opacity={0.2}>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + hash(seed + i * 11) * (x1 - x0);
      const l = len * (0.35 + hash(seed + i * 3) * 0.75);
      const w = 3 + hash(seed + i * 5) * 7;
      return <path key={i} d={`M ${x} ${y} q ${w} ${l * 0.4} ${w * 0.2} ${l} q ${-w * 0.9} ${-l * 0.5} ${-w * 0.7} ${-l} Z`} fill="#4a2c18" />;
    })}
  </g>
);

/** green-black damp and moss creeping up from the foot of a wall */
export const Damp: React.FC<{ x0: number; x1: number; y: number; seed: number; h?: number }> = ({ x0, x1, y, seed, h = 30 }) => (
  <g>
    {Array.from({ length: Math.round((x1 - x0) / 13) }, (_, i) => {
      const x = x0 + i * 13 + hash(seed + i) * 9;
      const lift = Math.pow(hash(seed + i * 7), 2) * h;
      return <ellipse key={i} cx={x} cy={y - lift * 0.5} rx={5 + hash(seed + i * 3) * 10} ry={3 + lift * 0.42} fill={["#586a34", "#6f8040", "#4a4a2c"][i % 3]} opacity={0.34} />;
    })}
  </g>
);

/** a young peepal rooted in old brickwork */
export const Peepal: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${(Math.sin(f * 0.05) * 1.4).toFixed(2)})`}>
    <path d="M 0 0 Q 4 -16 16 -28 M 2 -9 Q -10 -20 -18 -28 M 0 2 q -3 14 -9 30 M 1 1 q 6 12 5 24" stroke="#5a4a2a" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    {Array.from({ length: 34 }, (_, i) => {
      const lx = (hash(i * 3 + 1) - 0.5) * 56;
      const ly = -29 + (hash(i * 5 + 2) - 0.5) * 24;
      return <ellipse key={i} cx={lx} cy={ly} rx={7} ry={4.2} fill={["#4c7a30", "#6a9a40", "#8cb552"][i % 3]} transform={`rotate(${(hash(i) - 0.5) * 90} ${lx} ${ly})`} />;
    })}
  </g>
);
