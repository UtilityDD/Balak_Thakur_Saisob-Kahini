/**
 * Ujanchar village lane: the built things. A humble mud hut with a do-chala thatch roof (character scale), a split
 * bamboo fence that can run straight or recede in perspective, and the big haystack on the path's back edge.
 * Sun from the right. Origins are at the ground.
 */
import React, { useId } from "react";
import { hash, lerp, noise1 } from "../../cinematic/core/anim";
import { BambooBar, BambooPost, MudMottle } from "../SvgRooms";

export type HutProps = {
  /** centre of the front wall and the ground line */
  x: number;
  y: number;
  /** front wall width */
  w: number;
  wallH?: number;
  /** door centre, from the wall's centre */
  door?: number;
  doorH?: number;
  /** window centres, from the wall's centre */
  windows?: number[];
  /** which end shows its gable wall */
  end?: "left" | "right";
  seed?: number;
  /** khar (thatch), or old corrugated tin on bamboo rafters */
  roofKind?: "khar" | "tin";
  /** mud, or woven split-bamboo matting */
  wallKind?: "mud" | "bamboo";
};

export const LaneHut: React.FC<HutProps> = ({ x, y, w, wallH = 318, door = 0, doorH = 296, windows = [], end = "right", seed = 1, roofKind = "khar", wallKind = "mud" }) => {
  const tin = roofKind === "tin";
  const uid = `lh${useId().replace(/:/g, "")}`;
  const half = w / 2;
  const plinth = 30;
  const base = -plinth;
  const wt = base - wallH;
  const dir = end === "right" ? 1 : -1;
  const side = 92;
  const ex = dir * half;
  const eaveY = wt + 30;
  const ridgeY = wt - 128;
  // the front slope overhangs far at the plain end and stops just past the wall corner at the gable end
  const L = -half - (dir === 1 ? 74 : 34);
  const R = half + (dir === 1 ? 34 : 74);
  /** ridge ends */
  const TL = L + (dir === 1 ? 74 : 30);
  const TR = R - (dir === 1 ? 30 : 74);
  const roof = `M ${L} ${eaveY + 16} Q 0 ${eaveY - 30} ${R} ${eaveY + 16} L ${TR} ${ridgeY + 30} Q 0 ${ridgeY - 6} ${TL} ${ridgeY + 30} Z`;
  // gable end: apex under the ridge end, and the far eave corner beyond the end wall
  const apex = { x: dir === 1 ? TR : TL, y: ridgeY + 30 };
  const back = { x: dir * (half + side + 30), y: eaveY - 8 };
  const front = { x: dir === 1 ? R : L, y: eaveY + 16 };
  const eaveAt = (t: number) => eaveY + 16 - 92 * t * (1 - t);
  const dw = 124;
  const dTop = base - doorH;
  const lit = dir === 1;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bd9562" />
          <stop offset="62%" stopColor="#c59a66" />
          <stop offset="100%" stopColor="#a87a4c" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1e08" stopOpacity={0.24} />
          <stop offset="55%" stopColor="#ffd890" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffdc98" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={`${uid}-shade`} gradientUnits="userSpaceOnUse" x1="0" y1={wt} x2="0" y2={wt + 122}>
          <stop offset="0%" stopColor="#1e0e02" stopOpacity={0.62} />
          <stop offset="52%" stopColor="#1e0e02" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#1e0e02" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-thatch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcbc72" />
          <stop offset="45%" stopColor="#c9a35a" />
          <stop offset="100%" stopColor="#9c773a" />
        </linearGradient>
        <linearGradient id={`${uid}-roofsun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2204" stopOpacity={0.34} />
          <stop offset="52%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0b4" stopOpacity={0.34} />
        </linearGradient>
        <clipPath id={`${uid}-clip`}><path d={roof} /></clipPath>
        <pattern id={`${uid}-weave`} width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="#b49258" />
          <rect x="0" y="0" width="13" height="13" fill="#caa86a" />
          <rect x="13" y="13" width="13" height="13" fill="#c29e60" />
          <path d="M 0 4 H 13 M 0 9 H 13 M 13 17 H 26 M 13 22 H 26 M 17 0 V 13 M 22 0 V 13 M 4 13 V 26 M 9 13 V 26" stroke="#7e5e30" strokeWidth="1.6" />
        </pattern>
      </defs>
      {/* ground shadow, thrown to the left */}
      <ellipse cx={-34} cy={4} rx={half + side + 30} ry={17} fill="#34260c" opacity={0.3} />
      {/* gable end: the wall has depth */}
      <path d={`M ${ex} ${base} L ${ex + dir * side} ${base - 22} L ${ex + dir * side} ${wt - 6} L ${apex.x + dir * 6} ${apex.y + 14} L ${ex} ${wt} Z`} fill={lit ? "#d0a672" : "#856040"} />
      <MudMottle x={dir === 1 ? ex : ex - side} y={wt + 20} w={side} h={wallH - 44} seed={seed + 31} />
      {[wt + 24, base - 148].map((yy) => (
        <path key={yy} d={`M ${ex} ${yy} L ${ex + dir * side} ${yy - 13}`} stroke="#9c7c42" strokeWidth={7} opacity={0.85} />
      ))}
      <rect x={ex + dir * side * 0.5 - 22} y={base - 208} width={42} height={42} fill="#2a1a0c" />
      {[0, 1, 2].map((i) => <BambooBar key={i} x={ex + dir * side * 0.5 - 18 + i * 14} y={base - 208} h={42} seed={seed + i} />)}
      <path d={`M ${ex} ${wt} L ${ex + dir * side} ${wt + 6} L ${ex + dir * side} ${wt + 72} L ${ex} ${wt + 78} Z`} fill="#241004" opacity={0.34} />
      {/* gable-end mud plinth */}
      <path d={`M ${ex} ${base} L ${ex + dir * (side + 12)} ${base - 22} L ${ex + dir * (side + 16)} ${-18} L ${ex + dir * 18} 2 Z`} fill={lit ? "#b88a58" : "#755232"} />
      {/* front wall */}
      <path d={`M ${-half} ${base} C ${-half - 3} ${base - wallH * 0.5} ${-half + 2} ${wt + 40} ${-half} ${wt} L ${half} ${wt} C ${half - 2} ${wt + 60} ${half + 3} ${base - wallH * 0.4} ${half} ${base} Z`} fill={`url(#${uid}-mud)`} />
      <MudMottle x={-half} y={wt} w={w} h={wallH} seed={seed} />
      {wallKind === "bamboo" && (
        <g>
          <rect x={-half + 2} y={wt} width={w - 4} height={wallH - 4} fill={`url(#${uid}-weave)`} />
          {[0.34, 0.67].map((t) => <rect key={t} x={-half} y={wt + wallH * t} width={w} height={8} fill="#8a6a34" />)}
          {Array.from({ length: Math.floor(w / 92) }, (_, i) => <rect key={`v${i}`} x={-half + 46 + i * 92} y={wt} width={7} height={wallH} fill="#a8884a" opacity={0.85} />)}
        </g>
      )}
      <rect x={-half} y={wt} width={w} height={wallH} fill={`url(#${uid}-sun)`} />
      {/* splash stain and hand-smeared skirting at the foot */}
      <path d={`M ${-half} ${base} L ${-half} ${base - 44} Q ${-half * 0.4} ${base - 58} 0 ${base - 46} T ${half} ${base - 50} L ${half} ${base} Z`} fill="#8a5c36" opacity={0.42} />
      {/* bamboo wall tie */}
      <path d={`M ${-half + 4} ${wt + 108} Q 0 ${wt + 103} ${half - 4} ${wt + 106}`} fill="none" stroke="#a8884a" strokeWidth={6} opacity={0.75} />
      {/* windows: dark hole, wooden sill and lintel, bamboo bars */}
      {windows.map((wx, n) => (
        <g key={wx} transform={`translate(${wx}, ${base - 196})`}>
          <rect x={-48} y={-4} width={96} height={82} fill="#7c5430" opacity={0.7} />
          <rect x={-40} y={2} width={80} height={70} fill="#1c1008" />
          {[0, 1, 2, 3].map((i) => <BambooBar key={i} x={-29 + i * 17} y={4} h={66} seed={seed + n + i} />)}
          <rect x={-52} y={-8} width={104} height={11} rx={2} fill="#6b4528" />
          <rect x={-52} y={70} width={104} height={11} rx={2} fill="#7a5232" />
          <rect x={-52} y={81} width={104} height={7} fill="#2a1608" opacity={0.28} />
        </g>
      ))}
      {/* door: deep reveal, plank leaf swung in, heavy frame, mud step */}
      <g transform={`translate(${door}, 0)`}>
        <rect x={-dw / 2} y={dTop} width={dw} height={doorH} fill="#1a0f07" />
        <path d={`M ${-dw / 2} ${dTop} L ${-dw / 2 + 46} ${dTop + 16} L ${-dw / 2 + 46} ${base - 12} L ${-dw / 2} ${base} Z`} fill="#6e4a2a" />
        {[14, 30].map((px) => <path key={px} d={`M ${-dw / 2 + px} ${dTop + 8 + px * 0.2} L ${-dw / 2 + px} ${base - 6}`} stroke="#432a14" strokeWidth={2.4} />)}
        {[dTop + 62, base - 76].map((yy) => <path key={yy} d={`M ${-dw / 2 + 2} ${yy} L ${-dw / 2 + 44} ${yy + 5}`} stroke="#8a6238" strokeWidth={7} />)}
        <rect x={-dw / 2 - 12} y={dTop - 4} width={13} height={doorH + 4} fill="#6b4528" />
        <rect x={dw / 2 - 1} y={dTop - 4} width={13} height={doorH + 4} fill="#7e5634" />
        <rect x={-dw / 2 - 22} y={dTop - 16} width={dw + 44} height={16} rx={2} fill="#68421f" />
        <rect x={-dw / 2 - 20} y={dTop - 15} width={dw + 40} height={4} fill="#a87c4c" opacity={0.8} />
      </g>
      {/* corner and middle bamboo posts */}
      <BambooPost x={-half + 6} top={wt - 4} bot={base + 4} seed={seed + 3} />
      <BambooPost x={half - 6} top={wt - 4} bot={base + 4} seed={seed + 8} />
      <rect x={-half - 4} y={wt} width={w + 8} height={122} fill={`url(#${uid}-shade)`} />
      {/* low mud plinth with a worn lip, and the step */}
      <path d={`M ${-half - 16} ${base} L ${half + 16} ${base} L ${half + 24} 2 Q 0 8 ${-half - 24} 2 Z`} fill="#a8794a" />
      <path d={`M ${-half - 16} ${base} L ${half + 16} ${base} L ${half + 14} ${base + 7} Q 0 ${base + 10} ${-half - 14} ${base + 7} Z`} fill="#cfa772" />
      <MudMottle x={-half - 14} y={base + 4} w={w + 28} h={28} seed={seed + 17} />
      <path d={`M ${door - 82} ${-13} L ${door + 82} ${-13} L ${door + 94} 8 L ${door - 94} 8 Z`} fill="#b68a58" />
      <path d={`M ${door - 82} ${-13} L ${door + 82} ${-13} L ${door + 84} ${-6} L ${door - 84} ${-6} Z`} fill="#d6b07a" />
      {/* the far slope's edge, then the near slope */}
      <path d={`M ${TL - 2} ${ridgeY + 30} Q 0 ${ridgeY - 6} ${TR + 2} ${ridgeY + 30} L ${TR - 12} ${ridgeY + 14} Q 0 ${ridgeY - 26} ${TL + 12} ${ridgeY + 14} Z`} fill={tin ? "#566064" : "#8e6a32"} />
      {/* the far slope seen past the gable: its thick rake, down to the back eave corner */}
      <path d={`M ${apex.x} ${apex.y - 6} L ${back.x} ${back.y} L ${back.x - dir * 12} ${back.y + 20} L ${apex.x} ${apex.y + 24} Z`} fill={tin ? "#6a7478" : "#8a672e"} />
      <path d={`M ${apex.x} ${apex.y - 6} L ${back.x} ${back.y}`} stroke={tin ? "#b4bebc" : "#d6b264"} strokeWidth={7} strokeLinecap="round" />
      <path d={`M ${apex.x} ${apex.y + 24} L ${back.x - dir * 14} ${back.y + 22} L ${front.x} ${front.y + 12} Z`} fill="#241004" opacity={0.16} />
      {tin && <TinSheets uid={uid} roof={roof} L={L} R={R} TL={TL} TR={TR} ridgeY={ridgeY} eaveY={eaveY} eaveAt={eaveAt} seed={seed} />}
      {!tin && (<g>
      <path d={roof} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {Array.from({ length: Math.round(w * 0.7) }, (_, i) => {
          const t = hash(seed + i * 3.3);
          const v = hash(seed + i * 5.7);
          const px = lerp(L, R, t);
          const py = lerp(ridgeY - 26, eaveY + 4, v);
          const len = 20 + hash(i + seed) * 30;
          const slant = (t - 0.5) * 22;
          return <line key={i} x1={px} y1={py} x2={px + slant + (hash(i * 7) - 0.5) * 6} y2={py + len} stroke={["#ecd08a", "#8e6a30", "#b8924a", "#dcbc72"][i % 4]} strokeWidth={1.8} opacity={0.7} />;
        })}
        {/* layered courses of straw */}
        {[0.3, 0.58, 0.82].map((c) => {
          const lift = lerp(ridgeY, eaveY, c);
          return (
            <g key={c}>
              <path d={`M ${L} ${lift + 20} Q 0 ${lift - 28} ${R} ${lift + 20}`} fill="none" stroke="#6e4e1e" strokeWidth={6} opacity={0.34} />
              <path d={`M ${L} ${lift + 14} Q 0 ${lift - 34} ${R} ${lift + 14}`} fill="none" stroke="#f2d890" strokeWidth={3} opacity={0.4} />
            </g>
          );
        })}
        <path d={roof} fill={`url(#${uid}-roofsun)`} />
      </g>
      {/* thick eave with a ragged straw fringe */}
      <path d={`M ${L} ${eaveY + 16} Q 0 ${eaveY - 30} ${R} ${eaveY + 16} L ${R - 3} ${eaveY + 30} Q 0 ${eaveY - 14} ${L + 3} ${eaveY + 30} Z`} fill="#785522" />
      <path d={`M ${L} ${eaveY + 16} Q 0 ${eaveY - 30} ${R} ${eaveY + 16}`} fill="none" stroke="#e6c676" strokeWidth={4} opacity={0.85} />
      {Array.from({ length: Math.round(w / 9) }, (_, i) => {
        const t = (i + hash(seed + i)) / Math.round(w / 9);
        const px = lerp(L, R, t);
        const py = eaveAt(t) + 10;
        return <line key={i} x1={px} y1={py} x2={px + (hash(i * 3) - 0.5) * 7} y2={py + 13 + hash(i * 5 + seed) * 17} stroke={["#b48c46", "#8a662c", "#d2ae62"][i % 3]} strokeWidth={2.2} strokeLinecap="round" />;
      })}
      {/* ridge: a bound bamboo with straw ties */}
      <path d={`M ${TL} ${ridgeY + 28} Q 0 ${ridgeY - 8} ${TR} ${ridgeY + 28}`} fill="none" stroke="#7a5626" strokeWidth={13} strokeLinecap="round" />
      <path d={`M ${TL + 2} ${ridgeY + 24} Q 0 ${ridgeY - 12} ${TR - 2} ${ridgeY + 24}`} fill="none" stroke="#caa456" strokeWidth={4} strokeLinecap="round" />
      {[0.2, 0.4, 0.6, 0.8].map((t) => {
        const px = lerp(TL, TR, t);
        const py = ridgeY + 28 - 72 * t * (1 - t);
        return <path key={t} d={`M ${px - 8} ${py - 15} L ${px} ${py + 6} L ${px + 8} ${py - 15}`} fill="none" stroke="#e0c070" strokeWidth={3.4} strokeLinecap="round" />;
      })}
      </g>)}
      {/* rake edges of the roof */}
      <path d={`M ${L} ${eaveY + 18} L ${TL} ${ridgeY + 30}`} stroke={tin ? "#6e787a" : "#8a672e"} strokeWidth={11} strokeLinecap="round" />
      <path d={`M ${R} ${eaveY + 18} L ${TR} ${ridgeY + 30}`} stroke={tin ? "#b4bebc" : "#c9a458"} strokeWidth={11} strokeLinecap="round" />    </g>
  );
};

/** An old corrugated-tin roof face: ribs, rust patches and streaks, a sheet seam, bamboo rafter ends. */
const TinSheets: React.FC<{
  uid: string; roof: string; L: number; R: number; TL: number; TR: number; ridgeY: number; eaveY: number; eaveAt: (t: number) => number; seed: number;
}> = ({ uid, roof, L, R, TL, TR, ridgeY, eaveY, eaveAt, seed }) => (
  <g>
    <path d={roof} fill="#98a2a2" />
    <g clipPath={`url(#${uid}-clip)`}>
      {Array.from({ length: Math.ceil((R - L) / 22) + 1 }, (_, i) => {
        const px = L + i * 22;
        const slant = ((px - (L + R) / 2) / (R - L)) * 150;
        return (
          <g key={i}>
            <line x1={px - slant} y1={ridgeY - 30} x2={px + slant * 0.2} y2={eaveY + 34} stroke="#616c70" strokeWidth={6} opacity={0.72} />
            <line x1={px - slant + 7} y1={ridgeY - 30} x2={px + slant * 0.2 + 7} y2={eaveY + 34} stroke="#cfd8d6" strokeWidth={3.6} opacity={0.8} />
          </g>
        );
      })}
      {Array.from({ length: 15 }, (_, i) => {
        const px = lerp(L + 30, R - 30, hash(seed + i * 4.7));
        const py = lerp(ridgeY, eaveY - 20, hash(seed + i * 8.3));
        return (
          <g key={`r${i}`}>
            <ellipse cx={px} cy={py} rx={16 + hash(i) * 34} ry={9 + hash(i * 3) * 17} fill={i % 3 ? "#9a5a30" : "#7a4224"} opacity={0.42} />
            <rect x={px - 4} y={py} width={7} height={22 + hash(i * 5) * 50} rx={3} fill="#8a4a26" opacity={0.36} />
          </g>
        );
      })}
      <path d={`M ${L} ${eaveY - 44} Q 0 ${eaveY - 90} ${R} ${eaveY - 44}`} fill="none" stroke="#4e585c" strokeWidth={4} opacity={0.7} />
      <path d={roof} fill={`url(#${uid}-roofsun)`} />
    </g>
    <path d={`M ${L} ${eaveY + 17} Q 0 ${eaveY - 29} ${R} ${eaveY + 17}`} fill="none" stroke="#5c666a" strokeWidth={9} />
    <path d={`M ${L} ${eaveY + 13} Q 0 ${eaveY - 33} ${R} ${eaveY + 13}`} fill="none" stroke="#dde4e0" strokeWidth={3} />
    <path d={`M ${TL} ${ridgeY + 28} Q 0 ${ridgeY - 8} ${TR} ${ridgeY + 28}`} fill="none" stroke="#6e787a" strokeWidth={14} strokeLinecap="round" />
    <path d={`M ${TL + 2} ${ridgeY + 24} Q 0 ${ridgeY - 12} ${TR - 2} ${ridgeY + 24}`} fill="none" stroke="#cdd6d4" strokeWidth={4} strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, i) => {
      const t = (i + 0.5) / 9;
      return <circle key={i} cx={lerp(L, R, t)} cy={eaveAt(t) + 14} r={6} fill="#c6a056" stroke="#5a3c1c" strokeWidth={2} />;
    })}
  </g>
);

