/**
 * Vedic pond water birds (director, 2026-11-30): a white রাজহাঁস and a dark পানকৌড়ি on the water, each with a soft
 * broken image under it and a few rings round its breast. (x, y) = waterline centre; both face left.
 */
import React from "react";

const INK = "#3A2618";

const Rings: React.FC<{ rx: number; f: number; phase: number }> = ({ rx, f, phase }) => (
  <g fill="none" stroke="#eef9f4" strokeLinecap="round">
    {[0, 1, 2].map((k) => {
      const t = ((f * 0.018 + k / 3 + phase) % 1 + 1) % 1;
      return <ellipse key={k} cx={0} cy={3} rx={rx * (0.85 + t * 0.9)} ry={rx * (0.13 + t * 0.14)} strokeWidth={1.8 - t} opacity={0.65 * (1 - t)} strokeDasharray="46 22 70 30" />;
    })}
  </g>
);

const SwanArt: React.FC<{ look: number; flat?: boolean }> = ({ look, flat }) => {
  const ink = flat ? "none" : INK;
  return (
    <g>
      <path d="M -30 0 C -44 -12 -34 -27 -10 -26 C 8 -30 28 -24 36 -16 L 52 -26 C 52 -14 46 -3 32 0 Z" fill="#faf7ee" stroke={ink} strokeWidth={0.9} strokeOpacity={0.55} />
      {!flat && <path d="M -32 -1 C -10 -7 20 -7 36 -3 L 32 0 L -30 0 Z" fill="#cfd3c8" />}
      {!flat && <path d="M -12 -20 C 6 -27 28 -22 46 -21 C 34 -9 10 -6 -6 -10 C -14 -13 -16 -18 -12 -20 Z" fill="#fffdf6" stroke={INK} strokeWidth={0.8} strokeOpacity={0.45} />}
      {!flat && <path d="M 4 -13 q 14 3 28 -3 M 8 -17 q 14 2 30 -3" fill="none" stroke="#b9bcae" strokeWidth={1.2} />}
      <g transform={`rotate(${look} -24 -18)`}>
        <path d="M -20 -20 C -40 -26 -28 -44 -30 -54 C -31 -62 -38 -66 -44 -62 L -42 -54 C -37 -57 -37 -52 -38 -47 C -42 -34 -48 -20 -32 -9 Z" fill="#faf7ee" stroke={ink} strokeWidth={0.9} strokeOpacity={0.55} />
        <ellipse cx={-43} cy={-59} rx={7.6} ry={5.8} fill="#faf7ee" stroke={ink} strokeWidth={0.8} strokeOpacity={0.5} />
        <path d="M -48 -62 L -63 -55 L -49 -55 Z" fill="#e9862c" stroke={ink} strokeWidth={0.7} strokeOpacity={0.6} />
        {!flat && <circle cx={-49} cy={-62} r={2.4} fill="#e9862c" />}
        {!flat && <circle cx={-44} cy={-60.6} r={1.35} fill="#17100a" />}
      </g>
    </g>
  );
};

export const Rajhans: React.FC<{ x: number; y: number; s?: number; f: number; phase?: number }> = ({ x, y, s = 1, f, phase = 0 }) => {
  const bob = Math.sin(f * 0.07 + phase * 5) * 1.2;
  const look = Math.sin(f * 0.035 + phase * 7) * 4;
  return (
    <g transform={`translate(${x - f * 0.22}, ${y}) scale(${s})`}>
      <g transform={`translate(0, ${3 - bob * 0.5}) scale(1, -0.6)`} opacity={0.34}>
        <SwanArt look={look} flat />
      </g>
      <Rings rx={44} f={f} phase={phase} />
      <g transform={`translate(0, ${bob})`}>
        <SwanArt look={look} />
      </g>
      <path d="M -36 2 Q -4 5 34 1" stroke="#f4fcf8" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

const CormorantArt: React.FC<{ look: number; flat?: boolean }> = ({ look, flat }) => (
  <g>
    <path d="M -22 0 C -24 -11 -8 -16 6 -14 C 20 -13 28 -8 44 -10 L 30 -2 L 22 0 Z" fill="#202a2c" />
    {!flat && <path d="M -8 -12 C 6 -17 22 -11 36 -9 C 20 -3 2 -4 -8 -12 Z" fill="#35454a" />}
    {!flat && <path d="M -4 -11 q 8 3 18 2 M 2 -13 q 9 3 20 3" fill="none" stroke="#5d7176" strokeWidth={1} />}
    <g transform={`rotate(${look} -16 -9)`}>
      <path d="M -12 -11 C -26 -16 -15 -27 -19 -34 L -27 -38 C -28 -33 -25 -30 -26 -26 C -29 -16 -28 -7 -19 -4 Z" fill="#202a2c" />
      <ellipse cx={-25} cy={-37} rx={6.4} ry={4.6} fill="#202a2c" />
      <path d="M -30 -38 L -43 -37 Q -45 -35 -42 -33.6 L -30 -35 Z" fill="#c9a258" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
      {!flat && <circle cx={-27} cy={-38.4} r={1.1} fill="#8fe0c0" />}
      {!flat && <path d="M -28 -33 q 4 3 7 1" fill="none" stroke="#e8e0cc" strokeWidth={1.6} strokeLinecap="round" />}
    </g>
  </g>
);

export const Pankouri: React.FC<{ x: number; y: number; s?: number; f: number; phase?: number }> = ({ x, y, s = 1, f, phase = 0.4 }) => {
  const bob = Math.sin(f * 0.085 + phase * 9) * 1;
  const look = Math.sin(f * 0.05 + phase * 3) * 6;
  return (
    <g transform={`translate(${x - f * 0.3}, ${y}) scale(${s})`}>
      <g transform="translate(0, 3) scale(1, -0.6)" opacity={0.3}>
        <CormorantArt look={look} flat />
      </g>
      <Rings rx={32} f={f} phase={phase} />
      <g transform={`translate(0, ${bob})`}>
        <CormorantArt look={look} />
      </g>
      <path d="M -26 2 Q -2 4 28 0" stroke="#e8f6f0" strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  );
};
