/**
 * The andarmahal verandah of the Medinimandal vedic house, in perspective (library place 07): the lime-washed
 * house wall with its barred window and lamp niche, the kodi-borga ceiling, the red-oxide floor, the front brick
 * arcade with its thickness, the open side arch at the corner, and the shade the pillars throw (sun from the right).
 * Brick and cream mouldings as the series house and as places 08 and 16.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { BACK_CORNER, BACK_Y, CEIL_BACK, EYE, FRONT_CORNER, FRONT_Y, VPX, floorX, toFront } from "./ShrineGeo";

const TONES = ["#d59066", "#8e472c", "#c97c52", "#a2563a"];

/** brick courses with pale mortar and a few odd bricks, clipped by the caller */
const brickCourses = (x0: number, x1: number, y0: number, y1: number, seed: number, bw = 40, bh = 15) => {
  const out: React.ReactNode[] = [];
  let row = 0;
  for (let y = y0; y < y1; y += bh, row++) {
    out.push(<line key={`c${row}`} x1={x0} y1={y} x2={x1} y2={y} stroke="#e8cdab" strokeWidth={1.5} opacity={0.46} />);
    let i = 0;
    for (let x = x0 - (row % 2) * (bw / 2); x < x1; x += bw, i++) {
      const t = hash(seed + row * 41 + i * 7);
      if (t > 0.74) out.push(<rect key={`b${row}-${i}`} x={x + 1} y={y + 1.2} width={bw - 2.5} height={bh - 2.4} fill={TONES[(row + i) % 4]} opacity={0.62} />);
      out.push(<line key={`j${row}-${i}`} x1={x} y1={y} x2={x} y2={y + bh} stroke="#e8cdab" strokeWidth={1.3} opacity={0.36} />);
    }
  }
  return out;
};

/* ---------------------------------------------------------------- the house wall at the back of the verandah */

