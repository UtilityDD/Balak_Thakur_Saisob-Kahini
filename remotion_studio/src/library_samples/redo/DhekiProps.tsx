/**
 * Place 13: the things a pounding shed holds: baskets heaped with paddy, the kula (winnowing tray), jute sacks,
 * paddy sheaves, a straw broom and water pots. Each stands on its own contact shadow. Feet at (x, y).
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

const Grains: React.FC<{ rx: number; ry: number; cy: number; n: number; seed: number; heap?: number }> = ({ rx, ry, cy, n, seed, heap = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const a = hash(seed + i * 3) * Math.PI * 2;
      const d = Math.sqrt(hash(seed + i * 5));
      const x = Math.cos(a) * rx * d;
      const y = cy + Math.sin(a) * ry * d - heap * (1 - d);
      return <ellipse key={i} cx={x} cy={y} rx={3.2} ry={1.4} fill={i % 4 === 0 ? "#fbe9ac" : i % 4 === 1 ? "#a97f2c" : "#e6bd54"} transform={`rotate(${hash(seed + i) * 180} ${x} ${y})`} />;
    })}
  </g>
);

/** A round bamboo basket (ঝুড়ি) heaped with paddy. */
export const PaddyJhuri: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => {
  const uid = `jh${useId().replace(/:/g, "")}`;
  const body = "M -52 -48 C -54 -14 -38 2 0 3 C 38 2 54 -14 52 -48 Z";
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={-10} cy={3} rx={64} ry={10} fill="#3a2208" opacity={0.28} />
      <defs>
        <clipPath id={uid}>
          <path d={body} />
        </clipPath>
      </defs>
      <path d={body} fill="#b0833e" />
      <g clipPath={`url(#${uid})`}>
        {Array.from({ length: 6 }, (_, r) =>
          Array.from({ length: 12 }, (_, c) => (
            <rect key={`${r}-${c}`} x={-58 + c * 10 + (r % 2) * 5} y={-48 + r * 9} width={8} height={6.4} rx={2} fill={(r + c) % 2 ? "#cda25a" : "#8e662c"} />
          )),
        )}
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M ${-50 + i * 10} -50 Q ${(-50 + i * 10) * 0.86} -20 ${(-50 + i * 10) * 0.62} 4`} stroke="#6a4a1e" strokeWidth={2} fill="none" opacity={0.7} />
        ))}
        <path d="M -56 -50 L -26 -50 L -30 6 L -56 6 Z" fill="#2a1604" opacity={0.28} />
        <path d="M 28 -50 L 46 -50 L 34 4 L 22 4 Z" fill="#ffe6a4" opacity={0.24} />
      </g>
      <ellipse cx={0} cy={-48} rx={52} ry={13} fill="#6a4a1e" />
      <path d="M -47 -49 C -30 -76 -8 -84 4 -82 C 22 -80 38 -68 47 -49 C 24 -38 -24 -38 -47 -49 Z" fill="#d8ac48" />
      <Grains rx={36} ry={13} cy={-54} n={110} seed={seed * 17} heap={22} />
      <path d="M -53 -48 C -40 -33 40 -33 53 -48" fill="none" stroke="#7a5424" strokeWidth={7} strokeLinecap="round" />
      <path d="M -52 -50 C -40 -36 40 -36 52 -50" fill="none" stroke="#e0bc74" strokeWidth={2.6} strokeDasharray="7 4" />
    </g>
  );
};

/** Kula lying on the floor, seen from above and in front: raised rim on three sides, open flat lip, rice in it. */
export const KulaFlat: React.FC<{ x: number; y: number; s?: number; seed?: number; turn?: number }> = ({ x, y, s = 1, seed = 3, turn = 0 }) => {
  const uid = `ku${useId().replace(/:/g, "")}`;
  const bed = "M -68 4 C -70 -30 -42 -42 0 -42 C 42 -42 70 -30 68 4 L 76 24 Q 0 34 -76 24 Z";
  return (
    <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${turn})`}>
      <ellipse cx={-6} cy={26} rx={84} ry={11} fill="#3a2208" opacity={0.26} />
      <defs>
        <clipPath id={uid}>
          <path d={bed} />
        </clipPath>
      </defs>
      <path d={bed} fill="#d9b56a" />
      <g clipPath={`url(#${uid})`}>
        {Array.from({ length: 19 }, (_, i) => (
          <path key={`a${i}`} d={`M ${-90 + i * 10} -46 L ${-70 + i * 10} 36`} stroke="#a07c38" strokeWidth={2.2} opacity={0.8} />
        ))}
        {Array.from({ length: 19 }, (_, i) => (
          <path key={`b${i}`} d={`M ${90 - i * 10} -46 L ${70 - i * 10} 36`} stroke="#f2da98" strokeWidth={1.6} opacity={0.7} />
        ))}
      </g>
      <ellipse cx={-6} cy={-4} rx={36} ry={14} fill="#f4e8c4" opacity={0.9} />
      <Grains rx={42} ry={16} cy={-4} n={90} seed={seed * 23} heap={7} />
      <path d="M -76 24 L -68 4 C -70 -30 -42 -42 0 -42 C 42 -42 70 -30 68 4 L 76 24" fill="none" stroke="#6a4a1c" strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M -75 21 L -68 1 C -70 -33 -42 -45 0 -45 C 42 -45 70 -33 68 1 L 75 21" fill="none" stroke="#c79c4e" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M -75 21 L -68 1 C -70 -33 -42 -45 0 -45 C 42 -45 70 -33 68 1 L 75 21" fill="none" stroke="#5a3c14" strokeWidth={6} strokeDasharray="2.4 11" />
      <path d="M -76 24 Q 0 34 76 24" fill="none" stroke="#8a642a" strokeWidth={3.4} />
    </g>
  );
};

