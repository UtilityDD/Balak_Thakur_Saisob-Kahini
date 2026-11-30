/**
 * GayaliHaatLife — ground goods for the riverbank market.
 * Cane baskets of vegetables, one empty brass hari, and mixed flowers
 * (jui, shiuli, tagar) at the stall edges. Props and plants only.
 * No people. No water: the canal and the boats belong to GayaliHaatMid.
 * The bamboo stalls, awnings and counter baskets belong to GayaliHaatArch.
 *
 * Pass `y` as the market earth (ROOM_GROUND). This group is not translated.
 * Every number below is world x. The arch origin is world x 40, so a local
 * arch x is world x minus 40. Nothing here enters world x 700–1200
 * (local 660–1160), the earth where Balak stands.
 *
 * Safe footprints, including a 2° plant breath:
 *   begun basket   -156   -196..-116
 *   shak basket      76     36..116     leaves sway, basket stays
 *   brass hari      414    386..442     empty mouth, no water
 *   jui             522 s 0.84   485..559
 *   shiuli          602 s 0.82   569..635
 *   tagar           662 s 0.76   635..689    right edge 689, clear of 700
 *   tagar          1246 s 0.76  1219..1273   left edge 1219, clear of 1200
 *   shiuli         1326 s 0.82  1293..1359
 *   jui            1416 s 0.84  1379..1453
 *   mixed basket   1608   1568..1648
 *   potol basket   1932   1892..1972
 *   citrus basket  2052   2012..2092
 *
 * The beds sit on the ground at the main stall's posts (arch local 636 and
 * 1164, world 676 and 1204): one just left of the left post, one in the gap
 * before the right stall. They miss the arch's ground basket (world 162–218),
 * the jute sack (about 300–366) and the right-hand ground basket (1802–1854).
 *
 * Flowers sway from the root inside JuiShrub, ShiuliShrub and TagarBush
 * (at most about 1.7°). Shak leaves sway at most 1.7° from the basket mouth.
 * Baskets and the hari stay put. Seed 201.
 */
import React, { useId } from "react";
import { noise1 } from "../../cinematic/core/anim";
import { JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

const C = {
  shadow: "#1c140c",
  cane: "#d4b072",
  caneHi: "#e8cc90",
  caneLo: "#6e4c28",
  begun: "#6a3870",
  begunHi: "#9a68a0",
  potol: "#b7c97a",
  potolLo: "#6a8a40",
  chilli: "#c43830",
  chilliGr: "#3a8a32",
  tomato: "#c43830",
  tomatoHi: "#e06058",
  alu: "#c4a06a",
  aluHi: "#e2c48a",
  shim: "#6a9a40",
  lau: "#d8d09a",
  lauHi: "#f0e8c0",
  lemon: "#e6c04a",
  lemonHi: "#f6e090",
  leafHi: "#4a8a3c",
  sak: "#3a7a32",
  lal: "#a84848",
  lalLo: "#6a3038",
  stem: "#2f6a30",
  brass: "#d4a44a",
  brassHi: "#f6e2a8",
  brassLo: "#8a6424",
  brassInk: "#6a4818",
} as const;

/**
 * Leaf breath in degrees. sin is ±1.12 and noise1 is ±0.42, so the raw sum
 * stays inside ±1.54. The clamp keeps it inside 1.7°.
 */
const plantSway = (f: number, seed: number) => {
  const raw = Math.sin(f * 0.027 + seed * 0.61) * 1.12 + noise1(f * 0.019, seed + 7) * 0.42;
  return Math.max(-1.7, Math.min(1.7, raw));
};

/** World x of each ground prop. Bases sit on the earth line. */
const AT = {
  begun: -156,
  shak: 76,
  pot: 414,
  juiL: 522,
  shiuliL: 602,
  tagarL: 662,
  tagarR: 1246,
  shiuliR: 1326,
  juiR: 1416,
  mixed: 1608,
  potol: 1932,
  citrus: 2052,
} as const;

const FLOWER_S = {
  juiL: 0.84,
  shiuliL: 0.82,
  tagarL: 0.76,
  tagarR: 0.76,
  shiuliR: 0.82,
  juiR: 0.84,
} as const;

/** One leaf. (0, 0) is the stem end; the tip is at (0, -len). */
const Leaf: React.FC<{ len: number; fill: string; vein?: string }> = ({ len, fill, vein = "#1c3214" }) => (
  <g>
    <path
      d={`M 0 0 C ${(len * 0.38).toFixed(1)} ${(-len * 0.14).toFixed(1)} ${(len * 0.22).toFixed(1)} ${(-len * 0.72).toFixed(1)} 0 ${-len} C ${(-len * 0.22).toFixed(1)} ${(-len * 0.72).toFixed(1)} ${(-len * 0.38).toFixed(1)} ${(-len * 0.14).toFixed(1)} 0 0 Z`}
      fill={fill}
      stroke={vein}
      strokeWidth={0.35}
      strokeOpacity={0.45}
    />
    <path d={`M 0 -1 L 0 ${(-len * 0.8).toFixed(1)}`} stroke={vein} strokeWidth={0.3} opacity={0.4} />
  </g>
);

/** Begun. Origin is the centre. Stays inside x ±10. */
const Begun: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={8.6} ry={5.2} fill={C.begun} stroke={INK} strokeWidth={0.45} />
    <ellipse cx={-2.2} cy={-1.4} rx={3.2} ry={1.6} fill={C.begunHi} opacity={0.5} />
    <path d="M 6.6 -1.2 C 8.6 -3.8 9.4 -1.2 7.6 0.8" fill={C.stem} stroke="#234c22" strokeWidth={0.3} />
  </g>
);

