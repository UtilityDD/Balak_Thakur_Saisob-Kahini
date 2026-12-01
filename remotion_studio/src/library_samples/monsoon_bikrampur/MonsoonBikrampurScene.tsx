/**
 * Monsoon-bikrampur (432 frames / 18.0s @ 24fps): Cinematic Ghibli monsoon aerial drone flight
 * faithful to Chapter 1 of Sri Sri Balak Brahmachari's Saisob Kahini (চারুশীলা দেবীর বিবাহ):
 *
 *   - Swollen Padma River meeting the hand-dug serpentine "Atharo-Benki" canal (আঠার-বেঁকী খাল)
 *   - Flooded monsoon plains reflecting stormy silver-teal skies, with raised homestead mounds
 *     (7–8 cubits high) floating like lush emerald islands ("জলে ভরা মাঠের মাঝে ছোট্ট ছোট্ট দ্বীপের মত বাড়ীগুলো")
 *   - Country boats rowing between island homes (the only way to travel in monsoon)
 *   - Tiny ED Post Office & small village bazaar island along the canal
 *   - Final hero descent onto Ambikanath Vidyabhushan's raised southern-end compound with its
 *     landmark brick দালান & white-washed বৈঠকখানা beacon, glowing warmly with wedding preparations
 *
 * Clean cinema frame — zero text overlays.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { GhibliBirdFlock } from "../../ghibli_pipeline/core/GhibliLifeKit";
import { GhibliGrade } from "../../ghibli_pipeline/GhibliStage";

export const MONSOON_BIKRAMPUR_FRAMES = 432; // 18.0s @ 24fps

function prng(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Lush monsoon-drenched multi-lobe tree canopy (richer emerald-teal shadows) */
const MonsoonTree: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.065 + seed * 1.4) * 2.4;
  const v = prng(seed * 2.3);
  const deepCol = v > 0.55 ? "#15331a" : "#1a3c1f";
  const midCol = v > 0.6 ? "#27582a" : v > 0.3 ? "#316832" : "#3a7438";
  const hiCol = v > 0.5 ? "#5a944a" : "#6ca454";

  const lobes = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 + prng(seed + i * 3.7) * 0.45;
    const dist = r * (0.4 + prng(seed + i * 7.1) * 0.24);
    const lr = r * (0.38 + prng(seed + i * 11.3) * 0.18);
    return { lx: Math.cos(a) * dist, ly: Math.sin(a) * dist, lr };
  });

  return (
    <g transform={`translate(${x + sway * 0.4}, ${y})`}>
      <ellipse cx={-r * 0.36} cy={r * 0.4} rx={r * 1.12} ry={r * 0.88} fill="#0b1d12" opacity={0.34} />
      <g transform={`translate(${-r * 0.14}, ${r * 0.14})`}>
        {lobes.map((l, i) => (
          <circle key={`d${i}`} cx={l.lx} cy={l.ly} r={l.lr} fill={deepCol} />
        ))}
      </g>
      {lobes.map((l, i) => (
        <circle key={`m${i}`} cx={l.lx} cy={l.ly} r={l.lr * 0.9} fill={midCol} />
      ))}
      <circle cx={0} cy={0} r={r * 0.62} fill={midCol} />
      {lobes.slice(0, 4).map((l, i) => (
        <circle
          key={`h${i}`}
          cx={l.lx * 0.5 + r * 0.18}
          cy={l.ly * 0.5 - r * 0.18}
          r={l.lr * 0.62}
          fill={hiCol}
          opacity={0.86}
        />
      ))}
      <circle cx={r * 0.24} cy={-r * 0.24} r={r * 0.2} fill="#9ec67a" opacity={0.48} />
    </g>
  );
};

/** Natural wind-swept Bengal coconut palm: curved slender trunk, irregular asymmetrical
 *  curving fronds with serrated feathery leaflets, deep underside fronds & green coconuts
 *  (zero geometric starburst/pinwheel symmetry!) */
