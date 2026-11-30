/**
 * Lemon courtyard ground and boundary: the garden beyond the wall, the low weathered brick wall with its
 * open gateway, the yard (grass at the sides, bare swept earth under the lemons), the low edge of bricks set
 * on the slant, dappled shade, fallen lemons, flower plants and small life. Ground-locked, world coordinates.
 */
import React, { useId } from "react";
import { hash, lerp, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { CoconutPalm } from "../Sample01Dressing";
import { JabaBloom } from "../SampleNature";
import { SvgBambooClump } from "../SvgMidGround";

export const LEMON_STAND = { x: 846, y: 934 };

/** the gateway in the back wall */
const GATE: [number, number] = [1318, 1466];
const WALL_FOOT = 818;
const WALL_H = 108;

const TOP = 756;
const depthAt = (y: number) => Math.min(1, Math.max(0, (y - TOP) / 330));

/** Trees that stand just behind the wall; their feet are hidden by it. */
export const LemonBeyondWall: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={520} y={778} w={330} h={138} f={f} seed={811} />
    <FieldBanana x={640} y={790} h={226} f={f + 12} seed={4} />
    <FieldBanana x={1120} y={792} h={172} f={f + 40} seed={8} />
    <FieldLeafMass x={1190} y={786} w={210} h={92} f={f} seed={823} />
    <FieldLeafMass x={1640} y={780} w={300} h={108} f={f} seed={829} />
    <CoconutPalm x={2010} y={786} h={470} f={f} seed={14} lean={-34} />
    <SvgBambooClump x={2150} y={790} h={430} f={f} seed={27} />
    <FieldLeafMass x={2060} y={786} w={430} h={190} f={f} seed={839} />
    <FieldBanana x={1900} y={792} h={196} f={f + 25} seed={16} />
  </g>
);

