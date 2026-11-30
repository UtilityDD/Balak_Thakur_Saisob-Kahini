/**
 * Living village yard for library samples (STO-25).
 * Flower plants, tiny grass blooms, butterflies, hopping sparrows, a second bird pass.
 * Plants only breathe in the breeze (1–2°) — they do not dance.
 */
import React from "react";
import { EASE, hash, lerp, noise1 } from "../cinematic/core/anim";
import { Sparrow } from "../cinematic/life/VillageLife";
import { GhibliBirdFlock } from "../ghibli_pipeline/core/GhibliLifeKit";
import { GhibliJabaBlossom } from "../ghibli_pipeline/GhibliStage";
import { BananaSucker, GrassTuft } from "./SampleNature";

const BF = [
  { wing: "#f2d23e", hind: "#efc634", edge: "#3a2a12" },
  { wing: "#e98f38", hind: "#e4842e", edge: "#2a1a10" },
  { wing: "#f7f3e6", hind: "#efe9d8", edge: "#5a4a3a" },
] as const;

/** One butterfly: drift in, bask on a flower, drift off. Loops on the sample clock. */
const DriftButterfly: React.FC<{
  f: number;
  land: { x: number; y: number };
  from: { x: number; y: number };
  away: { x: number; y: number };
  period?: number;
  offset?: number;
  kind?: number;
  s?: number;
}> = ({ f, land, from, away, period = 96, offset = 0, kind = 0, s = 1.15 }) => {
  const IN = 22;
  const OUT = 18;
  const restEnd = period - OUT - 8;
  const t = (((f + offset) % period) + period) % period;
  let x: number;
  let y: number;
  let open: number;
  let face = 1;
  if (t < IN) {
    const u = t / IN;
    const e = EASE.inOut(u);
    const wander = (1 - e) * 22 * s;
    x = lerp(from.x, land.x, e) + Math.sin(t * 0.11 + kind) * wander;
    y = lerp(from.y, land.y - 3 * s, e) + Math.cos(t * 0.07 + kind) * wander * 0.55;
    open = u > 0.9 ? 0.6 : Math.abs(Math.sin(t * 0.85 + kind));
    face = from.x > land.x ? -1 : 1;
  } else if (t < restEnd) {
    x = land.x;
    y = land.y - 3 * s;
    const r = t - IN;
    open = 0.5 + 0.4 * Math.sin(r * 0.08 + kind) * (noise1(r * 0.02, kind + 9) > -0.2 ? 1 : 0.25);
    face = from.x > land.x ? -1 : 1;
  } else {
    const u = (t - restEnd) / OUT;
    const e = EASE.in(u);
    x = lerp(land.x, away.x, e) + Math.sin(t * 0.12 + kind) * 16 * s * e;
    y = lerp(land.y - 3 * s, away.y, e) - Math.abs(Math.sin(t * 0.36)) * 4 * s;
    open = Math.abs(Math.sin(t * 0.9 + kind));
    face = away.x > land.x ? 1 : -1;
  }
  const K = BF[kind % BF.length];
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * face).toFixed(3)} ${s.toFixed(3)})`} pointerEvents="none">
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`scale(${(sd * (0.22 + 0.78 * open)).toFixed(3)} 1)`}>
          <path d="M 0 0 C 3 -9 11 -10 11 -4 C 11 -1 6 1 0 0 Z" fill={K.wing} stroke={K.edge} strokeWidth={0.55} />
          <path d="M 0 0 C 5 1 9 4 7 8 C 4 9 1 5 0 0 Z" fill={K.hind} stroke={K.edge} strokeWidth={0.55} />
        </g>
      ))}
      <path d="M 0 -3 L 0 5" stroke="#2a1d12" strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 0 -3 L -2 -7 M 0 -3 L 2 -7" stroke="#2a1d12" strokeWidth={0.4} />
    </g>
  );
};

/** Modest jaba (hibiscus) shrub. Gentle sway only. */
const JabaPlant: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({
  x, y, s = 0.72, f, seed = 1,
}) => {
  const sway = 1.4 * Math.sin(f * 0.028 + seed) + 0.5 * noise1(f * 0.02, seed + 4);
  const nLeaf = 22;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="#1e2a12" opacity={0.22} />
      {[-28, -8, 10, 30].map((a, i) => (
        <path
          key={i}
          d={`M ${i * 3 - 6} 0 Q ${a * 0.7} -70 ${a * 1.6} ${-120 - 18 * hash(seed + i)}`}
          stroke="#5a4028"
          strokeWidth={5 - Math.abs(i - 1.5)}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <g transform={`rotate(${sway.toFixed(2)} 0 0)`}>
        <ellipse cx={0} cy={-128} rx={78} ry={62} fill="#244a20" />
        <ellipse cx={-36} cy={-96} rx={40} ry={32} fill="#264d21" />
        <ellipse cx={40} cy={-98} rx={40} ry={32} fill="#264d21" />
        {Array.from({ length: nLeaf }, (_, i) => {
          const th = i * 0.55 + seed;
          const rr = 28 + hash(seed + i) * 48;
          const lx = Math.cos(th) * rr;
          const ly = -128 + Math.sin(th) * rr * 0.72;
          const rot = (th * 180) / Math.PI + 40 * (hash(seed * 3 + i) - 0.5);
          const len = 18 + hash(i) * 10;
          return (
            <path
              key={i}
              d={`M 0 0 Q ${len * 0.4} ${-len * 0.4} 0 ${-len} Q ${-len * 0.4} ${-len * 0.4} 0 0 Z`}
              fill={i % 2 ? "#2a5524" : "#3e7a33"}
              transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
            />
          );
        })}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const th = i * 1.1 + seed;
          const fx = Math.cos(th) * (22 + hash(i) * 36);
          const fy = -128 + Math.sin(th) * 28;
          return <GhibliJabaBlossom key={i} x={fx} y={fy} r={10 + hash(i) * 3} rot={i * 40} />;
        })}
      </g>
    </g>
  );
};

/** Marigold / yellow cluster in a clay rim. */
const MarigoldClump: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({
  x, y, s = 1, f, seed = 2,
}) => {
  const sway = 1.1 * Math.sin(f * 0.032 + seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <ellipse cx={0} cy={3} rx={22} ry={5} fill="#1e2a12" opacity={0.2} />
      <path d="M -16 0 L -14 -18 L 14 -18 L 16 0 Z" fill="#b25a2e" />
      <ellipse cx={0} cy={-18} rx={13} ry={3} fill="#3a2414" />
      <g transform={`rotate(${sway.toFixed(2)} 0 -18)`}>
        {[-10, -2, 8].map((dx, i) => (
          <g key={i} transform={`translate(${dx}, ${-28 - hash(seed + i) * 8})`}>
            {Array.from({ length: 8 }, (_, k) => (
              <ellipse
                key={k}
                cx={0}
                cy={-5}
                rx={3.2}
                ry={6}
                fill={k % 2 ? "#e8a028" : "#f0c040"}
                transform={`rotate(${k * 45})`}
              />
            ))}
            <circle r={3} fill="#c46a18" />
          </g>
        ))}
        {[-8, 6].map((dx, i) => (
          <ellipse key={i} cx={dx} cy={-24} rx={7} ry={10} fill="#3a7a30" />
        ))}
      </g>
    </g>
  );
};

export const VillageYardLife: React.FC<{
  y: number;
  f: number;
  seed?: number;
  /** Skip a band so plants do not sit on a figure. */
  keepClear?: [number, number];
}> = ({ y, f, seed = 1, keepClear }) => {
  const ok = (x: number) => !keepClear || x < keepClear[0] - 40 || x > keepClear[1] + 40;
  const plants: Array<{ x: number; node: React.ReactNode }> = [
    { x: 260, node: <JabaPlant x={260} y={y} s={0.62} f={f} seed={seed} /> },
    { x: 420, node: <MarigoldClump x={420} y={y} s={1.05} f={f} seed={seed + 2} /> },
    { x: 520, node: <GrassTuft x={520} y={y + 4} s={1.15} f={f} seed={seed + 3} /> },
    { x: 1580, node: <JabaPlant x={1580} y={y} s={0.78} f={f} seed={seed + 5} /> },
    { x: 1480, node: <MarigoldClump x={1480} y={y} s={0.92} f={f} seed={seed + 6} /> },
    { x: 1720, node: <BananaSucker x={1720} y={y} s={0.85} f={f} /> },
    { x: 180, node: <GrassTuft x={180} y={y + 6} s={1.3} f={f} seed={seed + 8} /> },
    { x: 1680, node: <GrassTuft x={1680} y={y + 4} s={1.2} f={f} seed={seed + 9} /> },
  ];
  return (
    <g pointerEvents="none">
      {plants.filter((p) => ok(p.x)).map((p, i) => (
        <g key={i}>{p.node}</g>
      ))}
      {ok(340) && <Sparrow x={340} y={y} s={1.05} lifeF={f} seed={seed + 4} auto />}
      {ok(1520) && <Sparrow x={1520} y={y} s={1.0} lifeF={f} seed={seed + 9} flip auto />}
      <GhibliBirdFlock
        f={f}
        lifeF={f}
        start={8}
        dur={88}
        from={{ x: 2100, y: 240 }}
        to={{ x: -80, y: 190 }}
        count={5}
        formation="v"
        loop
        s={0.7}
      />
      <DriftButterfly
        f={f}
        land={{ x: 430, y: y - 48 }}
        from={{ x: 80, y: y - 220 }}
        away={{ x: 720, y: y - 260 }}
        kind={0}
        offset={0}
        s={1.2}
      />
      <DriftButterfly
        f={f}
        land={{ x: 1560, y: y - 90 }}
        from={{ x: 1900, y: y - 240 }}
        away={{ x: 1100, y: y - 280 }}
        kind={1}
        offset={28}
        period={110}
        s={1.25}
      />
      <DriftButterfly
        f={f}
        land={{ x: 260, y: y - 70 }}
        from={{ x: -40, y: y - 180 }}
        away={{ x: 900, y: y - 200 }}
        kind={2}
        offset={52}
        period={100}
        s={1.1}
      />
    </g>
  );
};
