/**
 * KitchenLife — yard props for the vedic-house cook-room.
 * Firewood, a broom, a vegetable dala, and door-side flowers (joba, jui, shiuli).
 * Props and plants only. No people. SVG <g> only.
 *
 * `y` is the yard line (pass ROOM_GROUND). Every base sits on it.
 * Positions below are world x. This component is not translated.
 *
 * The door belongs to KitchenArch. With the arch origin at world x 60 the
 * opening is world x 820–970 (local 760–910), sill 48px above the yard
 * (local y -48). Balak stands in that opening, world (895, y - 48).
 * Charu kneels at the chulha, world (1160, y - 48). Both are inside the
 * clear band, so nothing in this file enters world x 820–1300.
 *
 *   firewood   world x 1836, span 1802–1870, on the open yard past the banana
 *   basket     world x 508,  span 470–546, set down along the wall
 *   joba       world x 708,  crown stays inside local x -28..26 (world 680–734)
 *   jui        world x 784,  s 0.66, right edge stays left of 810
 *   shiuli     world x 1344, s 0.80, left edge stays right of 1318
 *   broom      world x 1408, bristles 1390–1424, handle leans away from the clear band
 *
 * Plants breathe 1–2° from the root. The stack, the dala and the broom stay put.
 * Seed 111 is the kitchen seed (ridge / pale / dense use 111 / 112 / 113).
 */