const WallRun: React.FC<{ x0: number; x1: number; seed: number; grad: string }> = ({ x0, x1, seed, grad }) => {
  const top = WALL_FOOT - WALL_H;
  const rows = 6;
  const rh = (WALL_H - 14) / rows;
  return (
    <g>
      <rect x={x0} y={top + 6} width={x1 - x0} height={WALL_H - 6} fill={`url(#${grad})`} />
      {Array.from({ length: rows }, (_, r) => {
        const y = top + 14 + r * rh;
        const n = Math.ceil((x1 - x0) / 38) + 1;
        return (
          <g key={r}>
            <line x1={x0} y1={y} x2={x1} y2={y} stroke="#e3c8a8" strokeWidth={1.6} opacity={0.42} />
            {Array.from({ length: n }, (_, i) => {
              const bx = x0 + i * 38 - (r % 2) * 19;
              if (bx < x0 || bx > x1 - 4) return null;
              const t = hash(seed + r * 41 + i);
              return (
                <g key={i}>
                  {t > 0.74 && <rect x={bx + 1} y={y + 1.5} width={Math.min(35, x1 - bx - 2)} height={rh - 2.5} fill={t > 0.88 ? "#d59a70" : "#8a4c34"} opacity={0.6} />}
                  <line x1={bx} y1={y} x2={bx} y2={y + rh} stroke="#e3c8a8" strokeWidth={1.4} opacity={0.34} />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* uneven old coping with lime wash worn off in places */}
      <rect x={x0 - 5} y={top - 6} width={x1 - x0 + 10} height={15} rx={5} fill="#b9714e" />
      <rect x={x0 - 3} y={top - 8} width={x1 - x0 + 6} height={5} rx={2.5} fill="#e7d6b6" />
      <rect x={x0} y={top + 9} width={x1 - x0} height={7} fill="#3a1a0c" opacity={0.3} />
      {Array.from({ length: Math.floor((x1 - x0) / 120) }, (_, i) => {
        const cx = x0 + 40 + i * 120 + hash(seed + i * 3) * 60;
        return (
          <g key={`w${i}`}>
            <path d={`M ${cx} ${top - 8} l ${14 + hash(seed + i) * 16} 0 l -6 ${6 + hash(i) * 4} Z`} fill="#8a5034" />
            <ellipse cx={cx + 34} cy={top + 2 + hash(i + 2) * 4} rx={16 + hash(seed + i * 5) * 22} ry={4.5} fill="#5f7c30" opacity={0.8} />
            <path d={`M ${cx + 30} ${top + 6} q 4 20 -2 ${28 + hash(seed + i * 7) * 34}`} fill="none" stroke="#4a3a1e" strokeWidth={5} opacity={0.24} strokeLinecap="round" />
            {i % 2 === 0 && <ellipse cx={cx + 66} cy={WALL_FOOT - 34 - hash(i) * 22} rx={24} ry={13} fill="#6a3a24" opacity={0.2} />}
          </g>
        );
      })}
      <rect x={x0} y={WALL_FOOT - 20} width={x1 - x0} height={20} fill="#4a5222" opacity={0.3} />
    </g>
  );
};

const GatePier: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x}, ${WALL_FOOT + 4})`}>
    <ellipse cx={-6} cy={2} rx={34} ry={6} fill="#2c2408" opacity={0.3} />
    <rect x={-20} y={-142} width={40} height={142} fill="#b26a48" />
    <rect x={6} y={-142} width={14} height={142} fill="#d28c62" />
    <rect x={-20} y={-142} width={9} height={142} fill="#86452e" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-20} y1={-130 + i * 13} x2={20} y2={-130 + i * 13} stroke="#e3c8a8" strokeWidth={1.4} opacity={0.4} />)}
    <rect x={-26} y={-152} width={52} height={13} rx={2} fill="#e7d6b6" />
    <path d="M -18 -152 Q 0 -178 18 -152 Z" fill="#b9714e" />
    <circle cx={0} cy={-170} r={5} fill="#e7d6b6" />
  </g>
);

export const LemonBackWall: React.FC = () => {
  const uid = `lcw${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bf7a55" />
          <stop offset="100%" stopColor="#99573c" />
        </linearGradient>
      </defs>
      <WallRun x0={430} x1={GATE[0]} seed={31} grad={`${uid}-b`} />
      <WallRun x0={GATE[1]} x1={2700} seed={57} grad={`${uid}-b`} />
      <GatePier x={GATE[0]} />
      <GatePier x={GATE[1]} />
    </g>
  );
};

const Tuft: React.FC<{ x: number; y: number; f: number; seed: number; k?: number }> = ({ x, y, f, seed, k }) => {
  const sc = k ?? 0.4 + depthAt(y) * 0.95;
  const lean = noise1(f * 0.035 + x * 0.004, seed) * 2.2;
  const tones = ["#4f7430", "#64893a", "#7ea24a", "#93b455"];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sc.toFixed(2)})`}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 10 + hash(seed + i * 7) * 15;
        return <path key={i} d={`M ${i * 2.6} 2 Q ${i * 4 + lean} ${-h * 0.6} ${i * 6 + lean * 1.8} ${-h * (1 - Math.abs(i) * 0.13)}`} fill="none" stroke={tones[(seed + i + 8) % 4]} strokeWidth={2} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** small worn-earth patches only: under the child's feet and at the foot of each lemon tree */
const BEDS = [
  { x: 884, y: 936, rx: 186, ry: 36 }, { x: 1118, y: 914, rx: 200, ry: 34 }, { x: 1010, y: 944, rx: 170, ry: 28 },
  { x: 1676, y: 896, rx: 160, ry: 26 }, { x: 620, y: 862, rx: 120, ry: 18 },
];
const bare = (x: number, y: number) => BEDS.some((b) => Math.hypot((x - b.x) / b.rx, (y - b.y) / b.ry) < 0.9);

export const LemonYardGround: React.FC<{ f: number }> = ({ f }) => {
  const uid = `lcg${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={TOP} x2={0} y2={1140}>
          <stop offset="0%" stopColor="#8fae5c" />
          <stop offset="45%" stopColor="#7ea44c" />
          <stop offset="100%" stopColor="#557c30" />
        </linearGradient>
        <radialGradient id={`${uid}-earth`}>
          <stop offset="0%" stopColor="#cba470" />
          <stop offset="62%" stopColor="#bd9562" stopOpacity={0.97} />
          <stop offset="84%" stopColor="#a98c5a" stopOpacity={0.65} />
          <stop offset="100%" stopColor="#97975a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={`M -1100 ${TOP + 6} Q 200 ${TOP - 4} 900 ${TOP + 4} T 3100 ${TOP + 4} L 3100 1400 L -1100 1400 Z`} fill={`url(#${uid}-grass)`} />
      {/* soft shade at the foot of the wall */}
      <path d={`M 430 ${WALL_FOOT} L 2700 ${WALL_FOOT} L 2700 ${WALL_FOOT + 20} L 430 ${WALL_FOOT + 14} Z`} fill="#31440f" opacity={0.28} />
      {/* a narrow footpath in from the gate */}
      <path d="M 1380 760 C 1396 790 1366 808 1362 822 C 1348 856 1230 878 1120 900 L 1160 914 C 1270 892 1404 866 1406 822 C 1406 806 1410 786 1392 760 Z" fill="#bd9a66" opacity={0.8} />
      {BEDS.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y} rx={b.rx} ry={b.ry} fill={`url(#${uid}-earth)`} />)}
      {/* uneven lawn: soft darker and sunlit patches */}
      {Array.from({ length: 40 }, (_, i) => {
        const y = 850 + hash(i * 3 + 1) * 230;
        const x = -600 + hash(i * 5 + 2) * 3100;
        if (bare(x, y)) return null;
        return <ellipse key={`p${i}`} cx={x} cy={y} rx={70 + hash(i) * 130} ry={9 + hash(i * 7) * 14} fill={i % 3 === 0 ? `url(#${uid}-sun)` : "#45642a"} opacity={i % 3 === 0 ? 1 : 0.14} />;
      })}
      {/* grit and pebbles on the worn patches */}
      {Array.from({ length: 190 }, (_, i) => {
        const x = 180 + hash(i * 11) * 1760;
        const y = 842 + hash(i * 13 + 4) * 158;
        if (!bare(x, y)) return null;
        const k = 0.5 + depthAt(y);
        if (i % 11 === 0) {
          return (
            <g key={i}>
              <ellipse cx={x + 1.5} cy={y + 2} rx={5 * k} ry={2.6 * k} fill="#6a4a28" opacity={0.4} />
              <ellipse cx={x} cy={y} rx={5 * k} ry={3 * k} fill="#c9b08a" />
            </g>
          );
        }
        if (i % 3 === 0) return <path key={i} d={`M ${x} ${y} q ${14 * k} ${-5 * k} ${30 * k} ${hash(i) * 4}`} fill="none" stroke="#8e6a40" strokeWidth={1.4 * k} strokeLinecap="round" opacity={0.34} />;
        return <ellipse key={i} cx={x} cy={y} rx={1.8 * k} ry={1.1 * k} fill={i % 2 ? "#8e6a40" : "#e4c796"} opacity={0.62} />;
      })}
      {Array.from({ length: 360 }, (_, i) => {
        const y = 830 + hash(i * 2 + 9) * 270;
        const x = -520 + ((i * 97.3 + hash(i * 17) * 60) % 2960);
        if (bare(x, y)) return null;
        return <Tuft key={i} x={x} y={y} f={f} seed={i} />;
      })}
      {/* grass at the foot of the wall */}
      {Array.from({ length: 74 }, (_, i) => {
        const x = 440 + i * 24 + hash(i * 3) * 16;
        if (x > GATE[0] - 6 && x < GATE[1] + 6) return null;
        return <Tuft key={`w${i}`} x={x} y={WALL_FOOT + 5 + hash(i * 5) * 7} f={f} seed={i + 300} k={0.42 + hash(i * 9) * 0.34} />;
      })}
    </g>
  );
};

