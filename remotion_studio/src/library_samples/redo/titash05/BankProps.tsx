/**
 * Fisher-village bank dressing: a net drying on bamboo poles, a drying rack with silver fish, khalui
 * baskets, a kolshi and a washing stone at the mud edge, footprints, shells, stray branches and kash
 * plumes. Hut-side pieces (veranda net, fence) are in HutProps. Nothing here moves except kash,
 * which breathes a degree or two.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { nearLip, TITASH } from "./geometry";

const G = TITASH.ground;

const Pole: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g>
    <ellipse cx={x + 2} cy={y + 2} rx={8} ry={3} fill="#2a1c10" opacity={0.3} />
    <path d={`M ${x - 3.2} ${y} L ${x - 2.4} ${y - h} L ${x + 2.4} ${y - h} L ${x + 3.4} ${y} Z`} fill="#b8944e" />
    <path d={`M ${x + 1} ${y} L ${x + 1.4} ${y - h}`} stroke="#e6cf8a" strokeWidth={1.2} opacity={0.7} />
    {[0.2, 0.45, 0.7].map((k) => (
      <path key={k} d={`M ${x - 3.4} ${y - h * k} h 7`} stroke="#5a4020" strokeWidth={1.8} />
    ))}
  </g>
);

/** Fishing net hung between two poles: sagging top, mesh, floats and sinkers, a few holes. */
const NetOnPoles: React.FC<{ x: number; y: number; w: number; h: number; f: number }> = ({ x, y, w, h, f }) => {
  const sway = noise2D("net", f * 0.03, 2) * 1.4;
  const top = y - h;
  const cells = 9;
  const bottomY = (i: number) => y - h * 0.18 - Math.sin((i / cells) * Math.PI) * 10 + (hash(i * 3) - 0.5) * 8;
  return (
    <g>
      <Pole x={x} y={y} h={h + 14} />
      <Pole x={x + w} y={y + 6} h={h + 8} />
      <g transform={`translate(${sway.toFixed(2)} 0)`}>
        <path
          d={`M ${x} ${top} Q ${x + w / 2} ${top + 22} ${x + w} ${top + 4} L ${x + w} ${bottomY(cells)} ${Array.from({ length: cells }, (_, k) => `L ${(x + w - ((k + 1) * w) / cells).toFixed(1)} ${bottomY(cells - k - 1).toFixed(1)}`).join(" ")} Z`}
          fill="#d8c8a0"
          opacity={0.2}
        />
        {Array.from({ length: cells + 1 }, (_, i) => {
          const px = x + (w * i) / cells;
          const t0 = top + 22 * Math.sin((i / cells) * Math.PI) * 0.7 + (i / cells) * 4;
          return <path key={i} d={`M ${px.toFixed(1)} ${t0.toFixed(1)} L ${px.toFixed(1)} ${bottomY(i).toFixed(1)}`} stroke="#6a5a3c" strokeWidth={1.1} opacity={0.85} />;
        })}
        {Array.from({ length: 6 }, (_, r) => {
          const k = (r + 1) / 7;
          return (
            <path
              key={r}
              d={`M ${x} ${(top + (y - h * 0.18 - top) * k).toFixed(1)} Q ${x + w / 2} ${(top + 18 * (1 - k) + (y - h * 0.18 - top) * k + 6).toFixed(1)} ${x + w} ${(top + 4 + (y - h * 0.18 - top) * k).toFixed(1)}`}
              fill="none"
              stroke="#6a5a3c"
              strokeWidth={1}
              opacity={0.75}
            />
          );
        })}
        <path d={`M ${x} ${top} Q ${x + w / 2} ${top + 22} ${x + w} ${top + 4}`} fill="none" stroke="#7a5a30" strokeWidth={2.6} />
        {[0.12, 0.3, 0.5, 0.7, 0.88].map((k, i) => (
          <ellipse key={k} cx={x + w * k} cy={top + 22 * Math.sin(k * Math.PI) * 0.7 + k * 4 + 4} rx={4.4} ry={2.6} fill={i % 2 ? "#e8e0c8" : "#c85a3a"} />
        ))}
        {Array.from({ length: cells }, (_, i) => (
          <rect key={i} x={x + (w * (i + 0.5)) / cells - 2} y={bottomY(i) - 1} width={4} height={6} rx={2} fill="#5a5a60" />
        ))}
      </g>
    </g>
  );
};

