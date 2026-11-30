/**
 * BinoyHouseLife — yard dressing for Binoy's smaller village house.
 * SVG props and one hen. No people. The mud house, the door and the plinth
 * belong to BinoyHouseArch. VillageYardLife (butterflies, sparrows, the
 * extra flower pass) is added by the sample, not drawn here.
 * The two boys are placed by the sample, not here: Binoy's feet at world
 * x 1115 on the sill, Balak's feet at world x 1300 on the yard. Nothing in
 * this file enters Binoy's body span (about 1050–1195) or Balak's (about
 * 1230–1375).
 *
 * `y` is the ground line (ROOM_GROUND when the sample calls this). Every
 * base sits on it. Local y = 0 is that line; negative local y is up.
 * Seed 121 changes breeze phase, each pot's settled lean, and the cloth's lay.
 *
 *   joba         world x 150, base local y 0, crown breathes ≤ 1.8°
 *   jui          world x 340, base local y 0
 *   shiuli       world x 520, base local y 0, a few fallen blooms at the foot
 *   aparajita    world x 660, stake foot local y 0
 *   clay kolshi  world x 790, base local y 0, mouth about local y −48
 *   door cloth   world x 888, span 856–920, on the yard left of the broom
 *   door kolshi  world x 1004, span 986–1022, against the left jamb
 *   low piri     world x 1472, feet local y 0, seat top local y −34
 *   hen          world x 1748, feet local y 0, faces left, pecks in place
 *
 * This file does not draw the door. The door cloth and the door kolshi
 * sit on the yard beside it, left of both boys.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Hen } from "../../cinematic/life/VillageLife";
import { GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";
import { AparajitaVine, JuiShrub, ShiuliShrub } from "../VillageYardLife";

const INK = "#3A2618";

/** World x of each prop. Bases are on the ground line. */
const AT = {
  joba: 150,
  jui: 340,
  shiuli: 520,
  aparajita: 660,
  pot: 790,
  /** Folded gamchha on the yard, left of the broom and clear of both boys. */
  doorCloth: 888,
  /** Clay kolshi against the left jamb. Span stays left of world x 1050. */
  doorPot: 1004,
  stool: 1472,
  hen: 1748,
} as const;

/**
 * Plant breath in degrees. sin is ±1 and noise1 is ±1, so the raw sum
 * stays inside ±1.6. The clamp keeps foliage inside 1–2°.
 */
function swayDeg(f: number, seed: number): number {
  const raw = 1.15 * Math.sin(f * 0.028 + seed * 0.37) + 0.45 * noise1(f * 0.019, seed + 4);
  return Math.max(-1.8, Math.min(1.8, raw));
}