/** Kula standing on its flat lip, leaning against a post. */
export const KulaStanding: React.FC<{ x: number; y: number; s?: number; lean?: number }> = ({ x, y, s = 1, lean = 9 }) => {
  const uid = `ks${useId().replace(/:/g, "")}`;
  const bed = "M -56 0 L -48 -70 C -46 -112 46 -112 48 -70 L 56 0 Q 0 8 -56 0 Z";
  return (
    <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${lean})`}>
      <ellipse cx={0} cy={3} rx={62} ry={7} fill="#2a1a06" opacity={0.3} />
      <defs>
        <clipPath id={uid}>
          <path d={bed} />
        </clipPath>
      </defs>
      <path d={bed} fill="#d6b064" />
      <g clipPath={`url(#${uid})`}>
        {Array.from({ length: 22 }, (_, i) => (
          <path key={`a${i}`} d={`M -70 ${-170 + i * 11} L 70 ${-90 + i * 11}`} stroke="#9c7834" strokeWidth={2.2} />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <path key={`b${i}`} d={`M -70 ${-90 + i * 11} L 70 ${-170 + i * 11}`} stroke="#f0d692" strokeWidth={1.5} opacity={0.75} />
        ))}
        <path d="M -60 -120 L -20 -120 L -34 10 L -60 10 Z" fill="#2a1604" opacity={0.2} />
      </g>
      <path d="M -56 0 L -48 -70 C -46 -112 46 -112 48 -70 L 56 0" fill="none" stroke="#6a4a1c" strokeWidth={10} strokeLinecap="round" />
      <path d="M -55 -2 L -47 -71 C -45 -111 45 -111 47 -71 L 55 -2" fill="none" stroke="#c9a052" strokeWidth={5} strokeLinecap="round" />
      <path d="M -55 -2 L -47 -71 C -45 -111 45 -111 47 -71 L 55 -2" fill="none" stroke="#5a3c14" strokeWidth={5} strokeDasharray="2.4 11" />
      <path d="M -56 0 Q 0 8 56 0" fill="none" stroke="#8a642a" strokeWidth={4} />
    </g>
  );
};

