/**
 * Vedic pond, far bank: a raised earth bank with grass and roots, village trees, and one old brick wing of the
 * Medinimandal house standing on its plinth among them. `VedicPondFarBank` is also drawn mirrored by the water
 * as its reflection, so everything here stays above FAR_WATER_Y at its foot. SVG only.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FieldMangoTree } from "../batch2/FieldTree";
import { CoconutPalm } from "../Sample01Dressing";
import { SvgBambooClump } from "../SvgMidGround";
import { bricks } from "../SvgRooms";

/** The far waterline. */
export const FAR_WATER_Y = 648;

/** Irregular far shore, left to right. */
export const farShore = (x: number) => FAR_WATER_Y + Math.sin(x * 0.0061 + 1.2) * 5 + Math.sin(x * 0.017) * 2.5;

const shoreLine = (dy: number, x0 = -900, x1 = 2800, step = 70) =>
  Array.from({ length: Math.floor((x1 - x0) / step) + 1 }, (_, i) => {
    const x = x0 + i * step;
    return `${x} ${(farShore(x) + dy).toFixed(1)}`;
  }).join(" L ");

const arch = (x: number, y: number, w: number, h: number) =>
  `M ${x} ${y} L ${x} ${y - h + w / 2} Q ${x} ${y - h} ${x + w / 2} ${y - h - 3} Q ${x + w} ${y - h} ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z`;