import React from "react";
import { noise1 } from "../../cinematic/core/anim";
import { GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";
import { JuiShrub, ShiuliShrub } from "../VillageYardLife";

const INK = "#3A2618";

const C = {
  shadow: "#1c140c",
  bark: "#6a4424",
  barkHi: "#a07848",
  barkLo: "#4a3018",
  cut: "#e6cfa0",
  ring: "#c4a06a",
  heart: "#a07840",
  jute: "#8a6840",
  juteHi: "#d4b07a",
  straw: "#c9a85e",
  strawLo: "#8a6234",
  cane: "#d4b072",
  caneHi: "#e8cc90",
  caneLo: "#6e4c28",
  leaf: "#2f6a30",
  leafHi: "#4a8a3c",
  stem: "#5a4028",
  begun: "#6a3870",
  begunHi: "#9a68a0",
  potol: "#b7c97a",
  potolLo: "#6a8a40",
  chilli: "#c43830",
  sak: "#3a7a32",
} as const;

/**
 * Plant breath in degrees. sin is ±1 and noise1 is ±1, so the raw sum
 * stays inside ±1.6. The clamp is the guarantee it never passes 1.7°.
 */
const plantSway = (f: number, seed: number) => {
  const raw = Math.sin(f * 0.027 + seed * 0.61) * 1.12 + noise1(f * 0.019, seed + 7) * 0.42;
  return Math.max(-1.7, Math.min(1.7, raw));
};

/** World x of each prop. Bases are on the ground line. All spans sit outside 820–1300. */
const AT = {
  firewood: 1836,
  basket: 508,
  joba: 708,
  jui: 784,
  shiuli: 1344,
  broom: 1408,
} as const;

/** One split log. (0, 0) is the centre of the stick. The cut face is the left end. */
const SplitLog: React.FC<{
  len: number;
  ry: number;
  rot: number;
  tone: string;
}> = ({ len, ry, rot, tone }) => {
  const hw = len / 2;
  return (
    <g transform={`rotate(${rot})`}>
      <path
        d={`M ${-hw + 4} ${-ry}
            L ${hw - 3} ${-ry}
            Q ${hw + 2} ${-ry * 0.15} ${hw - 2} ${ry * 0.92}
            L ${-hw + 3} ${ry}
            Q ${-hw - 1} ${ry * 0.2} ${-hw + 4} ${-ry} Z`}
        fill={tone}
        stroke={INK}
        strokeWidth={0.65}
        strokeLinejoin="round"
      />
      <path
        d={`M ${-hw + 10} ${-ry * 0.55} Q ${hw * 0.15} ${-ry * 0.9} ${hw - 8} ${-ry * 0.42}`}
        stroke={C.barkHi}
        strokeWidth={1.35}
        fill="none"
        strokeLinecap="round"
        opacity={0.72}
      />
      <path
        d={`M ${-hw * 0.35} ${ry * 0.05} Q ${hw * 0.05} ${ry * 0.55} ${hw * 0.45} ${ry * 0.2}`}
        stroke={C.barkLo}
        strokeWidth={0.7}
        fill="none"
        opacity={0.5}
      />
      <ellipse cx={-hw + 1} cy={0} rx={5.2} ry={ry * 0.96} fill={C.cut} stroke={INK} strokeWidth={0.5} />
      <ellipse cx={-hw + 1} cy={0} rx={3.3} ry={ry * 0.62} fill="none" stroke={C.ring} strokeWidth={0.55} />
      <ellipse cx={-hw + 1} cy={0} rx={1.5} ry={ry * 0.3} fill="none" stroke={C.heart} strokeWidth={0.4} />
      <circle cx={-hw + 1.1} cy={0.2} r={0.7} fill={C.heart} />
    </g>
  );
};

/**
 * A short stack of split wood. (x, y) is the ground under the middle.
 * Geometry stays inside local x ±34 (world 1802–1870 at AT.firewood).
 */
const FirewoodStack: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={2} cy={3.5} rx={34} ry={5.2} fill={C.shadow} opacity={0.22} />
    <g transform="translate(4, -11)">
      <SplitLog len={52} ry={8.4} rot={-1.4} tone={C.bark} />
    </g>
    <g transform="translate(-2, -26)">
      <SplitLog len={46} ry={7.6} rot={1.1} tone="#7a5230" />
    </g>
    <g transform="translate(3, -39)">
      <SplitLog len={38} ry={6.6} rot={-0.6} tone="#8d6240" />
    </g>
    {/* kindling laid on the stack, still inside the same footprint */}
    <path d="M -16 -8 L -6 -46" stroke={C.barkHi} strokeWidth={2.3} strokeLinecap="round" />
    <path d="M -15 -10 L -7 -42" stroke={C.cut} strokeWidth={0.7} strokeLinecap="round" opacity={0.55} />
    <path d="M 14 -6 L 22 -34" stroke={C.strawLo} strokeWidth={2} strokeLinecap="round" />
    <path d="M 8 -4 L 4 -28" stroke={C.bark} strokeWidth={1.6} strokeLinecap="round" />
    {/* jute tie */}
    <path d="M -8 -18 Q 2 -46 10 -16" fill="none" stroke={C.jute} strokeWidth={1.7} strokeLinecap="round" />
    <path d="M -6 -20 Q 2 -42 8 -18" fill="none" stroke={C.juteHi} strokeWidth={0.7} strokeLinecap="round" opacity={0.7} />
    <circle cx={10} cy={-16} r={1.5} fill={C.jute} stroke={INK} strokeWidth={0.35} />
    <path d="M -22 1 L -14 3" stroke={C.barkLo} strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** One begun, potol or chilli sitting in the dala. Origin is the centre of the vegetable. */
const Begun: React.FC<{ rot: number }> = ({ rot }) => (
  <g transform={`rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={8.5} ry={5.2} fill={C.begun} stroke={INK} strokeWidth={0.45} />
    <ellipse cx={-2} cy={-1.4} rx={3.2} ry={1.6} fill={C.begunHi} opacity={0.45} />
    <path d="M 6.2 -1.2 C 8.4 -3.6 9.2 -1.4 7.6 0.6" fill="#3a7a32" stroke="#234c22" strokeWidth={0.35} />
  </g>
);

const Potol: React.FC = () => (
  <g>
    <path
      d="M -9 1.4 C -7 -4 -2 -5.2 4 -4.2 C 8 -3.4 10 -0.6 8 2 C 4 3.4 -4 3.2 -9 1.4 Z"
      fill={C.potol}
      stroke={INK}
      strokeWidth={0.45}
    />
    <path d="M -6 0.2 Q 0 -1.6 6 -0.4" stroke={C.potolLo} strokeWidth={0.45} fill="none" opacity={0.6} />
    <path d="M 7.4 -3.2 L 9.2 -6.4" stroke="#3a7a32" strokeWidth={0.8} strokeLinecap="round" />
  </g>
);

/**
 * Woven vegetable dala. (x, y) is the ground under the middle.
 * Body, rim and greens stay inside local x ±38 (world 470–546 at AT.basket).
 * Only the sak leaves sway, and only from their stems.
 */
const VegBasket: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const leafSway = plantSway(f, seed + 4);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={2} cy={3.2} rx={36} ry={5.4} fill={C.shadow} opacity={0.2} />
      <path
        d="M -36 0 C -40 -8 -34 -24 -28 -28 L 28 -28 C 34 -24 40 -8 36 0 Q 0 7 -36 0 Z"
        fill={C.cane}
        stroke={INK}
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <path d="M -36 0 C -40 -8 -34 -24 -28 -28 L -4 -28 C -16 -18 -18 -8 -12 2 Z" fill={C.caneLo} opacity={0.16} />
      {Array.from({ length: 9 }, (_, i) => {
        const u = (i / 8) * 2 - 1;
        return (
          <path
            key={`rib${i}`}
            d={`M ${u * 26} -27 Q ${u * 30} -14 ${u * 32} -1`}
            stroke={i % 2 ? C.caneLo : "#8d6840"}
            strokeWidth={0.9}
            fill="none"
            opacity={0.72}
          />
        );
      })}
      {[-6, -12, -18, -23].map((yy, i) => (
        <path
          key={`w${yy}`}
          d={`M ${-32 + i * 1.5} ${yy} Q 0 ${yy + 2.2} ${32 - i * 1.5} ${yy - 0.4}`}
          stroke={i % 2 ? C.caneHi : C.caneLo}
          strokeWidth={1.15}
          fill="none"
          opacity={0.7}
        />
      ))}
      <ellipse cx={0} cy={-28} rx={30} ry={6.2} fill={C.caneHi} stroke={INK} strokeWidth={0.7} />
      <ellipse cx={0} cy={-28.4} rx={23} ry={3.8} fill="#5a3a22" />
      <ellipse cx={-6} cy={-29.6} rx={9} ry={1.3} fill="#f3e2bc" opacity={0.45} />
      {/* vegetables in the mouth */}
      <g transform="translate(-10, -34) rotate(-16)">
        <Begun rot={0} />
      </g>
      <g transform="translate(8, -33) rotate(22)">
        <Begun rot={0} />
      </g>
      <g transform="translate(1, -30)">
        <Potol />
      </g>
      <path d="M -16 -31 Q -18 -36 -14 -38" stroke={C.chilli} strokeWidth={1.7} fill="none" strokeLinecap="round" />
      <path d="M 14 -30 Q 18 -34 15 -39" stroke="#a82822" strokeWidth={1.55} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${leafSway.toFixed(2)} 0 -30)`}>
        {[
          { x: -8, rot: -28, len: 16 },
          { x: -1, rot: -6, len: 20 },
          { x: 7, rot: 18, len: 17 },
          { x: 3, rot: 36, len: 14 },
        ].map((leaf) => (
          <g key={leaf.x} transform={`translate(${leaf.x} -30) rotate(${leaf.rot})`}>
            <path
              d={`M 0 0 C ${leaf.len * 0.35} ${-leaf.len * 0.15} ${leaf.len * 0.2} ${-leaf.len * 0.75} 0 ${-leaf.len} C ${-leaf.len * 0.2} ${-leaf.len * 0.75} ${-leaf.len * 0.35} ${-leaf.len * 0.15} 0 0 Z`}
              fill={leaf.len > 17 ? C.sak : C.leafHi}
              stroke="#1c3214"
              strokeWidth={0.35}
              strokeOpacity={0.45}
            />
            <path d={`M 0 -1 L 0 ${-leaf.len * 0.82}`} stroke="#1c3214" strokeWidth={0.3} opacity={0.4} />
          </g>
        ))}
      </g>
    </g>
  );
};

