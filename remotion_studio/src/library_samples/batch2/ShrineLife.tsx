/**
 * VedicShrineLife — offerings for the inner-quarter shrine of the Medinimandal house.
 * Props only. No people. No oil lamps (those hang with VedicShrineArch). No niche,
 * no murti, no red cloth. SVG <g> only.
 *
 * Pass y as the ground line (ROOM_GROUND). Every base sits on that line.
 * This file has no door and no standing spot. Balak sits in the opening and
 * Charu stands on the verandah in world x 860–1280; nothing here enters that band.
 * The opening itself is VedicShrineArch.
 *
 *   aparajita     world x -240, planted, crown sways ≤ 1.7°
 *   shiuli        world x 712, low cluster, crown sways ≤ 1.8°
 *   incense       world x 770, small brass dhoop-dani; smoke rises and drifts west
 *   brass plate   world x 816, a small kansha thala (rim ends by world x 832)
 *   bell          world x 1344, a hand ghanta, mouth on the ground, sway ≤ 1.1°
 *   joba          world x 1410, planted, crown sways ≤ 1.8°
 *   marigold      world x 1904, clay rim stays still, stems sway ≤ 1.8°
 *   jui           world x 2048, planted, crown sways ≤ 1.7°
 *   tagar         world x 2164, planted, crown sways ≤ 1.7°
 *
 * Seed 91.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { GhibliInkBloom, GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";
import { AparajitaVine, JuiShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

const C = {
  earth: "#8d6a42",
  earthHi: "#b08a58",
  leaf: "#2f6a30",
  leafHi: "#4a8a3c",
  leafLo: "#234c22",
  brass: "#c99a3e",
  brassHi: "#f0d48a",
  brassLo: "#8a5f22",
  brassInk: "#6a4818",
  clay: "#b25a2e",
  clayHi: "#e08a52",
  clayLo: "#8e4220",
  shadow: "#1c140c",
  smoke: "#efe6d4",
} as const;

/** World x of each prop. Bases are on the ground line. All sit outside 860–1280. */
const AT = {
  aparajita: -240,
  shiuli: 712,
  incense: 770,
  plate: 816,
  bell: 1344,
  joba: 1410,
  marigold: 1904,
  jui: 2048,
  tagar: 2164,
} as const;

/**
 * Plant breath in degrees. sin is ±1.05 and noise1 is ±0.42, so the raw sum
 * stays inside ±1.47. The clamp is the guarantee it never passes 1.8°.
 */
function swayDeg(f: number, seed: number): number {
  const raw = 1.05 * Math.sin(f * 0.027 + seed * 0.61) + 0.42 * noise1(f * 0.019, seed + 7);
  if (raw > 1.8) return 1.8;
  if (raw < -1.8) return -1.8;
  return raw;
}

