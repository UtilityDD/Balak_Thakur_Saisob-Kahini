/**
 * The middle distance between the hazy far jungle and the yard: receding fields plus planted village groves
 * (mango mass, bamboo clump, banana). Without it the sky shows between the jungle and the ground.
 * Everything runs below the yard lip, so parallax can never open a gap. Plants breathe, they do not dance.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../cinematic/core/anim";
import { FieldBanana } from "./batch2/FieldBanana";

const sway = (f: number, seed: number) => noise2D(`mid-${seed}`, f * 0.035, 0.4);

/** Receding paddy and meadow strips, hazy at the horizon, yard green where it meets the floor. */
export const SvgFarFields: React.FC<{ top?: number; seed?: number }> = ({ top = 420, seed = 1 }) => {
  const uid = `ff${useId().replace(/:/g, "")}`;
  const bands = [14, 34, 62, 100, 152, 222, 318];
  return (
    <g>
      <defs>
        <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1={0} y1={top} x2={0} y2={930}>
          <stop offset="0%" stopColor="#a9bfa0" />
          <stop offset="30%" stopColor="#a6bd7c" />
          <stop offset="68%" stopColor="#94b463" />
          <stop offset="100%" stopColor="#7fa44e" />
        </linearGradient>
      </defs>
      <path d={`M -900 ${top + 8} Q 300 ${top - 10} 960 ${top + 4} T 2820 ${top} L 2820 1400 L -900 1400 Z`} fill={`url(#${uid})`} />
      {bands.map((dy, i) => {
        const y = top + dy;
        const bow = (hash(seed + i) - 0.5) * (10 + i * 6);
        return (
          <g key={dy}>
            <path
              d={`M -900 ${y} Q 420 ${y + bow} 1040 ${y + 2} T 2820 ${y - bow * 0.4} L 2820 ${y + 5 + i * 4} Q 1500 ${y + 4 + i * 4 - bow} -900 ${y + 7 + i * 4} Z`}
              fill={i % 2 ? "#cbd38a" : "#6f9148"}
              opacity={0.2}
            />
            <path d={`M -900 ${y} Q 420 ${y + bow} 1040 ${y + 2} T 2820 ${y - bow * 0.4}`} fill="none" stroke="#c8b078" strokeWidth={1 + i * 0.5} opacity={0.28} />
          </g>
        );
      })}
    </g>
  );
};

/** Dense mango/jam mass: overlapping crowns with leaf dabs, trunks buried in undergrowth. */
export const SvgGrove: React.FC<{ x: number; y: number; w?: number; h?: number; f?: number; seed?: number; haze?: number }> = ({
  x, y, w = 420, h = 300, f = 0, seed = 1, haze = 0,
}) => {
  const uid = `gv${useId().replace(/:/g, "")}`;
  const tones = ["#426b38", "#4f7c40", "#5f8c47", "#376032"];
  const crowns = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const arch = Math.sin(t * Math.PI);
    return {
      cx: (t - 0.5) * w * 0.86 + (hash(seed + i) - 0.5) * 36,
      cy: -h * (0.24 + arch * 0.42 + hash(seed + i * 3) * 0.14),
      r: w * (0.11 + hash(seed + i * 5) * 0.07),
    };
  });
  return (
    <g transform={`translate(${x}, ${y})`}>
      {[-0.26, 0.04, 0.28].map((k, i) => (
        <path key={k} d={`M ${k * w - 9} 8 Q ${k * w - 2} ${-h * 0.2} ${k * w - 5 + i * 5} ${-h * 0.48} L ${k * w + 7 + i * 5} ${-h * 0.48} Q ${k * w + 6} ${-h * 0.2} ${k * w + 11} 8 Z`} fill="#6a5030" />
      ))}
      {crowns.map((c, i) => {
        const s = sway(f, seed + i) * 2.4;
        return (
          <g key={i} transform={`translate(${s.toFixed(2)}, ${(s * 0.3).toFixed(2)})`}>
            <ellipse cx={c.cx} cy={c.cy} rx={c.r} ry={c.r * 0.72} fill={tones[i % 4]} />
            {Array.from({ length: 34 }, (_, k) => {
              const a = hash(seed + i * 41 + k) * Math.PI * 2;
              const d = 0.55 + hash(seed + i * 17 + k * 3) * 0.55;
              const px = c.cx + Math.cos(a) * c.r * d;
              const py = c.cy + Math.sin(a) * c.r * 0.72 * d;
              const lit = Math.sin(a) < -0.15 && Math.cos(a) > -0.35;
              return (
                <ellipse key={k} cx={px} cy={py} rx={9 + hash(k + i) * 6} ry={4.2}
                  transform={`rotate(${(hash(k * 7 + i) - 0.5) * 80} ${px} ${py})`}
                  fill={lit ? "#8fb45a" : tones[(i + k) % 4]} opacity={lit ? 0.85 : 1} />
              );
            })}
          </g>
        );
      })}
      {Array.from({ length: 15 }, (_, i) => {
        const cx = (i / 14 - 0.5) * w * 1.02;
        return <ellipse key={`u${i}`} cx={cx} cy={-12 - hash(seed + i * 9) * 30} rx={30 + hash(seed + i) * 26} ry={24 + hash(seed + i * 2) * 20} fill={tones[(i + 1) % 4]} />;
      })}
      {haze > 0 && (
        <>
          <defs>
            <radialGradient id={uid}>
              <stop offset="0%" stopColor="#dce9dc" stopOpacity={haze} />
              <stop offset="60%" stopColor="#dce9dc" stopOpacity={haze * 0.7} />
              <stop offset="100%" stopColor="#dce9dc" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={0} cy={-h * 0.4} rx={w * 0.72} ry={h * 0.68} fill={`url(#${uid})`} />
        </>
      )}
    </g>
  );
};

