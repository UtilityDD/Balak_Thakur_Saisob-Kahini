/**
 * BananaGroveLife — grove-floor props for the Krishnanagar kachari banana grove.
 * SVG only. No people, no house, no banana trunks (those are BananaGroveArch / Mid).
 * VillageYardLife is added by the sample; these flowers are the small path-edge clumps only.
 *
 * `y` is the ground (the sample passes ROOM_GROUND, 930). Every hoof, peg, leaf
 * and flower base sits on that line. Plants sway at most 1.6°. The cow's feet
 * stay planted; only the tail and the near ear move.
 *
 * Kept clear of the path, world x 960–1320 (Balak stands there). Nothing in this
 * file enters that band.
 *
 *   tied cow     barrel on the ground at world x = 778, facing the path
 *                hooves (local x) −46, −18, 30, 52 — all with the sole on y = 0
 *                muzzle stops near world x 905; the eye sits about 126px above y
 *   bamboo peg   world x = 924, rope from the halter, slack, still
 *   path flowers left lip x = 944 (jui and shiuli, crown inside x 932–956);
 *                right lip x = 1348 (tagar) and x = 1404 (aparajita).
 *                Crowns sway from the stem; the aparajita stake stays put
 *   fallen leaves world x 572, 868, 1532, 1904, lying on the ground
 *
 * No door in this file. The empty standing span is the path, world x 960–1320,
 * on the ground line.
 */
import React from "react";
import { noise1 } from "../../cinematic/core/anim";

const INK = "#3A2618";

/** Barrel ground-point. The whole cow, including the tail, stays left of x 960. */
const COW_X = 778;
/** Stake the halter is tied to. Still left of the path. */
const PEG_X = 924;

/**
 * Crown lean in degrees. sin is ±1 and noise1 is ±1, so the raw sum stays
 * inside ±1.45; the clamp is the guarantee foliage never passes 1.6°.
 */
const swayDeg = (f: number, seed: number) => {
  const raw = Math.sin(f * 0.026 + seed * 0.47) * 1.05 + noise1(f * 0.015, seed + 5) * 0.4;
  if (raw > 1.6) return 1.6;
  if (raw < -1.6) return -1.6;
  return raw;
};

/** Slow tail swish. The dock is the pivot, so the hooves do not move. */
const tailDeg = (f: number, seed: number) => {
  const raw = Math.sin(f * 0.041 + seed * 0.2) * 5.2 + noise1(f * 0.018, seed + 13) * 1.4;
  if (raw > 6.5) return 6.5;
  if (raw < -6.5) return -6.5;
  return raw;
};

/** Near ear only. A degree or two, from the base. */
const earDeg = (f: number, seed: number) => Math.sin(f * 0.037 + seed * 1.1) * 1.5;

const StarBloom: React.FC<{ n: number; len: number; wide: number; fill: string; eye: string }> = ({
  n,
  len,
  wide,
  fill,
  eye,
}) => (
  <g>
    {Array.from({ length: n }, (_, k) => (
      <ellipse
        key={k}
        cx={0}
        cy={-len * 0.55}
        rx={wide}
        ry={len}
        fill={fill}
        stroke={INK}
        strokeWidth={0.25}
        strokeOpacity={0.35}
        transform={`rotate(${(k * 360) / n})`}
      />
    ))}
    <circle r={len * 0.32} fill={eye} />
  </g>
);