export type FencePt ={ x: number; y: number; h: number };

/**
 * Split-bamboo fence from a (near or left end) to b. Different end heights make it recede: the stakes then crowd
 * together toward the far end. `n` is the number of stakes.
 */
export const LaneFence: React.FC<{ a: FencePt; b: FencePt; n: number; seed?: number }> = ({ a, b, n, seed = 1 }) => {
  const r = b.h / a.h;
  const at = (t: number): FencePt & { k: number } => {
    const u = (t * r) / (1 - t + t * r);
    const h = lerp(a.h, b.h, u);
    return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), h, k: Math.min(1.1, h / 150) };
  };
  const posts = Math.max(2, Math.round(n / 7) + 1);
  const rail = (level: number, colour: string, wide: number, dy = 0) =>
    Array.from({ length: 20 }, (_, i) => {
      const p = at(i / 20);
      const q = at((i + 1) / 20);
      return <line key={`${level}${colour}${i}`} x1={p.x} y1={p.y - p.h * level + dy * p.k} x2={q.x} y2={q.y - q.h * level + dy * q.k} stroke={colour} strokeWidth={wide * (p.k + q.k) * 0.5} strokeLinecap="round" />;
    });
  return (
    <g>
      {Array.from({ length: 20 }, (_, i) => {
        const p = at((i + 0.5) / 20);
        const wd = Math.abs(at((i + 1) / 20).x - at(i / 20).x) * 0.62 + 8 * p.k;
        return <ellipse key={`sh${i}`} cx={p.x - 8 * p.k} cy={p.y + 2} rx={wd} ry={6 * p.k} fill="#2c3a14" opacity={0.2} />;
      })}
      {/* woven split-bamboo lattice behind the stakes */}
      {Array.from({ length: n }, (_, i) => {
        const p = at(i / n);
        const q = at(Math.min(1, (i + 2.4) / n));
        return (
          <g key={`x${i}`} strokeWidth={4 * p.k} opacity={0.92}>
            <line x1={p.x} y1={p.y - p.h * 0.08} x2={q.x} y2={q.y - q.h * 0.74} stroke="#8a6a34" />
            <line x1={p.x} y1={p.y - p.h * 0.74} x2={q.x} y2={q.y - q.h * 0.08} stroke="#a8884a" />
          </g>
        );
      })}
      {Array.from({ length: n + 1 }, (_, i) => {
        const p = at(i / n);
        const top = p.y - p.h * (0.82 + hash(seed + i) * 0.22);
        const lean = (hash(seed + i * 3) - 0.5) * 7 * p.k;
        const wd = (6 + hash(seed + i * 5) * 3) * p.k;
        return (
          <g key={`s${i}`} strokeLinecap="round">
            <line x1={p.x} y1={p.y + 1} x2={p.x + lean} y2={top} stroke={["#b2924e", "#9a7a3e", "#c2a25c"][i % 3]} strokeWidth={wd} />
            <line x1={p.x + wd * 0.2} y1={p.y - 2} x2={p.x + lean + wd * 0.2} y2={top + 3} stroke="#ead090" strokeWidth={wd * 0.28} opacity={0.7} />
          </g>
        );
      })}
      {[0.26, 0.64].map((lv) => (
        <g key={lv}>
          {rail(lv, "#7a5a2a", 10, 2)}
          {rail(lv, "#c6a056", 7)}
          {rail(lv, "#ecd494", 2, -2)}
        </g>
      ))}
      {Array.from({ length: posts }, (_, i) => {
        const p = at(i / (posts - 1));
        return (
          <g key={`p${i}`} transform={`translate(${p.x}, ${p.y}) scale(${p.k})`}>
            <BambooPost x={0} top={-170 - hash(seed + i) * 14} bot={3} lean={(hash(seed + i * 9) - 0.5) * 1.6} seed={seed + i} thin />
            {[0.26, 0.64].map((lv) => <path key={lv} d={`M -9 ${-150 * lv - 5} L 9 ${-150 * lv + 5} M -9 ${-150 * lv + 5} L 9 ${-150 * lv - 5}`} stroke="#4e3216" strokeWidth={2.4} />)}
          </g>
        );
      })}
    </g>
  );
};