const MonsoonPalm: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.075 + seed * 1.9) * 3.2;
  const leanX = (prng(seed * 3.1) - 0.5) * r * 0.55;
  const leanY = -r * 0.35;

  // 9 asymmetrical, wind-bent fronds (irregular angles, lengths & natural droop)
  const fronds = Array.from({ length: 9 }, (_, i) => {
    const baseAng = (i * 40) + (prng(seed + i * 7.3) - 0.5) * 26 + seed * 19;
    // Slight monsoon wind push toward the left-southwest
    const ang = baseAng + sway * (0.9 + prng(seed + i) * 0.6);
    const len = r * (0.68 + prng(seed + i * 5.3) * 0.48);
    const curve = (prng(seed + i * 11.1) - 0.35) * len * 0.38;
    const isUnder = i < 4;
    return { ang, len, curve, isUnder };
  });

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Soft irregular canopy shadow on ground */}
      <ellipse cx={-r * 0.42} cy={r * 0.36} rx={r * 0.82} ry={r * 0.52} fill="#0c1e12" opacity={0.28} />
      {/* Visible slender curved palm trunk rising to the crown */}
      <path
        d={`M 0 ${r * 0.22} Q ${leanX * 0.5} ${leanY * 0.4} ${leanX + sway * 0.4} ${leanY}`}
        fill="none"
        stroke="#5a4732"
        strokeWidth={Math.max(3, r * 0.11)}
        strokeLinecap="round"
      />
      {/* Crown group */}
      <g transform={`translate(${leanX + sway * 0.5}, ${leanY})`}>
        {fronds.map((fr, i) => {
          const L = fr.len;
          const C = fr.curve;
          const col = fr.isUnder ? "#1e4522" : i % 2 === 0 ? "#316830" : "#457e3b";
          return (
            <g key={i} transform={`rotate(${fr.ang})`}>
              {/* Feathery curving frond blade with natural leaflet notches */}
              <path
                d={`M 0 0 Q ${L * 0.25} ${C * 0.3 - L * 0.14} ${L * 0.48} ${C * 0.55 - L * 0.08} Q ${L * 0.72} ${C * 0.85 - L * 0.11} ${L} ${C} Q ${L * 0.7} ${C * 0.85 + L * 0.12} ${L * 0.45} ${C * 0.52 + L * 0.09} Q ${L * 0.22} ${C * 0.28 + L * 0.13} 0 0 Z`}
                fill={col}
                opacity={fr.isUnder ? 0.88 : 0.94}
              />
              {/* Subtle curved central midrib */}
              <path
                d={`M 0 0 Q ${L * 0.5} ${C * 0.55} ${L * 0.94} ${C * 0.95}`}
                fill="none"
                stroke={fr.isUnder ? "#3a6834" : "#7ca85e"}
                strokeWidth={0.95}
                opacity={0.62}
              />
            </g>
          );
        })}
        {/* Tiny cluster of green coconuts at the heart of the crown */}
        <circle cx={-2} cy={2} r={r * 0.09} fill="#5e7c34" />
        <circle cx={3} cy={1} r={r * 0.08} fill="#6e8c3e" />
        <circle cx={0} cy={-2} r={r * 0.08} fill="#4c6828" />
      </g>
    </g>
  );
};

/** 3D-extruded oblique village hut on a raised monsoon island */
const IslandHut: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  tin?: boolean;
  warmLamp?: boolean;
  seed: number;
}> = ({ x, y, w, h, rot = 0, tin = false, warmLamp = false, seed }) => {
  const wallH = 14;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      <polygon
        points={`${-w / 2},${-h / 2} ${-w / 2 - 14},${-h / 2 + 14} ${-w / 2 - 14},${h / 2 + wallH + 10} ${w / 2 - 10},${h / 2 + wallH + 10} ${w / 2},${h / 2 + wallH}`}
        fill="#0d1c10"
        opacity={0.38}
      />
      {/* Visible wet mud wall */}
      <rect x={-w / 2 + 3} y={h / 2 - 2} width={w - 6} height={wallH} fill={tin ? "#7c7e78" : "#876e4e"} stroke="#3f311e" strokeWidth={1.1} />
      {/* Doorway (with warm oil-lamp spill if lit) */}
      <rect x={-6} y={h / 2 + 2} width={12} height={wallH - 4} fill={warmLamp ? "#f2b858" : "#221a12"} opacity={0.92} />
      {warmLamp && <ellipse cx={0} cy={h / 2 + wallH + 6} rx={18} ry={8} fill="#ffcf70" opacity={0.32} />}
      {/* Rain-darkened thatch or corrugated tin roof */}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={2}
        fill={tin ? "#546874" : "#7a5c32"}
        stroke={tin ? "#32404a" : "#4a361a"}
        strokeWidth={1.4}
      />
      <polygon
        points={`${-w / 2},${-h / 2} ${w / 2},${-h / 2} ${w / 2 - 2},0 ${-w / 2 + 2},0`}
        fill={tin ? "#7f96a4" : "#a8864e"}
      />
      <g stroke={tin ? "#3e505c" : "#523b1c"} strokeWidth={0.85} opacity={0.42}>
        {Array.from({ length: Math.max(4, Math.floor(w / 9)) }, (_, i) => {
          const sx = -w / 2 + 5 + i * 9 + (prng(seed + i) - 0.5) * 2;
          return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx} y2={h / 2 - 2} />;
        })}
      </g>
      <line x1={-w / 2 + 2} y1={0} x2={w / 2 - 2} y2={0} stroke={tin ? "#bfd2dc" : "#cfb07a"} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
};