/** Jui stars and one shiuli (white petals, orange tube) at the left lip of the path. */
const PathEdgeJuiShiuli: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed);
  return (
    <g>
      <ellipse cx={0} cy={2} rx={12} ry={2.6} fill="#1e2a12" opacity={0.18} />
      <path d="M -5 0 Q -6 -7 -4 -12" stroke="#3d6a32" strokeWidth={1.35} fill="none" strokeLinecap="round" />
      <path d="M 4 0 Q 5 -6 3 -12" stroke="#2f5c2c" strokeWidth={1.2} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${deg.toFixed(2)} 0 -12)`}>
        <ellipse cx={-6} cy={-18} rx={6} ry={3.2} fill="#3e823c" transform="rotate(-28 -6 -18)" />
        <ellipse cx={7} cy={-16} rx={5.5} ry={2.8} fill="#2f6a32" transform="rotate(24 7 -16)" />
        <g transform="translate(-6 -26)">
          <StarBloom n={5} len={3.6} wide={1.35} fill="#f7f4ee" eye="#e2b43a" />
        </g>
        <g transform="translate(6 -30) scale(0.86)">
          <StarBloom n={5} len={3.6} wide={1.35} fill="#f7f4ee" eye="#e2b43a" />
        </g>
        <g transform="translate(0 -21)">
          <path d="M 0 2.2 L 1.3 -3.2 L 0 -6.4 L -1.3 -3.2 Z" fill="#e07028" />
          <StarBloom n={5} len={3.3} wide={1.45} fill="#fbf8f2" eye="#e07028" />
        </g>
      </g>
    </g>
  );
};

/** Low tagar: white pinwheels, yellow eye. The rim of the path, not a shrub. */
const PathEdgeTagar: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed + 2);
  return (
    <g>
      <ellipse cx={0} cy={2} rx={14} ry={2.8} fill="#1e2a12" opacity={0.18} />
      <path d="M -4 0 Q -5 -8 -2 -14" stroke="#3a6230" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <path d="M 4 0 Q 6 -7 3 -13" stroke="#2f6a32" strokeWidth={1.25} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${deg.toFixed(2)} 0 -13)`}>
        <ellipse cx={-5} cy={-20} rx={6.5} ry={3.4} fill="#246038" transform="rotate(-20 -5 -20)" />
        <ellipse cx={6} cy={-18} rx={5.5} ry={3} fill="#2e8a48" transform="rotate(22 6 -18)" />
        <g transform="translate(-5 -28)">
          <StarBloom n={5} len={5.2} wide={2} fill="#fbf8f2" eye="#e6b434" />
        </g>
        <g transform="translate(6 -24) scale(0.82)">
          <StarBloom n={5} len={5.2} wide={2} fill="#fbf8f2" eye="#e6b434" />
        </g>
      </g>
    </g>
  );
};

/** Aparajita on a short stake. The stake stays planted; the vine sways. */
const PathEdgeAparajita: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed + 4);
  return (
    <g>
      <ellipse cx={1} cy={2} rx={5} ry={1.6} fill="#2a1a0c" opacity={0.2} />
      <rect x={-1.2} y={-36} width={2.4} height={36} rx={1} fill="#8a6a40" stroke={INK} strokeWidth={0.35} />
      <path d="M -0.4 -34 L -0.4 -2" stroke="#c4a878" strokeWidth={0.45} opacity={0.7} />
      <g transform={`rotate(${deg.toFixed(2)} 0 -8)`}>
        <path d="M 0 -8 Q -8 -20 -5 -34" stroke="#2f6a32" strokeWidth={1.25} fill="none" strokeLinecap="round" />
        <path d="M 0 -14 Q 7 -24 4 -32" stroke="#3a7a38" strokeWidth={1.05} fill="none" strokeLinecap="round" />
        <ellipse cx={-7} cy={-22} rx={5} ry={2.4} fill="#3e823c" transform="rotate(-36 -7 -22)" />
        <g transform="translate(-6 -32) rotate(-14)">
          <ellipse cx={0} cy={-5} rx={3.4} ry={5.6} fill="#3a4ec8" />
          <ellipse cx={0} cy={-1.6} rx={2.1} ry={3.2} fill="#f4f0ff" />
          <path d="M -3.2 1.2 Q 0 4.2 3.2 1.2" stroke="#2a6a30" strokeWidth={1} fill="none" />
        </g>
        <g transform="translate(5 -24) rotate(16)">
          <ellipse cx={0} cy={-4} rx={2.8} ry={4.6} fill="#5a6ae0" />
          <ellipse cx={0} cy={-1.2} rx={1.7} ry={2.6} fill="#f7f4ff" />
        </g>
      </g>
    </g>
  );
};

/** A banana leaf lying flat. Long in x, thin in y, so it reads as on the ground. */
const FallenLeaf: React.FC<{
  x: number;
  dy: number;
  rot: number;
  tone: "green" | "gold" | "dry";
  len?: number;
  torn?: boolean;
}> = ({ x, dy, rot, tone, len = 34, torn = false }) => {
  const fill = tone === "green" ? "#6e9a46" : tone === "gold" ? "#d2b15a" : "#a67c42";
  const rib = tone === "dry" ? "#6a4c28" : "#3a5a22";
  const half = len / 2;
  return (
    <g transform={`translate(${x} ${dy}) rotate(${rot})`}>
      <ellipse cx={2} cy={2.2} rx={half * 0.85} ry={2.4} fill="#2a1a0c" opacity={0.14} />
      <path
        d={`M ${-half} 0.6 C ${-half * 0.35} -4.2 ${half * 0.4} -4.6 ${half} 0.2 C ${half * 0.45} 3.6 ${-half * 0.3} 3.4 ${-half} 0.6 Z`}
        fill={fill}
        stroke={INK}
        strokeWidth={0.45}
        strokeLinejoin="round"
      />
      <path d={`M ${-half + 4} 0.4 L ${half - 3} 0.2`} stroke={rib} strokeWidth={0.55} fill="none" />
      {[-0.45, -0.15, 0.15, 0.4].map((u) => (
        <path
          key={u}
          d={`M ${u * len} 0.2 Q ${u * len + 4} -1.6 ${u * len + 7} -0.2`}
          stroke={rib}
          strokeWidth={0.35}
          fill="none"
          opacity={0.55}
        />
      ))}
      {torn && (
        <path
          d={`M ${half * 0.35} -3.2 L ${half * 0.62} -1.4 L ${half * 0.48} 1.6 L ${half * 0.22} 0.4 Z`}
          fill="#8a6238"
          opacity={0.85}
        />
      )}
    </g>
  );
};