/** Potol. Origin is the centre. Stays inside x ±10. */
const Potol: React.FC = () => (
  <g>
    <path
      d="M -8 1.2 C -6.2 -3.6 -1.4 -4.8 3.4 -3.8 C 7.2 -3 9.2 -0.4 7.4 1.8 C 3.6 3.2 -3.6 3 -8 1.2 Z"
      fill={C.potol}
      stroke={INK}
      strokeWidth={0.4}
    />
    <path d="M -5.2 0.2 Q 0.4 -1.4 5.6 -0.2" stroke={C.potolLo} strokeWidth={0.4} fill="none" opacity={0.65} />
    <path d="M 6.6 -2.8 L 8.4 -5.6" stroke={C.stem} strokeWidth={0.75} strokeLinecap="round" />
  </g>
);

/** Chilli. Origin near the middle. Stays inside x ±8, y ±6. */
const Chilli: React.FC<{ red?: boolean }> = ({ red = true }) => (
  <g>
    <path
      d="M -6 1.6 C -4.2 -1.6 -0.4 -4.6 3.6 -5.2 C 6.4 -5.4 7.6 -3.2 5.8 -1.6 C 3.2 -0.2 -2.2 0.8 -6 1.6 Z"
      fill={red ? C.chilli : C.chilliGr}
      stroke={INK}
      strokeWidth={0.35}
    />
    <path d="M 5.4 -4.4 L 7.2 -7" stroke={C.stem} strokeWidth={0.65} strokeLinecap="round" />
  </g>
);

/** Tomato. Origin is the centre. Stays inside x ±6. */
const Tomato: React.FC = () => (
  <g>
    <circle r={5.1} fill={C.tomato} stroke={INK} strokeWidth={0.4} />
    <ellipse cx={-1.3} cy={-1.5} rx={1.9} ry={1.2} fill={C.tomatoHi} opacity={0.55} />
    <path d="M -2.6 -4 L 0 -6 L 2.6 -4 L 1 -4.2 L 0 -2.8 L -1 -4.2 Z" fill={C.stem} />
  </g>
);