/** Raised homestead island (৭-৮ হাত উঁচু ভিটা) floating in flooded monsoon plains */
const HomesteadIsland: React.FC<{
  x: number;
  y: number;
  rx: number;
  ry: number;
  seed: number;
  f: number;
  bazaar?: boolean;
}> = ({ x, y, rx, ry, seed, f, bazaar = false }) => {
  const moundH = 18; // 7–8 cubits raised earth embankment above the floodwater!
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Organic fractal-displaced raised earth embankment (7-8 cubits above floodwater) */}
      <g filter="url(#island-natural-edge)">
        <ellipse cx={0} cy={moundH + 10} rx={rx + 18} ry={ry + 12} fill="#163a42" opacity={0.34} />
        <ellipse cx={0} cy={moundH} rx={rx + 4} ry={ry + 3} fill="#6e5a3e" />
        <ellipse cx={0} cy={moundH * 0.55} rx={rx + 2} ry={ry + 2} fill="#5c6e38" />
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#3f6e34" />
      </g>
      {/* Inner courtyard earth */}
      <ellipse cx={0} cy={4} rx={rx * 0.58} ry={ry * 0.5} fill="#9c865e" opacity={0.85} />
      {/* Huts on the island */}
      {bazaar ? (
        <>
          <IslandHut x={-rx * 0.28} y={-14} w={66} h={30} rot={-4} tin seed={seed + 1} warmLamp />
          <IslandHut x={rx * 0.25} y={-8} w={58} h={28} rot={5} seed={seed + 2} warmLamp />
          <IslandHut x={-4} y={24} w={64} h={28} rot={-2} seed={seed + 3} />
        </>
      ) : (
        <>
          <IslandHut x={-rx * 0.16} y={-10} w={62} h={28} rot={-5 + prng(seed) * 10} seed={seed + 1} warmLamp={seed % 2 === 0} />
          <IslandHut x={rx * 0.24} y={16} w={46} h={22} rot={6 - prng(seed + 1) * 12} seed={seed + 2} />
        </>
      )}
      {/* Trees & palms crowning the island */}
      <MonsoonTree x={-rx * 0.62} y={-ry * 0.28} r={28 + prng(seed) * 14} seed={seed + 10} f={f} />
      <MonsoonTree x={rx * 0.56} y={-ry * 0.34} r={24 + prng(seed + 2) * 14} seed={seed + 11} f={f} />
      <MonsoonPalm x={rx * 0.42} y={ry * 0.36} r={30} seed={seed + 12} f={f} />
      {rx > 95 && <MonsoonPalm x={-rx * 0.44} y={ry * 0.4} r={28} seed={seed + 13} f={f} />}
    </g>
  );
};

/** Authentic 1920s Bengal hand-rowed wooden nouka (ডিঙি / গয়না নৌকা):
 *  - Dark tarred curved hull with tapered upturned bow/stern (গলুই)
 *  - Woven bamboo arched ছই with ribs
 *  - Visible মাঝি (boatman) at stern with gently animated wooden oar (বৈঠা)
 *  - Soft, gentle curved oar-ripples only — ZERO motorboat V-wakes! */
const MonsoonBoat: React.FC<{
  x: number;
  y: number;
  rot: number;
  s?: number;
  seed: number;
  f: number;
  rowing?: boolean;
  lantern?: boolean;
}> = ({ x, y, rot, s = 1, seed, f, rowing = true, lantern = false }) => {
  const bob = Math.sin(f * 0.06 + seed) * 1.1;
  const oarSwing = rowing ? Math.sin(f * 0.14 + seed * 2.1) * 18 : 0;
  const rippleT = ((f * 0.045 + seed * 0.37) % 1);
  return (
    <g transform={`translate(${x}, ${y + bob}) rotate(${rot}) scale(${s})`}>
      {/* Gentle, soft fading curved water rings from slow rowing (NO speedboat V-wake!) */}
      {rowing && (
        <g fill="none" stroke="#cde2e4" strokeLinecap="round">
          <ellipse
            cx={-22 - rippleT * 14}
            cy={0}
            rx={14 + rippleT * 14}
            ry={6 + rippleT * 6}
            strokeWidth={1.1}
            opacity={(1 - rippleT) * 0.24}
          />
          {/* Subtle oar-dip ring beside the stern */}
          <circle
            cx={-20}
            cy={13}
            r={3 + rippleT * 9}
            strokeWidth={1}
            opacity={(1 - rippleT) * 0.28}
          />
        </g>
      )}
      {/* Soft dark hull reflection in monsoon water */}
      <ellipse cx={-2} cy={5} rx={30} ry={7} fill="#0c2026" opacity={0.34} />
      {/* Authentic 1920s tapered wooden hull (dark tarred timber) */}
      <path
        d="M -38 0 C -26 -8.5, -10 -10.5, 4 -10 C 18 -9.5, 30 -5.5, 40 0 C 30 5.5, 18 9.5, 4 10 C -10 10.5, -26 8.5, -38 0 Z"
        fill="#4a3018"
        stroke="#221307"
        strokeWidth={1.3}
      />
      {/* Inner recessed wooden deck & ribs */}
      <path
        d="M -29 0 C -19 -6, -8 -7, 4 -6.8 C 16 -6.5, 24 -3.5, 31 0 C 24 3.5, 16 6.5, 4 6.8 C -8 7, -19 6, -29 0 Z"
        fill="#664526"
      />
      {/* Woven arched bamboo ছই (rain shelter) */}
      <path
        d="M -11 -5.8 C -2 -7.2, 10 -7.2, 18 -5.4 L 18 5.4 C 10 7.2, -2 7.2, -11 5.8 Z"
        fill="#9e7d46"
        stroke="#4f3816"
        strokeWidth={1.1}
      />
      <line x1={-10} y1={0} x2={17} y2={0} stroke="#ccb078" strokeWidth={1.2} />
      {[-4, 3, 10].map((rx) => (
        <line key={rx} x1={rx} y1={-6} x2={rx} y2={6} stroke="#5a4018" strokeWidth={0.9} opacity={0.6} />
      ))}
      {/* Boatman (মাঝি) at the stern with animated wooden oar (বৈঠা) */}
      {rowing && (
        <g transform="translate(-21, 0)">
          {/* Oar shaft & paddle blade dipping into the water */}
          <g transform={`rotate(${oarSwing})`}>
            <line x1={0} y1={0} x2={-4} y2={18} stroke="#8c6838" strokeWidth={1.6} strokeLinecap="round" />
            <ellipse cx={-4.5} cy={19} rx={2.2} ry={4.2} fill="#6b4b22" />
          </g>
          {/* Boatman in white dhoti / gamcha */}
          <circle cx={0} cy={0} r={3.4} fill="#e8e2d2" />
          <circle cx={0.6} cy={-0.4} r={1.6} fill="#241810" />
        </g>
      )}
      {/* Tiny warm hurricane lantern hanging at the bow */}
      {lantern && (
        <>
          <circle cx={26} cy={0} r={9} fill="#ffcf6b" opacity={0.3} />
          <circle cx={26} cy={0} r={2.2} fill="#fff3c4" />
        </>
      )}
    </g>
  );
};

