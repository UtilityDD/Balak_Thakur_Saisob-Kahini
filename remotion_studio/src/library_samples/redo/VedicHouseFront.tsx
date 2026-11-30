/**
 * Vedic house, main block, as the series house (BaidikBariDay): two storeys of warm brick, cream cornices, a
 * terrace railing, green louvred arched windows above, a ground arcade, and the central gate bay with its
 * triangular pediment, the name বৈদিক বাড়ী and the red flag. World coordinates. Ground-locked.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { BN_FONT } from "../../cinematic/fonts";
import {
  ArchDefs, ArchRing, BrickPattern, BRICK_SHADE, CREAM, CREAM_LIT, CREAM_SHADE, Damp, DeepArch, Mottle, Peepal, Plaster, ShutterWindow, Streaks,
} from "./VedicHouseKit";

/** facade extent, veranda floor (standing line) and the foot of the plinth */
export const HOUSE = { x0: 400, x1: 1520, floor: 868, foot: 924 } as const;
export const BAY = { x0: 808, x1: 1112, cx: 960 } as const;
export const SIDE_ARCHES = [510, 696, 1224, 1410] as const;
const SIDE = { spring: 616, r: 77 };
const MAIN = { spring: 622, r: 112 };
const TOP = 236;
const BAND = 432;

/** a moulded cream cornice with thickness; it throws a shadow on the wall below */
const Cornice: React.FC<{ x0: number; x1: number; y: number; h: number; uid: string; teeth?: boolean }> = ({ x0, x1, y, h, uid, teeth }) => (
  <g>
    <rect x={x0 - 4} y={y + h} width={x1 - x0 + 2} height={34} fill={`url(#${uid}-eave)`} />
    {teeth &&
      Array.from({ length: Math.floor((x1 - x0) / 19) }, (_, i) => (
        <g key={i}>
          <rect x={x0 + 4 + i * 19} y={y + h - 1} width={10} height={9} fill={hash(i + 3) > 0.5 ? "#e0b890" : "#d4a47c"} />
          <rect x={x0 + 4 + i * 19} y={y + h + 7} width={10} height={3} fill="#4a2010" opacity={0.45} />
        </g>
      ))}
    <rect x={x0 - 7} y={y + h * 0.62} width={x1 - x0 + 14} height={h * 0.38} fill={CREAM_SHADE} />
    <rect x={x0 - 13} y={y + h * 0.2} width={x1 - x0 + 26} height={h * 0.46} fill={CREAM} />
    <rect x={x0 - 18} y={y} width={x1 - x0 + 36} height={h * 0.28} fill={CREAM_LIT} />
    <path d={`M ${x0 - 13} ${y + h * 0.28} H ${x1 + 13}`} stroke="#8a6448" strokeWidth={1.6} opacity={0.55} />
    {[0.17, 0.43, 0.81].map((t, i) => (
      <path key={t} d={`M ${x0 + (x1 - x0) * t} ${y + h * 0.28} l ${16 + i * 4} 0 l -6 ${h * 0.3} l -7 -2 Z`} fill="#c0825c" opacity={0.7} />
    ))}
  </g>
);