/** Joba (hibiscus) in the soil. The shadow stays still; the crown breathes from the root. */
const JobaShrub: React.FC<{ x: number; y: number; f: number; seed: number; s?: number }> = ({
  x,
  y,
  f,
  seed,
  s = 0.76,
}) => {
  const sway = swayDeg(f, seed);
  const stems = [-24, -8, 10, 26];
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <ellipse cx={0} cy={4} rx={68} ry={9} fill="#1e2a12" opacity={0.22} />
      <g transform={`rotate(${sway.toFixed(2)} 0 0)`}>
        {stems.map((a, i) => (
          <path
            key={i}
            d={`M ${i * 2 - 3} 0 Q ${a * 0.55} -58 ${a * 1.25} ${-104 - 12 * hash(seed + i)}`}
            stroke="#5a4028"
            strokeWidth={4.4 - Math.abs(i - 1.5)}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <ellipse cx={0} cy={-116} rx={68} ry={50} fill="#244a20" />
        <ellipse cx={-30} cy={-86} rx={34} ry={26} fill="#264d21" />
        <ellipse cx={34} cy={-88} rx={32} ry={24} fill="#2a5524" />
        {Array.from({ length: 14 }, (_, i) => {
          const th = i * 0.62 + seed * 0.2;
          const rr = 22 + hash(seed + i) * 40;
          const lx = Math.cos(th) * rr;
          const ly = -116 + Math.sin(th) * rr * 0.68;
          const rot = (th * 180) / Math.PI + 36 * (hash(seed * 3 + i) - 0.5);
          const len = 16 + hash(i + 2) * 9;
          return (
            <path
              key={i}
              d={`M 0 0 Q ${len * 0.45} ${-len * 0.35} 0 ${-len} Q ${-len * 0.4} ${-len * 0.35} 0 0 Z`}
              fill={i % 2 ? "#2a5524" : "#3e7a33"}
              transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
            />
          );
        })}
        {[0, 1, 2, 3, 4].map((i) => {
          const th = i * 1.15 + seed;
          const fx = Math.cos(th) * (16 + hash(i + seed) * 28);
          const fy = -118 + Math.sin(th) * 24;
          return <GhibliJabaBlossom key={i} x={fx} y={fy} r={10 + hash(i) * 2.4} rot={i * 36} />;
        })}
        {[
          { x: -40, y: -96, rot: -16 },
          { x: 36, y: -108, rot: 12 },
        ].map((bud, i) => (
          <g key={i} transform={`translate(${bud.x} ${bud.y}) rotate(${bud.rot})`}>
            <path d="M 0 3 C -3.4 0 -3.6 -9 0 -13 C 3.6 -9 3.4 0 0 3 Z" fill="#b42838" />
            <path d="M -3.2 2 C -1 -1.5 1 -1.5 3.2 2 C 1 4 -1 4 -3.2 2 Z" fill="#2f6a32" />
          </g>
        ))}
      </g>
      <ellipse cx={46} cy={3} rx={5.4} ry={2} fill="#c43838" transform="rotate(-24 46 3)" />
      <ellipse cx={-38} cy={5} rx={4.2} ry={1.6} fill="#a82830" transform="rotate(16 -38 5)" />
    </g>
  );
};

/**
 * Folded checked gamchha on the yard. (0, 0) is the ground under the middle.
 * Local x stays inside −32..32. The shadow stays put. The fold breathes
 * from the ground contact, inside 1.2°.
 */
const DoorCloth: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const lay = (hash(seed + 11) - 0.5) * 1.4;
  const breath = Math.max(-1.2, Math.min(1.2, noise2D("binoyDoorCloth", f * 0.012, (seed + 9) * 0.02) * 1.1));
  return (
    <g transform={`rotate(${lay.toFixed(2)})`}>
      <ellipse cx={2} cy={3.2} rx={34} ry={4.4} fill="#1c140c" opacity={0.2} />
      <g transform={`rotate(${breath.toFixed(2)} 0 1)`}>
        <path d="M -32 1 L 30 0 L 32 -8 L -30 -7 Z" fill="#9a342c" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
        {[-24, -12, 0, 12, 24].map((gx) => (
          <path
            key={gx}
            d={`M ${gx} 0.4 L ${gx + 5} 0.2 L ${gx + 5.6} -7.2 L ${gx + 0.6} -7 Z`}
            fill="#f6f1e6"
            opacity={0.9}
          />
        ))}
        <path
          d="M -31 -7.2 L 31 -8.2 L 28 -15.4 L -32 -14.2 Z"
          fill="#f3ead8"
          stroke={INK}
          strokeWidth={0.55}
          strokeLinejoin="round"
        />
        <path d="M -32 -14.2 L 28 -15.4 L 27.2 -12.6 L -31 -11.6 Z" fill="#6e2430" opacity={0.85} />
        <path d="M -20 -13.2 L -18.2 -0.4" stroke="#f6f1e6" strokeWidth={0.7} opacity={0.7} />
        <path d="M -4 -13.8 L -2.4 -0.2" stroke="#f6f1e6" strokeWidth={0.65} opacity={0.62} />
        <path d="M 12 -14.2 L 13.4 -0.2" stroke="#e7d7b8" strokeWidth={0.55} opacity={0.55} />
        <path d="M -18 -12.4 Q -2 -14.2 14 -12.6" stroke="#fffaf2" strokeWidth={0.7} fill="none" opacity={0.45} />
      </g>
    </g>
  );
};

/** One household clay kolshi. Origin is the middle of the base on the ground. */
const ClayKolshi: React.FC<{ seed: number; uid: string }> = ({ seed, uid }) => {
  const lean = (hash(seed + 2) - 0.5) * 2.2;
  return (
    <g transform={`rotate(${lean.toFixed(2)})`}>
      <ellipse cx={1} cy={3} rx={18} ry={3.4} fill="#2a1a0c" opacity={0.24} />
      <path
        d="M -7 -48 C -7 -40 -18 -36 -18 -20 C -18 -6 -10 0 0 0 C 10 0 18 -6 18 -20 C 18 -36 7 -40 7 -48 Z"
        fill={`url(#${uid}-clay)`}
        stroke={INK}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <path
        d="M 1 -44 C 8 -38 13 -28 13 -18 C 13 -8 7 -2 1 0 C 9 -4 12 -12 12 -20 C 12 -32 6 -40 1 -44 Z"
        fill="#8d3e1c"
        opacity={0.34}
      />
      <path d="M -12 -30 C -6 -36 0 -38 4 -36" stroke="#f0b07a" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M -15 -22 C -6 -18 6 -18 15 -22" stroke="#f6f1e6" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M -15 -16 C -6 -13 6 -13 15 -16" stroke="#7a3818" strokeWidth={0.9} fill="none" opacity={0.4} />
      <path d="M 9 -14 C 12 -10 13 -6 11 -2" stroke="#6a3014" strokeWidth={0.7} fill="none" opacity={0.45} />
      <ellipse cx={0} cy={-49} rx={9.5} ry={3} fill="#8d3e1c" stroke={INK} strokeWidth={0.7} />
      <ellipse cx={0} cy={-50} rx={6} ry={1.6} fill="#3a2214" />
      <ellipse cx={-1.6} cy={-50.4} rx={2.2} ry={0.5} fill="#d5e8f2" opacity={0.4} />
      <path d="M 6 -49 L 8 -47.5" stroke="#5a3018" strokeWidth={0.7} strokeLinecap="round" />
    </g>
  );
};

/**
 * Low wooden piri, backless, for sitting in the yard.
 * Feet on local y 0. Seat top at local y −34. Footprint about ±36.
 */
const LowStool: React.FC = () => (
  <g>
    <ellipse cx={2} cy={3.5} rx={36} ry={5.2} fill="#2a1a0c" opacity={0.22} />
    <path d="M -16 -8 L -18 -30 L -12 -30 L -10 -6 Z" fill="#6a4a28" stroke={INK} strokeWidth={0.55} strokeLinejoin="round" />
    <path d="M 10 -6 L 12 -30 L 18 -30 L 16 -8 Z" fill="#5c4022" stroke={INK} strokeWidth={0.55} strokeLinejoin="round" />
    <path d="M -22 -14 L 16 -14" stroke="#5a3c22" strokeWidth={2.1} strokeLinecap="round" />
    <path d="M -30 -36 L 30 -36 L 26 -28 L -26 -28 Z" fill="#c4a06c" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
    <path d="M -26 -28 L 26 -28 L 28 -23 L -28 -23 Z" fill="#a07848" stroke={INK} strokeWidth={0.7} strokeLinejoin="round" />
    <path d="M -22 -33.5 L 20 -33" stroke="#e6d0a4" strokeWidth={0.8} opacity={0.65} />
    <path d="M -16 -30.5 L 14 -30.2" stroke="#7a5430" strokeWidth={0.45} opacity={0.45} />
    <ellipse cx={6} cy={-33} rx={7} ry={1.7} fill="#8a6840" opacity={0.32} />
    <path d="M -24 0 L -22 -24 L -14 -28 L -12 0 Z" fill="#8a6844" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M 12 0 L 14 -28 L 22 -24 L 24 0 Z" fill="#7a5a38" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M -20 -10 L 18 -11" stroke="#4a3018" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
  </g>
);

export const BinoyHouseLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 121 }) => {
  const uid = `bhl${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e8945a" />
          <stop offset="42%" stopColor="#c4622e" />
          <stop offset="100%" stopColor="#8d3e1c" />
        </linearGradient>
      </defs>

      <g transform={`translate(0 ${y})`}>
        <JobaShrub x={AT.joba} y={0} f={f} seed={seed} />
        <JuiShrub x={AT.jui} y={0} s={0.9} f={f} seed={seed + 3} />
        <ShiuliShrub x={AT.shiuli} y={0} s={0.88} f={f} seed={seed + 5} />
        <AparajitaVine x={AT.aparajita} y={0} s={0.95} f={f} seed={seed + 7} />
        <g transform={`translate(${AT.pot} 0)`}>
          <ClayKolshi seed={seed} uid={uid} />
        </g>
        <g transform={`translate(${AT.doorCloth} 0)`}>
          <DoorCloth f={f} seed={seed} />
        </g>
        <g transform={`translate(${AT.doorPot} 0)`}>
          <ClayKolshi seed={seed + 17} uid={uid} />
        </g>
        <g transform={`translate(${AT.stool} 0)`}>
          <LowStool />
        </g>
      </g>

      <Hen x={AT.hen} y={y} s={0.82} lifeF={f} seed={seed} variant={0} flip />
    </g>
  );
};
