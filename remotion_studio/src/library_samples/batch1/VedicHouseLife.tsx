/**
 * Vedic house courtyard life — Medinimandal ancestral yard.
 * Brass arati thali, clay pradip, shiuli and jaba, a simple tulsi mound,
 * one watering kolshi, and small pigeons.
 * Not UjancharTulsiMancha. Not the mud do-chala. No people. No photos. SVG <g> only.
 *
 * Pass y = ROOM_GROUND. Every base sits on that line.
 * Kept clear of the doorway band x = 860–1320 (Balak near 1000, veranda figure).
 * Plants rotate 1–2° from the root. Creatures may step, peck, and hop.
 */
import React from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { GhibliInkBloom, GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";
import { JuiShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

const C = {
  earth: "#8d6a42",
  earthHi: "#b08a58",
  earthLo: "#6a4c30",
  brick: "#a65332",
  brickHi: "#c46a42",
  brickLo: "#8a3e28",
  mortar: "#efe6d4",
  leaf: "#2f6a30",
  leafHi: "#4a8a3c",
  leafLo: "#234c22",
  wood: "#a88458",
  woodLo: "#6a4a28",
  brass: "#c99a3e",
  brassHi: "#f0d48a",
  brassLo: "#8a5f22",
  brassInk: "#6a4818",
  clay: "#b25a2e",
  clayHi: "#e08a52",
  clayLo: "#8e4220",
  oil: "#2a180c",
  pigeon: "#a39e94",
  pigeonLo: "#6e6a64",
  neck: "#2f6a52",
  beak: "#d08a62",
  foot: "#c46a48",
  shadow: "#1c140c",
} as const;

/** Tip motion stays inside 1–2°. The root does not travel. */
const plantSway = (f: number, seed: number) => {
  const raw = Math.sin(f * 0.026 + seed * 0.73) * 1.15 + noise1(f * 0.018, seed + 11) * 0.5;
  return Math.max(-1.65, Math.min(1.65, raw));
};

const ClayLamp: React.FC<{
  x: number;
  y: number;
  f: number;
  seed: number;
  lit?: boolean;
  s?: number;
  shadow?: boolean;
}> = ({ x, y, f, seed, lit = false, s = 1, shadow = true }) => {
  const wick = (hash(seed) - 0.5) * 14;
  const flick = 0.78 + 0.22 * (0.5 + 0.5 * noise1(f * 0.12, seed + 2));
  const lean = Math.sin(f * 0.22 + seed) * 1.4;
  const tongue = 9.5 + noise1(f * 0.08, seed + 6) * 1.1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {shadow && <ellipse cx={1} cy={2} rx={12} ry={2.6} fill={C.shadow} opacity={0.22} />}
      <path
        d="M -11 0 C -11 -5 -8 -9 -4 -10 L 4 -10 C 8 -9 11 -5 11 0 C 7 2.4 -7 2.4 -11 0 Z"
        fill={C.clay}
        stroke={INK}
        strokeWidth={0.65}
        strokeLinejoin="round"
      />
      <path d="M -7 -4 C -4 -7 -1 -7.2 2 -6.4" stroke={C.clayHi} strokeWidth={1.4} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d="M -9 -2 C -2 0.5 4 0.2 9 -2" stroke={C.clayLo} strokeWidth={0.7} fill="none" opacity={0.45} />
      <ellipse cx={0} cy={-9.2} rx={6.4} ry={2.15} fill={C.clayLo} stroke={INK} strokeWidth={0.4} />
      <ellipse cx={0} cy={-9.15} rx={4.3} ry={1.25} fill={C.oil} />
      <ellipse cx={-1.2} cy={-9.4} rx={1.6} ry={0.45} fill="#6a5030" opacity={0.45} />
      <path
        d={`M 0.2 -9.6 L ${wick * 0.04} ${-12.2}`}
        stroke={lit ? "#2a1408" : "#120c08"}
        strokeWidth={0.75}
        strokeLinecap="round"
      />
      {lit && (
        <g transform={`rotate(${lean.toFixed(2)} ${wick * 0.04} -12)`} opacity={flick}>
          <ellipse cx={0} cy={-16} rx={4.2} ry={6.2} fill="#ffb03a" opacity={0.16} />
          <path
            d={`M 0 -12 C 2.4 ${-13 - tongue * 0.25} 1.5 ${-12 - tongue} 0 ${-12 - tongue - 1.2} C -1.5 ${-12 - tongue} -2.4 ${-13 - tongue * 0.25} 0 -12 Z`}
            fill="#ffe7a0"
          />
          <path
            d={`M 0 -13 C 0.7 ${-14 - tongue * 0.35} 0.35 ${-13 - tongue * 0.72} 0 ${-13 - tongue * 0.78} C -0.35 ${-13 - tongue * 0.72} -0.7 ${-14 - tongue * 0.35} 0 -13 Z`}
            fill="#fff6d4"
          />
        </g>
      )}
    </g>
  );
};

/** Kansha arati thali on a low wooden piri. Origin is the ground under the feet. */
const BrassThali: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => (
  <g transform={`translate(${x}, ${y}) rotate(-0.5)`}>
    <ellipse cx={2} cy={3} rx={30} ry={5} fill={C.shadow} opacity={0.2} />
    {[-16, 16].map((lx) => (
      <path
        key={`f${lx}`}
        d={`M ${lx - 1.4} -9 L ${lx - 2} 1 L ${lx + 2} 1 L ${lx + 1.4} -9 Z`}
        fill={C.woodLo}
        stroke={INK}
        strokeWidth={0.4}
      />
    ))}
    {[-12, 12].map((lx) => (
      <path
        key={`b${lx}`}
        d={`M ${lx} -15 L ${lx - 0.6} -10 L ${lx + 1.6} -10 L ${lx + 1.2} -15 Z`}
        fill={C.wood}
        opacity={0.85}
      />
    ))}
    <path d="M -22 -16 L 22 -16 L 17 -9 L -17 -9 Z" fill={C.wood} stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M -18 -14.6 L 16 -14.8" stroke="#d4b48a" strokeWidth={0.6} opacity={0.55} />
    <path d="M -14 -12.2 L 12 -11.6" stroke={C.woodLo} strokeWidth={0.45} opacity={0.4} />
    <g transform="translate(0, -19)">
      <ellipse cx={0} cy={1.2} rx={23} ry={7.4} fill={C.brassLo} />
      <ellipse cx={0} cy={0} rx={22} ry={7} fill={C.brass} stroke={C.brassInk} strokeWidth={0.85} />
      <ellipse cx={0} cy={0} rx={16.5} ry={5.1} fill="none" stroke={C.brassHi} strokeWidth={0.7} opacity={0.85} />
      <ellipse cx={0} cy={0.3} rx={11} ry={3.3} fill="#b8893a" stroke={C.brassInk} strokeWidth={0.45} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 13.2}
            y1={Math.sin(a) * 4.05}
            x2={Math.cos(a) * 16.2}
            y2={Math.sin(a) * 5}
            stroke={C.brassInk}
            strokeWidth={0.45}
            opacity={0.6}
          />
        );
      })}
      <ellipse cx={4} cy={1.4} rx={6} ry={1.8} fill={C.brassLo} opacity={0.28} />
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse
          key={i}
          cx={-6 + (i % 4) * 2.3}
          cy={-0.4 + Math.floor(i / 4) * 1.5}
          rx={0.7}
          ry={0.35}
          fill="#f7f1e2"
          opacity={0.85}
        />
      ))}
      {[-2, 0.2, 2.4].map((dx, i) => (
        <path
          key={dx}
          d={`M ${dx - 4} 1.6 Q ${dx - 3} ${-1.2 - i * 0.3} ${dx - 2.2} -2.4`}
          stroke="#3f7a34"
          strokeWidth={0.7}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <circle cx={6.5} cy={0.6} r={1.15} fill="#a81822" />
      <GhibliInkBloom x={-1} y={-0.2} r={3.4} kind="shiuli" rot={18} />
      <ClayLamp x={3.2} y={1.6} f={f} seed={seed + 9} lit s={0.42} shadow={false} />
      <path d="M -14 -1.6 Q -6 -4.2 2 -2.4" stroke={C.brassHi} strokeWidth={1.15} fill="none" opacity={0.75} strokeLinecap="round" />
    </g>
  </g>
);

const WaterKolshi: React.FC<{ x: number; y: number; seed: number }> = ({ x, y, seed }) => {
  const tilt = (hash(seed) - 0.5) * 1.2;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt.toFixed(2)})`}>
      <ellipse cx={0} cy={2} rx={16} ry={3.2} fill={C.shadow} opacity={0.2} />
      <ellipse cx={-2} cy={1} rx={18} ry={3.4} fill="#5a4630" opacity={0.16} />
      <path
        d="M -8 -36 C -8 -30 -18 -27 -18 -15 C -18 -4 -9 0 0 0 C 9 0 18 -4 18 -15 C 18 -27 8 -30 8 -36 Z"
        fill={C.clay}
        stroke={INK}
        strokeWidth={0.7}
        strokeLinejoin="round"
      />
      <ellipse cx={0} cy={-36.5} rx={9} ry={2.7} fill={C.clayLo} stroke={INK} strokeWidth={0.45} />
      <ellipse cx={0} cy={-36.4} rx={6.2} ry={1.5} fill="#6a8c98" opacity={0.55} />
      <path d="M -12 -22 C -6 -26 2 -26 8 -23" stroke={C.clayHi} strokeWidth={2} fill="none" opacity={0.5} strokeLinecap="round" />
      <path d="M -16 -14 C -4 -10 6 -10 16 -14" stroke={C.mortar} strokeWidth={2.3} fill="none" strokeLinecap="round" />
      <path d="M -16 -11.5 C -4 -8 6 -8 16 -11.5" stroke={C.clayLo} strokeWidth={0.6} fill="none" opacity={0.4} />
    </g>
  );
};

/**
 * Earth mound with a brick lip and a tulsi herb.
 * Deliberately not UjancharTulsiMancha: no shrine roof, no pillars, no niche.
 */
const TulsiMound: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const sway = plantSway(f, seed);
  const stems = [0, 1, 2, 3, 4, 5].map((i) => {
    const lean = (i - 2.5) * 6.5 + (hash(seed + i) - 0.5) * 3;
    const h = 62 + hash(seed + i * 3) * 28;
    const bx = (i - 2.5) * 6.5;
    return { i, lean, h, bx };
  });
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={2} cy={5} rx={64} ry={9} fill={C.shadow} opacity={0.2} />
      {[-46, -28, -10, 8, 26, 44].map((bx, i) => (
        <g key={bx}>
          <path
            d={`M ${bx} 1 L ${bx + 1} -7 L ${bx + 15} -7 L ${bx + 16} 1 Z`}
            fill={i === 3 ? C.brickHi : C.brick}
            stroke={INK}
            strokeWidth={0.4}
          />
          <path d={`M ${bx + 2} -6 L ${bx + 13} -6`} stroke={C.mortar} strokeWidth={0.7} opacity={0.7} />
        </g>
      ))}
      <path d="M -22 -6 L -16 -12 L -8 -6" fill={C.brick} stroke={INK} strokeWidth={0.35} />
      <path d="M 28 -6 L 36 -13 L 46 -6" fill={C.brickLo} stroke={INK} strokeWidth={0.35} />
      <path
        d="M -58 2 Q -36 -24 0 -28 Q 40 -23 60 2 Q 34 10 -32 10 Z"
        fill={C.earth}
        stroke={INK}
        strokeWidth={0.65}
        strokeLinejoin="round"
      />
      <path d="M -36 -4 Q 0 -20 38 -5 Q 16 2 -18 2 Z" fill={C.earthHi} opacity={0.85} />
      <path d="M -20 -8 Q -4 -16 14 -9" stroke={C.earthLo} strokeWidth={1} fill="none" opacity={0.35} />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={-20 + i * 11 + hash(seed + i) * 4}
          cy={-6 + hash(seed + i * 2) * 6}
          rx={1.3}
          ry={0.7}
          fill={C.earthLo}
          opacity={0.45}
        />
      ))}
      <g transform={`rotate(${sway.toFixed(2)} 0 -16)`}>
        {stems.map(({ i, lean, h, bx }) => (
          <g key={i}>
            <path
              d={`M ${bx.toFixed(1)} -16 Q ${(bx + lean * 0.35).toFixed(1)} ${(-16 - h * 0.5).toFixed(1)} ${(bx + lean).toFixed(1)} ${(-16 - h).toFixed(1)}`}
              stroke={i % 2 ? "#2d5c2a" : "#3d7340"}
              strokeWidth={1.15 + (i % 3) * 0.25}
              fill="none"
              strokeLinecap="round"
            />
            {[0, 1, 2, 3].map((p) => {
              const u = (p + 1) / 4.5;
              const py = -16 - h * u;
              const px = bx + lean * u;
              const len = 9 + hash(seed + i * 5 + p) * 5;
              return [-1, 1].map((side) => (
                <g key={`${p}-${side}`} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(side * 32 + lean).toFixed(1)})`}>
                  <path
                    d={`M 0 0 C ${len * 0.32} ${-len * 0.06} ${len * 0.2} ${-len * 0.7} 0 ${-len} C ${-len * 0.2} ${-len * 0.7} ${-len * 0.32} ${-len * 0.06} 0 0 Z`}
                    fill={p % 2 ? C.leaf : C.leafHi}
                    stroke="#1c3214"
                    strokeWidth={0.35}
                    strokeOpacity={0.4}
                  />
                  <path d={`M 0 -1 L 0 ${(-len * 0.82).toFixed(1)}`} stroke="#1c3214" strokeWidth={0.3} opacity={0.35} />
                </g>
              ));
            })}
            {[0, 1, 2, 3, 4].map((k) => (
              <circle
                key={k}
                cx={bx + lean + (hash(seed + i + k) - 0.5) * 2.4}
                cy={-16 - h - 2 - k * 3}
                r={1 + (k % 2) * 0.35}
                fill={k % 2 ? "#d8c6e6" : "#f6f2ea"}
                stroke="#5a4068"
                strokeWidth={0.25}
                strokeOpacity={0.4}
              />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
};

const ShiuliBush: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const sway = plantSway(f, seed + 3);
  const stems = [
    { bx: -18, h: 74, lean: -16 },
    { bx: -8, h: 98, lean: -6 },
    { bx: 2, h: 108, lean: 2 },
    { bx: 12, h: 86, lean: 12 },
    { bx: 20, h: 64, lean: 18 },
  ];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={4} rx={48} ry={7} fill={C.shadow} opacity={0.18} />
      <path d="M -10 0 Q -4 -14 2 -18 Q 8 -12 12 0 Z" fill="#5a3c26" stroke={INK} strokeWidth={0.4} />
      <g transform={`rotate(${sway.toFixed(2)} 0 -6)`}>
        {stems.map((s, i) => (
          <g key={i}>
            <path
              d={`M ${s.bx} -4 Q ${s.bx + s.lean * 0.4} ${-4 - s.h * 0.55} ${s.bx + s.lean} ${-4 - s.h}`}
              stroke={i % 2 ? "#5c4030" : "#6e5040"}
              strokeWidth={2.4 - i * 0.25}
              fill="none"
              strokeLinecap="round"
            />
            {[0, 1, 2, 3].map((p) => {
              const u = 0.35 + p * 0.16;
              const px = s.bx + s.lean * u;
              const py = -4 - s.h * u;
              return [-1, 1].map((side) => (
                <ellipse
                  key={`${p}${side}`}
                  cx={px + side * 7}
                  cy={py}
                  rx={6.5}
                  ry={2.6}
                  fill={p % 2 ? C.leafLo : "#3a7434"}
                  stroke="#1c3214"
                  strokeWidth={0.3}
                  strokeOpacity={0.35}
                  transform={`rotate(${side * 40 + s.lean * 0.3} ${px} ${py})`}
                />
              ));
            })}
            <GhibliInkBloom x={s.bx + s.lean} y={-6 - s.h} r={5.2 + (i % 2)} kind="shiuli" rot={i * 28} />
            <GhibliInkBloom x={s.bx + s.lean * 0.72 + 6} y={-4 - s.h * 0.78} r={4.2} kind="shiuli" rot={40 + i * 15} />
            <circle cx={s.bx + s.lean * 0.5} cy={-8 - s.h * 0.6} r={1.5} fill="#d8e8b0" opacity={0.9} />
          </g>
        ))}
      </g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const fx = -30 + i * 11 + (hash(seed + i) - 0.5) * 8;
        const fy = 2 + hash(seed + i * 2) * 5;
        return <GhibliInkBloom key={i} x={fx} y={fy} r={3.6} kind="shiuli" rot={i * 33} />;
      })}
    </g>
  );
};

