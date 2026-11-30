/**
 * Vedic pond ghat: weathered burnt brick, seen from the near bank. A wide top landing (chatal) on the right,
 * one solid flight of seven brick steps going down to the LEFT into the water, two squat pillars.
 * Oblique view: depth runs up and to the left (DX, DY), so every tread and every riser shows its thickness.
 * World coordinates. Ground-locked.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { bricks } from "../SvgRooms";

export const GHAT = {
  /** landing front edge */
  x0: 1060,
  x1: 1500,
  top: 820,
  base: 962,
  /** depth vector to the back edge */
  dx: -46,
  dy: -40,
  rise: 17,
  run: 64,
  /** steps 1-4 are dry, 5 is awash, 6 and 7 are under the surface */
  steps: 7,
  /** water level against the front face of the steps */
  water: 903,
};

/** Balak sits on the middle of the top landing. */
export const GHAT_SEAT = { x: 1190, y: 804 };

const { x0, x1, top, base, dx, dy, rise, run, steps, water } = GHAT;
const stepX = (k: number) => x0 - run * k;
const stepY = (k: number) => top + rise * k;
const X_END = stepX(steps);

/** Stair profile of the front face, closed along `bottom`. */
const profile = (bottom: number) => {
  let d = `M ${x1} ${top} L ${x0} ${top}`;
  for (let k = 1; k <= steps; k++) d += ` L ${stepX(k - 1)} ${stepY(k)} L ${stepX(k)} ${stepY(k)}`;
  return `${d} L ${X_END} ${bottom} L ${x1} ${bottom} Z`;
};

/** The dry part of the front face: stairs above the water on the left, down to the ground under the landing. */
const frontFace = () => {
  let d = `M ${x1} ${top} L ${x0} ${top}`;
  for (let k = 1; k <= steps; k++) {
    const y = stepY(k);
    if (y >= water) {
      d += ` L ${stepX(k - 1)} ${water}`;
      break;
    }
    d += ` L ${stepX(k - 1)} ${y} L ${stepX(k)} ${y}`;
  }
  return `${d} L 990 ${water} L 1000 ${base} L ${x1} ${base} Z`;
};

const quad = (ax: number, ay: number, bx: number, by: number) =>
  `M ${ax} ${ay} L ${bx} ${by} L ${bx + dx} ${by + dy} L ${ax + dx} ${ay + dy} Z`;

const Pillar: React.FC<{ x: number; y: number; h: number; seed: number }> = ({ x, y, h, seed }) => {
  const uid = `gp${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={uid}>
          <rect x={-24} y={-h} width={48} height={h} />
        </clipPath>
      </defs>
      <ellipse cx={-12} cy={2} rx={42} ry={7} fill="#3a2010" opacity={0.3} />
      <path d={`M -24 0 L -38 -14 L -38 ${-h - 12} L -24 ${-h} Z`} fill="#7e4630" />
      <rect x={-24} y={-h} width={48} height={h} fill="#b66e4a" />
      <g clipPath={`url(#${uid})`}>{bricks(-24, -h, 48, h, seed)}</g>
      <rect x={4} y={-h} width={20} height={h} fill="#ffd9a8" opacity={0.14} />
      <path d={`M -42 ${-h - 12} L -30 ${-h - 2} L 30 ${-h - 2} L 30 ${-h - 12} L 18 ${-h - 22} L -42 ${-h - 22} Z`} fill="#c9ad88" />
      <rect x={-30} y={-h - 12} width={60} height={12} fill="#e2cbaa" />
      <path d={`M -22 ${-h - 14} Q -6 ${-h - 46} 18 ${-h - 15} Z`} fill="#c98a60" />
      <path d={`M -22 ${-h - 14} Q -12 ${-h - 40} 0 ${-h - 31} Q -10 ${-h - 24} -8 ${-h - 14} Z`} fill="#8f5238" opacity={0.7} />
    </g>
  );
};

