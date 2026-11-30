/**
 * Cook-room things: the clay chulha with its pots, firewood and fire, thin smoke, the shelf and hanging pots,
 * water kolshi, the grinding stone (shil-nora), vegetables on banana leaf, baskets and the winnowing kula.
 */
import React, { useId } from "react";
import { noise1 } from "../../cinematic/core/anim";
import { noise2D as n2 } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { CHULHA } from "./KitchenGeo";


const Shadow: React.FC<{ x: number; y: number; rx: number; ry?: number; o?: number }> = ({ x, y, rx, ry, o = 0.34 }) => (
  <g>
    <ellipse cx={x - rx * 0.12} cy={y} rx={rx * 1.16} ry={(ry ?? rx * 0.2) * 1.3} fill="#2a1406" opacity={o * 0.45} />
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx * 0.2} fill="#2a1406" opacity={o} />
  </g>
);

/** Round-bellied clay pot; sooted = blackened from the fire up. Origin at its bottom centre. */
export const ClayPot: React.FC<{ x: number; y: number; s?: number; tone?: string; sooted?: boolean; lid?: boolean }> = ({ x, y, s = 1, tone = "#b4592e", sooted, lid }) => {
  const u = `kp${useId().replace(/:/g, "")}`;
  const body = "M -17 -52 C -44 -46 -46 -4 -16 0 L 16 0 C 46 -4 44 -46 17 -52 L 15 -60 L -15 -60 Z";
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${u}-b`}><path d={body} /></clipPath>
        <linearGradient id={`${u}-soot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="25%" stopColor="#150c08" stopOpacity={0} />
          <stop offset="75%" stopColor="#150c08" stopOpacity={0.9} />
        </linearGradient>
      </defs>
      <path d={body} fill={tone} />
      <g clipPath={`url(#${u}-b)`}>
        <ellipse cx={-30} cy={-24} rx={20} ry={44} fill="#3a1606" opacity={0.42} />
        {sooted && <rect x={-46} y={-60} width={92} height={62} fill={`url(#${u}-soot)`} />}
        <path d="M -40 -38 Q 0 -28 40 -38" stroke="#5e240e" strokeWidth={2.4} fill="none" opacity={0.6} />
      </g>
      <path d="M 18 -42 C 30 -34 32 -20 24 -11" stroke="#ffd2a0" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />
      <ellipse cx={0} cy={-61} rx={21} ry={6} fill={tone} />
      <ellipse cx={0} cy={-62} rx={21} ry={5} fill="#d98050" opacity={0.7} />
      <ellipse cx={0} cy={-61.5} rx={14} ry={3.2} fill="#2c1206" />
      {lid && (
        <g transform="rotate(-4)">
          <path d="M -22 -66 Q 0 -82 22 -66 Z" fill="#9c4a24" />
          <ellipse cx={0} cy={-66} rx={22} ry={4} fill="#b8602f" />
          <ellipse cx={0} cy={-76} rx={5} ry={3.4} fill="#7c3416" />
        </g>
      )}
    </g>
  );
};

/** Brass kolshi on a straw ring. */
export const BrassKolshi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={36} ry={8} fill="#2a1406" opacity={0.38} />
    <ellipse cx={0} cy={-5} rx={26} ry={7} fill="none" stroke="#b8944c" strokeWidth={7} />
    <path d="M -13 -58 C -42 -52 -44 -10 -14 -7 L 14 -7 C 44 -10 42 -52 13 -58 L 11 -68 L -11 -68 Z" fill="#b8862e" />
    <path d="M -22 -50 C -36 -38 -34 -20 -22 -11 C -30 -24 -28 -40 -22 -50 Z" fill="#6e4a10" opacity={0.7} />
    <path d="M 18 -50 C 31 -40 31 -22 21 -13" stroke="#ffe59a" strokeWidth={5.5} fill="none" strokeLinecap="round" />
    <path d="M -34 -34 Q 0 -25 34 -34" stroke="#8a6218" strokeWidth={2} fill="none" />
    <path d="M -11 -68 L -18 -77 L 18 -77 L 11 -68 Z" fill="#c8982e" />
    <ellipse cx={0} cy={-77} rx={18} ry={4.4} fill="#e8c060" />
    <ellipse cx={0} cy={-77} rx={11} ry={2.4} fill="#4a300a" />
  </g>
);