/** One two-storey wing of the old brick house: lit front, shaded return wall, cornices, deep arches. Foot at (0,0). */
const OldWing: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const uid = `vw${useId().replace(/:/g, "")}`;
  const W = 380;
  const H = 232;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${uid}-front`}>
          <rect x={0} y={-H} width={W} height={H} />
        </clipPath>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b56a47" />
          <stop offset="100%" stopColor="#cd825a" />
        </linearGradient>
      </defs>
      <ellipse cx={W * 0.42} cy={2} rx={W * 0.66} ry={9} fill="#2c3a14" opacity={0.3} />
      {/* shaded return wall, going back to the left */}
      <path d={`M 0 0 L -70 -16 L -70 ${-H + 6} L 0 ${-H} Z`} fill="#874a33" />
      {[-52, -26].map((ax, i) => (
        <g key={ax}>
          <path d={arch(ax, -38 - i * 3, 14, 52)} fill="#3a2418" />
          <path d={arch(ax, -138 - i * 3, 14, 48)} fill="#3a2418" />
        </g>
      ))}
      <path d={`M -74 ${-H + 6} L 0 ${-H} L 0 ${-H - 14} L -74 ${-H - 6} Z`} fill="#b8a285" />
      <path d={`M -72 -118 L 0 -110 L 0 -102 L -72 -111 Z`} fill="#b8a285" />
      {/* front wall */}
      <rect x={0} y={-H} width={W} height={H} fill={`url(#${uid}-wall)`} />
      <g clipPath={`url(#${uid}-front)`} opacity={0.34}>
        {bricks(0, -H, W, H, 404)}
      </g>
      {/* old lime plaster still clinging in patches, damp rising from the foot */}
      <path d={`M 4 ${-H + 20} q 40 -6 52 14 q 8 22 -18 30 q -26 4 -34 -8 Z`} fill="#e3cfb0" opacity={0.65} />
      <path d={`M ${W - 80} -96 q 36 -10 60 6 q 6 26 -24 28 q -34 6 -36 -34 Z`} fill="#e3cfb0" opacity={0.5} />
      <rect x={0} y={-30} width={W} height={30} fill="#4e5a34" opacity={0.3} />
      {[36, 142, 250, 338].map((sx, i) => (
        <path key={sx} d={`M ${sx} ${-H + 8} q 5 ${40 + i * 9} -2 ${70 + i * 8} q -8 -30 -10 ${-70 - i * 8} Z`} fill="#4a3320" opacity={0.2} />
      ))}
      {/* cornices and a parapet with real thickness */}
      <rect x={-8} y={-H - 14} width={W + 16} height={16} fill="#e6d3b4" />
      <rect x={-8} y={-H + 2} width={W + 16} height={5} fill="#7a4630" opacity={0.65} />
      <rect x={2} y={-H - 38} width={W - 4} height={24} fill="#bd704c" />
      <rect x={-4} y={-H - 45} width={W + 8} height={8} fill="#e6d3b4" />
      {[0, 94, 188, 282, W - 14].map((px) => (
        <g key={px}>
          <rect x={px} y={-H - 56} width={14} height={42} fill="#c97f58" />
          <rect x={px - 3} y={-H - 61} width={20} height={7} fill="#e6d3b4" />
        </g>
      ))}
      <rect x={-6} y={-118} width={W + 12} height={11} fill="#e0ccae" />
      <rect x={-6} y={-107} width={W + 12} height={4} fill="#6e3e2a" opacity={0.6} />
      {/* upper windows with surrounds and shutters */}
      {[30, 100, 170, 240, 310].map((ax, i) => (
        <g key={ax}>
          <path d={arch(ax - 5, -134, 48, 78)} fill="#e0ccae" />
          <path d={arch(ax, -136, 38, 70)} fill="#35211a" />
          {i !== 2 && <rect x={ax + 19} y={-188} width={17} height={52} fill="#5f7a62" />}
          {i % 2 === 0 && <rect x={ax + 2} y={-188} width={15} height={52} fill="#6c866c" />}
          <path d={`M ${ax} -162 H ${ax + 38}`} stroke="#2a1a12" strokeWidth={2} opacity={0.6} />
          <rect x={ax - 8} y={-137} width={54} height={6} fill="#cdb694" />
        </g>
      ))}
      {/* ground floor: a deep arched veranda */}
      {[20, 112, 204, 296].map((ax) => (
        <g key={ax}>
          <path d={arch(ax - 6, -12, 74, 90)} fill="#e0ccae" />
          <path d={arch(ax, -12, 62, 82)} fill="#40271c" />
          <path d={arch(ax + 13, -12, 40, 70)} fill="#24150e" />
        </g>
      ))}
      <rect x={-10} y={-13} width={W + 20} height={13} fill="#9c5a3e" />
      <rect x={-10} y={-15} width={W + 20} height={4} fill="#d9c09c" />
      {/* a young peepal rooted in the parapet */}
      <g transform={`translate(${W - 34}, ${-H - 44})`}>
        <path d="M 0 0 Q 4 -16 14 -24 M 2 -8 Q -10 -18 -14 -24" stroke="#5a4a2a" strokeWidth={2.4} fill="none" />
        {Array.from({ length: 22 }, (_, i) => (
          <ellipse key={i} cx={(hash(i * 3 + 1) - 0.5) * 44 + 3} cy={-24 + (hash(i * 5 + 2) - 0.5) * 20} rx={6} ry={3.6} fill={i % 3 ? "#5c8438" : "#86a94e"} transform={`rotate(${(hash(i) - 0.5) * 80} ${(hash(i * 3 + 1) - 0.5) * 44 + 3} -24)`} />
        ))}
      </g>
    </g>
  );
};