/** What the water mirrors: the dry brickwork above the waterline. */
export const GhatReflectionShape: React.FC = () => (
  <g>
    <path d={profile(water)} fill="#9c5a3e" />
    {[1, 2, 3, 4].map((k) => (
      <rect key={k} x={stepX(k)} y={stepY(k)} width={run} height={6} fill="#d3a67e" />
    ))}
  </g>
);

export const VedicPondGhat: React.FC<{ f: number }> = ({ f }) => {
  const uid = `gh${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-face`}>
          <path d={frontFace()} />
        </clipPath>
        <linearGradient id={`${uid}-shade`} gradientUnits="userSpaceOnUse" x1={X_END} y1={0} x2={x1} y2={0}>
          <stop offset="0%" stopColor="#3a1c0e" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#ffd9a8" stopOpacity={0.14} />
        </linearGradient>
        <clipPath id={`${uid}-sunk`}>
          <path d={`M ${stepX(4)} ${water} L ${stepX(4)} ${stepY(5)} ${[5, 6, 7].map((k) => `L ${stepX(k)} ${stepY(k)}${k < 7 ? ` L ${stepX(k)} ${stepY(k + 1)}` : ""}`).join(" ")} L ${X_END} ${water + 60} L 1000 ${water + 60} L 1000 ${water} Z`} />
        </clipPath>
        <linearGradient id={`${uid}-deep`} gradientUnits="userSpaceOnUse" x1={0} y1={water} x2={0} y2={water + 60}>
          <stop offset="0%" stopColor="#5e4a2c" stopOpacity={0.92} />
          <stop offset="55%" stopColor="#4c5a3a" stopOpacity={0.66} />
          <stop offset="100%" stopColor="#3e6450" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-veil`} gradientUnits="userSpaceOnUse" x1={stepX(4)} y1={0} x2={X_END} y2={0}>
          <stop offset="0%" stopColor="#5e9482" stopOpacity={0.04} />
          <stop offset="100%" stopColor="#5e9482" stopOpacity={0.5} />
        </linearGradient>
      </defs>

      {/* the drowned part of the flight: the same masonry carrying on under the surface, fading with depth */}
      <path d={`M ${stepX(4)} ${water} L ${stepX(4)} ${stepY(5)} ${[5, 6, 7].map((k) => `L ${stepX(k)} ${stepY(k)}${k < 7 ? ` L ${stepX(k)} ${stepY(k + 1)}` : ""}`).join(" ")} L ${X_END} ${water + 60} L 1000 ${water + 60} L 1000 ${water} Z`} fill={`url(#${uid}-deep)`} />
      <g clipPath={`url(#${uid}-sunk)`} opacity={0.34}>
        {Array.from({ length: 4 }, (_, row) =>
          Array.from({ length: 13 }, (__, c) => (
            <rect key={`${row}-${c}`} x={X_END + c * 30 + (row % 2) * 15 + Math.sin(f * 0.07 + row * 2) * 1.6} y={water + 6 + row * 13} width={26} height={9} rx={2} fill={row < 2 ? "#a8805a" : "#7c8262"} opacity={1 - row * 0.2} />
          )),
        )}
      </g>
      {[7, 6, 5].map((k) => {
        const y = stepY(k);
        const o = [0.92, 0.62, 0.38][k - 5];
        const tread = ["#b09a6c", "#94946e", "#7c8e72"][k - 5];
        return (
          <g key={k} opacity={o}>
            <path d={quad(stepX(k), y, stepX(k - 1), y)} fill={tread} />
            <path d={quad(stepX(k - 1), stepY(k - 1), stepX(k - 1), y)} fill="#4a4a30" />
            <rect x={stepX(k)} y={y} width={run + 2} height={17} fill="#6a5632" />
            <path d={`M ${stepX(k)} ${y + 8} h ${run} M ${stepX(k) + 22} ${y + 2} v 6 M ${stepX(k) + 46} ${y + 9} v 7`} stroke="#3a4428" strokeWidth={1.6} fill="none" />
            <path d={`M ${stepX(k)} ${y + 18} h ${run + 2}`} stroke="#2c4030" strokeWidth={4} opacity={0.7} />
            <path d={`M ${stepX(k)} ${y} L ${stepX(k - 1)} ${y} M ${stepX(k)} ${y} l ${dx} ${dy}`} stroke="#e2d6a8" strokeWidth={3.2} strokeLinecap="round" fill="none" />
          </g>
        );
      })}
      {/* green water lying over the drowned treads */}
      <path d={`M ${X_END + dx - 12} ${water + 58} L ${X_END + dx - 12} ${stepY(7) + dy} L ${stepX(5)} ${stepY(5) + dy + 6} L ${stepX(4) - 2} ${water} L ${stepX(4)} ${water + 58} Z`} fill={`url(#${uid}-veil)`} />

      {/* dry steps: a broad tread and a shaded riser each */}
      {[4, 3, 2, 1].map((k) => {
        const y = stepY(k);
        return (
          <g key={k}>
            <path d={quad(stepX(k), y, stepX(k - 1), y)} fill={["#dcae86", "#d09f78", "#c39370", "#ad8465"][k - 1]} />
            <path d={quad(stepX(k - 1), stepY(k - 1), stepX(k - 1), y)} fill={k === 4 ? "#5f3a26" : "#74402a"} />
            <path d={`M ${stepX(k - 1)} ${stepY(k - 1) + 9} l ${dx} ${dy}`} stroke="#c78a64" strokeWidth={1.4} opacity={0.7} />
            {[0.5].map((t) => (
              <path key={t} d={`M ${stepX(k) + run * t} ${y} l ${dx} ${dy}`} stroke="#7a4a30" strokeWidth={1.4} opacity={0.5} />
            ))}
            {/* the riser throws its shadow on the tread below it */}
            <path d={quad(stepX(k - 1) - 11, y, stepX(k - 1), y)} fill="#4a2414" opacity={0.3} />
            <path d={`M ${stepX(k)} ${y} l ${dx} ${dy}`} stroke="#efd2ac" strokeWidth={3.4} strokeLinecap="round" />
            <path d={`M ${stepX(k) + dx} ${y + dy} L ${stepX(k - 1) + dx} ${y + dy}`} stroke="#8a5236" strokeWidth={4} />
          </g>
        );
      })}

      {/* landing top: wide, worn, lime-jointed */}
      <path d={quad(x0, top, x1, top)} fill="#d6a47c" />
      {[0.34, 0.68].map((t) => (
        <path key={t} d={`M ${x0 + dx * t} ${top + dy * t} L ${x1 + dx * t} ${top + dy * t}`} stroke="#8a5236" strokeWidth={1.6} opacity={0.5} />
      ))}
      {Array.from({ length: 21 }, (_, i) => {
        const row = i % 3;
        const t0 = row * 0.33;
        const px = x0 + 30 + Math.floor(i / 3) * 62 + row * 22;
        return <path key={i} d={`M ${px + dx * t0} ${top + dy * t0} l ${dx * 0.33} ${dy * 0.33}`} stroke="#8a5236" strokeWidth={1.5} opacity={0.45} />;
      })}
      <ellipse cx={1150} cy={803} rx={120} ry={17} fill="#efd5ae" opacity={0.45} />
      {/* back edge of the landing: a low brick curb */}
      <path d={`M ${x0 + dx} ${top + dy - 16} L ${x1 + dx} ${top + dy - 16} L ${x1 + dx} ${top + dy + 2} L ${x0 + dx} ${top + dy + 2} Z`} fill="#a86242" />
      <path d={`M ${x0 + dx - 4} ${top + dy - 18} L ${x1 + dx} ${top + dy - 18}`} stroke="#dcc29e" strokeWidth={9} />
      <Pillar x={x0 + dx + 8} y={top + dy + 6} h={52} seed={417} />
      <Pillar x={x1 - 20} y={top - 20} h={92} seed={419} />

      {/* front face */}
      <path d={frontFace()} fill="#9e5a3c" />
      <g clipPath={`url(#${uid}-face)`}>
        {bricks(X_END, top, x1 - X_END, base - top, 411)}
        <rect x={X_END} y={top} width={x1 - X_END} height={base - top} fill={`url(#${uid}-shade)`} />
        {/* what is left of the old lime render: ragged flakes that follow the brick courses */}
        <path d="M 1078 862 L 1096 857 L 1102 849 L 1131 851 L 1138 858 L 1166 857 L 1171 868 L 1156 872 L 1160 881 L 1136 880 L 1128 888 L 1108 884 L 1101 877 L 1084 878 L 1090 870 Z" fill="#dcc6a2" opacity={0.46} />
        <path d="M 1352 880 L 1366 872 L 1394 874 L 1399 867 L 1418 872 L 1416 881 L 1431 886 L 1414 891 L 1418 900 L 1390 897 L 1379 904 L 1368 895 L 1348 893 L 1360 887 Z" fill="#dcc6a2" opacity={0.38} />
        {[[1176, 879, 18], [1068, 893, 12], [1336, 868, 10], [1268, 898, 22]].map(([px, py, pw]) => (
          <rect key={px} x={px} y={py} width={pw} height={6} rx={2} fill="#dcc6a2" opacity={0.34} />
        ))}
        {/* each step's own brick course, lipped under the nosing */}
        {[1, 2, 3, 4].map((k) => (
          <path key={k} d={`M ${stepX(k)} ${stepY(k) + 15} L ${stepX(k - 1) + 6} ${stepY(k) + 15}`} stroke="#d3ac88" strokeWidth={3} opacity={0.6} />
        ))}
        {/* plinth course */}
        <rect x={996} y={base - 36} width={x1 - 996} height={8} fill="#c9ad88" />
        <rect x={996} y={base - 28} width={x1 - 996} height={4} fill="#4e2a1a" opacity={0.5} />
        {/* damp climbing from the water and the earth: dark band, then a green algae line */}
        <rect x={X_END} y={water - 15} width={1000 - X_END} height={15} fill="#33321c" opacity={0.48} />
        <rect x={X_END} y={water - 5} width={1000 - X_END} height={5} fill="#56702c" opacity={0.85} />
        <rect x={996} y={base - 20} width={x1 - 996} height={20} fill="#3c4420" opacity={0.36} />
        {Array.from({ length: 44 }, (_, i) => {
          const mx = X_END + 10 + hash(i * 3 + 5) * (x1 - X_END - 20);
          const wet = mx < 996;
          const my = (wet ? water : base) - 3 - hash(i * 7 + 1) * 12;
          return <ellipse key={i} cx={mx} cy={my} rx={5 + hash(i) * 14} ry={2 + hash(i * 2) * 4} fill={i % 3 ? "#5d7430" : "#7c9040"} opacity={0.55} />;
        })}
        {[1112, 1236, 1296, 1440].map((sx, i) => (
          <path key={sx} d={`M ${sx - 14} ${top + 6} q 20 ${20 + i * 6} 10 ${50 + i * 7} q 16 -12 20 ${-50 - i * 7} Z`} fill="#45291a" opacity={0.11} />
        ))}
        <path d="M 1262 826 l 6 22 l -9 16 l 7 20 l -5 18" stroke="#4a2616" strokeWidth={2.4} fill="none" opacity={0.7} />
      </g>

      {/* rounded brick nosings: each lip casts a thin shadow */}
      {[0, 1, 2, 3, 4].map((k) => {
        const a = k === 0 ? x0 : stepX(k);
        const b = k === 0 ? x1 : stepX(k - 1);
        const y = stepY(k);
        return (
          <g key={k}>
            <path d={`M ${a - 3} ${y + 8} L ${b} ${y + 8}`} stroke="#4a2414" strokeWidth={4} opacity={0.42} />
            <path d={`M ${a - 4} ${y + 2} L ${b} ${y + 2}`} stroke="#d99d74" strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${a - 3} ${y} L ${b} ${y}`} stroke="#f1d3ac" strokeWidth={2.4} strokeLinecap="round" />
            {Array.from({ length: Math.floor((b - a) / 30) }, (_, i) => (
              <path key={i} d={`M ${a + 18 + i * 30} ${y - 1} l 0 8`} stroke="#8a4c32" strokeWidth={1.6} opacity={0.7} />
            ))}
          </g>
        );
      })}

      {/* a folded gamchha and a brass lota left on the landing */}
      <g transform="translate(1334, 808)">
        <ellipse cx={22} cy={3} rx={38} ry={5} fill="#4a240e" opacity={0.25} />
        <path d="M -12 2 L 44 1 L 34 -13 L -22 -12 Z" fill="#a8342a" />
        {[-6, 8, 22].map((gx) => (
          <path key={gx} d={`M ${gx} 1.6 l 6 -0.1 l -10 -13.4 l -6 0.1 Z`} fill="#f3ead8" opacity={0.85} />
        ))}
        <path d="M -12 2 L 44 1 L 44 5 L -12 6 Z" fill="#7c241c" />
        <ellipse cx={74} cy={1} rx={17} ry={4} fill="#4a240e" opacity={0.32} />
        <path d="M 64 -17 C 54 -10 58 1 68 1 L 78 1 C 88 1 92 -10 82 -17 L 81 -22 L 65 -22 Z" fill="#b98a34" />
        <path d="M 78 1 C 88 1 92 -10 82 -17 C 85 -9 84 -3 78 1 Z" fill="#e8c56a" />
        <ellipse cx={73} cy={-22} rx={10} ry={3} fill="#f0d37e" />
        <ellipse cx={73} cy={-22} rx={6} ry={1.7} fill="#6a4a18" />
      </g>

      {/* the waterline: wet dark brick and a lip of algae from the awash step to the earth */}
      <path d={`M ${stepX(4) - 1} ${water - 7} L 1002 ${water - 7} L 1002 ${water + 1} L ${stepX(4) - 1} ${water + 1} Z`} fill="#2f3018" opacity={0.62} />
      <path d={`M ${stepX(4)} ${water} L 1002 ${water}`} stroke="#5d7a28" strokeWidth={4.5} strokeDasharray="22 3 40 4 14 3" />
      <path d={`M ${stepX(5) + 2} ${stepY(5)} L ${stepX(4)} ${stepY(5)}`} stroke="#62802c" strokeWidth={3.4} strokeDasharray="12 5 20 4" opacity={0.85} />
      {/* ripples where the masonry meets the water */}
      {[0, 1, 2].map((k) => {
        const w = Math.sin(f * 0.09 + k * 2.1) * 2.4;
        return (
          <path
            key={k}
            d={`M ${stepX(4) - 6 - k * 12 + w} ${water + 3 + k * 8} q 34 ${-3 + w * 0.4} 68 0 t ${58 + k * 10} 0 m 18 0 q 16 -2 ${34 - k * 6} 0`}
            fill="none"
            stroke="#eef8ee"
            strokeWidth={2.6 - k * 0.6}
            strokeLinecap="round"
            opacity={0.85 - k * 0.24}
          />
        );
      })}
      {[{ x: stepX(5) - 4, y: stepY(5) + 1, r: 24 }, { x: stepX(4) + 2, y: water + 2, r: 30 }, { x: stepX(5) + dx - 6, y: stepY(5) + dy, r: 18 }].map((r, i) => {
        const t = (((f * 0.016 + i * 0.37) % 1) + 1) % 1;
        return <ellipse key={i} cx={r.x} cy={r.y} rx={r.r * (0.7 + t * 0.9)} ry={r.r * (0.15 + t * 0.18)} fill="none" stroke="#eef8ee" strokeWidth={1.8} opacity={0.7 * (1 - t) + 0.15} strokeDasharray="30 18 44 22" />;
      })}
    </g>
  );
};