export const ShrineBackWall: React.FC = () => {
  const uid = `sbw${useId().replace(/:/g, "")}`;
  const x0 = -900;
  const x1 = BACK_CORNER + 6;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-lime`} gradientUnits="userSpaceOnUse" x1={0} y1={CEIL_BACK} x2={0} y2={BACK_Y}>
          <stop offset="0%" stopColor="#d9bd8e" />
          <stop offset="45%" stopColor="#ead3a6" />
          <stop offset="100%" stopColor="#dfc190" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <rect x={x0} y={CEIL_BACK} width={x1 - x0} height={BACK_Y - CEIL_BACK} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-clip)`}>
        <rect x={x0} y={CEIL_BACK} width={x1 - x0} height={BACK_Y - CEIL_BACK} fill={`url(#${uid}-lime)`} />
        {/* soft old lime: uneven washes */}
        {Array.from({ length: 34 }, (_, i) => (
          <ellipse key={i} cx={-760 + hash(i * 3) * 2020} cy={350 + hash(i * 5 + 1) * 400} rx={40 + hash(i * 7) * 90} ry={16 + hash(i * 9) * 44} fill={i % 2 ? "#fbeac4" : "#b8905c"} opacity={0.16} />
        ))}
        {/* places where the lime has fallen and the brick shows */}
        {[
          [214, 706, 62, 34],
          [1206, 520, 40, 56],
          [556, 392, 52, 24],
          [-150, 480, 70, 42],
        ].map(([px, py, w, h], i) => {
          const d = `M ${px - w} ${py - h * 0.2} L ${px - w * 0.5} ${py - h} L ${px + w * 0.2} ${py - h * 0.7} L ${px + w} ${py - h * 0.3} L ${px + w * 0.6} ${py + h * 0.5} L ${px + w * 0.1} ${py + h * 0.4} L ${px - w * 0.4} ${py + h} L ${px - w * 0.8} ${py + h * 0.4} Z`;
          return (
            <g key={i}>
              <clipPath id={`${uid}-p${i}`}>
                <path d={d} />
              </clipPath>
              <path d={d} fill="#b66a48" />
              <g clipPath={`url(#${uid}-p${i})`}>{brickCourses(px - w, px + w, py - h, py + h, 40 + i, 34, 13)}</g>
              <path d={d} fill="none" stroke="#fff0d0" strokeWidth={3} opacity={0.6} />
            </g>
          );
        })}
        <path d="M 1130 330 q 10 40 -6 66 q -8 22 10 44 M 380 330 q -8 26 6 52" fill="none" stroke="#8a6a42" strokeWidth={1.6} opacity={0.55} />
        {/* red-oxide dado with its cream line */}
        <rect x={x0} y={758} width={x1 - x0} height={BACK_Y - 758} fill="#9c4330" />
        <rect x={x0} y={752} width={x1 - x0} height={8} fill="#f4e6c8" />
        <rect x={x0} y={760} width={x1 - x0} height={5} fill="#4a1a0c" opacity={0.35} />
        {Array.from({ length: 22 }, (_, i) => (
          <ellipse key={i} cx={-740 + i * 94 + hash(i) * 40} cy={BACK_Y - 8 - hash(i * 3) * 26} rx={16 + hash(i * 5) * 28} ry={6 + hash(i * 7) * 10} fill={i % 3 ? "#5c2414" : "#c4745a"} opacity={0.28} />
        ))}
        {/* shade under the ceiling */}
        <rect x={x0} y={CEIL_BACK} width={x1 - x0} height={34} fill="#3a1c08" opacity={0.3} />
        <rect x={x0} y={CEIL_BACK + 34} width={x1 - x0} height={28} fill="#3a1c08" opacity={0.13} />
      </g>

      {/* barred window with folded shutters */}
      <g>
        <rect x={262} y={496} width={130} height={176} fill="#efdfbe" />
        <rect x={274} y={508} width={106} height={152} fill="#2a1608" />
        <path d="M 274 508 L 292 518 L 292 652 L 274 660 Z" fill="#8a6a44" />
        {[304, 328, 352].map((x) => (
          <g key={x}>
            <rect x={x} y={510} width={7} height={148} fill="#7a5030" />
            <rect x={x + 5} y={510} width={2} height={148} fill="#c89a62" />
          </g>
        ))}
        <rect x={274} y={576} width={106} height={7} fill="#6a4226" />
        {[212, 396].map((x) => (
          <g key={x}>
            <rect x={x} y={508} width={46} height={154} fill="#4e6a46" />
            {[0, 1].map((k) => <rect key={k} x={x + 8} y={518 + k * 72} width={30} height={60} fill="none" stroke="#2c4028" strokeWidth={3} />)}
            <rect x={x} y={508} width={46} height={5} fill="#8aa474" />
          </g>
        ))}
        <rect x={250} y={670} width={154} height={13} fill="#f4e6c8" />
        <rect x={256} y={683} width={142} height={7} fill="#5a3010" opacity={0.3} />
        <rect x={246} y={482} width={162} height={12} fill="#f4e6c8" />
      </g>

      {/* a small arched lamp niche (কুলুঙ্গি) right of the door */}
      <g>
        <path d="M 1124 666 L 1124 606 Q 1158 556 1192 606 L 1192 666 Z" fill="#6a3c1c" />
        <path d="M 1124 666 L 1124 606 Q 1158 556 1192 606 L 1192 666" fill="none" stroke="#f4e6c8" strokeWidth={8} />
        <path d="M 1129 662 L 1129 608 Q 1140 590 1150 586 L 1146 662 Z" fill="#a87040" />
        <rect x={1114} y={664} width={88} height={10} fill="#f4e6c8" />
        <path d="M 1146 664 Q 1138 650 1148 640 L 1172 640 Q 1182 650 1174 664 Z" fill="#b4552e" />
        <ellipse cx={1160} cy={640} rx={14} ry={3.4} fill="#d87a4a" />
      </g>
    </g>
  );
};

/* ---------------------------------------------------------------- ceiling */