/** Alu. Origin is the centre. Stays inside x ±7. */
const Alu: React.FC = () => (
  <g>
    <path
      d="M -5.6 1.1 C -6.6 -1.8 -3.8 -4.2 0 -3.8 C 3.6 -4.8 6.4 -1.8 5.6 1.3 C 3.6 2.8 -1.8 3.1 -5.6 1.1 Z"
      fill={C.alu}
      stroke={INK}
      strokeWidth={0.4}
    />
    <ellipse cx={-1} cy={-0.8} rx={2} ry={1.1} fill={C.aluHi} opacity={0.55} />
    <circle cx={2} cy={0.5} r={0.55} fill="#8a6840" />
    <circle cx={-2.2} cy={0.7} r={0.4} fill="#6a4830" />
  </g>
);

/** Shim. Origin is the centre. Stays inside x ±8. */
const Shim: React.FC = () => (
  <g>
    <path
      d="M -7.2 1.6 C -3.4 -1.6 1.6 -4.2 7.2 -2.4 C 5.4 -0.6 0.4 0.8 -5.4 2.6 Z"
      fill={C.shim}
      stroke={INK}
      strokeWidth={0.35}
    />
    <path d="M -4.6 1 Q 0.2 -1.2 5.4 -1.2" stroke="#3a6a28" strokeWidth={0.3} fill="none" />
  </g>
);

/** Lau lying in the basket. Stem included, stays inside x ±12, y ±8. */
const Lau: React.FC = () => (
  <g>
    <path
      d="M -9 1.4 C -10 -1.8 -6.4 -3.8 -2.6 -3.2 C 1.2 -4.6 5.6 -3.8 8.2 -1.8 C 10 0 9.2 2 5.6 2.6 C 1 3.2 -5.4 3 -9 1.4 Z"
      fill={C.lau}
      stroke={INK}
      strokeWidth={0.4}
    />
    <ellipse cx={-1.6} cy={-0.8} rx={2.8} ry={1.2} fill={C.lauHi} opacity={0.45} />
    <path d="M 7.4 -1.6 Q 10.6 -4.6 9.8 -7.2" stroke={C.stem} strokeWidth={1.15} fill="none" strokeLinecap="round" />
  </g>
);

/** Lemon. Origin is the centre. Stays inside x ±6. */
const Lemon: React.FC = () => (
  <g>
    <ellipse cx={0} cy={0} rx={5} ry={3.8} fill={C.lemon} stroke={INK} strokeWidth={0.35} />
    <ellipse cx={-1.3} cy={-1.1} rx={1.8} ry={1.1} fill={C.lemonHi} opacity={0.7} />
    <path d="M 0 -3.4 L 0.2 -5.2" stroke={C.stem} strokeWidth={0.65} strokeLinecap="round" />
  </g>
);

/**
 * Open cane dala. (0, 0) is the earth under the middle.
 * Body, rim and shadow stay inside x ±38.
 */
const CaneDala: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <ellipse cx={2} cy={3.2} rx={34} ry={5} fill={C.shadow} opacity={0.2} />
    <path
      d="M -34 0 C -37 -7 -32 -21 -26 -25 L 26 -25 C 32 -21 37 -7 34 0 Q 0 6.2 -34 0 Z"
      fill={C.cane}
      stroke={INK}
      strokeWidth={0.8}
      strokeLinejoin="round"
    />
    <path d="M -34 0 C -37 -7 -32 -21 -26 -25 L -2 -25 C -14 -15 -16 -6 -10 2 Z" fill={C.caneLo} opacity={0.16} />
    {Array.from({ length: 8 }, (_, i) => {
      const u = (i / 7) * 2 - 1;
      return (
        <path
          key={`rib${i}`}
          d={`M ${(u * 23).toFixed(1)} -24.4 Q ${(u * 27).toFixed(1)} -12 ${(u * 29).toFixed(1)} -1`}
          stroke={i % 2 ? C.caneLo : "#8d6840"}
          strokeWidth={0.85}
          fill="none"
          opacity={0.7}
        />
      );
    })}
    {[-6, -12, -17, -22].map((yy, i) => (
      <path
        key={`w${yy}`}
        d={`M ${-29 + i} ${yy} Q 0 ${yy + 1.8} ${29 - i} ${yy - 0.3}`}
        stroke={i % 2 ? C.caneHi : C.caneLo}
        strokeWidth={1.05}
        fill="none"
        opacity={0.72}
      />
    ))}
    <ellipse cx={0} cy={-25} rx={27} ry={5.4} fill={C.caneHi} stroke={INK} strokeWidth={0.65} />
    <ellipse cx={0} cy={-25.4} rx={20} ry={3.2} fill="#5a3a22" />
    <ellipse cx={-5} cy={-26.4} rx={7.5} ry={1.1} fill="#f3e2bc" opacity={0.42} />
    {children}
  </g>
);