/**
 * One planted leg. The hoof ellipse is centred so its sole is exactly y = 0.
 * Far legs are drawn under the barrel; near legs start at the belly line.
 */
const PlantedLeg: React.FC<{
  hipX: number;
  hipY: number;
  kneeX: number;
  hoofX: number;
  thick: number;
  fill: string;
}> = ({ hipX, hipY, kneeX, hoofX, thick, fill }) => {
  const t = thick / 2;
  return (
    <g>
      <path
        d={`M ${hipX - t} ${hipY} Q ${kneeX - t * 0.8} -26 ${hoofX - 5.4} -2.2 L ${hoofX + 5.4} -2.2 Q ${kneeX + t * 0.8} -26 ${hipX + t} ${hipY} Z`}
        fill={fill}
        stroke={INK}
        strokeWidth={0.55}
        strokeLinejoin="round"
      />
      <ellipse cx={hoofX} cy={-2.2} rx={6.5} ry={2.2} fill="#1c120c" />
      <ellipse cx={hoofX - 1.4} cy={-2.7} rx={2.2} ry={0.55} fill="#5a4634" opacity={0.5} />
    </g>
  );
};

/**
 * Calm tied cow. Origin is the ground under the barrel.
 * Four hooves, soles on y = 0. No bob, no step, no head throw.
 * Tail pivots at (−60, −96); the near ear pivots at its base.
 */