export const ShrineCeiling: React.FC = () => {
  const uid = `scl${useId().replace(/:/g, "")}`;
  const x0 = -900;
  const edge = FRONT_CORNER - 10;
  return (
    <g clipPath={`url(#${uid}-in)`}>
      <clipPath id={`${uid}-in`}>
        <rect x={x0} y={120} width={edge - x0} height={CEIL_BACK + 8 - 120} />
      </clipPath>
      <path d={`M ${x0} 120 L ${edge} 120 L ${edge} 250 L ${BACK_CORNER} ${CEIL_BACK} L ${x0} ${CEIL_BACK} Z`} fill="#6a4226" />
      {/* joists running from the front toward the back wall */}
      {Array.from({ length: 24 }, (_, i) => {
        const xb = -760 + i * 88;
        if (xb > BACK_CORNER - 10) return null;
        const k = 2.4;
        const fx = (x: number) => VPX + (x - VPX) * k;
        const fy = EYE + (CEIL_BACK - EYE) * k;
        return (
          <g key={i}>
            <path d={`M ${xb} ${CEIL_BACK} L ${xb + 20} ${CEIL_BACK} L ${fx(xb + 20)} ${fy} L ${fx(xb)} ${fy} Z`} fill="#3e200e" />
            <path d={`M ${xb + 20} ${CEIL_BACK} L ${fx(xb + 20)} ${fy}`} stroke="#a8743e" strokeWidth={2.4} opacity={0.65} />
          </g>
        );
      })}
      {/* wall plate */}
      <rect x={x0} y={CEIL_BACK - 7} width={BACK_CORNER - x0 + 8} height={13} fill="#3a1c0a" />
      <rect x={x0} y={CEIL_BACK - 7} width={BACK_CORNER - x0 + 8} height={3} fill="#b4804a" opacity={0.7} />
    </g>
  );
};

/* ---------------------------------------------------------------- floor and plinth */

export const ShrineFloor: React.FC = () => {
  const uid = `sfl${useId().replace(/:/g, "")}`;
  const floor = `M -1100 ${BACK_Y} L ${BACK_CORNER} ${BACK_Y} L ${FRONT_CORNER} ${FRONT_Y} L -1100 ${FRONT_Y} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-red`} gradientUnits="userSpaceOnUse" x1={0} y1={BACK_Y} x2={0} y2={FRONT_Y}>
          <stop offset="0%" stopColor="#8c3a28" />
          <stop offset="100%" stopColor="#b25a3c" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} gradientUnits="userSpaceOnUse" x1={700} y1={0} x2={1430} y2={0}>
          <stop offset="0%" stopColor="#ffc880" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffdca0" stopOpacity={0.4} />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <path d={floor} />
        </clipPath>
      </defs>
      <path d={floor} fill={`url(#${uid}-red)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {/* the polished floor's seams run to the eye point */}
        {Array.from({ length: 26 }, (_, i) => {
          const xb = -900 + i * 112;
          return <path key={i} d={`M ${xb} ${BACK_Y} L ${floorX(xb, FRONT_Y)} ${FRONT_Y}`} stroke="#5e2214" strokeWidth={2} opacity={0.34} />;
        })}
        {[862, 884, 913, 950].map((y) => (
          <g key={y}>
            <line x1={-1100} y1={y} x2={1500} y2={y} stroke="#5e2214" strokeWidth={2} opacity={0.34} />
            <line x1={-1100} y1={y + 2.4} x2={1500} y2={y + 2.4} stroke="#e49a74" strokeWidth={1.2} opacity={0.28} />
          </g>
        ))}
        {Array.from({ length: 46 }, (_, i) => (
          <ellipse key={i} cx={-500 + hash(i * 3 + 1) * 1960} cy={852 + hash(i * 5) * 128} rx={22 + hash(i) * 66} ry={3 + hash(i * 7) * 7} fill={i % 2 ? "#d87c58" : "#6a2616"} opacity={0.18} />
        ))}
        <rect x={700} y={BACK_Y} width={800} height={FRONT_Y - BACK_Y} fill={`url(#${uid}-sun)`} />
        {/* shade at the foot of the wall */}
        <rect x={-1100} y={BACK_Y} width={2400} height={9} fill="#2e0e04" opacity={0.38} />
      </g>
    </g>
  );
};