const Log: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number; char?: boolean }> = ({ x1, y1, x2, y2, w = 13, char }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4e3018" strokeWidth={w} strokeLinecap="round" />
    <line x1={x1} y1={y1 - w * 0.22} x2={x2} y2={y2 - w * 0.22} stroke="#9a6c40" strokeWidth={w * 0.34} strokeLinecap="round" />
    <ellipse cx={x1} cy={y1} rx={w * 0.34} ry={w * 0.48} fill="#d6ac74" />
    <ellipse cx={x1} cy={y1} rx={w * 0.16} ry={w * 0.24} fill="none" stroke="#8a5c30" strokeWidth={1.2} />
    {char && (
      <line x1={x1 + (x2 - x1) * 0.66} y1={y1 + (y2 - y1) * 0.66} x2={x2} y2={y2} stroke="#1c0e06" strokeWidth={w} strokeLinecap="round" />
    )}
  </g>
);

/** Stacked split wood, ends toward the viewer. */
export const WoodStack: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <Shadow x={0} y={2} rx={66} ry={9} />
    {[[-44, -10], [-18, -9], [8, -10], [34, -11], [-31, -29], [-5, -30], [21, -29], [-18, -49], [8, -48]].map(([lx, ly], i) => {
      const r = 12 + hash(seed + i) * 3;
      return (
        <g key={i}>
          <path d={`M ${lx} ${ly - r} L ${lx + 30} ${ly - r - 8} Q ${lx + 46} ${ly - 7} ${lx + 30} ${ly + r - 8} L ${lx} ${ly + r} Z`} fill={i % 2 ? "#6a4424" : "#7c5230"} />
          <circle cx={lx} cy={ly} r={r} fill="#5a381c" />
          <circle cx={lx} cy={ly} r={r - 3} fill="#cfa46c" />
          <circle cx={lx} cy={ly} r={r - 7} fill="none" stroke="#9a7040" strokeWidth={1.4} />
          <path d={`M ${lx} ${ly} l ${(hash(seed + i * 3) - 0.5) * 12} ${-(r - 4)}`} stroke="#7a5230" strokeWidth={1.1} />
        </g>
      );
    })}
  </g>
);

/** Warm light the fire throws on the wall and floor around the stove mouth. */
export const FireLight: React.FC<{ f: number }> = ({ f }) => {
  const u = `kfl${useId().replace(/:/g, "")}`;
  const k = 1 + n2("fire-light", f * 0.12, 0) * 0.1;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={u}>
          <stop offset="0%" stopColor="#ff9a3c" stopOpacity={0.5} />
          <stop offset="45%" stopColor="#e8701e" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#c85010" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={CHULHA.x - 62} cy={CHULHA.y - 26} rx={190 * k} ry={110 * k} fill={`url(#${u})`} />
      <ellipse cx={CHULHA.x - 96} cy={CHULHA.y + 8} rx={150 * k} ry={30 * k} fill={`url(#${u})`} />
    </g>
  );
};

const Flame: React.FC<{ x: number; y: number; w: number; h: number; f: number; seed: number }> = ({ x, y, w, h, f, seed }) => {
  const hk = h * (1 + n2("flame-h", f * 0.2, seed) * 0.24);
  const lean = n2("flame-l", f * 0.15, seed) * w * 0.4;
  const d = (a: number, b: number) =>
    `M ${x - a} ${y} C ${x - a} ${y - b * 0.4} ${x - a * 0.2 + lean} ${y - b * 0.55} ${x + lean} ${y - b} C ${x + a * 0.25 + lean} ${y - b * 0.55} ${x + a} ${y - b * 0.4} ${x + a} ${y} Z`;
  return (
    <g>
      <path d={d(w, hk)} fill="#e8601a" opacity={0.92} />
      <path d={d(w * 0.62, hk * 0.68)} fill="#ffa62a" />
      <path d={d(w * 0.3, hk * 0.4)} fill="#ffe488" />
    </g>
  );
};

