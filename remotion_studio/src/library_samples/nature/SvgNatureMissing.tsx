/**
 * The 39 MISSING nature pieces from the 2026-11-30 asset census (`nature_life.tsv`).
 * New file — do not edit frozen SvgNature / DepthKit / SampleNature.
 * East-Bengal village only; SVG; feet at (x, y); crowns breathe on f.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, noise1 } from "../../cinematic/core/anim";
import { GhibliInkBloom } from "../../ghibli_pipeline/GhibliStage";
import { ShiuliShrub } from "../VillageYardLife";
import {
  PeepalTree,
  HijalTree,
  ShimulTree,
  PalashTree,
  JackfruitTree,
  DatePalm,
  PomeloTree,
  SapodillaTree,
} from "./NatureTrees";

export {
  PeepalTree,
  HijalTree,
  ShimulTree,
  PalashTree,
  JackfruitTree,
  DatePalm,
  PomeloTree,
  SapodillaTree,
};

const breeze = (f: number, seed: number) =>
  noise2D(`nm-${seed}`, f * 0.045, 0.2) * 1.2;

type XY = { x: number; y: number; s?: number; f?: number; seed?: number };

const Shadow: React.FC<{ rx?: number; ry?: number; op?: number }> = ({ rx = 48, ry = 10, op = 0.28 }) => (
  <ellipse cx={0} cy={4} rx={rx} ry={ry} fill="#24330f" opacity={op} />
);

// ——— PLANTS ———

/** PLANT-03 মাধবীলতা — pink creeper on a post/fence. */
export const Madhabilata: React.FC<XY & { w?: number }> = ({ x, y, s = 1, f = 0, seed = 3, w = 120 }) => {
  const breezeW = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x={-4} y={-110} width={8} height={114} rx={2} fill="#6a5040" />
      <path
        d={`M 0 -100 Q ${40 + breezeW} -80 ${70} -50 Q ${90} -20 ${w * 0.7} 0`}
        fill="none"
        stroke="#3e6834"
        strokeWidth={3}
      />
      {Array.from({ length: 10 }, (_, i) => {
        const t = i / 9;
        const px = t * w * 0.75 + breezeW * (0.3 + t);
        const py = -100 + t * 95;
        return (
          <g key={i} transform={`translate(${px}, ${py})`}>
            <ellipse cx={0} cy={0} rx={10} ry={5} fill="#4a7840" transform={`rotate(${-30 + i * 8})`} />
            {i % 2 === 0 && (
              <g>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse key={deg} cx={0} cy={-5} rx={3} ry={5} fill="#e878a0" transform={`rotate(${deg + breezeW * 4})`} />
                ))}
                <circle r={2} fill="#f0d0a0" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/** PLANT-04 পান / বরজ — betel vine on a raised baraj platform. */
export const BetelBaraj: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 4 }) => {
  const w = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <Shadow rx={55} ry={8} op={0.2} />
      <rect x={-50} y={-18} width={100} height={18} rx={3} fill="#8a6a48" />
      <rect x={-48} y={-16} width={96} height={10} fill="#a88860" opacity={0.5} />
      {[-40, -15, 15, 40].map((px) => (
        <rect key={px} x={px - 3} y={-70} width={6} height={54} fill="#6a5040" />
      ))}
      {[-40, -15, 15, 40].map((px, i) => (
        <path
          key={`v${i}`}
          d={`M ${px} -68 Q ${px + 8 + w} -40 ${px + (i % 2 ? 12 : -8)} -10`}
          fill="none"
          stroke="#3e6834"
          strokeWidth={2.2}
        />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx={-40 + (i % 4) * 26 + w}
          cy={-55 + Math.floor(i / 4) * 14}
          rx={8}
          ry={4}
          fill="#4a8040"
          transform={`rotate(${-20 + (i % 3) * 15})`}
        />
      ))}
    </g>
  );
};

/** PLANT-10 কাঁটাবন — thorn thicket. */
export const ThornThicket: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 10 }) => {
  const w = breeze(f, seed) * 0.6;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <Shadow rx={60} ry={8} op={0.22} />
      {Array.from({ length: 16 }, (_, i) => {
        const bx = -55 + i * 7.5 + (hash(seed + i) - 0.5) * 8;
        const h = 40 + hash(seed + i * 2) * 55;
        const lean = (hash(seed + i * 3) - 0.5) * 25 + w * 3;
        return (
          <g key={i}>
            <path d={`M ${bx} 0 Q ${bx + lean * 0.4} ${-h * 0.5} ${bx + lean} ${-h}`} stroke="#4a3a28" strokeWidth={2.2} fill="none" strokeLinecap="round" />
            {[0.3, 0.55, 0.75].map((t, j) => {
              const sx = bx + lean * t;
              const sy = -h * t;
              const side = j % 2 ? 1 : -1;
              return (
                <line
                  key={j}
                  x1={sx}
                  y1={sy}
                  x2={sx + side * (6 + hash(i + j) * 5)}
                  y2={sy - 4}
                  stroke="#3a2a1a"
                  strokeWidth={1.2}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      })}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={`l${i}`} cx={-40 + i * 16 + w} cy={-25 - hash(i) * 20} rx={10} ry={5} fill="#3e5430" opacity={0.7} />
      ))}
    </g>
  );
};

/** PLANT-16 কাঁচাহলুদ — turmeric kitchen-garden patch. */
export const TurmericPatch: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 16 }) => {
  const w = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={55} ry={14} fill="#6a5030" opacity={0.35} />
      <ellipse cx={0} cy={0} rx={50} ry={11} fill="#8a6a40" opacity={0.5} />
      {Array.from({ length: 14 }, (_, i) => {
        const bx = -40 + (i % 7) * 12 + (hash(seed + i) - 0.5) * 4;
        const row = Math.floor(i / 7);
        const h = 28 + hash(seed + i) * 18;
        return (
          <path
            key={i}
            d={`M ${bx} ${row * 4} Q ${bx + w * 2} ${-h * 0.5} ${bx + w} ${-h}`}
            stroke="#4a8840"
            strokeWidth={3.5}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      {/* rhizome hint at soil */}
      {[-15, 5, 22].map((dx, i) => (
        <ellipse key={i} cx={dx} cy={2} rx={7} ry={3} fill="#d0a040" opacity={0.55} />
      ))}
    </g>
  );
};

// ——— FLOWERS ———

/** FLOWER-05 স্থলপদ্ম — land lotus / hibiscus-mallow, pink. */
export const Sthalapadma: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 5 }) => {
  const w = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d={`M 0 0 Q ${-2 + w} -20 0 -40`} stroke="#3e6834" strokeWidth={2.5} fill="none" />
      {[-12, 10].map((dx, i) => (
        <ellipse key={i} cx={dx} cy={-18} rx={10} ry={4} fill="#4a7840" transform={`rotate(${dx > 0 ? 25 : -25})`} />
      ))}
      <g transform={`translate(0, -42) rotate(${w * 4})`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse key={deg} cx={0} cy={-10} rx={6} ry={12} fill="#e878a8" transform={`rotate(${deg})`} opacity={0.92} />
        ))}
        <circle r={5} fill="#f0c040" />
      </g>
    </g>
  );
};