/** Shade under a tree, with moving coins of sunlight coming through the leaves. */
export const DappledShade: React.FC<{ x: number; y: number; rx: number; ry: number; f: number; seed: number }> = ({ x, y, rx, ry, f, seed }) => (
  <g>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#3a2a0e" opacity={0.2} />
    {Array.from({ length: 26 }, (_, i) => {
      const a = hash(seed + i * 3) * Math.PI * 2;
      const d = Math.sqrt(hash(seed + i * 5));
      return <ellipse key={`d${i}`} cx={x + Math.cos(a) * rx * d * 1.08} cy={y + Math.sin(a) * ry * d * 1.1} rx={12 + hash(seed + i) * 26} ry={3.4 + hash(seed + i * 2) * 5} fill="#33270c" opacity={0.15} />;
    })}
    {Array.from({ length: 20 }, (_, i) => {
      const a = hash(seed + i * 7 + 1) * Math.PI * 2;
      const d = Math.sqrt(hash(seed + i * 11 + 2)) * 0.86;
      const dx = noise1(f * 0.03 + i, seed + 5) * 5;
      return <ellipse key={`s${i}`} cx={x + Math.cos(a) * rx * d + dx} cy={y + Math.sin(a) * ry * d} rx={6 + hash(seed + i * 13) * 12} ry={2.4 + hash(seed + i * 17) * 3.4} fill="#ffe7a6" opacity={0.3} />;
    })}
  </g>
);