/** The clay chulha: a hand-moulded, mud-washed horseshoe hearth with a fire mouth, a handi and a small kadai. */
export const Chulha: React.FC<{ f: number }> = ({ f }) => {
  const u = `kch${useId().replace(/:/g, "")}`;
  const flick = 0.8 + n2("ember", f * 0.18, 3) * 0.14;
  return (
    <g transform={`translate(${CHULHA.x}, ${CHULHA.y})`}>
      <defs>
        <linearGradient id={`${u}-clay`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c88c5c" />
          <stop offset="55%" stopColor="#b4784c" />
          <stop offset="100%" stopColor="#80502e" />
        </linearGradient>
        <radialGradient id={`${u}-mouth`} cx="50%" cy="88%" r="70%">
          <stop offset="0%" stopColor="#ff9a2e" />
          <stop offset="45%" stopColor="#8e2c08" />
          <stop offset="100%" stopColor="#140601" />
        </radialGradient>
      </defs>
      <Shadow x={8} y={5} rx={150} ry={18} o={0.4} />
      {/* spread of grey ash before the mouth */}
      <ellipse cx={-72} cy={8} rx={62} ry={11} fill="#8e8478" opacity={0.75} />
      <ellipse cx={-60} cy={6} rx={34} ry={6} fill="#c4bcae" opacity={0.6} />
      {/* body */}
      <path d="M -118 4 C -122 -34 -112 -68 -100 -80 Q -60 -96 10 -96 Q 84 -96 110 -80 C 122 -62 128 -28 128 2 Q 60 14 -10 12 Q -80 12 -118 4 Z" fill={`url(#${u}-clay)`} />
      {/* top surface, smeared and blackened round the pot holes */}
      <path d="M -100 -80 Q -62 -104 10 -104 Q 82 -104 110 -80 Q 80 -62 4 -62 Q -70 -62 -100 -80 Z" fill="#d49c6c" />
      <ellipse cx={-30} cy={-84} rx={56} ry={13} fill="#3a2012" opacity={0.72} />
      <ellipse cx={68} cy={-82} rx={32} ry={9} fill="#3a2012" opacity={0.66} />
      {/* white rice-paste line, the housewife's daily wash */}
      <path d="M -104 -66 Q -50 -50 14 -50 Q 82 -50 115 -66" fill="none" stroke="#f1e2c6" strokeWidth={4} opacity={0.75} strokeLinecap="round" />
      {Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        return <circle key={i} cx={-100 + t * 212} cy={-57 + Math.sin(t * Math.PI) * 15} r={2} fill="#f1e2c6" opacity={0.6} />;
      })}
      {/* fire mouth */}
      <path d="M -96 8 L -94 -20 C -92 -52 -36 -52 -32 -20 L -30 10 Z" fill={`url(#${u}-mouth)`} />
      <path d="M -96 8 L -94 -20 C -92 -52 -36 -52 -32 -20 L -30 10" fill="none" stroke="#d8a270" strokeWidth={7} strokeLinecap="round" />
      <path d="M -88 -34 C -76 -54 -48 -52 -38 -32" fill="none" stroke="#24100a" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
      <Flame x={-72} y={4} w={11} h={30} f={f} seed={2} />
      <Flame x={-55} y={6} w={14} h={40} f={f} seed={7} />
      <Flame x={-42} y={5} w={8} h={24} f={f} seed={12} />
      {/* firewood fed in at the mouth, ends resting on the floor */}
      <Log x1={-148} y1={18} x2={-58} y2={-2} w={13} char />
      <Log x1={-134} y1={-1} x2={-54} y2={-6} w={11} char />
      <Log x1={-126} y1={25} x2={-48} y2={2} w={10} char />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={-86 + hash(i * 3) * 50} cy={3 + hash(i * 5) * 8} r={2 + hash(i) * 2.4} fill={i % 2 ? "#ff7a18" : "#ffc44a"} opacity={flick} />
      ))}
      {/* three clay knobs hold each pot */}
      {[-76, -26, 20].map((x, i) => (
        <path key={i} d={`M ${x - 11} -83 Q ${x - 7} -100 ${x + 3} -99 Q ${x + 13} -96 ${x + 11} -82 Z`} fill="#a86c42" />
      ))}
      <ClayPot x={-28} y={-86} s={1.22} sooted lid />
      {/* small black iron kadai on the second mouth */}
      <path d="M 40 -98 Q 44 -76 68 -76 Q 92 -76 96 -98 Z" fill="#2a2622" />
      <ellipse cx={68} cy={-98} rx={28} ry={6} fill="#4a443c" />
      <ellipse cx={68} cy={-97} rx={22} ry={4} fill="#5c6e2c" />
      <path d="M 40 -98 q -11 -2 -8 7 M 96 -98 q 11 -2 8 7" fill="none" stroke="#2a2622" strokeWidth={4} />
      {/* long-handled coconut-shell ladle resting in the kadai */}
      <line x1={70} y1={-98} x2={124} y2={-128} stroke="#8a5c30" strokeWidth={5} strokeLinecap="round" />
      {/* soot lick up from the mouth, hairline cracks */}
      <path d="M 40 -44 l 6 14 l -4 12 M 88 -30 l 8 10" fill="none" stroke="#6a3e20" strokeWidth={1.6} opacity={0.7} />
    </g>
  );
};