/** The shade of the three pillars on the floor and up the wall; the sun stands to the right. */
export const ShrineShadows: React.FC = () => {
  const uid = `ssh${useId().replace(/:/g, "")}`;
  return (
    <g fill="#2c0c06">
      <defs>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={3.2} />
        </filter>
      </defs>
      <g filter={`url(#${uid}-soft)`}>
        {/* sunlight falling in between the pillars, slanting back from the right */}
        <path d={`M 1180 ${FRONT_Y - 4} L 1350 ${FRONT_Y - 4} L 1066 ${BACK_Y} L 944 ${BACK_Y} Z`} fill="#ffdc9a" opacity={0.2} />
        <path d={`M 1448 ${FRONT_Y - 14} L 1436 ${FRONT_Y - 40} L 1222 ${BACK_Y} L 1182 ${BACK_Y} Z`} fill="#ffdc9a" opacity={0.24} />
        <path d={`M 20 ${FRONT_Y - 4} L 140 ${FRONT_Y - 4} L -102 ${BACK_Y} L -190 ${BACK_Y} Z`} fill="#ffdc9a" opacity={0.16} />
        {/* front corner pillar */}
        <path d={`M 1364 ${FRONT_Y - 4} L 1452 ${FRONT_Y - 16} L 1176 ${BACK_Y} L 1082 ${BACK_Y} Z`} opacity={0.54} />
        <path d={`M 1082 ${BACK_Y} L 1176 ${BACK_Y} L 1150 700 L 1060 722 Z`} opacity={0.26} />
        {/* left pillar */}
        <path d={`M 150 ${FRONT_Y - 4} L 238 ${FRONT_Y - 14} L 2 ${BACK_Y} L -92 ${BACK_Y} Z`} opacity={0.5} />
        <path d={`M -92 ${BACK_Y} L 2 ${BACK_Y} L -24 690 L -112 712 Z`} opacity={0.18} />
        {/* the back corner pillar */}
        <path d={`M ${BACK_CORNER - 46} ${BACK_Y + 4} L ${BACK_CORNER + 6} ${BACK_Y + 4} L ${BACK_CORNER - 84} ${BACK_Y} Z`} opacity={0.34} />
        {/* the front arcade's own shade along the lip of the floor */}
        <path d={`M -900 ${BACK_Y} L -560 ${BACK_Y} L -420 ${FRONT_Y} L -900 ${FRONT_Y} Z`} opacity={0.26} />
      </g>
    </g>
  );
};