/** A low edge of old bricks set on the slant, half sunk in the earth. */
export const BrickEdge: React.FC<{ pts: Array<[number, number]>; seed: number }> = ({ pts, seed }) => {
  const bricksOut: React.ReactNode[] = [];
  let n = 0;
  for (let s = 0; s < pts.length - 1; s++) {
    const [ax, ay] = pts[s];
    const [bx, by] = pts[s + 1];
    const count = Math.round(Math.hypot(bx - ax, by - ay) / 15.5);
    for (let i = 0; i < count; i++, n++) {
      const t = i / count;
      const x = lerp(ax, bx, t);
      const y = lerp(ay, by, t) + (hash(seed + n) - 0.5) * 4;
      const k = 0.55 + depthAt(y) * 0.62;
      const h = 22 + hash(seed + n * 3) * 4;
      const tone = ["#b4643f", "#a2563a", "#c47a52", "#8f4c32"][(seed + n * 7) % 4];
      bricksOut.push(
        <g key={n} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
          <ellipse cx={4} cy={3} rx={20} ry={4.5} fill="#40280e" opacity={0.28} />
          <path d={`M -11 3 L 1 ${-h} L 15 ${-h + 3} L 7 4 Z`} fill={tone} />
          <path d={`M 1 ${-h} L 15 ${-h + 3} L 13 ${-h + 8} L -1 ${-h + 5} Z`} fill="#e0a67c" opacity={0.85} />
          <path d={`M -11 3 L 1 ${-h}`} stroke="#6a321e" strokeWidth={2} opacity={0.7} />
          {n % 6 === 2 && <ellipse cx={0} cy={-3} rx={9} ry={4} fill="#5f7c30" opacity={0.85} />}
        </g>,
      );
    }
  }
  const bed = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y + 2}`).join(" ");
  return (
    <g>
      <path d={bed} fill="none" stroke="#5a3a1c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
      {bricksOut}
      {pts.map(([x, y], i) => (i === 0 || i === pts.length - 1 ? <g key={i}><Tuft x={x} y={y + 5} f={0} seed={seed + i * 41} k={1.1} /></g> : null))}
      {Array.from({ length: 12 }, (_, i) => {
        const s = Math.floor(hash(seed + i * 19) * (pts.length - 1));
        const t = hash(seed + i * 23);
        return <Tuft key={`g${i}`} x={lerp(pts[s][0], pts[s + 1][0], t)} y={lerp(pts[s][1], pts[s + 1][1], t) + 7} f={0} seed={seed + i * 29} k={0.62} />;
      })}
    </g>
  );
};

/** A fallen lemon lying on the earth. */
const FallenLemon: React.FC<{ x: number; y: number; r: number; rot: number; ripe?: boolean }> = ({ x, y, r, rot, ripe = true }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={-3} cy={r * 0.62} rx={r * 1.35} ry={r * 0.36} fill="#4a3010" opacity={0.4} />
    <g transform={`rotate(${rot})`}>
      <path d={`M ${-r * 1.3} 0 C ${-r} ${-r} ${r * 0.9} ${-r} ${r * 1.15} ${-r * 0.1} L ${r * 1.4} 0 L ${r * 1.15} ${r * 0.16} C ${r * 0.8} ${r} ${-r} ${r} ${-r * 1.3} 0 Z`} fill={ripe ? "#efd22c" : "#b8cc34"} stroke="#7a6a10" strokeWidth={1.1} />
      <ellipse cx={r * 0.2} cy={-r * 0.36} rx={r * 0.52} ry={r * 0.22} fill="#fff9c0" opacity={0.75} />
    </g>
  </g>
);

export const FallenFruit: React.FC = () => (
  <g>
    {[
      [716, 912, 11, 14, 1], [752, 950, 12, -24, 1], [1016, 944, 11, 32, 0], [1056, 912, 9, -8, 1], [1222, 948, 12, 18, 1],
      [1258, 934, 9, -36, 0], [604, 876, 8, 20, 1], [520, 888, 7, -14, 0], [1592, 920, 9, 8, 1], [1722, 900, 8, -28, 1], [1154, 966, 12, 46, 1],
    ].map(([x, y, r, rot, ripe], i) => <FallenLemon key={i} x={x} y={y} r={r} rot={rot} ripe={ripe === 1} />)}
    {/* fallen leaves and white petals */}
    {Array.from({ length: 80 }, (_, i) => {
      const x = 440 + hash(i * 7 + 2) * 1440;
      const y = 856 + hash(i * 9 + 3) * 130;
      if (!bare(x, y)) return null;
      return i % 3 === 0 ? (
        <ellipse key={i} cx={x} cy={y} rx={6} ry={2.6} fill={i % 2 ? "#8a8a2e" : "#5f7c30"} transform={`rotate(${hash(i) * 60 - 30} ${x} ${y})`} />
      ) : (
        <ellipse key={i} cx={x} cy={y} rx={3.4} ry={1.8} fill="#fbf4e4" opacity={0.9} transform={`rotate(${hash(i) * 120 - 60} ${x} ${y})`} />
      );
    })}
  </g>
);

/** A shrub in flower: leaves in a rounded bush with blooms over it. */
const Shrub: React.FC<{ x: number; y: number; s: number; f: number; seed: number; kind: "jaba" | "marigold" | "jasmine" | "tagar" | "shiuli" }> = ({ x, y, s, f, seed, kind }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-8} cy={3} rx={70} ry={11} fill="#2c340c" opacity={0.3} />
    {[-22, -4, 16].map((sx, i) => <path key={sx} d={`M ${sx * 0.3} 0 Q ${sx * 0.6} -30 ${sx * 1.6} ${-58 - i * 8}`} fill="none" stroke="#6a4a28" strokeWidth={5} strokeLinecap="round" />)}
    <g transform={`rotate(${noise1(f * 0.03, seed) * 1.2})`}>
      {Array.from({ length: 110 }, (_, i) => {
        const a = hash(seed + i * 3) * Math.PI * 2;
        const d = Math.sqrt(hash(seed + i * 5));
        const px = Math.cos(a) * 62 * d;
        const py = -62 + Math.sin(a) * 48 * d;
        const lit = px - py - 62 > 14;
        return <ellipse key={i} cx={px} cy={py} rx={13} ry={6.5} fill={lit ? (i % 2 ? "#6f9a3c" : "#5c8a34") : i % 2 ? "#2f5224" : "#40682c"} transform={`rotate(${hash(seed + i) * 180 - 90} ${px} ${py})`} />;
      })}
      {Array.from({ length: kind === "jasmine" || kind === "shiuli" ? 22 : kind === "tagar" ? 16 : 11 }, (_, i) => {
        const a = hash(seed + i * 13 + 1) * Math.PI * 2;
        const d = Math.sqrt(hash(seed + i * 17 + 2));
        const px = Math.cos(a) * 56 * d;
        const py = -68 + Math.sin(a) * 40 * d;
        if (kind === "jaba") return <JabaBloom key={`f${i}`} x={px} y={py} s={0.5 + hash(i + seed) * 0.2} rot={hash(i) * 80 - 40} />;
        if (kind === "marigold") {
          return (
            <g key={`f${i}`}>
              <circle cx={px} cy={py} r={9} fill={i % 2 ? "#f0a018" : "#f6c428"} />
              <circle cx={px} cy={py} r={5.4} fill="none" stroke="#c46a0c" strokeWidth={2} strokeDasharray="2.5 2" />
            </g>
          );
        }
        if (kind === "tagar") {
          return (
            <g key={`f${i}`} transform={`translate(${px}, ${py}) rotate(${hash(i + seed) * 72})`}>
              {[0, 72, 144, 216, 288].map((r) => <path key={r} d="M 0 0 C -7 -3 -6 -11 1 -11 C 7 -10 6 -3 0 0 Z" fill="#fffdf6" stroke="#c8c4b0" strokeWidth={0.7} transform={`rotate(${r})`} />)}
              <circle r={2} fill="#d8c848" />
            </g>
          );
        }
        if (kind === "shiuli") {
          return (
            <g key={`f${i}`} transform={`translate(${px}, ${py}) rotate(${hash(i + seed) * 60})`}>
              {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx={0} cy={-4.6} rx={2} ry={4.6} fill="#fffaf0" transform={`rotate(${r})`} />)}
              <circle r={2.6} fill="#ee7a1c" />
            </g>
          );
        }
        return (
          <g key={`f${i}`} transform={`translate(${px}, ${py})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-4} rx={2.4} ry={4.4} fill="#fdfaf2" transform={`rotate(${r})`} />)}
            <circle r={1.8} fill="#e8b82c" />
          </g>
        );
      })}
    </g>
  </g>
);