/** The stick Charu feeds into the fire: from just behind her fist to the mouth of the stove. */
export const TendStick: React.FC = () => <Log x1={1122} y1={839} x2={1214} y2={866} w={9} char />;

/** A thin curl of smoke or steam: soft, narrow, fading as it climbs. */
export const Wisp: React.FC<{ x: number; y: number; h: number; drift: number; f: number; seed: number; o?: number; w?: number; color?: string }> = ({ x, y, h, drift, f, seed, o = 0.5, w = 9, color = "#f1ebdf" }) => {
  const u = `kw${useId().replace(/:/g, "")}`;
  const N = 18;
  const pts = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    const wave = Math.sin(t * 8.4 - f * 0.12 + seed) * (3 + t * 17) + noise1(t * 2.6 - f * 0.03, seed) * 14 * t;
    return [x + drift * t * t + wave, y - h * t] as [number, number];
  });
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <g>
      <defs>
        <linearGradient id={u} gradientUnits="userSpaceOnUse" x1={0} y1={y} x2={0} y2={y - h}>
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="18%" stopColor={color} stopOpacity={o} />
          <stop offset="62%" stopColor={color} stopOpacity={o * 0.62} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={d} fill="none" stroke={`url(#${u})`} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} style={{ filter: "blur(4px)" }} />
      <path d={d} fill="none" stroke={`url(#${u})`} strokeWidth={w * 0.32} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "blur(1px)" }} />
    </g>
  );
};

/** A pot hung in a jute sika from the tie beam. */
const Sika: React.FC<{ x: number; top: number; y: number; s?: number; f: number; seed: number }> = ({ x, top, y, s = 1, f, seed }) => {
  const a = noise1(f * 0.03, seed) * 0.8;
  return (
    <g transform={`rotate(${a} ${x} ${top})`}>
      <ClayPot x={x} y={y} s={0.62 * s} tone="#a8522a" lid />
      <path
        d={`M ${x} ${top} L ${x - 28 * s} ${y - 28 * s} Q ${x - 18 * s} ${y + 4} ${x} ${y + 5} Q ${x + 18 * s} ${y + 4} ${x + 28 * s} ${y - 28 * s} Z M ${x} ${top} L ${x} ${y - 50 * s}`}
        fill="none" stroke="#d2ac64" strokeWidth={2.6}
      />
      <path d={`M ${x - 27 * s} ${y - 24 * s} Q ${x} ${y - 6 * s} ${x + 27 * s} ${y - 24 * s}`} fill="none" stroke="#d2ac64" strokeWidth={2.2} />
      <path d={`M ${x} ${y + 5} l -4 16 M ${x} ${y + 5} l 5 14`} stroke="#d2ac64" strokeWidth={2} />
    </g>
  );
};