/** Joba in the earth beside the verandah. Lower stems stay planted; the crown sways. */
const JobaShrub: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const deg = swayDeg(f, seed + 2);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={1} cy={3} rx={22} ry={4.2} fill={C.shadow} opacity={0.2} />
      <path d="M -14 1 Q -4 -6 0 -8 Q 8 -5 14 1 Q 6 4 -8 4 Z" fill={C.earth} stroke={INK} strokeWidth={0.4} />
      <path d="M -8 -1 Q 0 -6 9 -1" stroke={C.earthHi} strokeWidth={0.8} fill="none" opacity={0.65} />
      {[-8, 0, 9].map((bx, i) => (
        <path
          key={bx}
          d={`M ${bx} 0 Q ${bx * 0.45} -14 ${bx * 0.25} -26`}
          stroke={i === 1 ? "#5a4030" : "#6a4c38"}
          strokeWidth={2.6 - i * 0.35}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <g transform={`rotate(${deg.toFixed(2)} 0 -26)`}>
        {[-8, 0, 9].map((bx, i) => (
          <path
            key={`up-${bx}`}
            d={`M ${(bx * 0.25).toFixed(1)} -26 Q ${(bx * 0.7).toFixed(1)} -56 ${(bx * 0.85).toFixed(1)} -84`}
            stroke={i === 1 ? "#5a4030" : "#6a4c38"}
            strokeWidth={1.8 - i * 0.2}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <ellipse cx={-2} cy={-78} rx={20} ry={16} fill="#21461e" />
        <ellipse cx={-12} cy={-64} rx={11} ry={8} fill="#275224" />
        <ellipse cx={12} cy={-66} rx={10} ry={8} fill="#1e4a22" />
        {[
          [-10, -88, 12, 6.2],
          [4, -92, -8, 5.6],
          [12, -74, 24, 5.2],
          [-2, -68, 40, 4.8],
        ].map(([bx, by, rot, r], i) => (
          <GhibliJabaBlossom key={i} x={bx} y={by} r={r} rot={rot} />
        ))}
      </g>
      <path d="M 8 1 C 12 -1 14 2 11 3.2 Z" fill="#c43830" opacity={0.9} />
    </g>
  );
};

/** Low shiuli, with a few fallen blooms at the foot. The fallen ones do not sway. */
const ShiuliCluster: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const deg = swayDeg(f, seed + 4);
  const stems = [
    { bx: -8, h: 62, lean: -8 },
    { bx: 0, h: 74, lean: 1 },
    { bx: 8, h: 58, lean: 9 },
  ];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={3} rx={18} ry={3.6} fill={C.shadow} opacity={0.18} />
      <path d="M -8 0 Q -2 -8 2 -10 Q 6 -6 8 0 Z" fill="#5a3c26" stroke={INK} strokeWidth={0.35} />
      <g transform={`rotate(${deg.toFixed(2)} 0 -6)`}>
        {stems.map((s, i) => (
          <g key={i}>
            <path
              d={`M ${s.bx} -2 Q ${s.bx + s.lean * 0.4} ${-2 - s.h * 0.55} ${s.bx + s.lean} ${-2 - s.h}`}
              stroke={i % 2 ? "#5c4030" : "#6e5040"}
              strokeWidth={2.1 - i * 0.25}
              fill="none"
              strokeLinecap="round"
            />
            {[-1, 1].map((side) => (
              <ellipse
                key={side}
                cx={s.bx + s.lean * 0.6 + side * 6}
                cy={-8 - s.h * 0.55}
                rx={5.5}
                ry={2.2}
                fill={side < 0 ? C.leafLo : C.leaf}
                transform={`rotate(${side * 36} ${s.bx + s.lean * 0.6 + side * 6} ${-8 - s.h * 0.55})`}
              />
            ))}
            <GhibliInkBloom x={s.bx + s.lean} y={-4 - s.h} r={4.4} kind="shiuli" rot={i * 24} />
          </g>
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <GhibliInkBloom
          key={`fall-${i}`}
          x={-12 + i * 10 + (hash(seed + i) - 0.5) * 3}
          y={2 + hash(seed + i * 2) * 2}
          r={3.1}
          kind="shiuli"
          rot={i * 37}
        />
      ))}
    </g>
  );
};

/** Marigold in a clay rim. The rim stays planted; only the stems sway. */
const MarigoldPot: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const deg = swayDeg(f, seed + 6);
  const stems = [
    { x: -7, h: 28, r: 5.6 },
    { x: 1, h: 38, r: 6.4 },
    { x: 8, h: 26, r: 5.2 },
  ];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={1} cy={2.5} rx={16} ry={3.4} fill={C.shadow} opacity={0.2} />
      <path d="M -13 0 C -14 -5 -10 -14 0 -15 C 10 -14 14 -5 13 0 Z" fill={C.clay} stroke={INK} strokeWidth={0.65} />
      <ellipse cx={0} cy={-15} rx={12} ry={2.6} fill={C.clayLo} stroke={INK} strokeWidth={0.45} />
      <ellipse cx={0} cy={-15.6} rx={8} ry={1.5} fill="#3a2414" />
      <path d="M -8 -7 C -3 -10 4 -10 8 -6.5" stroke={C.clayHi} strokeWidth={1.2} fill="none" opacity={0.6} strokeLinecap="round" />
      <g transform={`rotate(${deg.toFixed(2)} 0 -15)`}>
        {stems.map((st, i) => (
          <g key={i}>
            <path
              d={`M ${st.x * 0.25} -15 Q ${st.x * 0.7} ${-15 - st.h * 0.55} ${st.x} ${-15 - st.h}`}
              stroke="#3d7a32"
              strokeWidth={1.35}
              fill="none"
              strokeLinecap="round"
            />
            <ellipse
              cx={st.x - 5}
              cy={-15 - st.h * 0.45}
              rx={5}
              ry={2.4}
              fill={i % 2 ? C.leaf : C.leafHi}
              transform={`rotate(${-24 + i * 14} ${st.x - 5} ${-15 - st.h * 0.45})`}
            />
            <g transform={`translate(${st.x} ${-16 - st.h})`}>
              {Array.from({ length: 8 }, (_, k) => (
                <ellipse
                  key={k}
                  cx={0}
                  cy={-st.r * 0.55}
                  rx={st.r * 0.34}
                  ry={st.r * 0.72}
                  fill={k % 2 ? "#e8a028" : "#f0c040"}
                  transform={`rotate(${k * 45})`}
                />
              ))}
              <circle r={st.r * 0.32} fill="#c46a18" />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
};

/** Five-petal jui star, small enough to lie inside the thala. */
const JuiStar: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 2.4, rot = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
    {Array.from({ length: 5 }, (_, k) => (
      <ellipse key={k} cx={0} cy={-r} rx={r * 0.38} ry={r} fill="#f7f4ee" stroke={INK} strokeWidth={0.25} transform={`rotate(${k * 72})`} />
    ))}
    <circle r={r * 0.38} fill="#e2b43a" />
  </g>
);

/** Small kansha thala on the ground. Offered blooms lie in it. It does not sway. */
const BrassPlate: React.FC<{ x: number; y: number; seed: number }> = ({ x, y, seed }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={1} cy={2.2} rx={16} ry={3.2} fill={C.shadow} opacity={0.22} />
    <ellipse cx={0} cy={0.4} rx={14.5} ry={4.6} fill={C.brassLo} />
    <ellipse cx={0} cy={0} rx={14} ry={4.3} fill={C.brass} stroke={C.brassInk} strokeWidth={0.7} />
    <ellipse cx={0} cy={0} rx={10.2} ry={3} fill="none" stroke={C.brassHi} strokeWidth={0.55} opacity={0.85} />
    <ellipse cx={0} cy={0.2} rx={6.4} ry={1.9} fill="#b8893a" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + hash(seed) * 0.2;
      return (
        <line
          key={i}
          x1={Math.cos(a) * 8.2}
          y1={Math.sin(a) * 2.45}
          x2={Math.cos(a) * 10.4}
          y2={Math.sin(a) * 3.15}
          stroke={C.brassInk}
          strokeWidth={0.35}
          opacity={0.55}
        />
      );
    })}
    <path d="M -8 -0.6 Q -2 -2.2 4 -1" stroke={C.brassHi} strokeWidth={0.8} fill="none" opacity={0.7} strokeLinecap="round" />
    <GhibliInkBloom x={-3.2} y={-0.2} r={2.5} kind="shiuli" rot={16} />
    <GhibliJabaBlossom x={3.6} y={0.5} r={2.4} rot={-18} />
    <JuiStar x={0.4} y={-1.1} r={1.7} rot={8} />
  </g>
);