/** Jute sack of paddy, tied at the neck (closed) or rolled open at the mouth. */
export const PaddySack: React.FC<{ x: number; y: number; s?: number; open?: boolean; seed?: number }> = ({ x, y, s = 1, open, seed = 7 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-8} cy={3} rx={52} ry={9} fill="#3a2208" opacity={0.28} />
    <path d="M -46 1 C -58 -16 -42 -52 -32 -72 Q -30 -80 -26 -83 L 27 -81 Q 34 -72 36 -62 C 46 -44 56 -14 44 1 Q 18 9 0 5 Q -22 10 -46 1 Z" fill="#a98a5a" />
    <path d="M -40 2 C -52 -26 -42 -64 -28 -82 L -12 -82 C -26 -54 -26 -22 -18 6 Z" fill="#6a5030" opacity={0.45} />
    <path d="M 22 -80 C 36 -58 40 -28 30 -2" stroke="#d8bc8c" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
    <path d="M -8 -70 Q -3 -40 -10 2" stroke="#5a4222" strokeWidth={1.6} fill="none" strokeDasharray="5 4" />
    {[-66, -52, -38, -24, -10].map((yy) => (
      <path key={yy} d={`M -42 ${yy} Q 0 ${yy + 8} 42 ${yy}`} stroke="#7c6038" strokeWidth={1.2} fill="none" strokeDasharray="4 3" opacity={0.8} />
    ))}
    {open ? (
      <g>
        <ellipse cx={0} cy={-82} rx={30} ry={9} fill="#6a5030" />
        <path d="M -26 -83 C -16 -102 16 -102 26 -83 C 10 -76 -10 -76 -26 -83 Z" fill="#dcb24e" />
        <Grains rx={20} ry={6} cy={-87} n={50} seed={seed * 29} heap={9} />
        <path d="M -31 -83 Q 0 -70 31 -83" stroke="#c4a674" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <path d="M -28 -82 C -18 -92 -10 -94 -9 -99 C -24 -102 -34 -118 -22 -120 C -12 -112 -4 -122 2 -112 C 10 -124 20 -112 28 -117 C 30 -104 16 -101 9 -99 C 12 -92 20 -90 28 -82 Z" fill="#b6966a" />
        <path d="M -12 -98 Q 0 -93 12 -99 M 6 -96 q 10 8 7 22" stroke="#5a3c18" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** A bound sheaf of harvested paddy stood on its cut ends, ears drooping. */
export const PaddySheaf: React.FC<{ x: number; y: number; h?: number; lean?: number; seed?: number; f?: number }> = ({ x, y, h = 150, lean = 0, seed = 11, f = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${lean})`}>
    <ellipse cx={0} cy={2} rx={34} ry={6} fill="#3a2208" opacity={0.26} />
    {Array.from({ length: 38 }, (_, i) => {
      const k = i / 37 - 0.5;
      const topX = k * h * 0.62 + (hash(seed + i) - 0.5) * 14;
      const topY = -h * (0.8 + hash(seed + i * 3) * 0.3);
      const droop = k * h * 0.28 + (k >= 0 ? 8 : -8);
      const sway = noise2D(`sheaf-${seed}`, f * 0.025, i * 0.12) * 1.2;
      return (
        <g key={i}>
          <path d={`M ${k * 52} 0 Q ${k * 8} ${-h * 0.34} ${k * 14} ${-h * 0.42} Q ${topX * 0.6} ${topY * 0.9} ${topX + sway} ${topY}`} stroke={i % 3 === 0 ? "#e6c670" : i % 3 === 1 ? "#bd9640" : "#d3ac50"} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          {i % 2 === 0 &&
            [0, 1, 2, 3, 4].map((j) => (
              <ellipse key={j} cx={topX + sway + (droop * j) / 7} cy={topY + j * j * 1.6 + j * 2} rx={2.3} ry={4.2} fill={j % 2 ? "#ecc968" : "#c99a38"} transform={`rotate(${droop * 0.9} ${topX + sway + (droop * j) / 7} ${topY + j * j * 1.6 + j * 2})`} />
            ))}
        </g>
      );
    })}
    <path d={`M -17 ${-h * 0.4} Q 0 ${-h * 0.34} 17 ${-h * 0.41}`} stroke="#6a4a1c" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={`M -16 ${-h * 0.415} Q 0 ${-h * 0.36} 16 ${-h * 0.425}`} stroke="#c9a456" strokeWidth={2.4} fill="none" />
  </g>
);

/** Short stick broom (ঝাঁটা) leaning. */
export const ShedBroom: React.FC<{ x: number; y: number; lean?: number }> = ({ x, y, lean = 14 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${lean})`}>
    {Array.from({ length: 19 }, (_, i) => {
      const k = i / 18 - 0.5;
      return <path key={i} d={`M ${k * 46} 0 Q ${k * 18} -34 ${k * 8} -66 L ${k * 5} -128`} stroke={i % 2 ? "#a8823e" : "#caa658"} strokeWidth={2} fill="none" strokeLinecap="round" />;
    })}
    <path d="M -7 -68 L 7 -68 M -6 -76 L 6 -76" stroke="#7a2c1c" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Earthen water pot (কলসি). */
export const ShedPot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-6} cy={2} rx={38} ry={7} fill="#3a2208" opacity={0.28} />
    <path d="M -14 -54 C -42 -46 -40 -2 0 0 C 40 -2 42 -46 14 -54 L 12 -64 L -12 -64 Z" fill="#b05a30" />
    <path d="M -14 -54 C -42 -46 -40 -2 0 0 C -20 -8 -26 -38 -8 -54 Z" fill="#7a381c" opacity={0.65} />
    <ellipse cx={14} cy={-36} rx={7} ry={13} fill="#e69a68" opacity={0.65} transform="rotate(-24 14 -36)" />
    <path d="M -30 -26 Q 0 -15 30 -26" stroke="#6a2e16" strokeWidth={2} fill="none" />
    <ellipse cx={0} cy={-65} rx={18} ry={5.5} fill="#c46a3a" />
    <ellipse cx={0} cy={-65} rx={12} ry={3.2} fill="#3a1a0c" />
  </g>
);