const TiedCow: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const tail = tailDeg(f, seed);
  const ear = earDeg(f, seed + 1);
  return (
    <g>
      <ellipse cx={4} cy={3} rx={78} ry={6.5} fill="#2a1a0c" opacity={0.2} />

      <g transform={`rotate(${tail.toFixed(2)} -60 -96)`}>
        <path
          d="M -60 -96 Q -76 -62 -72 -28"
          stroke="#5c4030"
          strokeWidth={3.3}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M -72 -30 C -84 -20 -86 -4 -74 4 C -82 -2 -80 -16 -72 -30 Z"
          fill="#3a2a1c"
          stroke={INK}
          strokeWidth={0.45}
          strokeLinejoin="round"
        />
      </g>

      <PlantedLeg hipX={-20} hipY={-70} kneeX={-22} hoofX={-18} thick={8} fill="#6e5642" />
      <PlantedLeg hipX={26} hipY={-68} kneeX={28} hoofX={30} thick={8} fill="#6a5240" />

      <ellipse cx={-2} cy={-84} rx={60} ry={30} fill="#c4a07a" stroke={INK} strokeWidth={0.95} />
      <ellipse cx={10} cy={-78} rx={36} ry={18} fill="#8d6844" opacity={0.28} />
      <ellipse cx={-4} cy={-66} rx={38} ry={12} fill="#f3ecdf" />
      <ellipse cx={-30} cy={-92} rx={16} ry={10} fill="#7a5236" opacity={0.88} />
      <ellipse cx={24} cy={-108} rx={22} ry={13} fill="#c4a07a" stroke={INK} strokeWidth={0.85} />
      <ellipse cx={28} cy={-112} rx={10} ry={6} fill="#d8bc96" opacity={0.75} />
      <path d="M 18 -96 Q 36 -100 48 -90" stroke="#a88462" strokeWidth={0.6} fill="none" opacity={0.45} />

      <PlantedLeg hipX={-36} hipY={-54} kneeX={-44} hoofX={-46} thick={11} fill="#8d6848" />
      <PlantedLeg hipX={40} hipY={-54} kneeX={48} hoofX={52} thick={11} fill="#8a6444" />

      <path
        d="M 34 -100 C 56 -116 82 -134 100 -128 L 96 -112 C 78 -106 56 -102 36 -90 Z"
        fill="#c4a07a"
        stroke={INK}
        strokeWidth={0.85}
        strokeLinejoin="round"
      />
      <path
        d="M 46 -96 C 58 -84 72 -82 86 -92"
        stroke="#a08060"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 48 -94 C 60 -86 74 -86 84 -94"
        stroke="#d8bc96"
        strokeWidth={1.1}
        fill="none"
        opacity={0.45}
      />

      <ellipse cx={104} cy={-124} rx={18} ry={13} fill="#c4a07a" stroke={INK} strokeWidth={0.85} />
      <path
        d="M 96 -134 Q 90 -148 100 -150"
        stroke="#e4d8c4"
        strokeWidth={2.1}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 106 -136 Q 116 -152 126 -146"
        stroke="#f3ead8"
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
      <g transform={`rotate(${ear.toFixed(2)} 112 -128)`}>
        <path
          d="M 108 -126 C 120 -138 132 -130 122 -120 C 116 -124 112 -124 108 -126 Z"
          fill="#b08868"
          stroke={INK}
          strokeWidth={0.45}
          strokeLinejoin="round"
        />
        <path d="M 114 -128 Q 120 -130 124 -124" stroke="#8a6248" strokeWidth={0.4} fill="none" opacity={0.6} />
      </g>
      <ellipse cx={112} cy={-126} rx={2.8} ry={2.3} fill="#f6f1e8" stroke={INK} strokeWidth={0.35} />
      <ellipse cx={112.6} cy={-126} rx={1.45} ry={1.7} fill="#1a120c" />
      <circle cx={112.1} cy={-126.6} r={0.45} fill="#f6f1e6" />
      <ellipse cx={118} cy={-116} rx={9} ry={6.2} fill="#d8c0a4" stroke={INK} strokeWidth={0.65} />
      <ellipse cx={124} cy={-116} rx={3.6} ry={2.8} fill="#3a2820" />
      <ellipse cx={122.8} cy={-117} rx={1.2} ry={0.55} fill="#c4a090" opacity={0.65} />
      <ellipse cx={125.4} cy={-115.4} rx={0.85} ry={0.5} fill="#140e0a" />

      <path
        d="M 108 -122 Q 122 -128 126 -116 Q 118 -108 106 -114"
        stroke="#8a6840"
        strokeWidth={1.25}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={112} cy={-116} r={1.25} fill="#6a5030" />
    </g>
  );
};

export const BananaGroveLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 131 }) => (
  <g pointerEvents="none">
    <g transform={`translate(0 ${y})`}>
      <FallenLeaf x={572} dy={6} rot={-18} tone="green" len={32} />
      <FallenLeaf x={868} dy={7} rot={12} tone="gold" len={28} torn />
      <FallenLeaf x={1532} dy={5} rot={-14} tone="dry" len={30} />
      <FallenLeaf x={1904} dy={6} rot={20} tone="green" len={36} torn />

      <g transform="translate(944 0)">
        <PathEdgeJuiShiuli f={f} seed={seed} />
      </g>
      <g transform="translate(1348 0)">
        <PathEdgeTagar f={f} seed={seed + 3} />
      </g>
      <g transform="translate(1404 0)">
        <PathEdgeAparajita f={f} seed={seed + 6} />
      </g>

      <g transform={`translate(${COW_X} 0)`}>
        <TiedCow f={f} seed={seed} />
      </g>

      <g transform={`translate(${PEG_X} 0)`}>
        <ellipse cx={1} cy={2} rx={5} ry={1.5} fill="#2a1a0c" opacity={0.24} />
        <path
          d="M -2.1 1 L -1.5 -46 L 1.5 -46 L 2.1 1 Z"
          fill="#c4a468"
          stroke={INK}
          strokeWidth={0.6}
          strokeLinejoin="round"
        />
        <path d="M -1.1 -2 L -0.5 -44" stroke="#ead8a4" strokeWidth={0.65} opacity={0.7} />
        <path d="M -2.3 -30 L 2.3 -30" stroke="#8a6840" strokeWidth={1.15} />
        <path d="M -2.1 -16 L 2.1 -16" stroke="#8a6840" strokeWidth={1} />
      </g>
      <path
        d={`M ${COW_X + 112} -116 Q ${COW_X + 150} -78 ${PEG_X - 1} -34`}
        stroke="#a08050"
        strokeWidth={1.45}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={PEG_X - 1} cy={-34} r={1.6} fill="#8a6840" />
    </g>
  </g>
);
