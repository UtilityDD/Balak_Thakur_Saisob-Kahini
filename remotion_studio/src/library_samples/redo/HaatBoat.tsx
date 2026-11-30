/**
 * Gayali haat: the country nouka, truly in the water (hull cut at the waterline, reflection, lapping rings),
 * and the plank that ties it to the bank. Origin of the boat is the middle of its waterline. Sun from the right.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { Cane } from "./HaatStall";
import { Basket, Pot, Sack } from "./HaatGoods";

const HULL = "M -232 -70 C -170 -36 -90 -22 0 -21 C 90 -22 170 -38 236 -80 C 214 -42 180 -10 132 4 C 60 16 -70 17 -140 4 C -184 -8 -214 -36 -232 -70 Z";
const INSIDE = "M -232 -70 C -170 -62 -90 -58 0 -58 C 90 -58 170 -64 236 -80 C 170 -38 90 -22 0 -21 C -90 -22 -170 -36 -232 -70 Z";

export const HaatNouka: React.FC<{ x: number; y: number; s?: number; rot?: number; f: number; seed?: number; cargo?: boolean }> = ({
  x, y, s = 1, rot = 0, f, seed = 1, cargo = true,
}) => {
  const uid = `nk${useId().replace(/:/g, "")}`;
  const bob = noise2D(`nouka-${seed}`, f * 0.035, 0.2) * 1.6;
  const rock = noise2D(`nouka-${seed}`, f * 0.028, 3.1) * 0.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${rot})`}>
      <defs>
        <linearGradient id={`${uid}-hull`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a8743c" />
          <stop offset="55%" stopColor="#7a4c24" />
          <stop offset="100%" stopColor="#452810" />
        </linearGradient>
        <filter id={`${uid}-blur`} x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation={2.6} /></filter>
      </defs>
      {/* reflection under the hull */}
      <g filter={`url(#${uid}-blur)`} opacity={0.5}>
        <path d={HULL} fill="#2c3418" transform="translate(0, 14) scale(0.97, -0.62)" />
        <path d="M -128 14 C -112 66 -40 76 4 20 Z" fill="#4c4420" />
      </g>
      {/* ripple breaks across the reflection */}
      {[24, 34, 46, 60].map((yy, i) => (
        <path key={yy} d={`M ${-190 + i * 34} ${yy} q ${60 + i * 8} ${-4 + noise2D("nk-rip", f * 0.06, i) * 3} ${120 + i * 16} 0 M ${60 - i * 22} ${yy + 4} q 40 -3 ${90 - i * 12} 0`} fill="none" stroke="#bfe6e2" strokeWidth={2.4} strokeLinecap="round" opacity={0.55 - i * 0.07} />
      ))}
      <g transform={`translate(0, ${bob}) rotate(${rock.toFixed(2)})`}>
        <path d={INSIDE} fill="#5c3a1a" />
        <path d="M -214 -66 C -150 -58 -80 -53 0 -53 C 90 -53 160 -60 220 -75" fill="none" stroke="#b4824a" strokeWidth={7} />
        <path d="M -186 -50 C -100 -38 90 -38 186 -58 C 130 -32 60 -26 0 -26 C -70 -27 -136 -36 -186 -50 Z" fill="#8a5e30" />
        {[-120, -66, -8, 52, 112, 166].map((px) => <path key={px} d={`M ${px} -54 L ${px - 8} -27`} stroke="#3c2008" strokeWidth={5} />)}
        {cargo && (
          <g>
            <Pot x={142} y={-26} s={0.72} tone={1} />
            <Pot x={106} y={-22} s={0.86} tone={0} />
            <Pot x={170} y={-34} s={0.56} kind="hari" tone={2} />
            <Basket x={56} y={-22} r={31} kind="pumpkin" seed={seed + 4} />
            <Sack x={-168} y={-36} s={0.46} />
          </g>
        )}
        {/* chhoi: the hooped mat shelter */}
        <g>
          <path d="M -140 -42 C -142 -108 -110 -138 -86 -138 L 2 -134 C 30 -132 46 -98 44 -30 L 24 -30 C 26 -84 14 -114 -4 -114 C -22 -114 -36 -84 -34 -32 Z" fill="#b8945a" stroke="#5c421a" strokeWidth={1.6} />
          <path d="M -140 -42 C -142 -108 -110 -138 -86 -138 C -62 -138 -40 -104 -34 -32 Z" fill="#a07e46" />
          <path d="M -34 -32 C -36 -84 -22 -114 -4 -114 C 14 -114 26 -84 24 -30 Z" fill="#33200c" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-136 + i * 2.4} ${-52 - i * 9.6} Q ${-92 + i * 3} ${-78 - i * 8} ${-40 - i * 0.6} ${-46 - i * 8.4}`} fill="none" stroke={i % 2 ? "#e0c084" : "#6c5022"} strokeWidth={2.4} />)}
          {Array.from({ length: 8 }, (_, i) => <path key={`r${i}`} d={`M ${-76 + i * 13} -137 C ${-50 + i * 12} -128 ${-30 + i * 10} -112 ${-24 + i * 9} -96`} fill="none" stroke={i % 2 ? "#e6c88c" : "#7c5c28"} strokeWidth={3} />)}
          {[-96, -44].map((px) => <path key={px} d={`M ${px - 36} -48 C ${px - 36} -112 ${px - 14} -138 ${px + 8} -137`} fill="none" stroke="#5c3c14" strokeWidth={5} />)}
          <path d="M 2 -134 C 30 -132 46 -98 44 -30" fill="none" stroke="#e8cc84" strokeWidth={6} />
          <path d="M -86 -138 L 2 -134" stroke="#6c4a1c" strokeWidth={6} strokeLinecap="round" />
        </g>
        {/* the near side of the hull, with its strakes */}
        <path d={HULL} fill={`url(#${uid}-hull)`} stroke="#331c08" strokeWidth={1.8} />
        <path d="M -218 -56 C -150 -22 -80 -11 0 -10 C 90 -11 160 -24 222 -64" fill="none" stroke="#3c2008" strokeWidth={2.6} />
        <path d="M -190 -28 C -130 -6 -70 2 0 3 C 80 2 140 -8 196 -36" fill="none" stroke="#3c2008" strokeWidth={2.4} />
        <path d="M -200 -40 C -140 -14 -70 -4 0 -3 C 80 -4 150 -16 208 -50" fill="none" stroke="#c08c52" strokeWidth={3} opacity={0.75} />
        {Array.from({ length: 17 }, (_, i) => {
          const px = -168 + i * 21;
          const py = -15 - Math.pow(Math.abs(px) / 190, 3) * 20;
          return <circle key={i} cx={px} cy={py} r={2.2} fill="#2a1604" />;
        })}
        <path d="M -232 -70 C -170 -36 -90 -22 0 -21 C 90 -22 170 -38 236 -80" fill="none" stroke="#d8a866" strokeWidth={8} strokeLinecap="round" />
        <path d="M -232 -69 C -170 -33 -90 -18 0 -17 C 90 -18 170 -34 236 -78" fill="none" stroke="#4c2c0e" strokeWidth={2} />
        <path d="M -226 -68 Q -240 -76 -240 -92 L -230 -90 Q -230 -78 -214 -70 Z" fill="#6c441c" stroke="#331c08" strokeWidth={1.4} />
        <path d="M 230 -78 Q 246 -88 246 -106 L 256 -102 Q 256 -84 236 -70 Z" fill="#8a5a2a" stroke="#331c08" strokeWidth={1.4} />
        <path d="M 120 6 C 168 -4 198 -26 220 -56" fill="none" stroke="#e4b878" strokeWidth={4} opacity={0.55} strokeLinecap="round" />
      </g>
      {/* water closes over the bottom of the hull */}
      <path d="M -150 2 C -80 19 70 20 146 0 C 90 25 -90 25 -150 2 Z" fill="#2e6470" opacity={0.85} />
      <path d={`M -170 ${2 + bob * 0.3} C -100 ${18 + bob * 0.3} 80 ${19 + bob * 0.3} 168 ${-3 + bob * 0.3}`} fill="none" stroke="#e8fcf6" strokeWidth={3} strokeDasharray="60 10 90 16 40 12" strokeLinecap="round" opacity={0.85} />
      <path d={`M -196 12 C -100 ${32 + noise2D("nk-ring", f * 0.05, seed) * 3} 100 32 202 4`} fill="none" stroke="#d4f0ea" strokeWidth={2} strokeDasharray="44 38" strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/** Two planks from the trodden bank to the boat, on bamboo stakes standing in the water. */
export const HaatPlank: React.FC<{ from: [number, number]; to: [number, number] }> = ({ from, to }) => {
  const [x0, y0] = from;
  const [x1, y1] = to;
  const mx = (x0 + x1) / 2 + 6;
  const my = (y0 + y1) / 2;
  return (
    <g>
      <path d={`M ${mx - 18} ${my + 40} q 30 8 62 -1`} fill="none" stroke="#e0f6f0" strokeWidth={2} opacity={0.7} />
      <Cane a={[mx - 6, my + 40]} b={[mx - 10, my - 8]} w={8} seed={71} />
      <Cane a={[mx + 30, my + 34]} b={[mx + 34, my - 12]} w={8} seed={72} />
      <path d={`M ${x0} ${y0} L ${x1} ${y1} L ${x1 + 8} ${y1 + 15} L ${x0 + 4} ${y0 + 19} Z`} fill="#b48a50" stroke="#4c3010" strokeWidth={1.5} />
      <path d={`M ${x0 + 4} ${y0 + 19} L ${x1 + 8} ${y1 + 15} L ${x1 + 8} ${y1 + 22} L ${x0 + 4} ${y0 + 27} Z`} fill="#6c4820" />
      <path d={`M ${x0 + 2} ${y0 + 9} L ${x1 + 4} ${y1 + 7}`} stroke="#5c3c16" strokeWidth={2} />
      <path d={`M ${x0} ${y0 + 2} L ${x1} ${y1 + 2}`} stroke="#e4c488" strokeWidth={2.4} />
    </g>
  );
};
