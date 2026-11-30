/**
 * The banana grove by the Krishnanagar kachari: the rows of plants in depth, the grove floor, the soft earth
 * track in front, and the small life (flowers, butterflies, sparrows). World coordinates; the track is the
 * ground the boy and the cow stand on.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { GroveBanana } from "./BananaGrovePlant";

/** feet on the track */
export const GROVE_BALAK = { x: 1232, y: 942 };
export const GROVE_COW = { x: 640, y: 926, s: 1.04 };

type Row = { x: number; y: number; h: number; bunch?: 1 | -1; ripe?: boolean; sucker?: 1 | -1 };

const Cloud: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => (
  <g transform={`translate(${x + f * 0.12 * s}, ${y}) scale(${s})`}>
    <path d="M -170 34 C -196 30 -192 -4 -154 -4 C -158 -40 -108 -58 -82 -34 C -74 -90 14 -106 42 -52 C 66 -82 124 -66 122 -24 C 160 -34 190 -8 172 18 C 200 22 196 36 168 38 Z" fill="#fbfdff" />
    <path d="M -170 34 C -120 16 -66 30 -20 20 C 40 8 90 28 172 18 C 200 22 196 36 168 38 Z" fill="#d3e5f4" />
  </g>
);

export const BananaGroveSky: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Cloud x={640} y={196} s={0.92} f={f} />
    <Cloud x={1330} y={128} s={0.66} f={f} />
    <Cloud x={1760} y={252} s={0.8} f={f} />
    <Cloud x={120} y={252} s={0.56} f={f} />
  </g>
);

/** The far rows (parallax). Their bases run below the floor's far edge. */
export const BananaGroveBack: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* the dark heart of the grove, so no pale sky shows low between the stems */}
    {[-520, -150, 220, 600, 980, 1330].map((x, i) => (
      <FieldLeafMass key={x} x={x} y={756} w={470} h={170 + hash(i * 7) * 60} f={f} seed={510 + i * 9} />
    ))}
    <FieldLeafMass x={2300} y={750} w={520} h={230} f={f} seed={577} />
    {/* farthest bananas, small and pale */}
    {Array.from({ length: 15 }, (_, i) => (
      <GroveBanana key={`a${i}`} x={-660 + i * 158 + (hash(i * 3 + 2) - 0.5) * 70} y={738 + hash(i * 5) * 16} h={290 + hash(i * 9 + 1) * 90} f={f + i * 7} seed={101 + i} haze={0.46} veins={false} shadow={false} />
    ))}
    {[2140, 2330, 2500].map((x, i) => <GroveBanana key={x} x={x} y={744} h={300 + i * 22} f={f} seed={140 + i} haze={0.4} veins={false} shadow={false} />)}
  </g>
);

const MIDDLE: Row[] = [
  { x: -610, y: 812, h: 450, bunch: 1 }, { x: -430, y: 800, h: 490, bunch: -1 }, { x: -250, y: 816, h: 440, bunch: 1 },
  { x: -75, y: 798, h: 505, bunch: -1 }, { x: 100, y: 814, h: 455, bunch: 1 }, { x: 270, y: 796, h: 480, bunch: -1 },
  { x: 450, y: 810, h: 510, bunch: 1 }, { x: 625, y: 796, h: 440, bunch: 1 }, { x: 800, y: 812, h: 475, bunch: -1 },
  { x: 975, y: 798, h: 430, bunch: 1 }, { x: 1150, y: 812, h: 470, bunch: -1 }, { x: 1320, y: 798, h: 405, bunch: -1 },
];

/** the wall: tall plants, each with its bunch and flower */
const FRONT: Row[] = [
  { x: -500, y: 866, h: 555, bunch: 1 }, { x: -300, y: 874, h: 495, bunch: -1, sucker: 1 },
  { x: -95, y: 860, h: 585, bunch: 1 }, { x: 125, y: 872, h: 500, bunch: 1, sucker: -1 },
  { x: 325, y: 856, h: 570, bunch: -1 }, { x: 540, y: 874, h: 505, bunch: 1 },
  { x: 750, y: 858, h: 590, bunch: -1, ripe: true }, { x: 955, y: 872, h: 495, bunch: 1, sucker: -1 },
  { x: 1140, y: 856, h: 555, bunch: -1 }, { x: 1385, y: 866, h: 470, bunch: -1, sucker: 1 },
  { x: 2230, y: 868, h: 500, bunch: -1, sucker: -1 }, { x: 2470, y: 862, h: 540, bunch: 1 },
];