/** Begun, potol and red chillies. Nothing here moves. */
const BegunBasket: React.FC = () => (
  <CaneDala>
    <g transform="translate(-8 -33) rotate(-16)">
      <Begun />
    </g>
    <g transform="translate(9 -32) rotate(18)">
      <Begun />
    </g>
    <g transform="translate(0 -29)">
      <Potol />
    </g>
    <g transform="translate(-14 -31) rotate(-24)">
      <Chilli />
    </g>
    <g transform="translate(13 -30) rotate(20)">
      <Chilli />
    </g>
  </CaneDala>
);

/**
 * Palong and lal shak. The dala stays put.
 * Leaves rotate about the mouth (0, -28), at most 1.7°, and stay inside x ±26.
 */
const ShakBasket: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = plantSway(f, seed + 4);
  const leaves = [
    { x: -10, rot: -32, len: 15, fill: C.sak, vein: "#1c3214" },
    { x: -2, rot: -8, len: 17, fill: C.leafHi, vein: "#1c3214" },
    { x: 6, rot: 18, len: 15, fill: C.lal, vein: C.lalLo },
    { x: 12, rot: 34, len: 13, fill: C.sak, vein: "#1c3214" },
    { x: 1, rot: -20, len: 12, fill: C.lalLo, vein: C.lalLo },
  ];
  return (
    <CaneDala>
      <g transform={`rotate(${deg.toFixed(2)} 0 -28)`}>
        {leaves.map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x} -30) rotate(${leaf.rot})`}>
            <Leaf len={leaf.len} fill={leaf.fill} vein={leaf.vein} />
          </g>
        ))}
      </g>
    </CaneDala>
  );
};

/** Alu, tomato and shim, set down in front of the right stall. */
const MixedBasket: React.FC = () => (
  <CaneDala>
    <g transform="translate(-10 -32)">
      <Alu />
    </g>
    <g transform="translate(2 -34)">
      <Alu />
    </g>
    <g transform="translate(11 -31) rotate(12)">
      <Tomato />
    </g>
    <g transform="translate(-2 -28) rotate(-8)">
      <Shim />
    </g>
    <g transform="translate(8 -27) rotate(16)">
      <Shim />
    </g>
    <g transform="translate(-12 -29) rotate(-20)">
      <Chilli red={false} />
    </g>
  </CaneDala>
);

/** Potol, a short lau, and one tomato. */
const PotolBasket: React.FC = () => (
  <CaneDala>
    <g transform="translate(-1 -33)">
      <Lau />
    </g>
    <g transform="translate(-12 -30) rotate(-14)">
      <Potol />
    </g>
    <g transform="translate(11 -30) rotate(12)">
      <Potol />
    </g>
    <g transform="translate(4 -28)">
      <Tomato />
    </g>
  </CaneDala>
);

/** Lemons and green chillies. `flip` swaps the pile so the two baskets differ. */
const CitrusBasket: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <CaneDala>
    <g transform={flip ? "scale(-1 1)" : undefined}>
      <g transform="translate(-8 -33)">
        <Lemon />
      </g>
      <g transform="translate(2 -34) rotate(8)">
        <Lemon />
      </g>
      <g transform="translate(10 -31) rotate(-12)">
        <Lemon />
      </g>
      <g transform="translate(-12 -29) rotate(-28)">
        <Chilli red={false} />
      </g>
      <g transform="translate(6 -28) rotate(22)">
        <Chilli red={false} />
      </g>
      <g transform="translate(-1 -30)">
        <Lemon />
      </g>
    </g>
  </CaneDala>
);

/**
 * Empty kansha hari. (0, 0) is the earth under the belly.
 * Body, lugs and shadow stay inside x ±26. The mouth is dark metal, not water.
 */
const BrassHari: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <ellipse cx={1} cy={3.2} rx={23} ry={4} fill={C.shadow} opacity={0.22} />
    <path
      d="M -17 1
         C -24 -2 -25 -14 -20 -26
         C -16 -34 -10 -38 -6 -40
         L 6 -40
         C 11 -37 17 -31 20 -23
         C 24 -13 24 -3 17 1
         C 8 5.2 -8 5.2 -17 1 Z"
      fill={`url(#${uid}-brass)`}
      stroke={INK}
      strokeWidth={0.85}
      strokeLinejoin="round"
    />
    <path
      d="M 2 -38 C 10 -33 16 -25 18 -15 C 19 -8 16 0 11 2.2 C 19 -4 18 -16 13 -27 C 9 -35 5 -39 2 -38 Z"
      fill={C.brassLo}
      opacity={0.32}
    />
    <path d="M -15 -22 C -5 -18 6 -18 15 -23" stroke={C.brassLo} strokeWidth={0.8} fill="none" opacity={0.5} />
    <path d="M -13 -13 C -4 -10 6 -10 14 -14" stroke={C.brassHi} strokeWidth={0.6} fill="none" opacity={0.45} />
    <path d="M -13 -27 C -7 -34 -1 -37 3 -35" stroke={C.brassHi} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.82} />
    <ellipse cx={0} cy={-40.2} rx={11} ry={3} fill={C.brassLo} stroke={C.brassInk} strokeWidth={0.6} />
    <ellipse cx={0} cy={-41.2} rx={7} ry={1.8} fill="#24180e" />
    <ellipse cx={-1.6} cy={-41.5} rx={2.2} ry={0.4} fill={C.brassHi} opacity={0.4} />
    <path d="M -11 -35 C -18 -37.2 -19 -32 -12 -31.6" fill={C.brass} stroke={INK} strokeWidth={0.45} strokeLinejoin="round" />
    <path d="M 11 -34.4 C 18 -36.4 19 -31.4 12 -31" fill={C.brassLo} stroke={INK} strokeWidth={0.45} strokeLinejoin="round" />
  </g>
);