/** the terrace railing: turned cream balusters between square posts with caps */
const Railing: React.FC<{ x0: number; x1: number; base: number; posts: number[] }> = ({ x0, x1, base, posts }) => (
  <g>
    <rect x={x0} y={base - 56} width={x1 - x0} height={56} fill="#9c5a3c" opacity={0.28} />
    {Array.from({ length: Math.floor((x1 - x0) / 22) }, (_, i) => {
      const x = x0 + 10 + i * 22;
      return (
        <g key={i}>
          <path d={`M ${x - 3} ${base} C ${x - 8} ${base - 12} ${x - 8} ${base - 22} ${x - 2.5} ${base - 30} C ${x - 5} ${base - 38} ${x - 4} ${base - 42} ${x - 4} ${base - 46} L ${x + 4} ${base - 46} C ${x + 4} ${base - 42} ${x + 5} ${base - 38} ${x + 2.5} ${base - 30} C ${x + 8} ${base - 22} ${x + 8} ${base - 12} ${x + 3} ${base} Z`} fill={CREAM} />
          <path d={`M ${x + 1} ${base - 2} C ${x + 6} ${base - 13} ${x + 5} ${base - 22} ${x + 1} ${base - 30} L ${x + 2} ${base - 45}`} fill="none" stroke={CREAM_LIT} strokeWidth={2} />
        </g>
      );
    })}
    <rect x={x0 - 4} y={base - 56} width={x1 - x0 + 8} height={11} fill={CREAM_LIT} />
    <rect x={x0 - 4} y={base - 47} width={x1 - x0 + 8} height={3} fill={CREAM_SHADE} />
    {posts.map((px) => (
      <g key={px}>
        <rect x={px - 13} y={base - 68} width={26} height={68} fill="#c97f56" />
        <rect x={px - 13} y={base - 68} width={8} height={68} fill="#8a4a30" opacity={0.55} />
        <rect x={px + 7} y={base - 68} width={6} height={68} fill="#eaa876" />
        <rect x={px - 18} y={base - 78} width={36} height={12} fill={CREAM} />
        <rect x={px - 18} y={base - 78} width={36} height={3} fill={CREAM_LIT} />
        <path d={`M ${px - 11} ${base - 78} Q ${px} ${base - 100} ${px + 11} ${base - 78} Z`} fill="#bd704a" />
        <circle cx={px} cy={base - 92} r={4.5} fill={CREAM} />
      </g>
    ))}
  </g>
);