/** a blue aparajita creeper climbing the wall by the gate */
const Aparajita: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => (
  <g transform={`translate(${x}, ${y}) rotate(${noise1(f * 0.03, seed) * 0.6})`}>
    <path d="M 10 30 C -20 0 20 -30 6 -58 C -4 -78 30 -92 58 -86 M 6 -40 C -30 -50 -52 -70 -86 -72" fill="none" stroke="#4a6a28" strokeWidth={3} />
    {Array.from({ length: 74 }, (_, i) => {
      const t = hash(seed + i * 3);
      const px = -88 + t * 150 + (hash(seed + i) - 0.5) * 22;
      const py = -78 + Math.max(0, 1 - Math.abs(px - 8) / 40) * hash(seed + i * 5) * 86 + (hash(seed + i * 7) - 0.5) * 24;
      return <ellipse key={i} cx={px} cy={py} rx={9} ry={5} fill={i % 3 === 0 ? "#6c9440" : i % 3 === 1 ? "#3d6628" : "#537e32"} transform={`rotate(${hash(i) * 180} ${px} ${py})`} />;
    })}
    {[[-76, -68], [-40, -80], [-8, -60], [14, -30], [28, -88], [52, -80], [-2, -4]].map(([px, py], i) => (
      <g key={i} transform={`translate(${px}, ${py}) rotate(${hash(seed + i) * 60 - 30})`}>
        <path d="M 0 5 C -12 4 -10 -11 0 -10 C 10 -11 12 4 0 5 Z" fill="#3848c4" />
        <ellipse cx={0} cy={-1} rx={3.4} ry={5} fill="#f2ecc0" />
      </g>
    ))}
  </g>
);