/** Brass dhoop-dani. The cup stays put; the smoke rises and drifts west, never toward the doorway. */
const Incense: React.FC<{ x: number; y: number; f: number; seed: number; uid: string }> = ({ x, y, f, seed, uid }) => {
  const coal = 0.45 + 0.2 * (0.5 + 0.5 * noise1(f * 0.09, seed + 3));
  const wisps = [0, 1].map((i) => {
    const bias = i === 0 ? -1.5 : 1.2;
    const a = Math.sin(f * 0.048 + seed + i * 1.7);
    const b = Math.sin(f * 0.033 + seed * 0.4 + i);
    const c1 = Math.max(-12, Math.min(4, bias - 3 + a * 3.2));
    const c2 = Math.max(-14, Math.min(4, bias - 7 + b * 4));
    const end = Math.max(-14, Math.min(3, bias - 5 + a * 2));
    const top = -78 - i * 6;
    return `M ${(-i * 1.2).toFixed(1)} -20 C ${c1.toFixed(1)} -38 ${c2.toFixed(1)} -56 ${end.toFixed(1)} ${top}`;
  });
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-smoke`} x1="0" y1="-20" x2="0" y2="-84" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.smoke} stopOpacity={0.62} />
          <stop offset="0.5" stopColor={C.smoke} stopOpacity={0.26} />
          <stop offset="1" stopColor={C.smoke} stopOpacity={0} />
        </linearGradient>
      </defs>
      <ellipse cx={1} cy={2} rx={12} ry={2.6} fill={C.shadow} opacity={0.2} />
      <path d="M -5 0 L -3.2 -5 L 3.2 -5 L 5 0 Z" fill={C.brassLo} stroke={C.brassInk} strokeWidth={0.4} />
      <ellipse cx={0} cy={0} rx={5.4} ry={1.5} fill={C.brass} stroke={C.brassInk} strokeWidth={0.35} />
      <path d="M -1.6 -5 L -1.2 -11 L 1.2 -11 L 1.6 -5 Z" fill={C.brass} />
      <path d="M -10 -20 Q -11 -12 0 -11 Q 11 -12 10 -20 Z" fill={C.brass} stroke={C.brassInk} strokeWidth={0.6} />
      <path d="M -6 -16 Q -2 -14 3 -16.5" stroke={C.brassHi} strokeWidth={0.9} fill="none" opacity={0.75} strokeLinecap="round" />
      <ellipse cx={0} cy={-20} rx={10} ry={2.3} fill={C.brassHi} stroke={C.brassInk} strokeWidth={0.4} />
      <ellipse cx={0} cy={-20.2} rx={7.6} ry={1.5} fill="#3a2a18" />
      <circle cx={-2.2} cy={-20.4} r={0.9} fill="#c4843a" opacity={coal} />
      <circle cx={1.8} cy={-20.1} r={0.7} fill="#8a8178" opacity={0.8} />
      <path d="M -8 -16 L -18 -21" stroke={C.brassLo} strokeWidth={1.7} strokeLinecap="round" />
      <path d="M -8 -15.2 L -17.2 -19.8" stroke={C.brassHi} strokeWidth={0.45} strokeLinecap="round" opacity={0.7} />
      <circle cx={-18.4} cy={-21.2} r={1.5} fill={C.brass} stroke={C.brassInk} strokeWidth={0.35} />
      {wisps.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={`url(#${uid}-smoke)`}
          strokeWidth={i === 0 ? 1.5 : 0.9}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};

/** Household hand bell, mouth on the ground, handle up. A breath of sway, not a ring. */
const HandBell: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const deg = swayDeg(f, seed + 9) * 0.7;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={1} cy={2} rx={12} ry={2.5} fill={C.shadow} opacity={0.22} />
      <g transform={`rotate(${deg.toFixed(2)} 0 0)`}>
        <path
          d="M -11 0 Q -12 -8 -6 -15 L 6 -15 Q 12 -8 11 0 Z"
          fill={C.brass}
          stroke={C.brassInk}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />
        <path d="M -7 -5 Q -1 -11 5 -13" stroke={C.brassHi} strokeWidth={1.05} fill="none" opacity={0.75} strokeLinecap="round" />
        <path d="M -9 -2 Q 0 1 9 -2" stroke={C.brassLo} strokeWidth={0.6} fill="none" opacity={0.45} />
        <ellipse cx={0} cy={0} rx={11} ry={2.3} fill={C.brassLo} stroke={C.brassInk} strokeWidth={0.45} />
        <line x1={0} y1={-12} x2={0.4} y2={-3} stroke={C.brassInk} strokeWidth={0.7} strokeLinecap="round" />
        <circle cx={0.4} cy={-2.4} r={1.45} fill={C.brassLo} stroke={C.brassInk} strokeWidth={0.3} />
        <rect x={-1.2} y={-23} width={2.4} height={8} rx={0.5} fill={C.brassLo} />
        <circle cx={0} cy={-24} r={2.2} fill={C.brassHi} stroke={C.brassInk} strokeWidth={0.4} />
      </g>
    </g>
  );
};

export const VedicShrineLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 91 }) => {
  const uid = `vsl${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <AparajitaVine x={AT.aparajita} y={y} s={0.92} f={f} seed={seed + 1} />
      <ShiuliCluster x={AT.shiuli} y={y} f={f} seed={seed} />
      <Incense x={AT.incense} y={y} f={f} seed={seed} uid={uid} />
      <BrassPlate x={AT.plate} y={y} seed={seed} />
      <HandBell x={AT.bell} y={y} f={f} seed={seed} />
      <JobaShrub x={AT.joba} y={y} f={f} seed={seed} />
      <MarigoldPot x={AT.marigold} y={y} f={f} seed={seed} />
      <JuiShrub x={AT.jui} y={y} s={0.85} f={f} seed={seed + 3} />
      <TagarBush x={AT.tagar} y={y} s={0.78} f={f} seed={seed + 5} />
    </g>
  );
};