/**
 * Young joba by the left jamb. (x, y) is the ground at the stems.
 * Woody bases stay planted. The crown rotates about (0, -30), at most 1.7°.
 * After the 1.7° breath the crown stays inside local x -28..26.
 */
const JobaByDoor: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const sway = plantSway(f, seed + 2);
  const leaves = [
    { x: -14, y: -48, rot: -40, len: 14 },
    { x: -6, y: -62, rot: -18, len: 16 },
    { x: 4, y: -70, rot: 12, len: 15 },
    { x: 12, y: -56, rot: 32, len: 14 },
    { x: -16, y: -72, rot: -55, len: 12 },
    { x: 8, y: -84, rot: 8, len: 13 },
    { x: -4, y: -88, rot: -12, len: 14 },
    { x: 16, y: -74, rot: 48, len: 11 },
    { x: 0, y: -52, rot: 70, len: 12 },
    { x: -10, y: -80, rot: -30, len: 13 },
  ];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={1} cy={3} rx={20} ry={4.2} fill={C.shadow} opacity={0.18} />
      <path d="M -6 0 Q -8 -18 -4 -32" stroke={C.stem} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <path d="M 4 0 Q 7 -16 3 -30" stroke="#6a4a30" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M -1 0 Q -1 -20 1 -28" stroke={C.stem} strokeWidth={2} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway.toFixed(2)} 0 -30)`}>
        <ellipse cx={-2} cy={-78} rx={20} ry={16} fill="#21461e" />
        <ellipse cx={-12} cy={-64} rx={10} ry={8} fill="#275224" />
        <ellipse cx={11} cy={-66} rx={9} ry={7} fill="#275224" />
        {leaves.map((leaf) => (
          <g key={`${leaf.x}-${leaf.y}`} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot})`}>
            <path
              d={`M 0 0 C ${leaf.len * 0.42} ${-leaf.len * 0.12} ${leaf.len * 0.28} ${-leaf.len * 0.72} 0 ${-leaf.len} C ${-leaf.len * 0.28} ${-leaf.len * 0.72} ${-leaf.len * 0.42} ${-leaf.len * 0.12} 0 0 Z`}
              fill={leaf.len % 2 ? C.leaf : C.leafHi}
              stroke="#1c3214"
              strokeWidth={0.35}
              strokeOpacity={0.4}
            />
            <path d={`M 0 0 L 0 ${(-leaf.len * 0.8).toFixed(1)}`} stroke="#1c3214" strokeWidth={0.3} opacity={0.35} />
          </g>
        ))}
        <GhibliJabaBlossom x={-10} y={-92} r={6} rot={150} />
        <GhibliJabaBlossom x={6} y={-98} r={6.4} rot={-40} />
        <GhibliJabaBlossom x={12} y={-76} r={5.4} rot={-110} />
        <path d="M -2 -70 C -1 -78 3 -80 3 -72 C 3 -68 -3 -66 -2 -70 Z" fill="#a81822" />
      </g>
      <path d="M 12 1.5 C 16 -1 18 2 15 4 Z" fill="#c43830" opacity={0.9} />
    </g>
  );
};

/**
 * ঝাঁটা leaning just past the shiuli. (x, y) is the ground at the bristle gather.
 * The handle leans right, away from the clear band. Nothing here moves.
 * Bristles span local x -18..16 (world 1390–1424 at AT.broom).
 */
const KitchenBroom: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={0} cy={2.4} rx={18} ry={3.2} fill={C.shadow} opacity={0.2} />
    <line x1={12} y1={-158} x2={-1} y2={-14} stroke="#7a5a32" strokeWidth={4.2} strokeLinecap="round" />
    <line x1={10.6} y1={-154} x2={0.4} y2={-18} stroke="#e0c080" strokeWidth={1.15} strokeLinecap="round" opacity={0.7} />
    {Array.from({ length: 5 }, (_, i) => {
      const u = i / 4;
      const y0 = -36 + i * 4.2;
      const x0 = -1 + (12 - -1) * ((-y0 - 14) / (158 - 14));
      return (
        <path
          key={i}
          d={`M ${x0 - 3.2} ${y0} Q ${x0} ${y0 + 1.6} ${x0 + 3.4} ${y0 + 0.2}`}
          stroke={i % 2 ? C.jute : C.juteHi}
          strokeWidth={1.35}
          fill="none"
          strokeLinecap="round"
          opacity={0.9 - u * 0.15}
        />
      );
    })}
    <path d="M 2.2 -22 Q 8 -18 6 -12" stroke={C.jute} strokeWidth={0.8} fill="none" strokeLinecap="round" />
    {Array.from({ length: 13 }, (_, i) => {
      const x2 = -18 + i * 2.7;
      const y2 = 1.2 + (i % 3) * 0.7;
      const col = i % 2 ? C.straw : C.strawLo;
      return (
        <line
          key={i}
          x1={-1}
          y1={-16}
          x2={x2}
          y2={y2}
          stroke={col}
          strokeWidth={i % 4 === 0 ? 1.7 : 1.25}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

export const KitchenLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 111 }) => (
  <g pointerEvents="none">
    <FirewoodStack x={AT.firewood} y={y} />
    <VegBasket x={AT.basket} y={y} f={f} seed={seed} />
    <JobaByDoor x={AT.joba} y={y} f={f} seed={seed} />
    <JuiShrub x={AT.jui} y={y} s={0.66} f={f} seed={seed + 3} />
    <ShiuliShrub x={AT.shiuli} y={y} s={0.8} f={f} seed={seed + 7} />
    <KitchenBroom x={AT.broom} y={y} />
  </g>
);