const FishRack: React.FC<{ x: number; y: number; w: number; f: number }> = ({ x, y, w, f }) => (
  <g>
    {[0, w].map((dx) => (
      <g key={dx}>
        <path d={`M ${x + dx - 6} ${y - 70} L ${x + dx} ${y} M ${x + dx + 6} ${y - 70} L ${x + dx} ${y}`} stroke="#9a7a3c" strokeWidth={3.4} strokeLinecap="round" />
      </g>
    ))}
    <path d={`M ${x - 10} ${y - 70} H ${x + w + 10}`} stroke="#b8944e" strokeWidth={4} strokeLinecap="round" />
    {/* woven mat shelf with silver fish laid out to dry */}
    <path d={`M ${x - 6} ${y - 38} L ${x + w + 6} ${y - 38} L ${x + w + 10} ${y - 30} L ${x - 10} ${y - 30} Z`} fill="#c9a45e" />
    {Array.from({ length: 7 }, (_, i) => (
      <path key={i} d={`M ${x + 8 + (i * (w - 16)) / 6} ${y - 41} q 6 -4 12 0 q -6 4 -12 0 z`} fill={i % 2 ? "#cfd8dc" : "#b6c4c8"} />
    ))}
    {/* fish hung from the beam on strings */}
    {Array.from({ length: 6 }, (_, i) => {
      const px = x + 4 + (i * (w - 8)) / 5;
      const sw = Math.sin(f * 0.07 + i) * 1.1;
      return (
        <g key={i} transform={`translate(${(px + sw).toFixed(1)} ${y - 68})`}>
          <path d="M0 0 V10" stroke="#6a4a2a" strokeWidth={1} />
          <path d="M0 10 q 5 12 0 26 q -5 -14 0 -26 z" fill={i % 2 ? "#d4dee2" : "#aebcc2"} />
          <path d="M0 36 l -3 5 h 6 z" fill="#8a989e" />
          <circle cx={0} cy={14} r={0.9} fill="#222" />
        </g>
      );
    })}
  </g>
);

/** Conical bamboo fish trap (পলো) and a basket (খালুই). */
const Polo: React.FC<{ x: number; y: number; s: number; tilt?: number }> = ({ x, y, s, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx={4} cy={2} rx={26} ry={5} fill="#2a1c10" opacity={0.28} />
    <path d="M -24 0 C -20 -30 -8 -52 0 -64 C 8 -52 20 -30 24 0 Z" fill="#b8944e" />
    <path d="M -24 0 C -20 -30 -8 -52 0 -64 L 4 -64 C 10 -50 20 -28 24 0" fill="none" stroke="#7a5a28" strokeWidth={1.4} />
    {[-14, -6, 6, 14].map((dx) => (
      <path key={dx} d={`M ${dx * 0.2} -62 L ${dx * 1.7} 0`} stroke="#6a4a1c" strokeWidth={1} opacity={0.65} />
    ))}
    {[-14, -28, -42].map((hy) => (
      <path key={hy} d={`M ${-22 - hy * 0.1 - (hy / -64) * -6} ${hy} Q 0 ${hy + 5} ${22 + hy * 0.1} ${hy}`} fill="none" stroke="#6a4a1c" strokeWidth={1.2} opacity={0.6} />
    ))}
    <ellipse cx={0} cy={0} rx={24} ry={5} fill="#3a2410" opacity={0.5} />
  </g>
);

const Kolshi: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={2} cy={2} rx={20} ry={5} fill="#241a10" opacity={0.35} />
    <path d="M -8 -34 C -24 -30 -26 -6 -14 0 H 14 C 26 -6 24 -30 8 -34 Z" fill="#b2603a" />
    <path d="M -6 -34 C -9 -42 -6 -46 -8 -48 H 8 C 6 -46 9 -42 6 -34 Z" fill="#a05430" />
    <ellipse cx={0} cy={-48} rx={9} ry={2.8} fill="#6a3018" />
    <path d="M -20 -14 C -10 -10 10 -10 20 -14" fill="none" stroke="#6a3018" strokeWidth={1.6} opacity={0.7} />
    <path d="M -17 -24 C -20 -12 -16 -4 -12 -1" fill="none" stroke="#d88a62" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
  </g>
);