/** 13 raised village islands floating across the flooded Bikrampur plains */
const VILLAGE_ISLANDS = [
  { x: 540, y: 2440, rx: 112, ry: 74, seed: 11 },
  { x: 1840, y: 2380, rx: 120, ry: 78, seed: 12 },
  { x: 640, y: 2040, rx: 105, ry: 68, seed: 13 },
  { x: 1760, y: 1960, rx: 116, ry: 74, seed: 14 },
  { x: 460, y: 1680, rx: 108, ry: 70, seed: 15 },
  // ED Post Office + tiny village bazaar island along the Atharo-Benki bend!
  { x: 1580, y: 1560, rx: 136, ry: 84, seed: 16, bazaar: true },
  { x: 760, y: 1320, rx: 102, ry: 66, seed: 17 },
  { x: 1920, y: 1260, rx: 112, ry: 72, seed: 18 },
  { x: 480, y: 980, rx: 118, ry: 76, seed: 19 },
  { x: 1740, y: 860, rx: 108, ry: 70, seed: 20 },
  { x: 620, y: 560, rx: 100, ry: 64, seed: 21 },
  { x: 1860, y: 520, rx: 114, ry: 72, seed: 22 },
];

/** Slow, unhurried 1920s hand-rowed country boats moving gently between flooded island homes */
const MONSOON_BOATS = [
  { x0: 880, y0: 2660, dx: 95, dy: -70, rot: -36, s: 1.0, seed: 101, lantern: true },
  { x0: 1560, y0: 2540, dx: -85, dy: -85, rot: -135, s: 0.94, seed: 102, lantern: false },
  { x0: 1060, y0: 2110, dx: 70, dy: -100, rot: -55, s: 0.92, seed: 103, lantern: true },
  { x0: 1450, y0: 1760, dx: -75, dy: -65, rot: -140, s: 0.88, seed: 104, lantern: false },
  { x0: 910, y0: 1520, dx: 85, dy: -75, rot: -41, s: 0.92, seed: 105, lantern: true },
  { x0: 1320, y0: 1150, dx: -65, dy: -60, rot: -138, s: 0.94, seed: 106, lantern: true },
  { x0: 960, y0: 1010, dx: 45, dy: -60, rot: -52, s: 0.96, seed: 107, lantern: true },
];

/** Concentric raindrop ripples expanding across the flooded plains */
const RAIN_RIPPLES = Array.from({ length: 42 }, (_, i) => ({
  x: 240 + prng(i * 4.7) * 1920,
  y: 420 + prng(i * 8.3) * 2680,
  phase: prng(i * 11.1) * 36,
}));

/** Diagonal foreground monsoon rain streaks */
const RAIN_STREAKS = Array.from({ length: 110 }, (_, i) => ({
  x: prng(i * 5.1) * 2100 - 90,
  y: prng(i * 9.3) * 1200 - 60,
  len: 36 + prng(i * 3.7) * 44,
  speed: 22 + prng(i * 7.9) * 16,
  op: 0.14 + prng(i * 2.9) * 0.22,
}));