/** FLOWER-06 ধুতুরা — white trumpet. */
export const Datura: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 6 }) => {
  const w = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d={`M 0 0 Q ${w} -25 2 -55`} stroke="#4a6840" strokeWidth={2.4} fill="none" />
      {[-10, 12].map((dx, i) => (
        <ellipse key={i} cx={dx} cy={-22} rx={9} ry={4} fill="#5a8048" transform={`rotate(${dx})`} />
      ))}
      <g transform={`translate(${w}, -58)`}>
        <path d="M 0 8 C -14 4 -18 -10 -8 -22 C -2 -28 2 -28 8 -22 C 18 -10 14 4 0 8 Z" fill="#f6f2e8" stroke="#d0c8b8" strokeWidth={0.8} />
        <ellipse cx={0} cy={-8} rx={5} ry={4} fill="#e8e0d0" />
        <circle cx={0} cy={-6} r={2} fill="#c8a850" opacity={0.7} />
      </g>
    </g>
  );
};

// ——— GRASS / GROUND ———

/** GRASS-01 দূর্বা — fine bright blades for tulsi mancha. */
export const DurbaGrass: React.FC<XY & { count?: number }> = ({ x, y, s = 1, f = 0, seed = 1, count = 16 }) => {
  const w = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {Array.from({ length: count }, (_, i) => {
        const bx = (i - (count - 1) / 2) * 4.2 + (hash(seed + i) - 0.5) * 2;
        const h = 14 + hash(seed + i * 2) * 16;
        const lean = w * (2 + i * 0.15) + (hash(seed + i) - 0.5) * 6;
        return (
          <path
            key={i}
            d={`M ${bx} 0 Q ${bx + lean * 0.4} ${-h * 0.5} ${bx + lean} ${-h}`}
            stroke={["#6aaa40", "#7aba48", "#5a9a38"][i % 3]}
            strokeWidth={1.35}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/** GRASS-11 গোরুর পথের ধারের ঘাস — trampled cow-path verge. */
export const CowPathVerge: React.FC<XY & { w?: number }> = ({ x, y, s = 1, f = 0, seed = 11, w = 160 }) => {
  const br = breeze(f, seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={w * 0.5} cy={2} rx={w * 0.5} ry={8} fill="#5a4828" opacity={0.25} />
      {Array.from({ length: 22 }, (_, i) => {
        const bx = (i / 21) * w + (hash(seed + i) - 0.5) * 6;
        const h = 8 + hash(seed + i * 2) * 18;
        const lean = br * 2 + (hash(i) - 0.5) * 10;
        const short = hash(seed + i * 3) > 0.55;
        return (
          <path
            key={i}
            d={`M ${bx} 0 Q ${bx + lean * 0.3} ${-(short ? h * 0.4 : h * 0.55)} ${bx + lean} ${-h}`}
            stroke={short ? "#7a8a48" : "#4a6840"}
            strokeWidth={short ? 1.2 : 2}
            fill="none"
            strokeLinecap="round"
            opacity={short ? 0.7 : 0.9}
          />
        );
      })}
    </g>
  );
};

/** GROUND-03 ভিত্তি/ঘাটের শ্যাওলা — moss on plinth / ghat. */
export const PlinthMoss: React.FC<XY & { w?: number }> = ({ x, y, s = 1, w = 100 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={0.75}>
    {Array.from({ length: 9 }, (_, i) => (
      <ellipse
        key={i}
        cx={(i / 8) * w + (hash(i) - 0.5) * 8}
        cy={(hash(i + 2) - 0.5) * 6}
        rx={8 + hash(i) * 10}
        ry={3 + hash(i + 1) * 3}
        fill={["#3a6840", "#4a7850", "#2e5838"][i % 3]}
        opacity={0.55 + hash(i) * 0.3}
      />
    ))}
  </g>
);

/** GROUND-04 গোরুর পথের কাদা — hoof-cut wet earth. */
export const CowPathMud: React.FC<XY & { w?: number }> = ({ x, y, s = 1, w = 180 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d={`M 0 0 Q ${w * 0.3} 8 ${w * 0.55} 2 Q ${w * 0.8} -4 ${w} 4 L ${w} 18 L 0 16 Z`} fill="#6a4a28" opacity={0.85} />
    <path d={`M 8 4 Q ${w * 0.4} 10 ${w * 0.7} 6`} fill="none" stroke="#4a3018" strokeWidth={3} opacity={0.4} />
    {[0.15, 0.35, 0.55, 0.72].map((t, i) => (
      <ellipse key={i} cx={w * t} cy={6 + (i % 2)} rx={7} ry={3.5} fill="#3a2414" opacity={0.45} />
    ))}
  </g>
);

/** GROUND-18 চাষ-করা মাঠ — ploughed furrow field strip. */
export const PloughedField: React.FC<XY & { w?: number; rows?: number }> = ({ x, y, s = 1, w = 220, rows = 5 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <rect x={0} y={-rows * 7} width={w} height={rows * 10 + 8} fill="#8a6a40" opacity={0.5} />
    {Array.from({ length: rows }, (_, i) => (
      <path
        key={i}
        d={`M 4 ${-i * 8} Q ${w * 0.3} ${-i * 8 + 3} ${w * 0.6} ${-i * 8} T ${w - 4} ${-i * 8 + 1}`}
        fill="none"
        stroke="#5a4028"
        strokeWidth={4}
        opacity={0.7}
        strokeLinecap="round"
      />
    ))}
  </g>
);

/** GROUND-19 ডোবার কাদা — ditch mud bank. */
export const DobaMud: React.FC<XY> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -60 10 Q -20 -8 20 -4 Q 50 2 70 12 L 60 28 L -50 26 Z" fill="#5a4028" />
    <path d="M -40 4 Q 0 -14 40 0" fill="none" stroke="#3a2818" strokeWidth={3} opacity={0.45} />
    <ellipse cx={10} cy={8} rx={35} ry={8} fill="#3a5a38" opacity={0.35} />
  </g>
);

/** GROUND-20 গোময় — cow-dung pats. */
export const CowDungPats: React.FC<XY> = ({ x, y, s = 1, seed = 20 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    {[
      [0, 0, 14],
      [28, 4, 11],
      [-24, 6, 10],
    ].map(([cx, cy, r], i) => (
      <g key={i}>
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.55} fill="#6a5430" opacity={0.85} />
        <ellipse cx={cx - 2} cy={cy - 1} rx={r * 0.55} ry={r * 0.28} fill="#8a7048" opacity={0.4} />
        {hash(seed + i) > 0.4 && (
          <ellipse cx={cx + 3} cy={cy + 1} rx={r * 0.35} ry={r * 0.18} fill="#4a3818" opacity={0.35} />
        )}
      </g>
    ))}
  </g>
);

// ——— WATER (perspective river / canal — not a flat stripe) ———

const WaterBand: React.FC<{
  x: number; y: number; w: number; h: number; f?: number; seed?: number; tint?: string; farTint?: string;
}> = ({ x, y, w, h, f = 0, seed = 1, tint = "#3a7a98", farTint = "#7ab0c0" }) => {
  const uid = useId().replace(/:/g, "");
  const flow = (f * 0.9) % 56;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={farTint} />
          <stop offset="35%" stopColor={tint} />
          <stop offset="78%" stopColor="#2a5068" />
          <stop offset="100%" stopColor="#1a3848" />
        </linearGradient>
        <linearGradient id={`${uid}-bank`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6a40" />
          <stop offset="100%" stopColor="#5a4028" />
        </linearGradient>
      </defs>
      {/* far bank earth */}
      <path
        d={`M ${-8} ${-h * 0.22} Q ${w * 0.25} ${-h * 0.38} ${w * 0.55} ${-h * 0.2} Q ${w * 0.82} ${-h * 0.08} ${w + 10} ${-h * 0.18}
          L ${w + 6} ${h * 0.02} Q ${w * 0.7} ${h * 0.08} ${w * 0.35} ${-h * 0.02} Q ${w * 0.12} ${-h * 0.1} ${-4} ${h * 0.02} Z`}
        fill={`url(#${uid}-bank)`}
        opacity={0.85}
      />
      {/* water body in perspective */}
      <path
        d={`M 0 ${h * 0.02} Q ${w * 0.28} ${-h * 0.18} ${w * 0.55} ${h * 0.01} Q ${w * 0.82} ${h * 0.14} ${w} ${h * 0.06}
          L ${w * 1.02} ${h} L ${-w * 0.02} ${h} Z`}
        fill={`url(#${uid}-w)`}
      />
      {/* near wet mud apron */}
      <path
        d={`M 4 ${h * 0.72} Q ${w * 0.3} ${h * 0.78} ${w * 0.6} ${h * 0.7} Q ${w * 0.85} ${h * 0.66} ${w - 4} ${h * 0.74}
          L ${w - 2} ${h + 6} L 2 ${h + 8} Z`}
        fill="#6a4a28"
        opacity={0.55}
      />
      {/* flowing glints */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M ${-30 + flow + i * 48} ${h * (0.22 + i * 0.08)} Q ${40 + flow + i * 10} ${h * (0.18 + i * 0.07)} ${110 + flow + i * 20} ${h * (0.26 + i * 0.06)}`}
          fill="none"
          stroke="#d8f0f8"
          strokeWidth={1.1 + (i % 2) * 0.5}
          opacity={0.22 + (i % 3) * 0.08}
          strokeLinecap="round"
        />
      ))}
      {/* sky reflection wash */}
      <ellipse cx={w * 0.42} cy={h * 0.12} rx={w * 0.22} ry={h * 0.08} fill="#e8f4f8" opacity={0.2} />
      <ellipse cx={w * 0.7} cy={h * 0.35} rx={w * 0.12} ry={h * 0.05} fill="#b8d8e8" opacity={0.15} />
      {/* reed tips on far lip */}
      {Array.from({ length: 7 }, (_, i) => {
        const bx = w * (0.08 + i * 0.12) + hash(seed + i) * 10;
        const hh = 10 + hash(seed + i * 2) * 16;
        return (
          <path
            key={`r${i}`}
            d={`M ${bx} ${-h * 0.12} Q ${bx + breeze(f, seed + i) * 2} ${-h * 0.12 - hh * 0.5} ${bx + 1} ${-h * 0.12 - hh}`}
            stroke="#4a6840"
            strokeWidth={1.6}
            fill="none"
            strokeLinecap="round"
            opacity={0.65}
          />
        );
      })}
    </g>
  );
};

/** WATER-02 তিতাস */
export const TitashWater: React.FC<XY & { w?: number; h?: number }> = ({ x, y, s = 1, f = 0, w = 320, h = 100 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <WaterBand x={-w * 0.5} y={-h * 0.15} w={w} h={h} f={f} seed={2} tint="#2e6a88" farTint="#6aa8b8" />
  </g>
);

/** WATER-03 ধলেশ্বরী — kash plumes on the near bank. */
export const DhaleshwariWater: React.FC<XY & { w?: number; h?: number }> = ({ x, y, s = 1, f = 0, w = 320, h = 100 }) => {
  const br = breeze(f, 3);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <WaterBand x={-w * 0.5} y={-h * 0.15} w={w} h={h} f={f} seed={3} tint="#3a7890" farTint="#78b0c0" />
      {Array.from({ length: 7 }, (_, i) => {
        const bx = -w * 0.35 + i * 32;
        const sway = br * (2 + i * 0.3);
        return (
          <g key={i} transform={`translate(${bx}, ${h * 0.55})`}>
            <path d={`M 0 0 Q ${sway} -32 2 -62`} stroke="#7a9a58" strokeWidth={2.2} fill="none" strokeLinecap="round" />
            <ellipse cx={2 + sway} cy={-68} rx={8} ry={14} fill="#f2f0e6" opacity={0.88} />
            <ellipse cx={-2 + sway} cy={-64} rx={5} ry={9} fill="#e8e4d8" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
};

/** WATER-07 ডোবা — muddy ditch pool with scum + lip. */
export const DobaPool: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const uid = useId().replace(/:/g, "");
  const shimmer = 0.18 + Math.sin(f * 0.05) * 0.06;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`${uid}-d`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#6a8870" />
          <stop offset="55%" stopColor="#3a5840" />
          <stop offset="100%" stopColor="#1e2e1c" />
        </radialGradient>
      </defs>
      <path d="M -70 8 Q -40 -6 0 -10 Q 45 -6 72 10 Q 60 28 20 32 Q -30 30 -70 8 Z" fill="#5a4028" opacity={0.7} />
      <ellipse cx={0} cy={4} rx={58} ry={24} fill={`url(#${uid}-d)`} />
      <ellipse cx={-12} cy={-2} rx={22} ry={7} fill="#9aba98" opacity={shimmer} />
      <ellipse cx={18} cy={8} rx={14} ry={4} fill="#2a4a30" opacity={0.35} />
      {/* algae mats */}
      {[-20, 5, 28].map((dx, i) => (
        <ellipse key={i} cx={dx} cy={10 + i} rx={12 + i * 2} ry={3} fill="#4a6840" opacity={0.4} />
      ))}
      <path d="M -62 12 Q -20 22 15 16 Q 48 12 68 18" fill="none" stroke="#3a2818" strokeWidth={5} opacity={0.45} strokeLinecap="round" />
    </g>
  );
};

/** WATER-10 গয়ালী মান্দ্রার খাল */
export const GayaliCanal: React.FC<XY & { w?: number; h?: number }> = ({ x, y, s = 1, f = 0, w = 300, h = 80 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <WaterBand x={-w * 0.5} y={-h * 0.12} w={w} h={h} f={f} seed={10} tint="#2a5a70" farTint="#5a90a0" />
  </g>
);

// ——— CREATURES ———

/** CREATURE-02 বাছুর */
export const Calf: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const breath = Math.sin(f * 0.08) * 0.8;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={22} ry={5} fill="#24330f" opacity={0.25} />
      <ellipse cx={0} cy={-18 + breath} rx={22} ry={14} fill="#c8b090" />
      <ellipse cx={18} cy={-28 + breath} rx={10} ry={9} fill="#c8b090" />
      <ellipse cx={22} cy={-30} rx={3} ry={2.5} fill="#4a3020" />
      <rect x={-16} y={-8} width={5} height={12} rx={1.5} fill="#a89070" />
      <rect x={-4} y={-8} width={5} height={12} rx={1.5} fill="#a89070" />
      <rect x={6} y={-8} width={5} height={12} rx={1.5} fill="#a89070" />
      <rect x={14} y={-8} width={5} height={12} rx={1.5} fill="#a89070" />
      <path d="M -20 -16 Q -28 -10 -22 -4" fill="none" stroke="#a89070" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

/** CREATURE-03 ক্ষেপ শাঁড় */
export const AngryBull: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const stamp = Math.abs(Math.sin(f * 0.12)) * 2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={40} ry={8} fill="#24330f" opacity={0.28} />
      <ellipse cx={-5} cy={-28 + stamp} rx={38} ry={22} fill="#5a4838" />
      <ellipse cx={32} cy={-40 + stamp} rx={16} ry={14} fill="#5a4838" />
      <path d="M 28 -48 L 18 -62 M 38 -48 L 48 -62" stroke="#d8d0c0" strokeWidth={3} strokeLinecap="round" />
      <circle cx={38} cy={-42} r={2.2} fill="#1a1008" />
      <ellipse cx={42} cy={-36} rx={5} ry={3} fill="#3a2a20" />
      {[-28, -12, 4, 16].map((lx, i) => (
        <rect key={i} x={lx} y={-12 + (i < 2 ? stamp : 0)} width={7} height={18} rx={2} fill="#4a3a2c" />
      ))}
      <path d="M -40 -24 Q -55 -20 -48 -8" fill="none" stroke="#4a3a2c" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** CREATURE-10 সজারু */
export const Porcupine: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const br = Math.sin(f * 0.06) * 0.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={18} ry={4} fill="#24330f" opacity={0.25} />
      <ellipse cx={0} cy={-10 + br} rx={18} ry={10} fill="#6a5a48" />
      <ellipse cx={14} cy={-12} rx={7} ry={6} fill="#6a5a48" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = -30 + i * 12;
        return (
          <line
            key={i}
            x1={-10 + i * 2}
            y1={-12}
            x2={-10 + i * 2 + Math.cos((a * Math.PI) / 180) * 14}
            y2={-12 - Math.sin((a * Math.PI) / 180) * 16}
            stroke="#3a3020"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/** CREATURE-12 সাপ (generic) */
export const Snake: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 12 }) => {
  const wave = Math.sin(f * 0.1) * 4;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d={`M -40 0 Q -20 ${-6 + wave} 0 0 Q 20 ${6 - wave} 40 ${wave * 0.3}`}
        fill="none"
        stroke="#4a6840"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d={`M -40 0 Q -20 ${-6 + wave} 0 0 Q 20 ${6 - wave} 40 ${wave * 0.3}`}
        fill="none"
        stroke="#6a8850"
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.5}
      />
      <ellipse cx={40} cy={wave * 0.3} rx={5} ry={3.5} fill="#4a6840" />
      <circle cx={42} cy={wave * 0.3 - 1} r={0.8} fill="#1a1008" />
    </g>
  );
};

/** CREATURE-13 কেউটে — cobra with hood. */
export const Cobra: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const sway = Math.sin(f * 0.09) * 3;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d={`M -5 20 Q -15 5 ${sway} -10 Q ${8 + sway} -40 ${sway} -55`} fill="none" stroke="#3a5040" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={sway} cy={-58} rx={14} ry={16} fill="#3a5040" />
      <ellipse cx={sway} cy={-58} rx={10} ry={12} fill="#4a6850" opacity={0.5} />
      <path d={`M ${sway - 6} -62 Q ${sway} -70 ${sway + 6} -62`} fill="none" stroke="#c8b060" strokeWidth={1.2} />
      <circle cx={sway - 4} cy={-60} r={1.2} fill="#1a1008" />
      <circle cx={sway + 4} cy={-60} r={1.2} fill="#1a1008" />
    </g>
  );
};

/** Small fish for hat basket / water (koi, punti, tengra). */
const FishBody: React.FC<{ fill: string; stroke?: string; long?: boolean }> = ({ fill, stroke = "#2a3a28", long }) => (
  <g>
    <ellipse cx={0} cy={0} rx={long ? 16 : 11} ry={long ? 6 : 5} fill={fill} stroke={stroke} strokeWidth={0.6} />
    <path d="M -10 0 L -18 -5 L -16 0 L -18 5 Z" fill={fill} />
    <circle cx={6} cy={-1} r={1.1} fill="#1a1008" />
  </g>
);

/** CREATURE-19 কই */
export const KoiFish: React.FC<XY> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <FishBody fill="#c87840" long />
  </g>
);

/** CREATURE-20 পুঁটি */
export const PuntiFish: React.FC<XY> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <FishBody fill="#d0a850" />
  </g>
);

/** CREATURE-21 টেংরা */
export const TengraFish: React.FC<XY> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <FishBody fill="#6a7a68" long />
    <path d="M 4 -4 L 2 -10 M 6 -3 L 8 -9" stroke="#5a6a58" strokeWidth={1} strokeLinecap="round" />
  </g>
);

// ——— INSECTS / BIRDS / PARTICLES ———

/** INSECT-02 মশা — a few specks (prefer with sound). */
export const MosquitoSpecks: React.FC<XY & { count?: number }> = ({ x, y, s = 1, f = 0, seed = 2, count = 5 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={0.7}>
    {Array.from({ length: count }, (_, i) => {
      const ox = Math.sin(f * 0.15 + i * 1.7) * 18 + hash(seed + i) * 20;
      const oy = Math.cos(f * 0.12 + i) * 12 + hash(seed + i * 2) * 16;
      return <circle key={i} cx={ox} cy={oy} r={1.1} fill="#2a2a28" />;
    })}
  </g>
);

/** INSECT-08 মথ — one or two at a lamp. */
export const MothAtLamp: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const flap = Math.sin(f * 0.4) * 18;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={-6} cy={0} rx={7} ry={4} fill="#d8d0b8" transform={`rotate(${-20 + flap})`} opacity={0.85} />
      <ellipse cx={6} cy={0} rx={7} ry={4} fill="#d8d0b8" transform={`rotate(${20 - flap})`} opacity={0.85} />
      <ellipse cx={0} cy={0} rx={2.5} ry={3.5} fill="#6a5a40" />
    </g>
  );
};

/** BIRD-02 কোকিল — dark bird in canopy pose. */
export const Koel: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const bob = Math.sin(f * 0.07) * 1.5;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={14} ry={8} fill="#2a2828" />
      <ellipse cx={12} cy={-4} rx={6} ry={5} fill="#2a2828" />
      <path d="M 16 -4 L 22 -2" stroke="#c8a040" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M -12 0 Q -22 -6 -18 4" fill="#1a1818" />
      <circle cx={14} cy={-5} r={1.2} fill="#e8e0c0" />
    </g>
  );
};