export const LemonBackPlants: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Shrub x={486} y={842} s={0.82} f={f} seed={901} kind="jaba" />
    <Shrub x={752} y={836} s={0.54} f={f} seed={917} kind="jasmine" />
    <Aparajita x={1236} y={800} f={f} seed={919} />
    <Shrub x={1268} y={836} s={0.52} f={f} seed={907} kind="marigold" />
    <Shrub x={1524} y={834} s={0.58} f={f} seed={911} kind="tagar" />
    <Shrub x={1990} y={838} s={0.62} f={f} seed={913} kind="shiuli" />
    {[700, 960, 1130, 1860].map((x, i) => <FlowerPatch key={x} x={x} y={826 + (i % 2) * 5} s={0.44} f={f} seed={931 + i * 7} n={11} />)}
  </g>
);

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string }> = ({ x, y, f, seed, wing }) => {
  const dx = noise1(f * 0.022, seed) * 70;
  const dy = noise1(f * 0.029, seed + 7) * 34;
  const flap = 0.35 + Math.abs(Math.sin(f * 0.75 + seed)) * 0.65;
  return (
    <g transform={`translate(${x + dx}, ${y + dy}) rotate(${noise1(f * 0.04, seed + 3) * 18})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side * flap}, 1)`}>
          <path d="M 0 -2 C 8 -18 22 -16 18 -4 C 16 2 6 2 0 0 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
          <path d="M 0 1 C 10 2 16 10 9 13 C 4 14 1 8 0 3 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} opacity={0.9} />
        </g>
      ))}
      <ellipse cx={0} cy={1} rx={1.8} ry={8} fill="#2a1c0e" />
    </g>
  );
};