/** low leafy plants, ferns and grass where the stems meet the ground */
const Clump: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={52} ry={8} fill="#1f2c0e" opacity={0.28} />
    {Array.from({ length: 17 }, (_, i) => {
      const u = (i / 16) * 2 - 1;
      const L = 26 + hash(seed + i * 3) * 34;
      const lean = noise1(f * 0.022 + i * 0.3, seed) * 1.6;
      const tx = u * L * 1.05 + lean;
      const ty = -L * (1.05 - Math.abs(u) * 0.62);
      const col = ["#38601f", "#4d7a2e", "#679439", "#85ad49"][(seed + i) % 4];
      return <path key={i} d={`M ${u * 22} 3 Q ${u * 24 + tx * 0.18 - 6} ${ty * 0.85} ${u * 22 + tx} ${ty} Q ${u * 24 + tx * 0.3 + 5} ${ty * 0.55} ${u * 22 + 7} 3 Z`} fill={col} />;
    })}
  </g>
);

/** a slim grass tuft rooted in the ground */
const Blades: React.FC<{ x: number; y: number; k: number; f: number; seed: number }> = ({ x, y, k, f, seed }) => {
  const lean = noise1(f * 0.035 + x * 0.004, seed) * 2;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 11 + hash(seed + i * 7) * 15;
        return <path key={i} d={`M ${i * 2.6} 2 Q ${i * 4 + lean} ${-h * 0.6} ${i * 6 + lean * 1.8} ${-h * (1 - Math.abs(i) * 0.13)}`} fill="none" stroke={["#476a28", "#5d8233", "#779c43", "#91b252"][(seed + i + 8) % 4]} strokeWidth={2} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** the track's two ragged edges as functions of x */
const trackTop = (x: number) => 911 + Math.sin(x * 0.0031 + 0.6) * 7 + Math.sin(x * 0.011) * 2.5;
const trackBot = (x: number) => 973 + Math.sin(x * 0.0027 + 2.4) * 9 + Math.sin(x * 0.013 + 1) * 3;
const XS = Array.from({ length: 106 }, (_, i) => -1100 + i * 40);
const ribbon = (dt: number, db: number) =>
  `M ${XS.map((x) => `${x} ${(trackTop(x) + dt).toFixed(1)}`).join(" L ")} L ${[...XS].reverse().map((x) => `${x} ${(trackBot(x) + db).toFixed(1)}`).join(" L ")} Z`;

export const BananaGroveFloor: React.FC<{ f: number }> = ({ f }) => {
  const uid = `bgf${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={700} x2={0} y2={1130}>
          <stop offset="0%" stopColor="#94b45f" stopOpacity={0} />
          <stop offset="9%" stopColor="#7d9d4c" />
          <stop offset="34%" stopColor="#59782f" />
          <stop offset="62%" stopColor="#82aa4e" />
          <stop offset="100%" stopColor="#4f742c" />
        </linearGradient>
        <linearGradient id={`${uid}-earth`} gradientUnits="userSpaceOnUse" x1={0} y1={904} x2={0} y2={974}>
          <stop offset="0%" stopColor="#a8854f" />
          <stop offset="30%" stopColor="#c6a06a" />
          <stop offset="70%" stopColor="#d1ab74" />
          <stop offset="100%" stopColor="#b28f5a" />
        </linearGradient>
        <radialGradient id={`${uid}-shade`}>
          <stop offset="0%" stopColor="#223410" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#223410" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#ffe6a0" stopOpacity={0.34} />
          <stop offset="100%" stopColor="#ffe6a0" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-worn`}>
          <stop offset="0%" stopColor="#cda770" />
          <stop offset="66%" stopColor="#c4a068" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#a8a054" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${uid}-track`}>
          <path d={ribbon(0, 0)} />
        </clipPath>
      </defs>

      <path d={`M -1100 706 Q -200 692 520 704 T 1700 700 T 3100 706 L 3100 1400 L -1100 1400 Z`} fill={`url(#${uid}-grass)`} />
      {/* leaf litter and shade on the grove floor */}
      <ellipse cx={420} cy={832} rx={1250} ry={74} fill={`url(#${uid}-shade)`} />
      {Array.from({ length: 150 }, (_, i) => {
        const x = -640 + hash(i * 5 + 3) * 2260;
        const y = 786 + hash(i * 7 + 1) * 94;
        return <path key={i} d="M -13 0 Q 0 -4.5 13 0 Q 0 3 -13 0 Z" fill={["#8a6a32", "#a8873f", "#6e5428", "#7d8a38"][i % 4]} opacity={0.75} transform={`translate(${x.toFixed(0)}, ${y.toFixed(0)}) rotate(${((hash(i) - 0.5) * 44).toFixed(0)}) scale(${(0.5 + hash(i * 2) * 0.8).toFixed(2)})`} />;
      })}

      {/* the far side of the path: open ground running back past the mango */}
      <ellipse cx={1780} cy={800} rx={300} ry={62} fill={`url(#${uid}-sun)`} />

      {/* middle row, a little in shade */}
      {MIDDLE.map((p, i) => <GroveBanana key={`m${i}`} {...p} f={f + i * 11} seed={31 + i * 3} haze={0.2} />)}
      {Array.from({ length: 17 }, (_, i) => (
        <Clump key={`mc${i}`} x={-620 + i * 134 + (hash(i * 4) - 0.5) * 60} y={814 + hash(i * 6) * 12} s={0.8 + hash(i) * 0.35} f={f} seed={210 + i} />
      ))}

      {/* the mango that closes the grove on the right */}
      <ellipse cx={1790} cy={868} rx={330} ry={34} fill={`url(#${uid}-shade)`} />
      <FieldMangoTree x={1770} y={862} s={0.82} f={f} seed={11} flip />

      {/* front row */}
      {FRONT.map((p, i) => <GroveBanana key={`n${i}`} {...p} f={f + i * 17} seed={3 + i * 5} skirt />)}

      {/* undergrowth along the foot of the front row */}
      {[-600, -360, -270, -80, 170, 262, 478, 560, 815, 905, 1105, 1180, 1290, 1480, 1560, 1665, 1930, 2060, 2150, 2360, 2560].map((x, i) => (
        <Clump key={`c${i}`} x={x} y={872 + hash(i * 3 + 1) * 12} s={0.62 + hash(i * 5) * 0.5} f={f} seed={300 + i} />
      ))}

      {[{ x: GROVE_COW.x + 10, y: 934, rx: 215, ry: 30 }, { x: GROVE_BALAK.x, y: 951, rx: 130, ry: 27 }].map((e) => (
        <ellipse key={e.x} cx={e.x} cy={e.y} rx={e.rx} ry={e.ry} fill={`url(#${uid}-worn)`} />
      ))}
      {/* the soft earth track: feathered shoulders, then the beaten middle */}
      <path d={ribbon(-9, 10)} fill="#8f8e48" opacity={0.3} />
      <path d={ribbon(-4, 5)} fill="#a89054" opacity={0.55} />
      <path d={ribbon(0, 0)} fill={`url(#${uid}-earth)`} />
      <g clipPath={`url(#${uid}-track)`}>
        {Array.from({ length: 26 }, (_, i) => (
          <ellipse key={`p${i}`} cx={-600 + i * 118 + hash(i * 9) * 60} cy={920 + hash(i * 5 + 2) * 40} rx={80 + hash(i) * 110} ry={10 + hash(i * 3) * 16} fill={i % 2 ? `url(#${uid}-sun)` : `url(#${uid}-shade)`} opacity={i % 2 ? 0.9 : 0.42} />
        ))}
        {/* long shadows of the front plants falling to the left */}
        {FRONT.map((p, i) => <ellipse key={`s${i}`} cx={p.x - 90} cy={922} rx={130} ry={13} fill={`url(#${uid}-shade)`} opacity={0.75} />)}
        {Array.from({ length: 220 }, (_, i) => {
          const x = -620 + hash(i * 11) * 2900;
          const y = 912 + hash(i * 13 + 4) * 58;
          const k = 0.55 + ((y - 890) / 110) * 0.7;
          if (i % 17 === 0) {
            return (
              <g key={i}>
                <ellipse cx={x - 1.5} cy={y + 2} rx={5 * k} ry={2.5 * k} fill="#6a4a28" opacity={0.4} />
                <ellipse cx={x} cy={y} rx={4.8 * k} ry={2.9 * k} fill="#cdb48c" />
              </g>
            );
          }
          if (i % 4 === 0) return <path key={i} d={`M ${x} ${y} q ${9 * k} ${-2.6 * k} ${21 * k} ${hash(i) * 3}`} fill="none" stroke="#8e6a40" strokeWidth={1.5 * k} strokeLinecap="round" opacity={0.38} />;
          return <ellipse key={i} cx={x} cy={y} rx={1.8 * k} ry={1.1 * k} fill={i % 2 ? "#8e6a40" : "#ecd3a2"} opacity={0.6} />;
        })}
      </g>
      {/* hoof marks the cow left coming along the track */}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={`hf${i}`} transform={`translate(${110 + i * 52}, ${934 + (i % 2) * 11})`} opacity={0.34}>
          <ellipse cx={-3.4} cy={0} rx={2.6} ry={3.8} fill="#6a4624" />
          <ellipse cx={3.4} cy={0.4} rx={2.5} ry={3.6} fill="#6a4624" />
        </g>
      ))}
      {/* fallen banana leaf scraps at the shoulders */}
      {[{ x: 150, y: 914, r: 8 }, { x: 1010, y: 910, r: -10 }, { x: 1570, y: 962, r: 14 }].map((s) => (
        <g key={s.x} transform={`translate(${s.x}, ${s.y}) rotate(${s.r})`}>
          <path d="M -34 0 Q -8 -12 34 -2 Q 6 9 -34 0 Z" fill="#a8863e" />
          <path d="M -34 0 Q 0 -3 34 -2" fill="none" stroke="#e0c47c" strokeWidth={1.8} />
        </g>
      ))}

      {/* grass creeping over both edges of the track */}
      {Array.from({ length: 120 }, (_, i) => {
        const x = -640 + i * 27 + (hash(i * 7) - 0.5) * 22;
        if (hash(i * 19 + 3) < 0.22) return null;
        return <Blades key={`t${i}`} x={x} y={trackTop(x) + 1 + hash(i) * 5} k={0.62 + hash(i * 3) * 0.4} f={f} seed={i + 40} />;
      })}
      {Array.from({ length: 96 }, (_, i) => {
        const x = -640 + i * 34 + (hash(i * 9) - 0.5) * 28;
        if (Math.abs(x - GROVE_BALAK.x) < 66) return null;
        return <Blades key={`b${i}`} x={x} y={trackBot(x) + 2 + hash(i * 2) * 7} k={0.9 + hash(i * 3 + 1) * 0.6} f={f} seed={i + 400} />;
      })}
      {/* the front verge: scattered grass and tiny white and yellow grass flowers */}
      {Array.from({ length: 90 }, (_, i) => {
        const x = -620 + ((i * 131.7) % 2860);
        const y = 996 + hash(i * 5 + 7) * 128;
        return <Blades key={`v${i}`} x={x} y={y} k={1 + hash(i) * 0.7} f={f} seed={i + 800} />;
      })}
      {Array.from({ length: 70 }, (_, i) => {
        const x = -400 + hash(i * 23 + 5) * 2500;
        const y = i % 3 === 0 ? 882 + hash(i) * 18 : 992 + hash(i * 29) * 78;
        const col = ["#fbf6ea", "#f6d23c", "#fbf6ea", "#f19a8e"][i % 4];
        return (
          <g key={`d${i}`} transform={`translate(${x.toFixed(0)}, ${y.toFixed(0)}) scale(${(0.8 + hash(i * 2) * 0.5).toFixed(2)})`}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-3.6} rx={2.1} ry={3.7} fill={col} transform={`rotate(${a})`} />)}
            <circle r={1.8} fill="#d98a1a" />
          </g>
        );
      })}
    </g>
  );
};

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string }> = ({ x, y, f, seed, wing }) => {
  const dx = noise1(f * 0.022, seed) * 60;
  const dy = noise1(f * 0.029, seed + 7) * 28;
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

export const BananaGroveSmallLife: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Butterfly x={330} y={786} f={f} seed={5} wing="#f2d23e" />
    <Butterfly x={1480} y={770} f={f} seed={9} wing="#e98f38" />
    <Sparrow x={1545} y={934} s={0.9} lifeF={f} seed={14} auto />
    <Sparrow x={1606} y={952} s={0.8} lifeF={f} seed={21} flip auto />
  </g>
);

/** Flowers at the camera's feet, below the standing space. */
export const BananaGroveForeground: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Clump x={-90} y={1082} s={1.9} f={f} seed={61} />
    <Clump x={410} y={1096} s={1.35} f={f} seed={67} />
    <Clump x={1560} y={1096} s={1.4} f={f} seed={71} />
    <Clump x={1975} y={1080} s={2} f={f} seed={73} />
    <FlowerPatch x={90} y={1070} s={1.55} f={f} seed={311} />
    <FlowerPatch x={310} y={1090} s={1.25} f={f} seed={317} n={11} />
    <FlowerPatch x={640} y={1072} s={0.82} f={f} seed={323} n={9} />
    <FlowerPatch x={1070} y={1092} s={0.95} f={f} seed={331} n={10} />
    <FlowerPatch x={1420} y={1070} s={0.85} f={f} seed={337} n={9} />
    <FlowerPatch x={1680} y={1088} s={1.3} f={f} seed={347} n={12} />
    <FlowerPatch x={1884} y={1064} s={1.65} f={f} seed={353} />
  </g>
);