/** BIRD-16 চিল — soaring kite silhouette. */
export const PariahKite: React.FC<XY> = ({ x, y, s = 1, f = 0 }) => {
  const glide = Math.sin(f * 0.04) * 8;
  const tilt = Math.sin(f * 0.03) * 4;
  return (
    <g transform={`translate(${x + glide}, ${y}) rotate(${tilt}) scale(${s})`} opacity={0.75}>
      <path d="M -40 4 Q -10 -8 0 0 Q 10 -8 40 4 Q 10 2 0 6 Q -10 2 -40 4 Z" fill="#4a3a30" />
      <path d="M 0 0 L 2 14 L -2 14 Z" fill="#4a3a30" />
      <path d="M -2 14 Q -6 22 -4 28 M 2 14 Q 8 22 6 28" fill="none" stroke="#4a3a30" strokeWidth={2} />
    </g>
  );
};

/**
 * PARTICLE-03 ঝরে-পড়া শিউলি — same ink bloom as the yard shrubs (GhibliInkBloom),
 * slow tumble + contact shadow. Not a flat ellipse+dot.
 */
export const FallingShiuli: React.FC<XY & { count?: number; span?: number; fallH?: number }> = ({
  x, y, s = 1, f = 0, seed = 3, count = 12, span = 140, fallH = 160,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
    {Array.from({ length: count }, (_, i) => {
      const speed = 0.35 + hash(seed + i) * 0.35;
      const cycle = fallH + 20;
      const fall = ((f * speed + i * 19 + hash(seed + i * 5) * 40) % cycle);
      const drift = Math.sin(f * 0.04 + i * 1.3) * 10 + noise1(f * 0.02, seed + i) * 4;
      const ox = (hash(seed + i * 2) - 0.5) * span + drift;
      const oy = fall;
      const rot = f * (1.2 + hash(seed + i) * 1.5) + i * 37;
      const r = 4.2 + hash(seed + i * 3) * 2.4;
      const fade = oy > fallH - 24 ? Math.max(0.25, 1 - (oy - (fallH - 24)) / 28) : 0.92;
      return (
        <g key={i} transform={`translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`} opacity={fade}>
          <ellipse cx={-0.8} cy={r * 0.55} rx={r * 1.05} ry={r * 0.38} fill="#3a2216" opacity={0.22} />
          <GhibliInkBloom x={0} y={0} r={r} kind="shiuli" rot={rot} />
        </g>
      );
    })}
  </g>
);

/** Ground carpet of fallen shiuli — same bloom as SampleNature / GhibliFallenShiuli. */
export const ShiuliCarpet: React.FC<XY & { w?: number; n?: number }> = ({
  x, y, s = 1, f = 0, seed = 9, w = 160, n = 14,
}) => {
  const drift = Math.sin(f * 0.03) * 1.2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <ellipse cx={w * 0.5} cy={4} rx={w * 0.48} ry={10} fill="#3d5a28" opacity={0.1} />
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.25 * hash(seed + i)) / n;
        const fx = u * w + (hash(seed + i * 4) - 0.5) * 12 + drift;
        const fy = (hash(seed + i * 3) - 0.5) * 14;
        const r = 3.8 + hash(seed + i * 2) * 2.2;
        return (
          <g key={i}>
            <ellipse cx={fx - 0.6} cy={fy + 2.2} rx={r * 1.1} ry={r * 0.4} fill="#2a3a18" opacity={0.2} />
            <GhibliInkBloom x={fx} y={fy} r={r} kind="shiuli" rot={i * 41 + 8} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Shiuli plant for the missing kit — the series yard shrub (VillageYardLife.ShiuliShrub)
 * plus a denser bloom ring so it holds up next to jaba / tagar in a close look.
 */
export const ShiuliPlant: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 2 }) => {
  const breath = 1.3 * Math.sin(f * 0.03 + seed) + 0.4 * noise1(f * 0.018, seed + 3);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <ShiuliShrub x={0} y={0} s={1} f={f} seed={seed} />
      {/* extra mid blooms + leaf mass so a hero close-up still reads */}
      <g transform={`rotate(${breath.toFixed(2)} 0 0)`}>
        <ellipse cx={12} cy={-88} rx={16} ry={12} fill="#245828" opacity={0.85} />
        <ellipse cx={-22} cy={-72} rx={12} ry={9} fill="#346834" opacity={0.8} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <GhibliInkBloom
            key={`x${i}`}
            x={Math.cos(i * 0.85 + seed) * 22}
            y={-78 + Math.sin(i * 1.1) * 18}
            r={4.2 + (i % 3) * 0.7}
            kind="shiuli"
            rot={i * 28 + breath * 4}
          />
        ))}
      </g>
      <ShiuliCarpet x={-40} y={6} s={1} f={f} seed={seed + 7} w={80} n={8} />
      <FallingShiuli x={0} y={-120} s={0.85} f={f} seed={seed + 11} count={6} span={70} fallH={110} />
    </g>
  );
};