export const VedicPondFarBank: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* the grove behind the house */}
    {[
      { x: -360, w: 520, h: 190 }, { x: 90, w: 420, h: 150 }, { x: 470, w: 380, h: 196 }, { x: 760, w: 340, h: 150 },
      { x: 1110, w: 330, h: 112 }, { x: 1430, w: 380, h: 150 }, { x: 1830, w: 460, h: 200 }, { x: 2300, w: 520, h: 180 },
    ].map((g, i) => (
      <FieldLeafMass key={i} x={g.x} y={622} w={g.w} h={g.h} f={f} seed={460 + i * 11} />
    ))}
    {/* veil of air behind the house, so it sits at a distance */}
    <CoconutPalm x={356} y={624} h={318} f={f} seed={41} lean={-34} />
    <CoconutPalm x={940} y={626} h={262} f={f} seed={43} lean={30} />
    <CoconutPalm x={1010} y={628} h={196} f={f} seed={44} lean={52} />
    <CoconutPalm x={1590} y={626} h={300} f={f} seed={47} lean={-42} />
    <g style={{ filter: "saturate(0.86) brightness(1.04) contrast(0.94)" }}>
      <OldWing x={480} y={628} s={0.94} />
    </g>
    {/* the bank itself: grass top, cut earth face, dark wet line at the water */}
    <path d={`M ${shoreLine(-30)} L 2800 ${FAR_WATER_Y + 20} L -900 ${FAR_WATER_Y + 20} Z`} fill="#7c9c4c" />
    <path d={`M ${shoreLine(-8)} L 2800 ${FAR_WATER_Y + 20} L -900 ${FAR_WATER_Y + 20} Z`} fill="#668238" />
    <path d={`M ${shoreLine(-4)}`} fill="none" stroke="#42461e" strokeWidth={3.5} />
    {/* steps of worn earth down to the water in front of the house */}
    <path d={`M 700 622 L 748 622 L 770 ${farShore(766)} L 682 ${farShore(686)} Z`} fill="#c4a474" />
    {[630, 637, 644].map((sy, i) => (
      <path key={sy} d={`M ${696 - i * 5} ${sy} L ${752 + i * 6} ${sy}`} stroke="#7a5a36" strokeWidth={2} opacity={0.65} />
    ))}
    {/* grass hanging over the lip, roots in the cut face */}
    {Array.from({ length: 170 }, (_, i) => {
      const x = -880 + i * 21.5 + (hash(i * 7) - 0.5) * 14;
      if (x > 690 && x < 764) return null;
      const y = farShore(x) - 9;
      const len = 5 + hash(i * 3) * 11;
      return (
        <g key={i}>
          <ellipse cx={x} cy={y - 2} rx={11 + hash(i) * 8} ry={4 + hash(i * 5) * 3} fill={i % 3 ? "#6e9442" : "#87a954"} />
          <path d={`M ${x - 6} ${y} q -2 ${len * 0.6} -4 ${len} M ${x} ${y} q 1 ${len * 0.6} 0 ${len * 0.8} M ${x + 6} ${y} q 3 ${len * 0.5} 5 ${len * 0.9}`} stroke="#5c8234" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
    {Array.from({ length: 46 }, (_, i) => {
      const x = -420 + i * 61 + (hash(i * 17 + 3) - 0.5) * 36;
      if (x > 670 && x < 785) return null;
      const y = farShore(x);
      const r = 14 + hash(i * 23) * 20;
      return (
        <g key={`o${i}`}>
          <ellipse cx={x} cy={y - 8} rx={r} ry={r * 0.36} fill={i % 2 ? "#557a30" : "#6c9040"} />
          {Array.from({ length: 12 }, (__, k) => {
            const lx = x + (hash(i * 31 + k) - 0.5) * r * 2.1;
            const ly = y - 12 + hash(i * 41 + k * 3) * 13;
            return <ellipse key={k} cx={lx} cy={ly} rx={6.5} ry={2.4} fill={["#4c702a", "#6e9440", "#8fb056"][k % 3]} transform={`rotate(${(hash(k + i) - 0.5) * 90} ${lx} ${ly})`} />;
          })}
        </g>
      );
    })}
    <FieldMangoTree x={168} y={632} s={0.34} f={f} seed={51} density={0.55} haze={0.18} />
    <FieldMangoTree x={1440} y={634} s={0.3} f={f} seed={53} density={0.55} haze={0.22} flip />
    <FieldBanana x={408} y={638} h={116} f={f} seed={61} />
    <FieldBanana x={862} y={640} h={104} f={f} seed={63} />
    <FieldBanana x={900} y={636} h={80} f={f} seed={64} />
    <FieldBanana x={1262} y={638} h={122} f={f} seed={65} />
    <SvgBambooClump x={1120} y={632} h={196} f={f} seed={67} />
    <FieldLeafMass x={480} y={640} w={130} h={30} f={f} seed={471} />
    <FieldLeafMass x={590} y={636} w={90} h={20} f={f} seed={473} />
    <FieldLeafMass x={1190} y={640} w={150} h={34} f={f} seed={475} />
    <FieldLeafMass x={1650} y={640} w={240} h={52} f={f} seed={477} />
  </g>
);