export const MonsoonBikrampurComp: React.FC = () => {
  const f = useCurrentFrame();

  // Smooth 18s (432f) continuous drone flight:
  // Act 1 (0–150f):   High above the swollen Padma & mouth of the serpentine Atharo-Benki canal
  // Act 2 (150–300f): Banking along the 18-bend canal past flooded homestead islands & tiny bazaar
  // Act 3 (300–432f): Descending hero approach onto Ambikanath's landmark বৈঠকখানা brick house!
  const flightT = interpolate(f, [0, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const worldFocusY = interpolate(
    flightT,
    [0, 0.24, 0.52, 0.78, 1],
    [2820, 2280, 1660, 1040, 690],
  );
  // Subtle serpentine banking following the bends of Atharo-Benki!
  const bankX = Math.sin(flightT * Math.PI * 2.6) * 72;
  const bankRoll = Math.sin(flightT * Math.PI * 2.6) * 2.2;
  const tiltDeg = interpolate(flightT, [0, 0.58, 1], [23, 39, 51]);
  const zoom = interpolate(flightT, [0, 0.65, 1], [1.02, 1.32, 2.24], {
    easing: Easing.inOut(Easing.quad),
  });

  const introFade = interpolate(f, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shadowShiftX = f * 1.8;
  const shadowShiftY = f * 0.7;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #567080 0%, #8aa2a8 34%, #3c646c 100%)",
        opacity: introFade,
        overflow: "hidden",
      }}
    >
      {/* Brooding Ghibli monsoon cloud sky band at the top horizon */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #475e70 0%, #7d96a2 18%, #c6d4cc 36%, rgba(198,212,204,0) 58%)",
          pointerEvents: "none",
        }}
      />

      {/* 3D-tilted flooded monsoon Bikrampur world */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 2400,
          height: 3600,
          marginLeft: -1200,
          marginTop: -1800,
          transform: `perspective(1250px) rotateX(${tiltDeg}deg) rotateZ(${bankRoll}deg) scale(${zoom}) translate(${-bankX}px, ${1800 - worldFocusY}px)`,
          transformOrigin: "50% 50%",
          willChange: "transform",
        }}
      >
        <svg width={2400} height={3600} viewBox="0 0 2400 3600">
          <defs>
            {/* Vast flooded monsoon plains reflecting stormy silver-emerald sky */}
            <linearGradient id="flood-plains" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3c6c70" />
              <stop offset="42%" stopColor="#4c807e" />
              <stop offset="76%" stopColor="#3b6e6e" />
              <stop offset="100%" stopColor="#2c565e" />
            </linearGradient>

            {/* Swollen monsoon Padma River (South) */}
            <linearGradient id="monsoon-padma" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#265060" />
              <stop offset="45%" stopColor="#386878" />
              <stop offset="80%" stopColor="#4c7d88" />
              <stop offset="100%" stopColor="#224858" />
            </linearGradient>

            {/* Deeper emerald-teal channel of the hand-dug Atharo-Benki Canal */}
            <linearGradient id="atharo-canal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e4a52" />
              <stop offset="50%" stopColor="#366f76" />
              <stop offset="100%" stopColor="#1e4a52" />
            </linearGradient>

            {/* Silver-gold monsoon cloud break reflection on floodwater */}
            <radialGradient id="monsoon-silver-glint" cx="62%" cy="40%" r="52%">
              <stop offset="0%" stopColor="#e8f2ee" stopOpacity={0.34} />
              <stop offset="48%" stopColor="#c4dce0" stopOpacity={0.14} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </radialGradient>

            {/* Submerged green paddy blades peeking softly beneath the floodwater */}
            <filter id="flood-mottle" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="4" seed="88" result="m" />
              <feColorMatrix
                in="m"
                type="matrix"
                values="0 0 0 0 0.14  0 0 0 0 0.34  0 0 0 0 0.22  0 0 0 0.34 0"
              />
            </filter>

            <filter id="monsoon-mist" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="34" />
            </filter>

            <filter id="monsoon-cloud-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="48" />
            </filter>

            {/* Natural fractal shoreline roughening for hand-dug Atharo-Benki khal & organic island mounds */}
            <filter id="khal-natural-edge" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="31" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="34" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            <filter id="island-natural-edge" x="-12%" y="-12%" width="124%" height="124%">
              <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="19" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            <pattern id="baithak-brick" width="12" height="6" patternUnits="userSpaceOnUse">
              <rect width="12" height="6" fill="#a45c44" />
              <line x1="0" y1="3" x2="12" y2="3" stroke="#683422" strokeWidth="0.7" opacity={0.45} />
              <line x1="6" y1="0" x2="6" y2="3" stroke="#683422" strokeWidth="0.7" opacity={0.45} />
            </pattern>
          </defs>

          {/* 1. VAST FLOODED MONSOON PLAINS ("বর্ষায় রাস্তা মাঠ সবই ডুবে যায়") */}
          <rect x={0} y={0} width={2400} height={3600} fill="url(#flood-plains)" />

          {/* Soft, feathered submerged paddy shoals peeking beneath the floodwater (zero hard rectangles!) */}
          <g filter="url(#monsoon-mist)" opacity={0.44}>
            <ellipse cx={460} cy={2080} rx={340} ry={220} fill="#347244" transform="rotate(-12 460 2080)" />
            <ellipse cx={1890} cy={2020} rx={360} ry={230} fill="#326e42" transform="rotate(14 1890 2020)" />
            <ellipse cx={490} cy={1360} rx={350} ry={210} fill="#367446" transform="rotate(8 490 1360)" />
            <ellipse cx={1920} cy={1320} rx={340} ry={220} fill="#306b40" transform="rotate(-10 1920 1320)" />
            <ellipse cx={480} cy={680} rx={320} ry={190} fill="#347044" transform="rotate(-6 480 680)" />
            <ellipse cx={1880} cy={660} rx={330} ry={200} fill="#326c42" transform="rotate(11 1880 660)" />
          </g>
          <rect x={0} y={0} width={2400} height={2680} filter="url(#flood-mottle)" opacity={0.85} />

          {/* Soft stormy sky reflection patches across the flooded water */}
          <ellipse cx={1260} cy={1840} rx={960} ry={780} fill="url(#monsoon-silver-glint)" />
          <ellipse cx={1180} cy={920} rx={840} ry={520} fill="url(#monsoon-silver-glint)" />

          {/* 2. SOUTH: SWOLLEN MONSOON PADMA RIVER (কীর্তিনাশা পদ্মা) */}
          <path
            d="M 0 2720 C 480 2660, 960 2760, 1480 2700 C 1920 2650, 2200 2690, 2400 2730 L 2400 3600 L 0 3600 Z"
            fill="url(#monsoon-padma)"
          />
          {/* Turbulent swollen river current ribbons */}
          <g fill="none" strokeLinecap="round">
            {Array.from({ length: 28 }, (_, i) => {
              const wy = 2760 + i * 28;
              const wx = ((i * 235 + f * (2.2 + (i % 3) * 0.6)) % 2620) - 180;
              const len = 85 + (i % 4) * 48;
              return (
                <path
                  key={i}
                  d={`M ${wx} ${wy} Q ${wx + len * 0.5} ${wy - 5} ${wx + len} ${wy}`}
                  stroke="#cfe4e8"
                  strokeWidth={2.2}
                  opacity={0.28}
                />
              );
            })}
          </g>

          {/* 3. NATURAL HAND-DUG "ATHARO-BENKI" CANAL (variable width, organic fractal banks,
                 water-hyacinth/reed fringes & watercolor depth — ZERO machine-finished center stripe!) */}
          <g filter="url(#khal-natural-edge)">
            {/* Soft submerged reed & silt bank margins (wider & irregular at bends) */}
            <path
              d="M 1135 2765 C 1295 2620, 910 2465, 1110 2305 C 1340 2145, 865 1985, 1145 1825 C 1385 1665, 885 1500, 1115 1335 C 1345 1175, 905 1010, 1125 845 C 1290 715, 985 505, 1130 260 C 1260 80, 1040 -40, 1130 -180 L 1255 -180 C 1160 -40, 1380 80, 1255 260 C 1105 505, 1445 715, 1265 845 C 1025 1010, 1485 1175, 1245 1335 C 1010 1500, 1540 1665, 1275 1825 C 995 1985, 1525 2145, 1255 2305 C 1030 2465, 1485 2620, 1340 2765 Z"
              fill="#2c593c"
              opacity={0.5}
            />
            {/* Organic variable-width canal channel (flares naturally into the swollen Padma mouth!) */}
            <path
              d="M 1165 2765 C 1325 2618, 935 2462, 1138 2302 C 1370 2142, 892 1982, 1172 1822 C 1412 1662, 912 1498, 1142 1332 C 1372 1172, 932 1008, 1152 842 C 1318 712, 1012 502, 1155 258 C 1285 78, 1062 -40, 1155 -180 L 1228 -180 C 1138 -40, 1358 78, 1230 258 C 1085 502, 1415 712, 1238 842 C 1002 1008, 1455 1172, 1218 1332 C 985 1498, 1508 1662, 1248 1822 C 968 1982, 1492 2142, 1225 2302 C 1002 2462, 1452 2618, 1308 2765 Z"
              fill="url(#atharo-canal)"
            />
            {/* Deep murky central current (soft, irregular, natural water depth) */}
            <path
              d="M 1192 2760 C 1350 2616, 958 2460, 1160 2300 C 1392 2140, 916 1980, 1192 1820 C 1432 1660, 936 1496, 1164 1330 C 1394 1170, 956 1006, 1174 840 C 1340 710, 1034 500, 1176 256 L 1206 256 C 1062 500, 1388 710, 1212 840 C 978 1006, 1428 1170, 1194 1330 C 962 1496, 1478 1660, 1222 1820 C 944 1980, 1462 2140, 1198 2300 C 978 2460, 1418 2616, 1272 2760 Z"
              fill="#1a4048"
              opacity={0.44}
            />
          </g>

          {/* Clumps of floating water-hyacinth (কচুরিপানা) & reeds along the natural canal bends */}
          <g fill="#356834" opacity={0.62}>
            {[
              [1275, 2560, 26, 11], [1035, 2410, 24, 10], [1295, 2190, 28, 12],
              [995, 1990, 25, 10], [1340, 1730, 28, 11], [1010, 1520, 24, 10],
              [1280, 1250, 26, 11], [1030, 1040, 24, 10], [1250, 880, 22, 9],
            ].map(([hx, hy, rx, ry], i) => (
              <ellipse key={i} cx={hx} cy={hy} rx={rx} ry={ry} transform={`rotate(${(i % 2 ? 18 : -22)} ${hx} ${hy})`} />
            ))}
          </g>

          {/* Expanding concentric raindrop ripples across the flooded fields */}
          <g fill="none" stroke="#d8ecee">
            {RAIN_RIPPLES.map((rp, i) => {
              const t = ((f * 0.8 + rp.phase) % 36) / 36;
              return (
                <ellipse
                  key={i}
                  cx={rp.x}
                  cy={rp.y}
                  rx={4 + t * 24}
                  ry={2.8 + t * 16}
                  strokeWidth={1.4}
                  opacity={(1 - t) * 0.36}
                />
              );
            })}
          </g>

          {/* 4. RAISED HOMESTEAD ISLANDS FLOATING IN THE FLOODED PLAINS */}
          {VILLAGE_ISLANDS.map((isl) => (
            <HomesteadIsland key={isl.seed} {...isl} f={f} />
          ))}

          {/* 5. HERO DESTINATION: AMBIKANATH'S LANDMARK "বৈঠকখানা" BRICK HOUSE ISLAND
                 ("গ্রামের দক্ষিণ প্রান্তে খালের পাড়ে যে ছোট্ট দালানওয়ালা বাড়ীখানা দেখা যায়—
                  যে বাড়ীর বৈঠকখানা ঘরটি বহুদূর হতে দিকভ্রান্ত পথিকের পথ নির্দ্দেশ করে") */}
          <g transform="translate(1210, 675)">
            {/* Organic raised earth embankment (7–8 cubits above floodwater) */}
            <g filter="url(#island-natural-edge)">
              <ellipse cx={0} cy={28} rx={272} ry={178} fill="#123038" opacity={0.4} />
              <ellipse cx={0} cy={22} rx={250} ry={158} fill="#6c583c" />
              <ellipse cx={0} cy={10} rx={244} ry={152} fill="#446e36" />
              <ellipse cx={0} cy={0} rx={238} ry={146} fill="#3c6c34" />
            </g>
            {/* Inner brick-rimmed courtyard */}
            <path d="M -148 92 L 148 92 L 136 -76 L -136 -76 Z" fill="#a89068" opacity={0.92} />

            {/* Brick Ghat steps descending from the southern edge right into the Atharo-Benki canal! */}
            <g transform="translate(0, 128)">
              <rect x={-36} y={-24} width={72} height={58} fill="#9c6c50" stroke="#583622" strokeWidth={1.6} />
              {[0, 10, 20, 30, 40].map((sy) => (
                <line key={sy} x1={-34} y1={-16 + sy} x2={34} y2={-16 + sy} stroke="#d4be9a" strokeWidth={1.6} opacity={0.75} />
              ))}
              {/* Wedding guest boats moored at Ambikanath's private canal ghat */}
              <MonsoonBoat x={-64} y={32} rot={18} s={0.95} seed={901} f={f} rowing={false} lantern />
              <MonsoonBoat x={68} y={36} rot={162} s={0.92} seed={902} f={f} rowing={false} lantern />
            </g>

            {/* INNER FAMILY THATCHED WING (rear-left) */}
            <IslandHut x={-118} y={-42} w={92} h={40} rot={-3} seed={910} warmLamp />

            {/* LANDMARK SMALL BRICK দালান + TALL WHITE-WASHED বৈঠকখানা BEACON! */}
            {/* Deep monsoon shadow */}
            <polygon points="-108,-82 -142,-48 -142,46 116,46 138,24" fill="#141e12" opacity={0.42} />

            {/* Visible 3D South Brick Facade of the Small দালান */}
            <rect x={-106} y={-14} width={212} height={46} fill="url(#baithak-brick)" stroke="#582c1c" strokeWidth={1.8} />
            {/* White-washed landmark বৈঠকখানা parlor (gleaming brightly as the famous landmark beacon!) */}
            <rect x={-48} y={-22} width={96} height={54} fill="#ece6d4" stroke="#8a7c64" strokeWidth={1.8} />
            {/* Glowing warm wedding oil-lamp arches inside the বৈঠকখানা */}
            {[-28, 0, 28].map((ax, i) => (
              <g key={i}>
                <path
                  d={`M ${ax - 10} 32 L ${ax - 10} 10 A 10 8 0 0 1 ${ax + 10} 10 L ${ax + 10} 32 Z`}
                  fill="#ffcf6e"
                  opacity={0.86 + Math.sin(f * 0.22 + i) * 0.08}
                />
                <ellipse cx={ax} cy={38} rx={16} ry={7} fill="#ffcf6e" opacity={0.28} />
              </g>
            ))}
            {/* Festive marigold & mango-leaf wedding toran across the বৈঠকখানা */}
            <path d="M -46 4 Q -24 12 0 4 Q 24 12 46 4" fill="none" stroke="#e89428" strokeWidth={3} strokeDasharray="4 3" />

            {/* Flat terraced roof of the brick দালান + cream parapet */}
            <rect x={-106} y={-92} width={212} height={78} rx={2} fill="url(#baithak-brick)" stroke="#582c1c" strokeWidth={2} />
            <rect x={-96} y={-82} width={192} height={58} fill="#d6c8ad" stroke="#887458" strokeWidth={1.6} />
            {/* Raised white-washed বৈঠকখানা roof pavilion */}
            <rect x={-48} y={-96} width={96} height={74} rx={2} fill="#f2ece0" stroke="#8c7e66" strokeWidth={1.8} />
            <rect x={-38} y={-86} width={76} height={54} fill="#e2d9c6" />

            {/* Warm courtyard wedding oil-lamp glow & bustling family silhouettes */}
            <ellipse cx={0} cy={58} rx={68} ry={28} fill="#ffcf70" opacity={0.22} />
            {[
              [-28, 52], [-10, 62], [14, 56], [32, 64], [-4, 76], [22, 74],
            ].map(([px, py], i) => (
              <circle key={i} cx={px} cy={py} r={3.6} fill={i % 2 === 0 ? "#fff6e2" : "#e89258"} />
            ))}

            {/* Lush monsoon mango, coconut & banana canopy hugging Ambikanath's island */}
            <MonsoonTree x={-188} y={-38} r={54} seed={920} f={f} />
            <MonsoonTree x={182} y={-32} r={56} seed={921} f={f} />
            <MonsoonPalm x={-148} y={-108} r={46} seed={922} f={f} />
            <MonsoonPalm x={144} y={-104} r={48} seed={923} f={f} />
            <MonsoonPalm x={176} y={64} r={40} seed={924} f={f} />
            <MonsoonTree x={-166} y={68} r={42} seed={925} f={f} />
          </g>

          {/* 6. 1920s HAND-ROWED WOODEN BOATS MOVING GENTLY BETWEEN ISLANDS */}
          {MONSOON_BOATS.map((b) => {
            const prog = (f / 432) % 1;
            return (
              <MonsoonBoat
                key={b.seed}
                x={b.x0 + b.dx * prog}
                y={b.y0 + b.dy * prog}
                rot={b.rot}
                s={b.s}
                seed={b.seed}
                f={f}
                rowing
                lantern={b.lantern}
              />
            );
          })}

          {/* 7. LOW DRIFTING MONSOON MIST RIBBONS OVER THE FLOODED FIELDS */}
          <g filter="url(#monsoon-mist)" opacity={0.34}>
            <ellipse cx={680 + Math.sin(f * 0.025) * 60} cy={2260} rx={460} ry={62} fill="#dce8e8" />
            <ellipse cx={1680 - Math.sin(f * 0.025) * 55} cy={1420} rx={440} ry={58} fill="#dce8e8" />
            <ellipse cx={960 + Math.sin(f * 0.02) * 50} cy={880} rx={420} ry={54} fill="#e2ecec" />
          </g>

          {/* 8. BROODING MONSOON CLOUD SHADOWS SWEEPING ACROSS THE WATER */}
          <g
            transform={`translate(${shadowShiftX - 280}, ${shadowShiftY - 120})`}
            filter="url(#monsoon-cloud-shadow)"
            opacity={0.26}
          >
            <ellipse cx={640} cy={2140} rx={460} ry={220} fill="#0c1c22" transform="rotate(-18 640 2140)" />
            <ellipse cx={1720} cy={1460} rx={490} ry={230} fill="#0c1c22" transform="rotate(14 1720 1460)" />
            <ellipse cx={720} cy={840} rx={440} ry={210} fill="#0c1c22" transform="rotate(-12 720 840)" />
          </g>
        </svg>
      </div>

      {/* Foreground atmospheric layer: monsoon rain streaks, soft silver cloud-break rays & egrets */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="monsoon-ray" x1="85%" y1="0%" x2="25%" y2="100%">
            <stop offset="0%" stopColor="#e6f0ec" stopOpacity={0.22} />
            <stop offset="55%" stopColor="#cce0dc" stopOpacity={0.08} />
            <stop offset="100%" stopColor="#cce0dc" stopOpacity={0} />
          </linearGradient>
          <filter id="monsoon-wisp" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
        </defs>

        {/* Soft silver cloud-break rays */}
        <g style={{ mixBlendMode: "screen" }}>
          <polygon points="1340,-40 1620,-40 940,1120 560,1120" fill="url(#monsoon-ray)" opacity={0.68} />
          <polygon points="1680,-40 1920,-40 1420,1120 1140,1120" fill="url(#monsoon-ray)" opacity={0.5} />
        </g>

        {/* Low drifting monsoon cloud wisps brushing past the drone lens */}
        <g filter="url(#monsoon-wisp)" opacity={0.28}>
          <ellipse cx={2020 - (f * 7.2) % 2500} cy={170} rx={320} ry={68} fill="#dde8ec" />
          <ellipse cx={2380 - (f * 5.8) % 2700} cy={890} rx={360} ry={76} fill="#d2e0e6" />
        </g>

        {/* Slanting fine monsoon rain streaks */}
        <g stroke="#e4f2f4" strokeLinecap="round">
          {RAIN_STREAKS.map((r, i) => {
            const ry = ((r.y + f * r.speed) % 1240) - 80;
            const rx = ((r.x - f * r.speed * 0.24) % 2100 + 2100) % 2100 - 90;
            return (
              <line
                key={i}
                x1={rx}
                y1={ry}
                x2={rx - r.len * 0.24}
                y2={ry + r.len}
                strokeWidth={1.2}
                opacity={r.op}
              />
            );
          })}
        </g>

        {/* White monsoon egrets gliding across the flooded plains */}
        <GhibliBirdFlock
          f={f}
          lifeF={f}
          start={0}
          dur={180}
          from={{ x: -160, y: 360 }}
          to={{ x: 2120, y: 200 }}
          count={7}
          formation="loose"
          loop
          s={1.15}
        />
      </svg>

      {/* Soft monsoon horizon mist veil */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(164, 188, 198, 0.72) 0%, rgba(198, 214, 214, 0.34) 18%, rgba(198, 214, 214, 0) 44%)",
          pointerEvents: "none",
        }}
      />

      {/* Cool-silver monsoon Ghibli grade (low warmth, rich vignette & watercolor grain) */}
      <GhibliGrade warmth={0.08} vignette={0.38} bloomAt={[74, 14]} paperOpacity={0.24} />
    </AbsoluteFill>
  );
};