/** The brick plinth under the front edge, its lime coping and two steps down in front of the door. */
export const ShrinePlinth: React.FC = () => {
  const uid = `spl${useId().replace(/:/g, "")}`;
  const foot = 1042;
  const x1 = FRONT_CORNER + 12;
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-clip`}>
          <rect x={-1100} y={FRONT_Y} width={x1 + 1100} height={foot - FRONT_Y} />
        </clipPath>
      </defs>
      <rect x={-1100} y={FRONT_Y} width={x1 + 1100} height={foot - FRONT_Y} fill="#a65c40" />
      <g clipPath={`url(#${uid}-clip)`}>
        {brickCourses(-1100, x1, FRONT_Y + 10, foot, 71, 42, 14)}
        <rect x={-1100} y={foot - 12} width={x1 + 1100} height={12} fill="#44501e" opacity={0.4} />
        {Array.from({ length: 20 }, (_, i) => (
          <ellipse key={i} cx={-460 + i * 104 + hash(i) * 50} cy={foot - 4 - hash(i * 3) * 8} rx={14 + hash(i * 5) * 30} ry={4 + hash(i * 7) * 5} fill="#62802e" opacity={0.78} />
        ))}
      </g>
      <rect x={-1100} y={FRONT_Y - 4} width={x1 + 1106} height={13} fill="#efdfc0" />
      <rect x={-1100} y={FRONT_Y - 4} width={x1 + 1106} height={3.5} fill="#fff6e0" />
      <rect x={-1100} y={FRONT_Y + 9} width={x1 + 1100} height={7} fill="#3a1608" opacity={0.38} />
      {[90, 438, 1190].map((x, i) => <path key={i} d={`M ${x} ${FRONT_Y + 9} l ${18 + i * 4} 0 l -8 -9 Z`} fill="#a65c40" />)}
      {/* the open side's coping running back to the corner */}
      <path d={`M ${BACK_CORNER} ${BACK_Y} L ${FRONT_CORNER} ${FRONT_Y} L ${FRONT_CORNER + 14} ${FRONT_Y} L ${BACK_CORNER + 9} ${BACK_Y} Z`} fill="#efdfc0" />
      <path d={`M ${BACK_CORNER + 9} ${BACK_Y} L ${FRONT_CORNER + 14} ${FRONT_Y} L ${FRONT_CORNER + 24} ${FRONT_Y + 4} L ${BACK_CORNER + 14} ${BACK_Y + 2} Z`} fill="#5a2a14" opacity={0.55} />
      {/* steps */}
      {[0, 1].map((i) => {
        const y = FRONT_Y + 18 + i * 32;
        const a = 664 - i * 30;
        const b = 1030 + i * 30;
        return (
          <g key={i}>
            <path d={`M ${a} ${y} L ${b} ${y} L ${b + 12} ${y + 15} L ${a - 12} ${y + 15} Z`} fill="#e4d0ac" />
            <path d={`M ${a} ${y} L ${b} ${y}`} stroke="#fff4da" strokeWidth={2.6} />
            <rect x={a - 12} y={y + 15} width={b - a + 24} height={18} fill="#9c5238" />
            {Array.from({ length: Math.ceil((b - a + 24) / 40) }, (_, k) => <line key={k} x1={a - 12 + k * 40} y1={y + 15} x2={a - 12 + k * 40} y2={y + 33} stroke="#e8cdab" strokeWidth={1.4} opacity={0.5} />)}
            <path d={`M ${a - 12} ${y + 33} L ${b + 12} ${y + 33}`} stroke="#33200c" strokeWidth={5} opacity={0.4} />
            <path d={`M ${a + 70 + i * 140} ${y} l 20 0 l -7 9 Z`} fill="#b97c5a" />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------------------------------------------------------- the open side arch and the pillars */

/** One square brick pillar: shaded left face (thickness), front face, sunlit right edge, cream base and capital. */
const Pillar: React.FC<{ x: number; w: number; base: number; cap: number; k: number; seed: number }> = ({ x, w, base, cap, k, seed }) => {
  const uid = `spr${useId().replace(/:/g, "")}`;
  const side = 24 * k;
  const bh = 34 * k;
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-all`}>
          <rect x={x} y={cap} width={w} height={base - cap} />
        </clipPath>
      </defs>
      <ellipse cx={x + w * 0.35} cy={base + 2} rx={w * 0.8} ry={7 * k} fill="#2a0c02" opacity={0.36} />
      {/* left face receding */}
      <path d={`M ${x - side} ${base - 11 * k} L ${x} ${base} L ${x} ${cap} L ${x - side} ${cap + 8 * k} Z`} fill="#7c3e28" />
      {Array.from({ length: Math.floor((base - cap) / (15 * k)) }, (_, i) => (
        <path key={i} d={`M ${x - side} ${cap + 8 * k + i * 15 * k} L ${x} ${cap + i * 15 * k}`} stroke="#d8ae8c" strokeWidth={1.2} opacity={0.34} />
      ))}
      <rect x={x} y={cap} width={w} height={base - cap} fill="#bd7050" />
      <g clipPath={`url(#${uid}-all)`}>
        {brickCourses(x, x + w, cap, base, seed, 40 * k, 15 * k)}
        <rect x={x + w * 0.76} y={cap} width={w * 0.24} height={base - cap} fill="#ffd29a" opacity={0.34} />
        <rect x={x} y={cap} width={w * 0.16} height={base - cap} fill="#401804" opacity={0.2} />
      </g>
      <line x1={x + w} y1={cap} x2={x + w} y2={base} stroke="#f6cc9c" strokeWidth={2.6} />
      {/* plinth block */}
      <path d={`M ${x - side - 7 * k} ${base - bh - 11 * k} L ${x - 8 * k} ${base - bh} L ${x - 8 * k} ${base} L ${x - side - 7 * k} ${base - 11 * k} Z`} fill="#b29a78" />
      <rect x={x - 8 * k} y={base - bh} width={w + 16 * k} height={bh} fill="#e6d4b0" />
      <rect x={x - 8 * k} y={base - bh} width={w + 16 * k} height={4 * k} fill="#fff4da" />
      <rect x={x - 8 * k} y={base - 10 * k} width={w + 16 * k} height={10 * k} fill="#8a5a34" opacity={0.32} />
      {/* capital */}
      <rect x={x} y={cap + 22 * k} width={w} height={9 * k} fill="#3a1606" opacity={0.3} />
      <path d={`M ${x - side - 8 * k} ${cap + 10 * k} L ${x - 10 * k} ${cap + 2 * k} L ${x - 10 * k} ${cap + 24 * k} L ${x - side - 8 * k} ${cap + 30 * k} Z`} fill="#b29a78" />
      <rect x={x - 10 * k} y={cap} width={w + 20 * k} height={13 * k} fill="#f4e6c8" />
      <rect x={x - 5 * k} y={cap + 13 * k} width={w + 10 * k} height={10 * k} fill="#ddc49c" />
    </g>
  );
};

/** The arch over the verandah's open side, seen at a slant, and the corner pillar at the back. */
export const ShrineSideArch: React.FC = () => {
  const front = toFront(BACK_CORNER, 430)[0];
  const d = `M ${BACK_CORNER - 40} 250 L ${front} 150 L ${front} 424 C ${front - 8} 330 ${front - 70} 262 ${front - 112} 268 C ${front - 154} 276 ${BACK_CORNER + 10} 342 ${BACK_CORNER + 4} 436 L ${BACK_CORNER - 40} 436 Z`;
  return (
    <g>
      <path d={d} fill="#9a523a" />
      <path d={`M ${front - 4} 424 C ${front - 12} 330 ${front - 70} 262 ${front - 112} 268 C ${front - 154} 276 ${BACK_CORNER + 10} 342 ${BACK_CORNER + 4} 436`} fill="none" stroke="#e0c6a0" strokeWidth={11} />
      <path d={`M ${front - 8} 430 C ${front - 18} 342 ${front - 72} 278 ${front - 112} 283 C ${front - 148} 290 ${BACK_CORNER + 18} 348 ${BACK_CORNER + 14} 436`} fill="none" stroke="#54230f" strokeWidth={8} opacity={0.7} />
      <Pillar x={BACK_CORNER - 48} w={56} base={BACK_Y + 5} cap={426} k={0.74} seed={53} />
    </g>
  );
};

/** The front arcade: two brick pillars, the broad arch with its soffit, the cornice and the parapet. */
export const ShrineFrontArcade: React.FC = () => {
  const uid = `sfa${useId().replace(/:/g, "")}`;
  const end = FRONT_CORNER + 36;
  const TOP = 142;
  // clear openings between the pillars: [left, right]
  const bays: Array<[number, number]> = [[-790, 158], [244, 1360]];
  const SPRING = 424;
  const CROWN = 222;
  const arch = (a: number, b: number, drop = 0) => {
    const rx = (b - a) / 2;
    const ry = SPRING - CROWN;
    return `M ${a} ${SPRING + drop} C ${a} ${SPRING - ry * 0.7 + drop} ${a + rx * 0.42} ${CROWN + drop} ${a + rx} ${CROWN + drop} C ${b - rx * 0.42} ${CROWN + drop} ${b} ${SPRING - ry * 0.7 + drop} ${b} ${SPRING + drop}`;
  };
  const face = `M -1100 ${TOP} L ${end} ${TOP} L ${end} ${SPRING + 4} L 1360 ${SPRING + 4} ${bays
    .slice()
    .reverse()
    .map(([a, b]) => {
      const rx = (b - a) / 2;
      const ry = SPRING - CROWN;
      return `L ${b} ${SPRING + 4} L ${b} ${SPRING} C ${b} ${SPRING - ry * 0.7} ${b - rx * 0.42} ${CROWN} ${a + rx} ${CROWN} C ${a + rx * 0.42} ${CROWN} ${a} ${SPRING - ry * 0.7} ${a} ${SPRING} L ${a} ${SPRING + 4}`;
    })
    .join(" ")} L -1100 ${SPRING + 4} Z`;
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-face`}>
          <path d={face} />
        </clipPath>
      </defs>
      {/* soffit: the arch's own thickness, seen from below */}
      {bays.map(([a, b]) => (
        <g key={a}>
          <path d={arch(a, b, 17)} fill="none" stroke="#6a3018" strokeWidth={34} />
          <path d={arch(a, b, 33)} fill="none" stroke="#d29468" strokeWidth={5} opacity={0.85} />
        </g>
      ))}
      <path d={face} fill="#bd7050" />
      <g clipPath={`url(#${uid}-face)`}>
        {brickCourses(-1100, end, TOP, SPRING + 6, 7)}
        <rect x={-1100} y={TOP} width={end + 1100} height={34} fill="#3a1404" opacity={0.26} />
        {[-300, 180, 520, 1010, 1330].map((x, i) => (
          <path key={i} d={`M ${x} 172 q ${5 + i} 30 -3 ${56 + hash(i + 2) * 46}`} fill="none" stroke="#54240e" strokeWidth={7} opacity={0.2} strokeLinecap="round" />
        ))}
        {[[420, 196], [1204, 214], [-90, 210]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={50} ry={18} fill="#f0dcbc" opacity={0.2} />)}
      </g>
      {bays.map(([a, b]) => (
        <g key={a}>
          <path d={arch(a - 3, b + 3, -5)} fill="none" stroke="#f2e2c2" strokeWidth={13} />
          <path d={arch(a - 3, b + 3, -5)} fill="none" stroke="#9a5030" strokeWidth={13} strokeDasharray="2.5 22" opacity={0.6} />
        </g>
      ))}
      {/* cornice, dentils, parapet */}
      <rect x={-1100} y={TOP + 2} width={end + 1112} height={18} fill="#331004" opacity={0.34} />
      <rect x={-1100} y={TOP - 20} width={end + 1120} height={14} fill="#f6e8c8" />
      <rect x={-1100} y={TOP - 6} width={end + 1112} height={10} fill="#d8c29c" />
      {Array.from({ length: Math.floor((end + 600) / 28) }, (_, i) => <rect key={i} x={-600 + i * 28} y={TOP + 4} width={13} height={11} fill="#d09a72" />)}
      <rect x={-1100} y={TOP - 62} width={end + 1100} height={42} fill="#b36a48" />
      {brickCourses(-1100, end, TOP - 62, TOP - 22, 19, 36, 13)}
      <rect x={-1100} y={TOP - 74} width={end + 1108} height={13} rx={2} fill="#ead8b6" />
      <rect x={-1100} y={TOP - 74} width={end + 1108} height={3} fill="#fff4da" />
      {[130, 610, 1090].map((x, i) => <path key={i} d={`M ${x} ${TOP - 74} l ${22 + i * 5} 0 l -9 9 Z`} fill="#a8664a" />)}
      {/* the turned end of the roof catches the sun */}
      <path d={`M ${end} ${TOP + 4} L ${end + 18} ${TOP + 14} L ${end + 18} ${SPRING - 4} L ${end} ${SPRING + 4} Z`} fill="#e0a276" />
      {/* a young fig rooted in the old parapet, as on the house elsewhere */}
      <g transform={`translate(${end - 70}, ${TOP - 72})`}>
        <path d="M 0 0 q 2 -18 -10 -30 M 0 -8 q 14 -10 22 -22" fill="none" stroke="#5c6a2c" strokeWidth={3} />
        {[[-14, -32, -30], [-3, -26, 20], [23, -31, 40], [11, -17, 70], [-17, -17, -70], [6, -34, 5]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={10} ry={5.6} fill={i % 2 ? "#6c9440" : "#52782e"} transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>

      <Pillar x={160} w={84} base={FRONT_Y + 1} cap={SPRING - 2} k={1} seed={11} />
      <Pillar x={-860} w={84} base={FRONT_Y + 1} cap={SPRING - 2} k={1} seed={17} />
      <Pillar x={1362} w={96} base={FRONT_Y + 1} cap={SPRING - 2} k={1} seed={23} />
    </g>
  );
};