/** Things on and against the back wall, all deeper than the figures. */
export const KitchenBackThings: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* bamboo shelf on pegs, with jars and brass */}
    <path d="M 806 652 L 1032 650" stroke="#2a1406" strokeWidth={6} opacity={0.32} transform="translate(-6, 12)" />
    <path d="M 806 652 L 1032 650" stroke="#c6a056" strokeWidth={10} strokeLinecap="round" />
    <path d="M 806 649 L 1032 647" stroke="#f0dc9a" strokeWidth={2.6} opacity={0.6} />
    <path d="M 828 656 L 828 684 L 852 657 M 1008 654 L 1008 682 L 984 655" fill="none" stroke="#6a4824" strokeWidth={5} />
    <ClayPot x={842} y={646} s={0.74} lid />
    <ClayPot x={900} y={646} s={0.56} tone="#8e4220" />
    <path d="M 928 646 L 928 622 Q 928 612 942 612 L 950 612 Q 964 612 964 622 L 964 646 Z" fill="#d9c9a4" />
    <rect x={930} y={606} width={32} height={8} rx={2} fill="#7a4e28" />
    <path d="M 974 628 Q 977 646 996 646 Q 1015 646 1018 628 Z" fill="#c8982e" />
    <ellipse cx={996} cy={628} rx={22} ry={4.6} fill="#ecc866" />
    {/* hanging pots */}
    <Sika x={1082} top={540} y={662} f={f} seed={3} />
    <Sika x={1142} top={540} y={632} s={0.82} f={f} seed={8} />
    {/* kula (winnowing tray) hung on a peg */}
    <g transform="translate(1430, 662) rotate(8)">
      <path d="M -36 -34 Q 0 -48 36 -34 L 30 20 Q 0 46 -30 20 Z" fill="#c9a35a" stroke="#7a5428" strokeWidth={6} strokeLinejoin="round" />
      {[-22, -11, 0, 11, 22].map((x) => <line key={x} x1={x} y1={-36} x2={x * 0.86} y2={28} stroke="#8e6a32" strokeWidth={1.6} />)}
      {[-18, -4, 10].map((y) => <line key={y} x1={-31} y1={y} x2={31} y2={y} stroke="#e8c878" strokeWidth={1.6} />)}
      <circle cx={0} cy={-50} r={4} fill="#3a2410" />
    </g>
    {/* water pots along the back wall */}
    <Shadow x={812} y={806} rx={34} />
    <ClayPot x={816} y={806} s={0.94} lid />
    <BrassKolshi x={880} y={812} s={0.92} />
    {/* dry firewood laid by at the back */}
    <WoodStack x={1426} y={814} s={0.84} seed={5} />
  </g>
);

const Veg: React.FC = () => (
  <g>
    {/* brinjals */}
    {[[-30, -11, -24], [-14, -6, 8]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x}, ${y}) rotate(${r})`}>
        <ellipse rx={17} ry={8.5} fill="#5a2a5e" />
        <ellipse cx={4} cy={-3} rx={8} ry={2.2} fill="#a874a8" opacity={0.7} />
        <path d="M -15 -5 q -8 5 0 10 q 7 -5 0 -10 Z M -17 0 l -9 -3" fill="#5f7c2c" stroke="#5f7c2c" strokeWidth={3} />
      </g>
    ))}
    {/* a slice of pumpkin and green chillies */}
    <path d="M 4 -4 Q 24 -36 50 -6 Q 28 6 4 -4 Z" fill="#e8942a" />
    <path d="M 4 -4 Q 24 -36 50 -6" fill="none" stroke="#6a7c2c" strokeWidth={5} />
    <ellipse cx={27} cy={-8} rx={11} ry={4} fill="#f4c466" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-2 + i * 5} ${3 + i * 2} q 9 -7 20 -2`} fill="none" stroke={i % 2 ? "#4e7a22" : "#6a9c30"} strokeWidth={4} strokeLinecap="round" />)}
  </g>
);