const JabaShrub: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const sway = plantSway(f, seed + 8);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={5} rx={58} ry={8} fill={C.shadow} opacity={0.18} />
      {[-18, -4, 10].map((bx, i) => (
        <path
          key={bx}
          d={`M ${bx} 0 Q ${bx * 0.4} -40 ${bx * 0.2} -70`}
          stroke="#5a4028"
          strokeWidth={4.2 - i * 0.7}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <g transform={`rotate(${sway.toFixed(2)} 0 0)`}>
        <ellipse cx={-6} cy={-102} rx={64} ry={46} fill="#21461e" />
        <ellipse cx={-36} cy={-78} rx={32} ry={24} fill="#275224" />
        <ellipse cx={34} cy={-82} rx={30} ry={22} fill="#275224" />
        {Array.from({ length: 16 }, (_, i) => {
          const th = i * 0.72 + seed * 0.2;
          const rr = 22 + hash(seed + i) * 40;
          const lx = Math.cos(th) * rr * 0.95;
          const ly = -102 + Math.sin(th) * rr * 0.62;
          const rot = (th * 180) / Math.PI;
          const len = 16 + hash(seed + i * 2) * 12;
          const fill = i % 2 ? C.leaf : C.leafHi;
          return (
            <g key={i} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
              <path
                d={`M 0 0 C ${len * 0.42} ${-len * 0.12} ${len * 0.28} ${-len * 0.72} 0 ${-len} C ${-len * 0.28} ${-len * 0.72} ${-len * 0.42} ${-len * 0.12} 0 0 Z`}
                fill={fill}
                stroke="#1c3214"
                strokeWidth={0.4}
                strokeOpacity={0.4}
              />
              <path d={`M 0 0 L 0 ${-len * 0.84}`} stroke="#1c3214" strokeWidth={0.35} opacity={0.3} />
            </g>
          );
        })}
        {[
          [-24, -118, 0],
          [8, -128, 20],
          [30, -96, -15],
          [-8, -88, 40],
          [18, -78, 10],
        ].map(([bx, by, rot], i) => (
          <GhibliJabaBlossom key={i} x={bx} y={by} r={8 + (i % 3)} rot={rot} />
        ))}
        <path d="M -40 -70 C -36 -78 -30 -76 -32 -68 Z" fill="#a81822" />
      </g>
      <path d="M 16 2 C 22 -2 26 2 22 5 Z" fill="#c43830" opacity={0.85} />
    </g>
  );
};

const YardPigeon: React.FC<{
  x: number;
  y: number;
  f: number;
  seed: number;
  mode: "peck" | "walk" | "hop";
}> = ({ x, y, f, seed, mode }) => {
  const t = (((f + seed * 13) % 84) + 84) % 84;
  const phase = (t / 84) * Math.PI * 2;
  let dx = 0;
  let dy = 0;
  let head = 0;
  let wingLift = 0;
  let step = 0;
  let face = hash(seed + 4) > 0.5 ? 1 : -1;
  if (mode === "walk") {
    dx = Math.sin(phase) * 16;
    step = Math.sin(phase * 3) * 3.1;
    dy = -Math.abs(Math.sin(phase * 3)) * 0.7;
    head = Math.sin(phase * 3) * 5;
    face = Math.cos(phase) >= 0 ? 1 : -1;
  } else if (mode === "peck") {
    const peck = Math.max(0, Math.sin(phase * 2));
    head = peck * 32;
    dy = peck * 1.3;
  } else {
    dx = Math.sin(phase) * 12;
    const hop = Math.max(0, Math.sin(phase));
    dy = -hop * 15;
    wingLift = hop * 34;
    face = Math.cos(phase) >= 0 ? 1 : -1;
  }
  const lift = Math.min(1, Math.abs(dy) / 15);
  const body = hash(seed + 1) > 0.45 ? C.pigeon : "#8e8a84";
  return (
    <g>
      <ellipse
        cx={x + dx}
        cy={y + 1}
        rx={13 - lift * 4}
        ry={2.5 - lift * 0.6}
        fill={C.shadow}
        opacity={0.22 - lift * 0.1}
      />
      <g transform={`translate(${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}) scale(${face} 1)`}>
        <path d="M -9 -8 L -19 -12 L -17 -8 L -20 -6 L -17 -4.5 L -19 -2.5 L -8 -6 Z" fill={C.pigeonLo} stroke={INK} strokeWidth={0.35} />
        <ellipse cx={1} cy={-9} rx={12} ry={6.4} fill={body} stroke={INK} strokeWidth={0.5} />
        <ellipse cx={3} cy={-8} rx={7} ry={4.2} fill="#b7b2a8" opacity={0.35} />
        <g transform={`rotate(${(-10 - wingLift).toFixed(1)} 0 -11)`}>
          <path d="M 0 -11 C 11 -16 18 -11 13 -6 C 6 -4 1 -8 0 -11 Z" fill={C.pigeonLo} stroke={INK} strokeWidth={0.4} />
          <path d="M 3 -12 Q 11 -13 12 -8" stroke="#e6e0d4" strokeWidth={0.6} fill="none" />
          {wingLift > 8 && (
            <path d="M 1 -8 C 12 -9 18 -4 12 -1 C 5 -1 1 -5 1 -8 Z" fill="#7a756e" stroke={INK} strokeWidth={0.3} />
          )}
        </g>
        <g transform={`rotate(${head.toFixed(1)} 8 -11)`}>
          <path d="M 6 -11 Q 10 -12 12 -15" stroke={C.neck} strokeWidth={2.3} fill="none" strokeLinecap="round" />
          <path d="M 7 -10.2 Q 11 -11 12.2 -14" stroke="#6a5080" strokeWidth={0.7} fill="none" opacity={0.5} />
          <circle cx={12.2} cy={-15.2} r={4.3} fill={body} stroke={INK} strokeWidth={0.45} />
          <path d="M 15.4 -15.4 L 19.4 -14.6 L 15.6 -13.6 Z" fill={C.beak} stroke={INK} strokeWidth={0.3} />
          <circle cx={13.5} cy={-16.2} r={0.72} fill="#1c140e" />
          <circle cx={13.25} cy={-16.4} r={0.24} fill="#fff" />
        </g>
        <path d={`M -2 -4 L ${(-3 + step).toFixed(1)} 0`} stroke={C.foot} strokeWidth={0.75} strokeLinecap="round" />
        <path d={`M ${(-3 + step).toFixed(1)} 0 L ${(-5.2 + step).toFixed(1)} 1.2 M ${(-3 + step).toFixed(1)} 0 L ${(-2.2 + step).toFixed(1)} 1.4`} stroke={C.foot} strokeWidth={0.45} />
        <path d={`M 5 -4 L ${(6 - step).toFixed(1)} 0`} stroke={C.foot} strokeWidth={0.75} strokeLinecap="round" />
        <path d={`M ${(6 - step).toFixed(1)} 0 L ${(4.2 - step).toFixed(1)} 1.3 M ${(6 - step).toFixed(1)} 0 L ${(7.4 - step).toFixed(1)} 1.2`} stroke={C.foot} strokeWidth={0.45} />
      </g>
    </g>
  );
};

const LAMPS: Array<{ x: number; dy: number; lit: boolean; s: number }> = [
  { x: 448, dy: 2, lit: false, s: 0.92 },
  { x: 480, dy: 8, lit: true, s: 1 },
  { x: 552, dy: 9, lit: true, s: 1.05 },
  { x: 600, dy: 3, lit: false, s: 0.86 },
  { x: 1404, dy: 1, lit: false, s: 0.98 },
  { x: 1472, dy: 2, lit: true, s: 1.02 },
];

export const VedicHouseLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 61 }) => (
  <g pointerEvents="none">
    <ShiuliBush x={188} y={y} f={f} seed={seed} />
    <JuiShrub x={360} y={y} s={0.88} f={f} seed={seed + 3} />
    <TagarBush x={1640} y={y} s={0.86} f={f} seed={seed + 5} />
    <JabaShrub x={1810} y={y} f={f} seed={seed} />
    <TulsiMound x={508} y={y} f={f} seed={seed + 2} />
    <WaterKolshi x={648} y={y} seed={seed + 4} />
    <BrassThali x={736} y={y} f={f} seed={seed} />
    {LAMPS.map((lamp, i) => (
      <ClayLamp
        key={lamp.x}
        x={lamp.x}
        y={y + lamp.dy}
        f={f}
        seed={seed + 20 + i * 5}
        lit={lamp.lit}
        s={lamp.s}
      />
    ))}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <GhibliInkBloom
        key={i}
        x={268 + i * 20 + (hash(seed + i) - 0.5) * 10}
        y={y + 3 + hash(seed + i * 3) * 5}
        r={3.8}
        kind="shiuli"
        rot={i * 29}
      />
    ))}
    <YardPigeon x={328} y={y} f={f} seed={seed + 1} mode="peck" />
    <YardPigeon x={808} y={y} f={f} seed={seed + 6} mode="walk" />
    <YardPigeon x={1548} y={y} f={f} seed={seed + 12} mode="peck" />
    <YardPigeon x={1664} y={y} f={f} seed={seed + 17} mode="hop" />
  </g>
);