/** Bamboo clump: thin culms arching out from one root, slim leaves in sprays. */
export const SvgBambooClump: React.FC<{ x: number; y: number; h?: number; f?: number; seed?: number }> = ({ x, y, h = 420, f = 0, seed = 1 }) => (
  <g transform={`translate(${x}, ${y})`}>
    {Array.from({ length: 11 }, (_, i) => {
      const spread = (i / 10 - 0.5) * 2;
      const len = h * (0.68 + hash(seed + i) * 0.34);
      const s = sway(f, seed + i * 3) * 6;
      const tx = spread * h * 0.38 + s;
      const ty = -len + Math.abs(spread) * h * 0.12;
      const cx = spread * h * 0.08;
      const cy = -len * 0.72;
      const col = i % 3 === 0 ? "#8f9a48" : i % 3 === 1 ? "#748a3c" : "#a09c54";
      return (
        <g key={i}>
          <path d={`M ${spread * 22} 6 Q ${cx} ${cy} ${tx} ${ty}`} fill="none" stroke={col} strokeWidth={4.5 + hash(i) * 2.5} strokeLinecap="round" />
          {Array.from({ length: 26 }, (_, k) => {
            const t = 0.42 + hash(seed + i * 29 + k) * 0.58;
            const u = 1 - t;
            const px = u * u * spread * 22 + 2 * u * t * cx + t * t * tx + (hash(k + i) - 0.5) * 34;
            const py = u * u * 6 + 2 * u * t * cy + t * t * ty + (hash(k * 3 + i) - 0.5) * 30;
            const rot = 18 + (hash(seed + k * 5 + i) - 0.35) * 70;
            return (
              <path key={k} d="M 0 0 Q 13 -5 28 1 Q 13 5 0 0 Z"
                transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${((spread < 0 ? 180 - rot : rot) + sway(f, k + i) * 3).toFixed(1)})`}
                fill={k % 3 === 0 ? "#8cad52" : k % 3 === 1 ? "#5c833a" : "#729845"} />
            );
          })}
        </g>
      );
    })}
  </g>
);

/** Back of the homestead: fields to the horizon with a hazy row of groves. */
export const HomesteadBackGrove: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <SvgFarFields top={424} seed={4} />
    {/* a far hedgerow halfway across the fields, so the open ground never reads as a flat pale strip */}
    {Array.from({ length: 13 }, (_, i) => (
      <SvgGrove key={`h${i}`} x={-620 + i * 262 + (hash(i * 9) - 0.5) * 90} y={496 + hash(i * 4) * 26} w={190 + hash(i) * 130} h={70 + hash(i * 6) * 46} f={f} seed={200 + i * 5} haze={0.55} />
    ))}
    {[
      { x: -300, y: 640, w: 520, h: 240 }, { x: 190, y: 600, w: 430, h: 200 }, { x: 640, y: 586, w: 480, h: 210 },
      { x: 1180, y: 596, w: 440, h: 200 }, { x: 1700, y: 612, w: 500, h: 230 }, { x: 2250, y: 640, w: 520, h: 250 },
    ].map((g, i) => (
      <SvgGrove key={i} {...g} f={f} seed={40 + i * 7} haze={0.42} />
    ))}
  </g>
);

/** Groves flanking the house, planted just behind the yard. */
export const HomesteadSideGrove: React.FC<{ f?: number; y: number }> = ({ f = 0, y }) => (
  <g>
    <SvgBambooClump x={1990} y={y - 60} h={560} f={f} seed={3} />
    <SvgGrove x={1840} y={y - 52} w={480} h={290} f={f} seed={91} haze={0.14} />
    <SvgBambooClump x={-190} y={y - 60} h={520} f={f} seed={9} />
    <SvgGrove x={-60} y={y - 52} w={500} h={300} f={f} seed={57} haze={0.14} />
    <FieldBanana x={1690} y={y - 40} h={280} f={f} seed={21} />
    <FieldBanana x={2070} y={y - 30} h={330} f={f} seed={33} />
    <FieldBanana x={4} y={y - 34} h={300} f={f} seed={45} />
  </g>
);