export const LemonSmallLife: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Butterfly x={640} y={690} f={f} seed={812} wing="#f2d23e" />
    <Butterfly x={1380} y={742} f={f} seed={815} wing="#e98f38" />
    <Sparrow x={1300} y={956} s={0.9} lifeF={f} seed={819} auto />
    <Sparrow x={1360} y={968} s={0.8} lifeF={f} seed={824} flip auto />
  </g>
);

/** Flower plants in the near corners, below the standing space. */
export const LemonFront: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Shrub x={96} y={1030} s={1.12} f={f} seed={951} kind="jaba" />
    <Shrub x={390} y={1052} s={0.72} f={f} seed={953} kind="shiuli" />
    <Shrub x={1590} y={1050} s={0.74} f={f} seed={955} kind="tagar" />
    <Shrub x={1850} y={1026} s={1.04} f={f} seed={957} kind="marigold" />
    <FlowerPatch x={270} y={1062} s={1.45} f={f} seed={961} />
    <FlowerPatch x={520} y={1090} s={1.2} f={f} seed={967} n={11} />
    <FlowerPatch x={1450} y={1078} s={1.35} f={f} seed={971} n={12} />
    <FlowerPatch x={1700} y={1058} s={1.5} f={f} seed={977} />
    <FlowerPatch x={-40} y={1068} s={1.6} f={f} seed={983} />
    <FlowerPatch x={2010} y={1060} s={1.6} f={f} seed={989} />
  </g>
);

/** Trees that rise behind the house wing, so it sits inside the homestead. */
export const LemonBehindWing: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <CoconutPalm x={500} y={800} h={560} f={f} seed={41} lean={-52} />
    <FieldMangoTree x={330} y={800} s={0.72} f={f} seed={19} density={0.8} haze={0.12} />
  </g>
);