/** PARTICLE-10 ধোঁয়া — soft cooking smoke column. */
export const CookingSmoke: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 10 }) => {
  const rise = (f * 0.7) % 40;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={0.45}>
      {[0, 1, 2, 3].map((i) => {
        const yy = -10 - i * 22 - rise * (0.4 + i * 0.1);
        const xx = Math.sin(f * 0.08 + i + seed) * (6 + i * 3);
        return <ellipse key={i} cx={xx} cy={yy} rx={10 + i * 4} ry={8 + i * 2} fill="#d8d0c8" />;
      })}
    </g>
  );
};

/** Registry for the QA sheet — id matches census. */
export const NATURE_MISSING = [
  { id: "TREE-10", bn: "অশ্বত্থ", en: "peepal", Comp: PeepalTree, s: 0.55 },
  { id: "TREE-11", bn: "হিজল", en: "hijal", Comp: HijalTree, s: 0.5 },
  { id: "TREE-12", bn: "শিমুল", en: "shimul", Comp: ShimulTree, s: 0.42 },
  { id: "TREE-13", bn: "পলাশ", en: "palash", Comp: PalashTree, s: 0.55 },
  { id: "TREE-14", bn: "কাঁঠাল", en: "jackfruit", Comp: JackfruitTree, s: 0.5 },
  { id: "TREE-15", bn: "খেজুর", en: "date palm", Comp: DatePalm, s: 0.48 },
  { id: "TREE-21", bn: "বাতাবি লেবু", en: "pomelo", Comp: PomeloTree, s: 0.65 },
  { id: "TREE-22", bn: "সাপেটা", en: "sapodilla", Comp: SapodillaTree, s: 0.6 },
  { id: "PLANT-03", bn: "মাধবীলতা", en: "madhabilata", Comp: Madhabilata, s: 0.85 },
  { id: "PLANT-04", bn: "পান বরজ", en: "betel baraj", Comp: BetelBaraj, s: 0.9 },
  { id: "PLANT-10", bn: "কাঁটাবন", en: "thorn thicket", Comp: ThornThicket, s: 0.85 },
  { id: "PLANT-16", bn: "কাঁচাহলুদ", en: "turmeric", Comp: TurmericPatch, s: 1 },
  { id: "FLOWER-05", bn: "স্থলপদ্ম", en: "sthalapadma", Comp: Sthalapadma, s: 1.2 },
  { id: "FLOWER-06", bn: "ধুতুরা", en: "datura", Comp: Datura, s: 1.2 },
  { id: "GRASS-01", bn: "দূর্বা", en: "durba", Comp: DurbaGrass, s: 1.4 },
  { id: "GRASS-11", bn: "পথের ধারের ঘাস", en: "cow-path verge", Comp: CowPathVerge, s: 0.7 },
  { id: "GROUND-03", bn: "শ্যাওলা", en: "plinth moss", Comp: PlinthMoss, s: 1.2 },
  { id: "GROUND-04", bn: "গোরুর কাদা", en: "cow-path mud", Comp: CowPathMud, s: 0.7 },
  { id: "GROUND-18", bn: "চাষ-করা মাঠ", en: "ploughed field", Comp: PloughedField, s: 0.65 },
  { id: "GROUND-19", bn: "ডোবার কাদা", en: "doba mud", Comp: DobaMud, s: 1 },
  { id: "GROUND-20", bn: "গোময়", en: "cow-dung", Comp: CowDungPats, s: 1.1 },
  { id: "WATER-02", bn: "তিতাস", en: "Titash", Comp: TitashWater, s: 0.55 },
  { id: "WATER-03", bn: "ধলেশ্বরী", en: "Dhaleshwari", Comp: DhaleshwariWater, s: 0.55 },
  { id: "WATER-07", bn: "ডোবা", en: "doba pool", Comp: DobaPool, s: 1 },
  { id: "WATER-10", bn: "গয়ালী খাল", en: "Gayali canal", Comp: GayaliCanal, s: 0.55 },
  { id: "CREATURE-02", bn: "বাছুর", en: "calf", Comp: Calf, s: 1.1 },
  { id: "CREATURE-03", bn: "ক্ষেপ শাঁড়", en: "angry bull", Comp: AngryBull, s: 0.85 },
  { id: "CREATURE-10", bn: "সজারু", en: "porcupine", Comp: Porcupine, s: 1.2 },
  { id: "CREATURE-12", bn: "সাপ", en: "snake", Comp: Snake, s: 1.1 },
  { id: "CREATURE-13", bn: "কেউটে", en: "cobra", Comp: Cobra, s: 1 },
  { id: "CREATURE-19", bn: "কই", en: "koi", Comp: KoiFish, s: 1.4 },
  { id: "CREATURE-20", bn: "পুঁটি", en: "punti", Comp: PuntiFish, s: 1.5 },
  { id: "CREATURE-21", bn: "টেংরা", en: "tengra", Comp: TengraFish, s: 1.4 },
  { id: "INSECT-02", bn: "মশা", en: "mosquitoes", Comp: MosquitoSpecks, s: 1.2 },
  { id: "INSECT-08", bn: "মথ", en: "moth", Comp: MothAtLamp, s: 1.5 },
  { id: "BIRD-02", bn: "কোকিল", en: "koel", Comp: Koel, s: 1.3 },
  { id: "BIRD-16", bn: "চিল", en: "kite", Comp: PariahKite, s: 1.1 },
  { id: "PARTICLE-03", bn: "ঝরে শিউলি", en: "falling shiuli", Comp: FallingShiuli, s: 1 },
  { id: "PARTICLE-10", bn: "রান্নার ধোঁয়া", en: "cooking smoke", Comp: CookingSmoke, s: 1.1 },
  { id: "TREE-19+", bn: "শিউলি গাছ", en: "shiuli plant", Comp: ShiuliPlant, s: 0.95 },
] as const;