export const GayaliHaatLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 201 }) => {
  const uid = `ghl${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.brassHi} />
          <stop offset="42%" stopColor={C.brass} />
          <stop offset="100%" stopColor={C.brassLo} />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${y})`}>
        <g transform={`translate(${AT.begun} 0)`}>
          <BegunBasket />
        </g>
        <g transform={`translate(${AT.shak} 0)`}>
          <ShakBasket f={f} seed={seed} />
        </g>
        <g transform={`translate(${AT.pot} 0)`}>
          <BrassHari uid={uid} />
        </g>
        <JuiShrub x={AT.juiL} y={0} s={FLOWER_S.juiL} f={f} seed={seed} />
        <ShiuliShrub x={AT.shiuliL} y={0} s={FLOWER_S.shiuliL} f={f} seed={seed + 3} />
        <TagarBush x={AT.tagarL} y={0} s={FLOWER_S.tagarL} f={f} seed={seed + 5} />
        <TagarBush x={AT.tagarR} y={0} s={FLOWER_S.tagarR} f={f} seed={seed + 9} />
        <ShiuliShrub x={AT.shiuliR} y={0} s={FLOWER_S.shiuliR} f={f} seed={seed + 11} />
        <JuiShrub x={AT.juiR} y={0} s={FLOWER_S.juiR} f={f} seed={seed + 13} />
        <g transform={`translate(${AT.mixed} 0)`}>
          <MixedBasket />
        </g>
        <g transform={`translate(${AT.potol} 0)`}>
          <PotolBasket />
        </g>
        <g transform={`translate(${AT.citrus} 0)`}>
          <CitrusBasket flip />
        </g>
      </g>
    </g>
  );
};