/** The big haystack: layered courses of straw round a centre pole, tall enough to hide a crouching child. */
export const LaneHaystack: React.FC<{ x: number; y: number; f?: number }> = ({ x, y, f = 0 }) => {
  const uid = `hy${useId().replace(/:/g, "")}`;
  const body = "M -150 -6 C -178 -66 -158 -150 -112 -214 C -80 -264 -40 -300 0 -310 C 44 -300 86 -262 116 -212 C 160 -148 178 -64 150 -6 Q 0 14 -150 -6 Z";
  /** half width of the stack at height v (0 ground, 1 crown) */
  const halfAt = (v: number) => 166 * Math.sqrt(Math.max(0, 1 - Math.pow(v, 1.9)));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-hay`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#94722e" />
          <stop offset="48%" stopColor="#c8a252" />
          <stop offset="100%" stopColor="#ecce7a" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}><path d={body} /></clipPath>
      </defs>
      <ellipse cx={-44} cy={5} rx={196} ry={20} fill="#3a2a0c" opacity={0.34} />
      <line x1={0} y1={-290} x2={3} y2={-368} stroke="#5a3c1c" strokeWidth={11} strokeLinecap="round" />
      <line x1={2.6} y1={-292} x2={5.4} y2={-364} stroke="#a88248" strokeWidth={3} strokeLinecap="round" />
      <path d={body} fill={`url(#${uid}-hay)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {[0.2, 0.4, 0.6, 0.78].map((v) => {
          const hw = halfAt(v) + 12;
          return <path key={v} d={`M ${-hw} ${-v * 308 - 12} Q 0 ${-v * 308 + 34} ${hw} ${-v * 308 - 12}`} fill="none" stroke="#6e4e1a" strokeWidth={9} opacity={0.3} />;
        })}
        {Array.from({ length: 430 }, (_, i) => {
          const v = hash(i * 7 + 3);
          const u = (hash(i * 3 + 1) - 0.5) * 2;
          const px = u * (halfAt(v) + 4);
          const py = -v * 306;
          const len = 15 + hash(i) * 24;
          const tone = u > 0.2 ? ["#f8e096", "#d8b25c", "#a8822e"] : ["#d6b260", "#a07c30", "#745618"];
          return <line key={i} x1={px} y1={py} x2={px + u * len * 0.55 + (hash(i * 5) - 0.5) * 7} y2={py + len} stroke={tone[i % 3]} strokeWidth={2.1} strokeLinecap="round" opacity={0.82} />;
        })}
      </g>
      {/* straw ends breaking the outline */}
      {Array.from({ length: 74 }, (_, i) => {
        const v = hash(i * 11 + 5) * 0.96;
        const s = i % 2 ? 1 : -1;
        const px = s * (halfAt(v) * 0.97);
        const py = -v * 306;
        return <path key={i} d={`M ${px - s * 7} ${py - 6} q ${s * 9} ${5} ${s * (13 + hash(i) * 9)} ${13 + hash(i * 3) * 9}`} fill="none" stroke={s > 0 ? "#e2be66" : "#9a762c"} strokeWidth={2.2} strokeLinecap="round" />;
      })}
      {/* binding rope and thatched cap */}
      <path d="M -58 -268 Q 0 -246 60 -268" fill="none" stroke="#6a4a20" strokeWidth={6} />
      {Array.from({ length: 17 }, (_, i) => {
        const t = i / 16;
        return <line key={i} x1={(t - 0.5) * 22} y1={-318} x2={(t - 0.5) * 112} y2={-270 - Math.sin(t * Math.PI) * 4 + hash(i) * 14} stroke={i % 2 ? "#e8ca74" : "#a4802e"} strokeWidth={3} strokeLinecap="round" />;
      })}
      {/* loose straw spread round the foot */}
      {Array.from({ length: 70 }, (_, i) => {
        const px = (hash(i * 13) - 0.5) * 390;
        const py = -10 + hash(i * 17) * 28;
        const a = (hash(i * 19) - 0.5) * 11 + noise1(f * 0.02, i) * 0.6;
        return <line key={i} x1={px} y1={py} x2={px + 20} y2={py + a} stroke={i % 3 === 0 ? "#f0d484" : "#b48e3a"} strokeWidth={2} strokeLinecap="round" />;
      })}
    </g>
  );
};