export const VedicHouseFront: React.FC<{ f: number }> = ({ f }) => {
  const uid = `vhf${useId().replace(/:/g, "")}`;
  const { x0, x1, floor, foot } = HOUSE;
  const flag = (a: number) => noise1(f * 0.09 + a, 7) * 5 + Math.sin(f * 0.16 + a) * 3;
  return (
    <g>
      <defs>
        <BrickPattern id={`${uid}-brick`} />
        <BrickPattern id={`${uid}-bay`} base="#c77a50" />
        <ArchDefs uid={uid} />
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a1608" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#3a1608" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a1e0c" stopOpacity={0.2} />
          <stop offset="55%" stopColor="#ffd8a0" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffe0ac" stopOpacity={0.24} />
        </linearGradient>
      </defs>

      {/* the shaded end of the block, running back: the house has volume */}
      <g>
        <path d={`M ${x1} ${TOP - 10} L ${x1 + 84} ${TOP + 34} L ${x1 + 84} ${foot - 40} L ${x1} ${foot} Z`} fill={BRICK_SHADE} />
        <path d={`M ${x1} ${TOP - 10} L ${x1 + 84} ${TOP + 34} L ${x1 + 84} ${foot - 40} L ${x1} ${foot} Z`} fill={`url(#${uid}-brick)`} opacity={0.34} />
        <path d={`M ${x1} ${TOP - 28} L ${x1 + 92} ${TOP + 22} L ${x1 + 92} ${TOP + 42} L ${x1} ${TOP - 4} Z`} fill={CREAM_SHADE} />
        <path d={`M ${x1} ${TOP - 62} L ${x1 + 82} ${TOP - 4} L ${x1 + 82} ${TOP + 26} L ${x1} ${TOP - 22} Z`} fill="#9a5a3e" />
        <path d={`M ${x1} ${TOP - 72} L ${x1 + 86} ${TOP - 12} L ${x1 + 86} ${TOP - 2} L ${x1} ${TOP - 62} Z`} fill={CREAM_SHADE} />
        <path d={`M ${x1} ${BAND} L ${x1 + 90} ${BAND + 30} L ${x1 + 90} ${BAND + 50} L ${x1} ${BAND + 26} Z`} fill={CREAM_SHADE} />
        {[[16, 40, 0], [52, 74, 1]].map(([a, b, i]) => (
          <g key={a}>
            <path d={`M ${x1 + a} ${400 + i * 14} L ${x1 + a} ${316 + i * 22} Q ${x1 + (a + b) / 2} ${292 + i * 28} ${x1 + b} ${330 + i * 22} L ${x1 + b} ${408 + i * 14} Z`} fill="#241208" stroke={CREAM_SHADE} strokeWidth={4} />
            <path d={`M ${x1 + a} ${842 - i * 14} L ${x1 + a} ${626 + i * 14} Q ${x1 + (a + b) / 2} ${594 + i * 20} ${x1 + b} ${640 + i * 14} L ${x1 + b} ${832 - i * 14} Z`} fill="#241208" stroke={CREAM_SHADE} strokeWidth={4} />
          </g>
        ))}
        <path d={`M ${x1} ${floor - 6} L ${x1 + 90} ${foot - 76} L ${x1 + 90} ${foot - 40} L ${x1} ${foot} Z`} fill="#7c432c" />
      </g>

      {/* main wall */}
      <rect x={x0} y={TOP} width={x1 - x0} height={floor - TOP} fill={`url(#${uid}-brick)`} />
      <rect x={x0} y={TOP} width={x1 - x0} height={floor - TOP} fill={`url(#${uid}-sun)`} />
      <Mottle x0={x0} x1={x1} y0={TOP} y1={floor} n={62} seed={351} />
      <Plaster x={438} y={500} w={44} h={50} seed={3} o={0.55} />
      <Plaster x={622} y={288} w={42} h={30} seed={9} o={0.62} />
      <Plaster x={790} y={792} w={24} h={44} seed={15} o={0.45} />
      <Plaster x={1316} y={292} w={36} h={38} seed={21} o={0.5} />
      <Plaster x={1492} y={760} w={34} h={62} seed={27} o={0.62} />
      <Plaster x={1150} y={505} w={46} h={24} seed={33} o={0.42} />
      <Streaks x0={x0} x1={x1} y={TOP + 22} n={30} len={92} seed={41} />
      <Streaks x0={x0} x1={x1} y={BAND + 26} n={22} len={76} seed={57} />

      {/* slim pilasters mark the bays */}
      {[x0 + 12, 603, 1317, x1 - 12].map((px) => (
        <g key={px}>
          <rect x={px - 20} y={TOP + 22} width={7} height={floor - TOP - 22} fill="#5a2410" opacity={0.26} />
          <rect x={px - 13} y={TOP + 22} width={26} height={floor - TOP - 22} fill="#d58a5e" opacity={0.55} />
          <rect x={px + 8} y={TOP + 22} width={5} height={floor - TOP - 22} fill="#f4bc8a" opacity={0.7} />
          <rect x={px - 19} y={SIDE.spring - 10} width={38} height={13} fill={CREAM} />
          <rect x={px - 19} y={SIDE.spring + 3} width={38} height={4} fill="#5a2410" opacity={0.35} />
          <rect x={px - 17} y={floor - 30} width={34} height={22} fill={CREAM_SHADE} />
          <rect x={px - 17} y={floor - 30} width={34} height={4} fill={CREAM} />
        </g>
      ))}

      {/* upper storey windows */}
      {SIDE_ARCHES.map((cx, i) => (
        <ShutterWindow key={cx} cx={cx} base={406} open={i === 1 ? -1 : i === 2 ? 1 : 0} />
      ))}

      {/* ground arcade */}
      {SIDE_ARCHES.map((cx, i) => (
        <g key={cx}>
          <DeepArch uid={uid} cx={cx} base={floor} spring={SIDE.spring} r={SIDE.r} back={i === 0 ? "window" : i === 1 ? "hall" : i === 2 ? "window" : "door"} seed={i + 2} />
          <ArchRing cx={cx} spring={SIDE.spring} r={SIDE.r} seed={i * 31} />
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={cx + sd * (SIDE.r + 9) - 15} y={SIDE.spring - 2} width={30} height={13} fill={CREAM} />
              <rect x={cx + sd * (SIDE.r + 9) - 15} y={SIDE.spring - 2} width={30} height={3} fill={CREAM_LIT} />
              <rect x={cx + sd * (SIDE.r + 9) - 12} y={SIDE.spring + 11} width={24} height={5} fill="#5a2410" opacity={0.3} />
            </g>
          ))}
        </g>
      ))}

      {/* things of the joint family in the shaded veranda */}
      <g>
        {/* a wooden takht with a rolled mat */}
        {[660, 726].map((lx) => (
          <rect key={lx} x={lx} y={824} width={9} height={32} fill="#4e2e16" />
        ))}
        <path d="M 650 818 L 744 814 L 750 828 L 644 832 Z" fill="#9a6a40" />
        <path d="M 644 832 L 750 828 L 749 838 L 645 842 Z" fill="#6a4424" />
        <rect x={660} y={803} width={48} height={14} rx={7} fill="#c9a45c" />
        <path d="M 672 804 v 12 M 696 804 v 12" stroke="#8a6a30" strokeWidth={2} />
        {/* a cotton cloth hung on a line, stirring a little */}
        <path d="M 440 640 Q 510 650 582 640" fill="none" stroke="#caa87a" strokeWidth={2.4} />
        <g transform={`rotate(${(noise1(f * 0.05, 3) * 1.6).toFixed(2)} 476 646)`}>
          <path d="M 452 645 L 500 648 L 497 748 Q 486 742 476 750 Q 464 743 455 748 Z" fill="#e8dcc2" />
          <path d="M 468 646 L 466 744 M 486 648 L 485 744" stroke="#b9a582" strokeWidth={2} opacity={0.65} />
          <path d="M 455 736 L 497 736" stroke="#a8402a" strokeWidth={5} />
        </g>
        {/* water pots by the far door */}
        {[[1374, 852, 1], [1398, 856, 0.74]].map(([px, py, ps]) => (
          <g key={px} transform={`translate(${px}, ${py}) scale(${ps})`}>
            <path d="M -9 -34 C -28 -28 -26 -2 -9 0 L 9 0 C 26 -2 28 -28 9 -34 L 7 -40 L -7 -40 Z" fill="#a04e2a" />
            <ellipse cx={11} cy={-22} rx={4} ry={9} fill="#d87c4e" opacity={0.8} />
            <ellipse cx={0} cy={-41} rx={10} ry={3} fill="#c06a40" />
          </g>
        ))}
      </g>

      {/* floor band and top cornice */}
      <Cornice x0={x0} x1={x1} y={BAND} h={28} uid={uid} />
      <Cornice x0={x0} x1={x1} y={TOP - 24} h={30} uid={uid} teeth />
      <Railing x0={x0} x1={x1} base={TOP - 24} posts={[x0 + 6, 603, 1317, x1 - 8]} />

      {/* central gate bay, standing proud of the front */}
      <g>
        {/* its shadow falls left; its right cheek catches the sun */}
        <path d={`M ${BAY.x0 - 26} ${TOP + 6} L ${BAY.x0} ${TOP - 16} L ${BAY.x0} ${floor} L ${BAY.x0 - 26} ${floor} Z`} fill="#4a1e0c" opacity={0.34} />
        <rect x={BAY.x0} y={TOP - 18} width={BAY.x1 - BAY.x0} height={floor - TOP + 18} fill={`url(#${uid}-bay)`} />
        <rect x={BAY.x0} y={TOP - 18} width={BAY.x1 - BAY.x0} height={floor - TOP + 18} fill={`url(#${uid}-sun)`} />
        <rect x={BAY.x1} y={TOP - 12} width={11} height={floor - TOP + 12} fill="#eeab7a" />
        <rect x={BAY.x0 - 5} y={TOP - 14} width={5} height={floor - TOP + 14} fill="#8a4a30" />
        {/* quoins */}
        {Array.from({ length: 19 }, (_, i) => (
          <g key={i}>
            {[BAY.x0 + 2, BAY.x1 - (i % 2 ? 26 : 18) - 2].map((qx) => (
              <rect key={qx} x={qx} y={TOP + 8 + i * 33} width={i % 2 ? 26 : 18} height={14} fill={CREAM} opacity={0.6} />
            ))}
          </g>
        ))}
        <Plaster x={1068} y={800} w={22} h={34} seed={39} o={0.4} />

        <DeepArch uid={uid} cx={BAY.cx} base={floor} spring={MAIN.spring} r={MAIN.r} back="door" seed={11} depth={1.2} />
        <ArchRing cx={BAY.cx} spring={MAIN.spring} r={MAIN.r} t={20} seed={101} />
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <rect x={BAY.cx + sd * (MAIN.r + 17) - 22} y={MAIN.spring - 3} width={44} height={16} fill={CREAM} />
            <rect x={BAY.cx + sd * (MAIN.r + 17) - 22} y={MAIN.spring - 3} width={44} height={4} fill={CREAM_LIT} />
            <rect x={BAY.cx + sd * (MAIN.r + 17) - 18} y={MAIN.spring + 13} width={36} height={6} fill="#5a2410" opacity={0.32} />
          </g>
        ))}
        <Cornice x0={BAY.x0} x1={BAY.x1} y={BAND + 4} h={26} uid={uid} />
        <Cornice x0={BAY.x0} x1={BAY.x1} y={TOP - 40} h={30} uid={uid} teeth />
        <Railing x0={BAY.x0 + 6} x1={BAY.x1 - 6} base={TOP - 40} posts={[BAY.x0 + 8, BAY.x1 - 8]} />

        {/* pediment with the house name, as on the series house */}
        <path d={`M ${BAY.x0 - 22} ${BAND + 8} L ${BAY.cx - 14} 304 L ${BAY.cx} ${BAND + 8} Z`} fill="#4a1e0c" opacity={0.2} />
        <path d={`M ${BAY.x0 - 6} ${BAND + 5} L ${BAY.cx} 300 L ${BAY.x1 + 6} ${BAND + 5} Z`} fill="#a8502c" />
        <path d={`M ${BAY.x0 + 28} ${BAND - 4} L ${BAY.cx} 319 L ${BAY.x1 - 28} ${BAND - 4} Z`} fill="#c06a42" />
        <path d={`M ${BAY.x0 - 10} ${BAND + 6} L ${BAY.cx} 298 L ${BAY.x1 + 10} ${BAND + 6}`} fill="none" stroke={CREAM} strokeWidth={10} strokeLinejoin="round" />
        <path d={`M ${BAY.cx} 294 L ${BAY.x1 + 12} ${BAND + 3}`} fill="none" stroke={CREAM_LIT} strokeWidth={3} />
        <circle cx={BAY.cx} cy={353} r={13} fill={CREAM} />
        <circle cx={BAY.cx} cy={353} r={6} fill="#a8502c" />
        <rect x={BAY.cx - 87} y={377} width={174} height={44} rx={8} fill="#f6e2b0" stroke="#8a4a28" strokeWidth={3} />
        <text x={BAY.cx} y={410} textAnchor="middle" fontFamily={BN_FONT} fontWeight={700} fontSize={31} fill="#4a1e0a">
          বৈদিক বাড়ী
        </text>

        {/* the red flag above the pediment */}
        <path d={`M ${BAY.cx} 298 L ${BAY.cx} 98`} stroke="#6a4224" strokeWidth={5} strokeLinecap="round" />
        <circle cx={BAY.cx} cy={96} r={6} fill="#d9a84a" />
        <path d={`M ${BAY.cx + 2} 104 Q ${BAY.cx + 38} ${106 + flag(0)} ${BAY.cx + 76 + flag(1)} ${118 + flag(2)} Q ${BAY.cx + 40} ${128 + flag(3)} ${BAY.cx + 2} 140 Z`} fill="#d3342a" />
        <path d={`M ${BAY.cx + 2} 122 Q ${BAY.cx + 36} ${120 + flag(0)} ${BAY.cx + 70 + flag(1)} ${119 + flag(2)}`} fill="none" stroke="#8a1c16" strokeWidth={2} opacity={0.6} />
      </g>

      <Peepal x={452} y={TOP - 26} s={0.9} f={f} />
      <Peepal x={1506} y={BAND + 4} s={0.62} f={f + 17} />

      {/* veranda floor and high brick plinth */}
      <path d={`M ${x0 - 4} ${floor - 11} L ${x1 + 6} ${floor - 11} L ${x1 + 16} ${floor + 6} L ${x0 - 14} ${floor + 6} Z`} fill="#dca878" />
      <path d={`M ${x0 - 6} ${floor - 6} H ${x1 + 10}`} stroke="#b47a50" strokeWidth={1.4} opacity={0.6} />
      <rect x={x0 - 12} y={floor + 13} width={x1 - x0 + 26} height={foot - floor - 13} fill={`url(#${uid}-brick)`} />
      <rect x={x0 - 12} y={floor + 13} width={x1 - x0 + 26} height={foot - floor - 13} fill="#6a2c14" opacity={0.2} />
      <rect x={x0 - 12} y={floor + 13} width={x1 - x0 + 26} height={14} fill="#3a1608" opacity={0.3} />
      <rect x={x0 - 18} y={floor + 4} width={x1 - x0 + 38} height={11} fill={CREAM} />
      <rect x={x0 - 18} y={floor + 4} width={x1 - x0 + 38} height={3} fill={CREAM_LIT} />
      <rect x={x0 - 16} y={foot - 10} width={x1 - x0 + 34} height={12} fill="#9a5a3a" />
      {[486, 668, 1252, 1440].map((px) => (
        <path key={px} d={`M ${px - 15} ${foot - 12} v -14 q 15 -17 30 0 v 14 Z`} fill="#33190c" stroke={CREAM_SHADE} strokeWidth={3.5} />
      ))}
      <Damp x0={x0 - 10} x1={x1 + 10} y={foot - 2} seed={71} h={28} />

      {/* three broad steps down from the gate: each tread overhangs its riser */}
      {[0, 1, 2].map((i) => {
        const top = floor + 4 + i * 19;
        const half = 140 + i * 30;
        return (
          <g key={i}>
            <path d={`M ${BAY.cx - half - 12} ${top + 4} L ${BAY.cx - half} ${top} L ${BAY.cx - half} ${top + 24} L ${BAY.cx - half - 12} ${top + 24} Z`} fill="#6a3420" opacity={0.75} />
            <rect x={BAY.cx - half} y={top + 7} width={half * 2} height={19} fill={`url(#${uid}-brick)`} />
            <rect x={BAY.cx - half} y={top + 7} width={half * 2} height={7} fill="#3a1608" opacity={0.35} />
            <path d={`M ${BAY.cx - half + 8} ${top - 6} L ${BAY.cx + half - 8} ${top - 6} L ${BAY.cx + half + 5} ${top + 8} L ${BAY.cx - half - 5} ${top + 8} Z`} fill={i === 0 ? "#e4b486" : "#dcaa7c"} />
            <rect x={BAY.cx - half - 5} y={top + 6} width={half * 2 + 10} height={4} fill={CREAM_LIT} />
            <ellipse cx={BAY.cx + 6} cy={top + 2} rx={70 + i * 14} ry={4} fill="#f2d2a8" opacity={0.55} />
            <path d={`M ${BAY.cx - half * 0.6 + i * 40} ${top + 10} l 22 0 l -8 7 Z`} fill="#7a3e24" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
};