const Leaf: React.FC<{ x: number; y: number; w: number; rot?: number }> = ({ x, y, w, rot = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
    <path d={`M ${-w / 2} 0 Q ${-w * 0.28} -22 ${w * 0.18} -19 Q ${w / 2} -12 ${w / 2} -1 Q ${w * 0.2} 17 ${-w * 0.22} 14 Q ${-w * 0.46} 10 ${-w / 2} 0 Z`} fill="#4e8c2e" />
    <path d={`M ${-w / 2 - 14} 2 Q 0 -4 ${w / 2} -2`} fill="none" stroke="#b6d478" strokeWidth={3.4} strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, i) => {
      const px = -w * 0.38 + i * (w * 0.095);
      return <path key={i} d={`M ${px} -2 q 5 -9 11 -14 M ${px} -1 q 5 8 11 12`} fill="none" stroke="#7eb050" strokeWidth={1.2} />;
    })}
  </g>
);

/** Floor things at the front of the room: grinding stone, vegetables on banana leaf, baskets, a wooden pidi. */
export const KitchenFloorThings: React.FC = () => (
  <g>
    {/* shil-nora: a pitted stone slab on the floor and its roller, with ground turmeric */}
    <Shadow x={752} y={896} rx={70} ry={11} />
    <path d="M 700 872 L 790 870 L 816 892 L 694 896 Z" fill="#a8a296" />
    <path d="M 694 896 L 816 892 L 816 901 L 694 905 Z" fill="#6e685e" />
    <path d="M 704 874 L 788 872" stroke="#d6d0c2" strokeWidth={2.4} />
    {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={710 + hash(i * 3) * 88} cy={876 + hash(i * 5) * 16} r={1.3} fill="#6e685e" opacity={0.8} />)}
    <ellipse cx={766} cy={885} rx={22} ry={6} fill="#d99a1e" />
    <ellipse cx={760} cy={883} rx={9} ry={3} fill="#f0bc40" />
    <g transform="rotate(-6 740 876)">
      <rect x={712} y={862} width={58} height={20} rx={10} fill="#8e887c" />
      <rect x={716} y={864} width={48} height={5} rx={2.5} fill="#cdc7b8" />
      <ellipse cx={766} cy={872} rx={5} ry={9} fill="#a8a296" />
    </g>
    {/* vegetables laid out on banana leaves */}
    <Shadow x={872} y={894} rx={66} ry={9} o={0.22} />
    <Leaf x={866} y={890} w={128} rot={-4} />
    <g transform="translate(862, 888) scale(0.96)"><Veg /></g>
    {/* a basket of greens and gourd at the right front */}
    <Shadow x={1496} y={892} rx={58} ry={10} />
    <path d="M 1446 856 Q 1452 894 1474 894 L 1518 894 Q 1540 894 1546 856 Z" fill="#b8904a" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={1452 + i * 11} y1={858} x2={1470 + i * 6.6} y2={892} stroke="#7a5428" strokeWidth={2} />)}
    {[866, 877, 886].map((y) => <path key={y} d={`M ${1450 + (y - 856) * 0.4} ${y} Q 1496 ${y + 6} ${1542 - (y - 856) * 0.4} ${y}`} fill="none" stroke="#e4c476" strokeWidth={2.4} />)}
    {[[-30, -4, -40], [-10, -14, -8], [14, -12, 24], [30, -3, 50], [2, -4, 4]].map(([dx, dy, r], i) => (
      <g key={i} transform={`translate(${1496 + dx}, ${854 + dy}) rotate(${r})`}>
        <ellipse rx={20} ry={10} fill={i % 2 ? "#4e8228" : "#6a9c34"} />
        <path d="M -17 0 L 17 0" stroke="#b6d478" strokeWidth={1.6} />
      </g>
    ))}
    <ellipse cx={1484} cy={852} rx={26} ry={11} fill="#a8c25a" transform="rotate(-12 1484 852)" />
    <ellipse cx={1496} cy={856} rx={50} ry={8} fill="none" stroke="#d8b466" strokeWidth={5} />
  </g>
);