const WashStone: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={2} cy={4} rx={50} ry={9} fill="#1c140c" opacity={0.35} />
    <path d="M -46 2 C -44 -14 -20 -22 6 -20 C 34 -20 48 -10 46 2 C 24 8 -22 8 -46 2 Z" fill="#8c8a82" />
    <path d="M -38 -6 C -22 -16 10 -19 34 -12" fill="none" stroke="#c8c6bc" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
    <path d="M -44 1 C -22 7 24 7 44 1" fill="none" stroke="#56544c" strokeWidth={2.4} opacity={0.6} />
    {/* a wrung cloth over the stone */}
    <path d="M 10 -20 C 22 -22 34 -16 38 -6 C 28 -8 20 -4 14 -12 Z" fill="#e8dcc4" />
    <path d="M 18 -18 l 4 8 M 26 -17 l 3 7" stroke="#b8a888" strokeWidth={1} />
  </g>
);

const Kash: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }, (_, i) => {
      const h = 90 + hash(seed + i) * 90;
      const bow = (hash(seed + i * 2) - 0.5) * 36;
      const sw = noise2D("kash", f * 0.03, seed + i) * 3;
      return (
        <g key={i} transform={`rotate(${((i - 4) * 4 + sw).toFixed(1)})`}>
          <path d={`M ${(i - 4) * 3} 0 Q ${bow} ${-h * 0.6} ${bow * 1.4} ${-h}`} fill="none" stroke={i % 2 ? "#6f9a3c" : "#4f7a2c"} strokeWidth={2.2} strokeLinecap="round" />
          {i % 3 === 0 ? (
            <g transform={`translate(${bow * 1.4} ${-h})`}>
              <path d="M 0 6 C -9 -8 -6 -30 0 -44 C 6 -30 9 -8 0 6 Z" fill="#f4f1e6" />
              <path d="M 0 0 V -40" stroke="#d6d0bc" strokeWidth={1} />
            </g>
          ) : null}
        </g>
      );
    })}
  </g>
);

const Footprints: React.FC = () => (
  <g>
    {Array.from({ length: 14 }, (_, i) => {
      const x = 930 + i * 20;
      const y = nearLip((x + 240) / 3000).y + 12 + (i % 2 ? 4 : -4) + Math.sin(i * 0.7) * 3;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 6 : -6) + 80})`} opacity={0.7}>
          <ellipse cx={0} cy={0} rx={6.6} ry={3} fill="#3a2614" />
          {[-4.6, -2.2, 0.2, 2.6, 4.8].map((dx, k) => (
            <circle key={k} cx={dx} cy={-4.4 + Math.abs(k - 2) * 0.7} r={1} fill="#3a2614" />
          ))}
        </g>
      );
    })}
  </g>
);

const Shell: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={4.4} ry={2.8} fill="#efe6d2" />
    <path d="M -3 0 q 3 -3 6 0 M -2 1 q 2 -2 4 0" fill="none" stroke="#b8a488" strokeWidth={0.8} />
  </g>
);

const Branch: React.FC<{ x: number; y: number; len: number; a: number }> = ({ x, y, len, a }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M 0 0 q ${len * 0.5} -4 ${len} 1`} stroke="#4a3220" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    <path d={`M ${len * 0.4} -2 l 12 -12 M ${len * 0.7} -1 l 8 8`} stroke="#4a3220" strokeWidth={1.8} fill="none" strokeLinecap="round" />
  </g>
);

export const TitashBankProps: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* behind the apron's edge: kash plumes at the corners of the bank */}
    <Kash x={1840} y={G + 8} s={1} f={f} seed={5} />
    <Kash x={20} y={G + 12} s={0.8} f={f} seed={11} />
    <Kash x={2250} y={G + 4} s={0.9} f={f} seed={17} />
    {/* mud apron treasures */}
    <Footprints />
    <WashStone x={1085} y={nearLip(0.44).y + 18} s={0.9} />
    <Kolshi x={1130} y={nearLip(0.46).y + 20} s={0.8} />
    {[[560, 918], [770, 926], [1020, 922], [1290, 920], [1660, 926], [1930, 928]].map(([x, y], i) => (
      <Shell key={i} x={x} y={y + (i % 2) * 3} />
    ))}
    <Branch x={470} y={919} len={64} a={-4} />
    <Branch x={1300} y={918} len={86} a={5} />
    <Branch x={1760} y={925} len={50} a={-8} />
    {/* net drying on poles, the fish rack, baskets */}
    <NetOnPoles x={1320} y={1040} w={170} h={140} f={f} />
    <FishRack x={1560} y={1030} w={110} f={f} />
    <Polo x={1260} y={1075} s={0.95} tilt={-6} />
    <Polo x={1720} y={1040} s={0.7} tilt={18} />
  </g>
);
