/**
 * Stages 2–4 (v3 Cinema-Grade): Natural, painterly Ghibli-style aerial Bengal drone flyover:
 *   - Procedural watercolor terrain grain (zero flat digital fills)
 *   - 24+ irregular paddy plots with varied golden/emerald tones & mud bunds (আল)
 *   - Continuous interconnected rural Bengal woodland belts + 230+ organic canopies, palms & bamboo
 *   - Naturally meandering shallow canal (খাল) & winding ochre village road (no straight ruler lines)
 *   - 3D-extruded oblique huts, station house, bazaar stalls & Baidik Bari with visible south walls & arches
 *   - Drifting cloud shadows across the landscape & golden morning mist hovering over Padma & Kalirkhil
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

function prng(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Irregular, layered overhead crown with a directional morning shadow and highlights. */
const OrganicCanopy: React.FC<{
  x: number;
  y: number;
  r: number;
  seed: number;
  f: number;
}> = ({ x, y, r, seed, f }) => {
  const sway = Math.sin(f * 0.042 + seed * 1.37) * 0.7;
  const v = prng(seed * 2.1);
  const deepCol = v > 0.65 ? "#1f3e17" : v > 0.3 ? "#274a1c" : "#2c501e";
  const midCol = v > 0.65 ? "#396827" : v > 0.3 ? "#477830" : "#548636";
  const hiCol = v > 0.5 ? "#78a844" : "#89b64e";

  const lobes = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 + prng(seed + i * 3.7) * 0.62;
    const dist = r * (0.18 + prng(seed + i * 7.1) * 0.46);
    const rx = r * (0.25 + prng(seed + i * 11.3) * 0.19);
    const ry = rx * (0.58 + prng(seed + i * 13.9) * 0.38);
    return { lx: Math.cos(a) * dist, ly: Math.sin(a) * dist, rx, ry, rot: (a * 180) / Math.PI + 18 };
  });

  return (
    <g transform={`translate(${x + sway * 0.35}, ${y})`}>
      <ellipse cx={-r * 0.34} cy={r * 0.52} rx={r * 1.16} ry={r * 0.72} fill="#14240b" opacity={0.34} transform="rotate(-14)" />
      <g transform={`translate(${-r * 0.12}, ${r * 0.16})`}>
        {lobes.map((l, i) => (
          <ellipse key={`d${i}`} cx={l.lx} cy={l.ly} rx={l.rx} ry={l.ry} fill={deepCol} transform={`rotate(${l.rot} ${l.lx} ${l.ly})`} />
        ))}
      </g>
      {lobes.map((l, i) => (
        <ellipse key={`m${i}`} cx={l.lx} cy={l.ly} rx={l.rx * 0.91} ry={l.ry * 0.92} fill={i % 4 === 0 ? deepCol : midCol} transform={`rotate(${l.rot} ${l.lx} ${l.ly})`} />
      ))}
      <ellipse cx={-r * 0.08} cy={r * 0.08} rx={r * 0.62} ry={r * 0.46} fill={midCol} transform="rotate(-12)" />
      {lobes.filter((l) => l.lx > 0 && l.ly < r * 0.12).map((l, i) => (
        <ellipse
          key={`h${i}`}
          cx={l.lx * 0.72 + r * 0.12}
          cy={l.ly * 0.72 - r * 0.08}
          rx={l.rx * 0.58}
          ry={l.ry * 0.54}
          fill={hiCol}
          opacity={0.74}
          transform={`rotate(${l.rot} ${l.lx * 0.72 + r * 0.12} ${l.ly * 0.72 - r * 0.08})`}
        />
      ))}
      <ellipse cx={r * 0.16} cy={-r * 0.21} rx={r * 0.16} ry={r * 0.1} fill="#c4d96e" opacity={0.48} transform="rotate(-24)" />
    </g>
  );
};

/** Natural asymmetrical curved Bengal coconut palm (zero starburst pinwheel!) */
const OrganicPalm: React.FC<{
  x: number;
  y: number;
  r: number;
  seed: number;
  f: number;
}> = ({ x, y, r, seed, f }) => {
  const sway = Math.sin(f * 0.055 + seed * 1.9) * 2.4;
  const leanX = (prng(seed * 3.1) - 0.5) * r * 0.52;
  const leanY = -r * 0.34;
  const fronds = Array.from({ length: 9 }, (_, i) => {
    const baseAng = i * 40 + (prng(seed + i * 7.3) - 0.5) * 26 + seed * 19;
    const ang = baseAng + sway * (0.8 + prng(seed + i) * 0.5);
    const len = r * (0.68 + prng(seed + i * 5.3) * 0.46);
    const curve = (prng(seed + i * 11.1) - 0.35) * len * 0.36;
    return { ang, len, curve, isUnder: i < 4 };
  });

  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={-r * 0.42} cy={r * 0.38} rx={r * 0.8} ry={r * 0.52} fill="#14240b" opacity={0.25} />
      <path
        d={`M 0 ${r * 0.22} Q ${leanX * 0.5} ${leanY * 0.4} ${leanX + sway * 0.35} ${leanY}`}
        fill="none"
        stroke="#6b5438"
        strokeWidth={Math.max(3, r * 0.11)}
        strokeLinecap="round"
      />
      <g transform={`translate(${leanX + sway * 0.45}, ${leanY})`}>
        {fronds.map((fr, i) => {
          const L = fr.len;
          const C = fr.curve;
          const col = fr.isUnder ? "#2c5824" : i % 2 === 0 ? "#487c32" : "#649840";
          return (
            <g key={i} transform={`rotate(${fr.ang})`}>
              <path
                d={`M 0 0 Q ${L * 0.25} ${C * 0.3 - L * 0.14} ${L * 0.48} ${C * 0.55 - L * 0.08} Q ${L * 0.72} ${C * 0.85 - L * 0.11} ${L} ${C} Q ${L * 0.7} ${C * 0.85 + L * 0.12} ${L * 0.45} ${C * 0.52 + L * 0.09} Q ${L * 0.22} ${C * 0.28 + L * 0.13} 0 0 Z`}
                fill={col}
                opacity={fr.isUnder ? 0.88 : 0.94}
              />
              <path
                d={`M 0 0 Q ${L * 0.5} ${C * 0.55} ${L * 0.94} ${C * 0.95}`}
                fill="none"
                stroke={fr.isUnder ? "#4e7c38" : "#a8c866"}
                strokeWidth={0.95}
                opacity={0.62}
              />
            </g>
          );
        })}
        <circle cx={-2} cy={2} r={r * 0.09} fill="#6b8a38" />
        <circle cx={3} cy={1} r={r * 0.08} fill="#7e9e42" />
      </g>
    </g>
  );
};

/** Feathery aerial bamboo clump */
const OrganicBamboo: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.06 + seed) * 2.0;
  return (
    <g transform={`translate(${x + sway * 0.45}, ${y})`}>
      <ellipse cx={-r * 0.32} cy={r * 0.34} rx={r * 0.95} ry={r * 0.72} fill="#15260c" opacity={0.25} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + prng(seed + i) * 0.35;
        const len = r * (0.65 + prng(seed + i * 4.1) * 0.44);
        const cx = Math.cos(a) * len * 0.5;
        const cy = Math.sin(a) * len * 0.5;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={len * 0.48}
            ry={r * 0.17}
            fill={i % 2 === 0 ? "#538632" : "#78aa46"}
            opacity={0.86}
            transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`}
          />
        );
      })}
      <circle cx={0} cy={0} r={r * 0.24} fill="#a4c65e" opacity={0.85} />
    </g>
  );
};

/** 3D-extruded oblique village hut with visible south mud wall, eave shadow & straw/tin roof */
const ObliqueHut: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  tin?: boolean;
  seed?: number;
}> = ({ x, y, w, h, rot = 0, tin = false, seed = 1 }) => {
  const wallH = tin ? 18 : 15;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      {/* Cast morning shadow to bottom-left */}
      <polygon
        points={`${-w / 2},${-h / 2} ${-w / 2 - 18},${-h / 2 + 18} ${-w / 2 - 18},${h / 2 + wallH + 14} ${w / 2 - 14},${h / 2 + wallH + 14} ${w / 2},${h / 2 + wallH}`}
        fill="#16240c"
        opacity={0.34}
      />
      {/* Visible south mud/timber wall (gives true 3D height when tilted!) */}
      <rect
        x={-w / 2 + 3}
        y={h / 2 - 2}
        width={w - 6}
        height={wallH}
        fill={tin ? "#9e9888" : "#a8865c"}
        stroke="#5a4326"
        strokeWidth={1.2}
      />
      {/* Dark doorway & veranda shadow under front eave */}
      <rect x={-w / 2 + 3} y={h / 2 - 2} width={w - 6} height={5} fill="#2b1e10" opacity={0.55} />
      <rect x={-7} y={h / 2 + 3} width={14} height={wallH - 5} fill="#2d2014" opacity={0.82} />
      {/* Roof base (shaded south slope) */}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={2}
        fill={tin ? "#687c8a" : "#9e743b"}
        stroke={tin ? "#3f505c" : "#61421a"}
        strokeWidth={1.5}
      />
      {/* Sunlit north/upper slope */}
      <polygon
        points={`${-w / 2},${-h / 2} ${w / 2},${-h / 2} ${w / 2 - 3},0 ${-w / 2 + 3},0`}
        fill={tin ? "#a2b8c6" : "#d4ac64"}
      />
      {/* Corrugated tin ribs OR straw thatch courses */}
      {tin ? (
        <g stroke="#506572" strokeWidth={0.9} opacity={0.44}>
          {Array.from({ length: Math.max(4, Math.floor(w / 9)) }, (_, i) => {
            const sx = -w / 2 + 5 + i * 9;
            return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx} y2={h / 2 - 2} />;
          })}
        </g>
      ) : (
        <g stroke="#704e20" strokeWidth={0.95} opacity={0.4}>
          <line x1={-w / 2 + 3} y1={-h * 0.25} x2={w / 2 - 3} y2={-h * 0.25} />
          <line x1={-w / 2 + 3} y1={h * 0.25} x2={w / 2 - 3} y2={h * 0.25} />
          {Array.from({ length: Math.max(5, Math.floor(w / 8)) }, (_, i) => {
            const sx = -w / 2 + 5 + i * 8 + (prng(seed + i) - 0.5) * 3;
            return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx + 1} y2={h / 2 - 2} opacity={0.5} />;
          })}
        </g>
      )}
      {/* Ridge pole */}
      <line x1={-w / 2 + 2} y1={0} x2={w / 2 - 2} y2={0} stroke={tin ? "#e6f0f6" : "#f2d89c"} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
};

/** Continuous rural woodland understory massing so the village looks lush & interconnected */
const WOODLAND_BELTS = [
  { d: "M 540 2450 C 480 2260, 620 2060, 740 1980 C 890 1940, 960 2120, 920 2360 C 870 2480, 620 2500, 540 2450 Z" },
  { d: "M 1480 2440 C 1420 2250, 1520 2040, 1740 2020 C 1940 2060, 1980 2320, 1840 2440 Z" },
  { d: "M 640 1760 C 560 1560, 660 1380, 860 1380 C 980 1440, 960 1680, 820 1780 Z" },
  { d: "M 1520 1920 C 1540 1720, 1680 1600, 1880 1620 C 2040 1720, 2020 1960, 1780 2020 Z" },
  { d: "M 620 1120 C 560 920, 680 740, 880 740 C 960 820, 940 1060, 780 1160 Z" },
  { d: "M 1560 1040 C 1580 820, 1720 660, 1960 660 C 2140 760, 2120 1020, 1880 1120 Z" },
  { d: "M 820 440 C 940 310, 1460 310, 1640 460 C 1680 560, 1540 620, 1460 520 C 1340 430, 1060 430, 940 520 Z" },
];

/** 225 lush village canopy elements clustered naturally into rural Bengal groves */
const VILLAGE_CANOPY = Array.from({ length: 225 }, (_, i) => {
  const side = prng(i * 11.7) < 0.49 ? -1 : 1;
  const band = Math.floor(i / 5);
  const y = 2490 - band * 51.5 + (prng(i * 3.1) - 0.5) * 98;

  // Irregular homestead clusters with unpaired positions; keep paths and water open below.
  let x = 1200 + side * (150 + Math.pow(prng(i * 7.3), 0.74) * 1120);

  // Keep winding canal + road corridor open (center ~ 1000..1285)
  if (x > 965 && x < 1275) {
    x = side < 0 ? 905 - prng(i * 4.1) * 165 : 1310 + prng(i * 4.1) * 165;
  }
  // Keep Bazaar clearing open
  if (y > 1625 && y < 1985 && x > 1050 && x < 1510) {
    x = side < 0 ? 935 - prng(i * 2.9) * 210 : 1535 + prng(i * 2.9) * 260;
  }
  // Keep Kalirkhil water clear
  if (y > 1085 && y < 1555 && x > 1305 && x < 1855) {
    x = 1865 + prng(i * 5.2) * 340;
  }
  // Keep Baidik Bari courtyard clear
  if (y < 855 && y > 435 && x > 870 && x < 1530) {
    x = side < 0 ? 780 - prng(i * 4.4) * 310 : 1580 + prng(i * 4.4) * 310;
  }
  // Keep Station ghat apron clear
  if (y > 2350 && x > 1020 && x < 1390) {
    x = side < 0 ? 930 - prng(i * 6.1) * 220 : 1420 + prng(i * 6.1) * 240;
  }

  const kindRoll = prng(i * 13.7);
  const kind: "tree" | "palm" | "bamboo" =
    kindRoll > 0.79 ? "palm" : kindRoll > 0.65 ? "bamboo" : "tree";

  return {
    x,
    y,
    r: kind === "palm" ? 30 + prng(i * 9.3) * 22 : 26 + prng(i * 9.7) * 36,
    seed: i + 17,
    kind,
  };
});

/** 20 varied Bengal paddy plots creating a rich painterly patchwork */
const PADDY_PLOTS = [
  { d: "M 60 1830 L 380 1810 L 395 2040 L 75 2065 Z", fill: "#8fb64e" },
  { d: "M 380 1810 L 685 1825 L 695 2030 L 395 2040 Z", fill: "#7ea644" },
  { d: "M 75 2065 L 395 2040 L 410 2260 L 90 2280 Z", fill: "#9bc056" },
  { d: "M 395 2040 L 695 2030 L 710 2245 L 410 2260 Z", fill: "#72993e" },
  { d: "M 1640 1690 L 1980 1705 L 1965 1920 L 1625 1905 Z", fill: "#8bb14c" },
  { d: "M 1980 1705 L 2310 1725 L 2295 1940 L 1965 1920 Z", fill: "#9dc258" },
  { d: "M 1625 1905 L 1965 1920 L 1950 2145 L 1615 2120 Z", fill: "#789f42" },
  { d: "M 1965 1920 L 2295 1940 L 2280 2165 L 1950 2145 Z", fill: "#89ae4a" },
  { d: "M 95 1160 L 440 1175 L 430 1410 L 85 1395 Z", fill: "#99be56" },
  { d: "M 440 1175 L 770 1190 L 755 1420 L 430 1410 Z", fill: "#83aa48" },
  { d: "M 85 1395 L 430 1410 L 420 1630 L 75 1615 Z", fill: "#7ca342" },
  { d: "M 430 1410 L 755 1420 L 745 1645 L 420 1630 Z", fill: "#a4c45c" },
  { d: "M 120 510 L 445 530 L 435 760 L 105 745 Z", fill: "#84ab48" },
  { d: "M 445 530 L 735 550 L 720 775 L 435 760 Z", fill: "#97bc54" },
  { d: "M 105 745 L 435 760 L 425 975 L 95 960 Z", fill: "#779d40" },
  { d: "M 1705 605 L 2015 625 L 2000 845 L 1690 825 Z", fill: "#95b954" },
  { d: "M 2015 625 L 2320 645 L 2305 865 L 2000 845 Z", fill: "#80a646" },
  { d: "M 1690 825 L 2000 845 L 1985 1055 L 1675 1035 Z", fill: "#789e40" },
  { d: "M 1670 2155 L 2275 2180 L 2255 2435 L 1650 2415 Z", fill: "#7fa446" },
];

export const AerialPadmaStationLayer: React.FC<{ f: number }> = ({ f }) => {
  if (f < 110 || f > 475) return null;

  const opacity = interpolate(f, [118, 146, 428, 466], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flightT = interpolate(f, [125, 455], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const worldFocusY = interpolate(
    flightT,
    [0, 0.22, 0.44, 0.64, 0.82, 1],
    [2920, 2460, 1920, 1420, 960, 675],
  );
  // A stable, eased forward glide reads as a drone camera; keep the horizon level.
  const bankX = Math.sin(flightT * Math.PI * 1.35) * 24;
  const tiltDeg = interpolate(flightT, [0, 0.22, 0.44, 0.64, 0.82, 1], [24, 31, 39, 47, 53, 57]);
  const zoom = interpolate(flightT, [0, 0.22, 0.44, 0.64, 0.82, 1], [1.06, 1.18, 1.36, 1.58, 1.82, 2.04], {
    easing: Easing.inOut(Easing.quad),
  });

  const steamerX = interpolate(f, [120, 320], [835, 1345], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steamerY = 2795 + Math.sin(f * 0.05) * 4;
  const boat1X = 1485 - (f - 120) * 0.42;
  const boat2X = 720 + (f - 120) * 0.34;

  // Slowly drifting cloud shadows cast onto the Bengal plains below
  const shadowShiftX = (f - 120) * 1.45;
  const shadowShiftY = (f - 120) * 0.65;

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: "linear-gradient(180deg, #9ecde9 0%, #dbead0 35%, #66903f 100%)",
        overflow: "hidden",
      }}
    >
      {/* Distant sunlit morning horizon sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #82bee4 0%, #c6e2eb 20%, #f5ecd2 40%, rgba(245,236,210,0) 62%)",
          pointerEvents: "none",
        }}
      />

      {/* 3D-tilted aerial Bengal landscape */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 2400,
          height: 3600,
          marginLeft: -1200,
          marginTop: -1800,
          transform: `perspective(1500px) rotateX(${tiltDeg}deg) scale(${zoom}) translate(${-bankX}px, ${1800 - worldFocusY}px)`,
          transformOrigin: "50% 50%",
          willChange: "transform",
        }}
      >
        <svg width={2400} height={3600} viewBox="0 0 2400 3600">
          <defs>
            <linearGradient id="bengal-land-v3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5e8a38" />
              <stop offset="42%" stopColor="#729d44" />
              <stop offset="78%" stopColor="#588435" />
              <stop offset="100%" stopColor="#48702c" />
            </linearGradient>

            <linearGradient id="padma-water-v3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2e6a7e" />
              <stop offset="36%" stopColor="#438696" />
              <stop offset="70%" stopColor="#5a9fa8" />
              <stop offset="100%" stopColor="#2c6276" />
            </linearGradient>

            <linearGradient id="canal-water-v3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#295d50" />
              <stop offset="48%" stopColor="#52927e" />
              <stop offset="100%" stopColor="#295d50" />
            </linearGradient>

            <radialGradient id="padma-sun-v3" cx="66%" cy="34%" r="48%">
              <stop offset="0%" stopColor="#fff6cf" stopOpacity={0.62} />
              <stop offset="44%" stopColor="#ffe099" stopOpacity={0.24} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </radialGradient>

            <radialGradient id="kalirkhil-v3" cx="56%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#659e88" />
              <stop offset="58%" stopColor="#3e7664" />
              <stop offset="100%" stopColor="#254f40" />
            </radialGradient>

            {/* Procedural organic watercolor terrain mottling filter */}
            <filter id="terrain-mottle" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.0085" numOctaves="4" seed="42" result="m" />
              <feColorMatrix
                in="m"
                type="matrix"
                values="
                  0 0 0 0 0.14
                  0 0 0 0 0.22
                  0 0 0 0 0.08
                  0 0 0 0.32 0
                "
              />
            </filter>

            <filter id="ground-shadow-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="44" />
            </filter>

            <filter id="mist-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="28" />
            </filter>

            {/* Organic fractal edge displacement for Padma bank, khal, metho-poth & Kalirkhil */}
            <filter id="medini-water-natural" x="-8%" y="-4%" width="116%" height="108%">
              <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="4" seed="29" result="wn" />
              <feDisplacementMap in="SourceGraphic" in2="wn" scale="26" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            <filter id="medini-earth-natural" x="-12%" y="-5%" width="124%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="43" result="en" />
              <feDisplacementMap in="SourceGraphic" in2="en" scale="20" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            <pattern id="paddy-furrows-v3" width="22" height="22" patternUnits="userSpaceOnUse">
              <line x1="0" y1="6" x2="22" y2="6" stroke="#476a26" strokeWidth="1" opacity="0.24" />
              <line x1="0" y1="16" x2="22" y2="16" stroke="#b0cf6c" strokeWidth="0.85" opacity="0.24" />
            </pattern>

            <pattern id="aerial-brick-v3" width="14" height="7" patternUnits="userSpaceOnUse">
              <rect width="14" height="7" fill="#b45e3e" />
              <line x1="0" y1="3.5" x2="14" y2="3.5" stroke="#7a3820" strokeWidth="0.75" opacity="0.48" />
              <line x1="7" y1="0" x2="7" y2="3.5" stroke="#7a3820" strokeWidth="0.75" opacity="0.48" />
              <line x1="0" y1="3.5" x2="0" y2="7" stroke="#7a3820" strokeWidth="0.75" opacity="0.48" />
            </pattern>
          </defs>

          {/* Base lush Bengal landscape */}
          <rect x={0} y={0} width={2400} height={3600} fill="url(#bengal-land-v3)" />

          {/* Soft feathered Bengal paddy & meadow tone variations (zero hard rectangular boxes!) */}
          <g filter="url(#mist-blur)" opacity={0.54}>
            <ellipse cx={380} cy={2040} rx={360} ry={240} fill="#8fb64e" />
            <ellipse cx={1960} cy={1940} rx={380} ry={250} fill="#89b04a" />
            <ellipse cx={420} cy={1380} rx={370} ry={240} fill="#96bc54" />
            <ellipse cx={410} cy={740} rx={340} ry={220} fill="#84ab48" />
            <ellipse cx={1980} cy={820} rx={360} ry={230} fill="#92b652" />
            <ellipse cx={1960} cy={2300} rx={340} ry={190} fill="#7ea446" />
          </g>

          {/* Soft feathered rural woodland understory (eliminates sharp oval gaps!) */}
          <g filter="url(#mist-blur)" fill="#355e24" opacity={0.48}>
            {WOODLAND_BELTS.map((b, i) => (
              <path key={i} d={b.d} />
            ))}
          </g>

          {/* Small village homestead ponds (পুকুর) with organic banks & lily pads */}
          {[
            { cx: 605, cy: 2040, rx: 72, ry: 46 },
            { cx: 1860, cy: 1940, rx: 76, ry: 48 },
            { cx: 618, cy: 960, rx: 66, ry: 44 },
          ].map((p, i) => (
            <g key={i} transform={`translate(${p.cx}, ${p.cy})`}>
              <g filter="url(#medini-earth-natural)">
                <ellipse cx={0} cy={0} rx={p.rx + 12} ry={p.ry + 9} fill="#3d662c" opacity={0.62} />
                <ellipse cx={0} cy={0} rx={p.rx} ry={p.ry} fill="#448272" />
                <ellipse cx={12} cy={-8} rx={p.rx * 0.44} ry={p.ry * 0.25} fill="#dff2d8" opacity={0.3} />
              </g>
              <circle cx={-p.rx * 0.32} cy={p.ry * 0.22} r={5.5} fill="#5c9640" opacity={0.85} />
              <circle cx={-p.rx * 0.3} cy={p.ry * 0.2} r={2} fill="#f9d2dc" />
            </g>
          ))}

          {/* Procedural organic watercolor terrain grain over all land */}
          <rect x={0} y={0} width={2400} height={2540} filter="url(#terrain-mottle)" opacity={0.75} />

          {/* =================================================================
              1. SOUTH: NATURAL ORGANIC PADMA RIVER (ভয়ঙ্করী পদ্মা)
             ================================================================= */}
          <g filter="url(#medini-water-natural)">
            <path
              d="M -60 2488 C 360 2440, 720 2536, 1180 2502 C 1620 2468, 2020 2424, 2460 2474 L 2460 3640 L -60 3640 Z"
              fill="#bea26e"
            />
            <path
              d="M -60 2536 C 360 2488, 720 2582, 1180 2548 C 1620 2514, 2020 2470, 2460 2520 L 2460 3640 L -60 3640 Z"
              fill="#88714c"
              opacity={0.82}
            />
            <path
              d="M -60 2564 C 360 2516, 720 2610, 1180 2576 C 1620 2542, 2020 2498, 2460 2548 L 2460 3640 L -60 3640 Z"
              fill="url(#padma-water-v3)"
            />
          </g>
          <path
            d="M 0 2570 C 360 2522, 720 2616, 1180 2582 C 1620 2548, 2020 2504, 2400 2554"
            fill="none"
            stroke="#ddeee0"
            strokeWidth={7}
            opacity={0.4}
          />

          {/* Layered watercolor river current bands */}
          <g fill="none" strokeLinecap="round">
            <path d="M -40 2680 C 480 2630, 960 2720, 1520 2670 C 1940 2635, 2240 2660, 2440 2690" stroke="#285f72" strokeWidth={46} opacity={0.32} />
            <path d="M -40 2890 C 520 2940, 1080 2850, 1660 2910 C 2020 2945, 2280 2890, 2440 2870" stroke="#6bb0b9" strokeWidth={58} opacity={0.24} />
            <path d="M -40 3140 C 560 3080, 1140 3180, 1740 3110 C 2080 3075, 2280 3110, 2440 3140" stroke="#245668" strokeWidth={52} opacity={0.28} />
          </g>

          <ellipse cx={1440} cy={2920} rx={900} ry={345} fill="url(#padma-sun-v3)" />

          {/* Shimmering Padma wave crests */}
          <g fill="none" strokeLinecap="round">
            {Array.from({ length: 38 }, (_, i) => {
              const wy = 2600 + i * 24;
              const wx = ((i * 245 + f * (1.7 + (i % 4) * 0.45)) % 2620) - 180;
              const len = 72 + (i % 5) * 44;
              const isGold = wx > 940 && wx < 1940 && wy > 2670 && wy < 3170;
              return (
                <path
                  key={i}
                  d={`M ${wx} ${wy} Q ${wx + len * 0.5} ${wy - 5} ${wx + len} ${wy}`}
                  stroke={isGold ? "#fff6d2" : "#d8f2f5"}
                  strokeWidth={isGold ? 2.6 : 1.9}
                  opacity={isGold ? 0.5 : 0.25}
                />
              );
            })}
          </g>

          {/* Braided Padma sandbar (চর) */}
          <path
            d="M 1480 3315 C 1740 3245, 2110 3268, 2400 3340 L 2400 3530 C 2040 3475, 1690 3440, 1480 3315 Z"
            fill="#d3b987"
            opacity={0.86}
          />
          <path
            d="M 1640 3330 C 1860 3295, 2140 3318, 2360 3370 C 2160 3415, 1840 3400, 1640 3330 Z"
            fill="#769a46"
            opacity={0.58}
          />

          {/* Side-Wheel Mixed & Cargo Steamer */}
          <g transform={`translate(${steamerX}, ${steamerY})`}>
            <path d="M -290 -36 L -78 -10 L -78 10 L -290 40" fill="none" stroke="#ebf9fa" strokeWidth={5} opacity={0.46} />
            <path d="M -210 -20 L -74 -5 L -74 5 L -210 22" fill="none" stroke="#ffffff" strokeWidth={2.8} opacity={0.58} />
            <ellipse cx={-42} cy={-22} rx={38} ry={6} fill="#ffffff" opacity={0.5} />
            <ellipse cx={-42} cy={22} rx={38} ry={6} fill="#ffffff" opacity={0.5} />
            <path d="M -86 -14 L 70 -14 C 92 -10, 106 -2, 114 4 C 106 10, 92 18, 70 22 L -86 22 Z" fill="#122832" opacity={0.42} />
            <path
              d="M -88 -17 L 68 -17 C 90 -13, 105 -4, 114 0 C 105 4, 90 13, 68 17 L -88 17 C -96 10, -96 -10, -88 -17 Z"
              fill="#362e29"
              stroke="#1b1613"
              strokeWidth={2}
            />
            <rect x={-18} y={-22} width={34} height={7} rx={2} fill="#d8cfc0" stroke="#5a4f42" strokeWidth={1.2} />
            <rect x={-18} y={15} width={34} height={7} rx={2} fill="#d8cfc0" stroke="#5a4f42" strokeWidth={1.2} />
            <rect x={-64} y={-12} width={116} height={24} rx={5} fill="#ece4d4" stroke="#857761" strokeWidth={1.5} />
            <rect x={-52} y={-8} width={92} height={16} rx={3} fill="#dfd5c2" />
            <rect x={58} y={-9} width={28} height={18} rx={2} fill="#966e44" stroke="#5a3f22" strokeWidth={1.2} />
            <rect x={24} y={-10} width={14} height={20} rx={2} fill="#c4b59c" stroke="#6b5e4e" strokeWidth={1.2} />
            <circle cx={-6} cy={0} r={6.5} fill="#2a2623" stroke="#b86b3a" strokeWidth={1.6} />
            {[0, 1, 2, 3].map((k) => {
              const drift = (f * 1.3 + k * 14) % 56;
              return (
                <circle
                  key={k}
                  cx={-18 - drift * 1.9}
                  cy={-3 - drift * 0.12}
                  r={5.5 + drift * 0.24}
                  fill="#eae9e4"
                  opacity={Math.max(0, 0.48 - drift * 0.008)}
                />
              );
            })}
          </g>

          {/* Wooden Bengal country boats (নৌকা) */}
          {[
            { x: boat1X, y: 2668, rot: -7 },
            { x: boat2X, y: 2714, rot: 11 },
            { x: 1118, y: 2630, rot: -3 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
              <ellipse cx={-3} cy={6} rx={36} ry={7} fill="#14323d" opacity={0.32} />
              <path d="M -38 0 Q 0 -11 40 0 Q 0 11 -38 0 Z" fill="#694524" stroke="#36200d" strokeWidth={1.5} />
              <path d="M -16 -5.5 Q 0 -7 14 -5.5 L 14 5.5 Q 0 7 -16 5.5 Z" fill="#c9a05d" stroke="#7a5828" strokeWidth={1.1} />
              <line x1={-15} y1={0} x2={13} y2={0} stroke="#e6c88a" strokeWidth={1.2} />
            </g>
          ))}

          {/* Morning river mist ribbons drifting gently over the Padma */}
          <g filter="url(#mist-blur)" opacity={0.34}>
            <ellipse cx={720 + Math.sin(f * 0.02) * 40} cy={2620} rx={420} ry={48} fill="#fff7e4" />
            <ellipse cx={1780 - Math.sin(f * 0.02) * 35} cy={2660} rx={380} ry={44} fill="#fff8e8" />
          </g>

          {/* =================================================================
              2. RIVERBANK STATION (মেদিনীমণ্ডল ষ্টেশন)
             ================================================================= */}
          <g transform="translate(1196, 2560)">
            <rect x={-26} y={-18} width={52} height={114} fill="#725030" stroke="#3f2812" strokeWidth={2} />
            {Array.from({ length: 11 }, (_, i) => (
              <line key={i} x1={-25} y1={-10 + i * 10} x2={25} y2={-10 + i * 10} stroke="#472e16" strokeWidth={1.4} />
            ))}
            {[-26, 26].map((px) =>
              [12, 48, 86].map((py) => <circle key={`${px}_${py}`} cx={px} cy={py} r={4} fill="#3a2410" />),
            )}
            <path
              d="M -160 -22 C -148 -88, -112 -132, 0 -130 C 118 -128, 156 -88, 152 -18 C 112 -8, -112 -8, -160 -22 Z"
              fill="#c6ac7e"
              opacity={0.92}
            />
            <ObliqueHut x={-52} y={-82} w={122} h={50} tin seed={3} />
            <ObliqueHut x={68} y={-84} w={76} h={40} tin seed={7} />
            <rect x={-16} y={-34} width={14} height={10} rx={2} fill="#8f683c" />
            <rect x={0} y={-32} width={12} height={9} rx={2} fill="#a37a4c" />
            <circle cx={34} cy={-36} r={4.2} fill="#f7f3e8" />
            <circle cx={46} cy={-32} r={4.2} fill="#f2d6b3" />
            <circle cx={24} cy={-24} r={4.0} fill="#f7f3e8" />
          </g>

          {/* =================================================================
              3. NATURAL FRACTAL SHALLOW CANAL & ORGANIC METHO-POTH VILLAGE ROAD
                 Both continue north PAST Baidik Bari into the rest of Medinimondal!
             ================================================================= */}
          <g filter="url(#medini-water-natural)">
            <path
              d="M 1070 2562 C 1054 2330, 990 2110, 1034 1850 C 1072 1620, 1004 1370, 1046 1110 C 1068 970, 910 860, 868 680 C 836 510, 955 340, 912 140 C 885 10, 930 -90, 910 -200"
              fill="none"
              stroke="#446d30"
              strokeWidth={66}
              strokeLinecap="round"
              opacity={0.72}
            />
            <path
              d="M 1070 2562 C 1054 2330, 990 2110, 1034 1850 C 1072 1620, 1004 1370, 1046 1110 C 1068 970, 910 860, 868 680 C 836 510, 955 340, 912 140 C 885 10, 930 -90, 910 -200"
              fill="none"
              stroke="#736546"
              strokeWidth={46}
              strokeLinecap="round"
              opacity={0.66}
            />
            <path
              d="M 1070 2562 C 1054 2330, 990 2110, 1034 1850 C 1072 1620, 1004 1370, 1046 1110 C 1068 970, 910 860, 868 680 C 836 510, 955 340, 912 140 C 885 10, 930 -90, 910 -200"
              fill="none"
              stroke="url(#canal-water-v3)"
              strokeWidth={36}
              strokeLinecap="round"
            />
          </g>

          {/* Organic grass-nibbled metho-poth: branches to Baidik Bari gate AND continues north along its east wall! */}
          <g filter="url(#medini-earth-natural)">
            {/* Main village road curving east past Baidik Bari's compound wall and continuing north into the village */}
            <path
              d="M 1196 2445 C 1212 2220, 1170 2010, 1192 1780 C 1214 1540, 1172 1300, 1198 1040 C 1208 935, 1345 920, 1465 885 C 1548 855, 1542 660, 1528 480 C 1510 300, 1360 220, 1280 60 C 1240 -20, 1270 -110, 1255 -200"
              fill="none"
              stroke="#c0a474"
              strokeWidth={44}
              strokeLinecap="round"
            />
            <path
              d="M 1196 2445 C 1212 2220, 1170 2010, 1192 1780 C 1214 1540, 1172 1300, 1198 1040 C 1208 935, 1345 920, 1465 885 C 1548 855, 1542 660, 1528 480 C 1510 300, 1360 220, 1280 60 C 1240 -20, 1270 -110, 1255 -200"
              fill="none"
              stroke="#d9c090"
              strokeWidth={16}
              strokeLinecap="round"
              opacity={0.78}
            />
            {/* Short gate approach cleanly joining the main road into Baidik Bari's south entrance */}
            <path
              d="M 1255 968 Q 1202 930 1198 815"
              fill="none"
              stroke="#c0a474"
              strokeWidth={36}
              strokeLinecap="round"
            />
            <path
              d="M 1255 968 Q 1202 930 1198 815"
              fill="none"
              stroke="#d9c090"
              strokeWidth={14}
              strokeLinecap="round"
              opacity={0.78}
            />
            <path d="M 1195 1640 C 1090 1632, 960 1648, 865 1625" fill="none" stroke="#c5aa7a" strokeWidth={15} strokeLinecap="round" opacity={0.85} />
            <path d="M 1205 2060 C 1340 2068, 1455 2085, 1545 2082" fill="none" stroke="#c5aa7a" strokeWidth={14} strokeLinecap="round" opacity={0.82} />
          </g>

          {/* Northern Medinimondal village continuation beyond Baidik Bari (homes, pond & groves to the horizon!) */}
          <g>
            {/* Northern village pond */}
            <g transform="translate(1065, 290)" filter="url(#medini-earth-natural)">
              <ellipse cx={0} cy={0} rx={78} ry={48} fill="#3d662c" opacity={0.6} />
              <ellipse cx={0} cy={0} rx={64} ry={38} fill="#448272" />
            </g>
            {/* Scattered northern Medinimondal homesteads beyond Baidik Bari */}
            {[
              { x: 1680, y: 420, rot: -4, seed: 861 },
              { x: 720, y: 390, rot: 5, seed: 862 },
              { x: 1410, y: 210, rot: -6, seed: 863 },
              { x: 1090, y: 110, rot: 4, seed: 864 },
              { x: 1740, y: 150, rot: -3, seed: 865 },
            ].map((nh) => (
              <g key={nh.seed} transform={`translate(${nh.x}, ${nh.y})`}>
                <ellipse cx={0} cy={12} rx={82} ry={52} fill="#c2a676" opacity={0.76} filter="url(#medini-earth-natural)" />
                <ObliqueHut x={-8} y={-6} w={84} h={38} rot={nh.rot} seed={nh.seed} />
                <ObliqueHut x={36} y={24} w={54} h={26} rot={-nh.rot} seed={nh.seed + 5} />
                <OrganicPalm x={-62} y={-32} r={40} seed={nh.seed + 10} f={f} />
                <OrganicCanopy x={68} y={-24} r={42} seed={nh.seed + 20} f={f} />
              </g>
            ))}
          </g>

          {/* Two weathered bamboo footbridges (সাঁকো) */}
          {[2125, 1470].map((by, i) => (
            <g key={i} transform={`translate(${i === 0 ? 1022 : 1036}, ${by}) rotate(-6)`}>
              <rect x={-38} y={-8} width={76} height={16} rx={2} fill="#785630" stroke="#422c12" strokeWidth={1.6} />
              {[-24, -12, 0, 12, 24].map((px) => (
                <line key={px} x1={px} y1={-8} x2={px} y2={8} stroke="#422c12" strokeWidth={1.2} />
              ))}
              <line x1={-36} y1={-5} x2={36} y2={-5} stroke="#d6b27a" strokeWidth={1.5} />
              <line x1={-36} y1={5} x2={36} y2={5} stroke="#d6b27a" strokeWidth={1.5} />
            </g>
          ))}

          {/* =================================================================
              4. ORGANIC VILLAGE BAZAAR, POST OFFICE, TOL & MAKTAB (3D OBLIQUE)
             ================================================================= */}
          <g>
            <path
              d="M 1078 1935 C 1068 1825, 1086 1715, 1145 1665 C 1225 1622, 1385 1638, 1478 1710 C 1532 1770, 1524 1885, 1445 1945 C 1350 1988, 1140 1988, 1078 1935 Z"
              fill="#c0a474"
              opacity={0.86}
            />
            <path
              d="M 1110 1908 C 1104 1820, 1122 1732, 1175 1692 C 1245 1656, 1368 1672, 1442 1732 C 1482 1785, 1472 1872, 1410 1918 C 1332 1952, 1164 1952, 1110 1908 Z"
              fill="#d0b686"
              opacity={0.72}
            />
            <ObliqueHut x={1315} y={1908} w={88} h={40} rot={-4} seed={11} />
            <ObliqueHut x={1332} y={1835} w={96} h={44} rot={2} tin seed={12} />
            <ObliqueHut x={1326} y={1756} w={90} h={40} rot={-3} seed={13} />
            <ObliqueHut x={1306} y={1686} w={78} h={36} rot={4} seed={14} />
            <ObliqueHut x={1114} y={1852} w={72} h={36} rot={3} seed={15} />
            <ObliqueHut x={1110} y={1766} w={76} h={38} rot={-2} seed={16} />
            <ObliqueHut x={1452} y={1796} w={82} h={46} rot={-1} tin seed={17} />

            {/* Market tarps & villagers */}
            <rect x={1230} y={1826} width={26} height={16} rx={2} fill="#c96b38" opacity={0.88} />
            <rect x={1235} y={1780} width={22} height={15} rx={2} fill="#dfb854" opacity={0.88} />
            <rect x={1228} y={1734} width={24} height={15} rx={2} fill="#62984e" opacity={0.88} />
            {[
              [1214, 1852], [1222, 1812], [1208, 1775], [1218, 1740], [1264, 1800], [1270, 1844],
            ].map(([vx, vy], i) => (
              <circle key={i} cx={vx} cy={vy} r={3.6} fill={i % 2 === 0 ? "#f8f4e8" : "#efd2a8"} />
            ))}

            {/* Tol & Maktab */}
            <ellipse cx={840} cy={1595} rx={86} ry={66} fill="#bca070" opacity={0.68} />
            <ObliqueHut x={845} y={1624} w={98} h={46} rot={-5} seed={21} />
            <ObliqueHut x={835} y={1556} w={68} h={36} rot={4} seed={22} />

            <ellipse cx={1565} cy={2080} rx={82} ry={58} fill="#bca070" opacity={0.65} />
            <ObliqueHut x={1562} y={2082} w={94} h={46} rot={7} seed={23} />
          </g>

          {/* =================================================================
              5. ORGANIC FRACTAL KALIRKHIL (কালিরখিল) + MORNING MIST
             ================================================================= */}
          <g>
            <g filter="url(#medini-water-natural)">
              <path
                d="M 1342 1435 C 1330 1345, 1388 1242, 1465 1185 C 1545 1125, 1655 1118, 1742 1175 C 1825 1230, 1858 1345, 1792 1442 C 1735 1525, 1612 1562, 1492 1542 C 1412 1528, 1352 1495, 1342 1435 Z"
                fill="#427034"
                opacity={0.8}
              />
              <path
                d="M 1368 1422 C 1360 1348, 1412 1258, 1482 1206 C 1554 1152, 1652 1148, 1726 1198 C 1796 1246, 1822 1344, 1764 1428 C 1712 1502, 1606 1532, 1502 1514 C 1432 1502, 1378 1474, 1368 1422 Z"
                fill="url(#kalirkhil-v3)"
              />
            </g>
            <ellipse cx={1582} cy={1335} rx={138} ry={96} fill="#2b5e50" opacity={0.48} />
            <ellipse cx={1595 + Math.sin(f * 0.04) * 7} cy={1315} rx={88} ry={32} fill="#fff3cc" opacity={0.3} />
            {[
              [1448, 1392, 15, true],
              [1474, 1370, 11, false],
              [1488, 1398, 10, false],
              [1642, 1252, 17, true],
              [1672, 1278, 12, false],
              [1620, 1284, 10, false],
              [1578, 1448, 15, true],
              [1604, 1432, 11, false],
              [1515, 1272, 12, false],
            ].map(([lx, ly, lr, bloom], idx) => (
              <g key={idx}>
                <circle cx={lx as number} cy={ly as number} r={lr as number} fill="#5c9642" opacity={0.86} />
                {bloom && <circle cx={(lx as number) + 2} cy={(ly as number) - 2} r={3.8} fill="#f9d2dc" opacity={0.95} />}
              </g>
            ))}
            {/* Soft mist hover over Kalirkhil */}
            <ellipse cx={1580} cy={1350} rx={180} ry={65} fill="#fff7e6" opacity={0.22} filter="url(#mist-blur)" />
          </g>

          {/* =================================================================
              6. DESTINATION (NORTH): 3D-EXTRUDED BAIDIK BARI (বৈদিক বাড়ী)
                 Visible brick south facade, ground arches, upper green shutters & pediment!
             ================================================================= */}
          <g transform="translate(1200, 660)">
            {/* Organic worn courtyard */}
            <path d="M -236 158 L 236 158 L 198 -112 L -198 -112 Z" fill="#cab080" opacity={0.92} />

            {/* Compound wall (brick + cream coping + corner piers) */}
            <rect x={-292} y={-198} width={584} height={358} fill="none" stroke="#9c5034" strokeWidth={15} />
            <rect x={-292} y={-198} width={584} height={358} fill="none" stroke="#e4d2b4" strokeWidth={3.5} opacity={0.84} />
            {/* South entrance gate */}
            <rect x={-56} y={142} width={112} height={26} fill="#d4b884" />
            <rect x={-64} y={140} width={12} height={24} fill="#b45e3e" stroke="#e4d2b4" strokeWidth={1.5} />
            <rect x={52} y={140} width={12} height={24} fill="#b45e3e" stroke="#e4d2b4" strokeWidth={1.5} />

            {/* Deep morning cast shadow */}
            <polygon points="-212,-152 -260,-100 -260,55 180,55 212,24" fill="#1e1206" opacity={0.34} />

            {/* VISIBLE 3D SOUTH FACADE OF TWO-STOREY MAIN HOUSE (gives true height on approach!) */}
            <rect x={-212} y={-18} width={424} height={54} fill="url(#aerial-brick-v3)" stroke="#68311c" strokeWidth={2} />
            {/* Cream cornice bands */}
            <line x1={-212} y1={-16} x2={212} y2={-16} stroke="#ebdac0" strokeWidth={3.5} />
            <line x1={-212} y1={10} x2={212} y2={10} stroke="#ebdac0" strokeWidth={2.8} />
            {/* Ground-floor dark veranda arches */}
            {[-160, -96, 0, 96, 160].map((ax, i) => (
              <path
                key={i}
                d={`M ${ax - (i === 2 ? 24 : 18)} 36 L ${ax - (i === 2 ? 24 : 18)} 20 A ${i === 2 ? 24 : 18} 12 0 0 1 ${ax + (i === 2 ? 24 : 18)} 20 L ${ax + (i === 2 ? 24 : 18)} 36 Z`}
                fill="#2e1a0e"
                opacity={0.86}
              />
            ))}
            {/* Upper-floor green louvred windows */}
            {[-156, -96, 96, 156].map((wx, i) => (
              <rect key={i} x={wx - 10} y={-10} width={20} height={15} rx={3} fill="#3d6e58" stroke="#e8d6b8" strokeWidth={1.2} />
            ))}

            {/* Flat roof + cream parapet balustrade */}
            <rect x={-212} y={-152} width={424} height={134} rx={2} fill="url(#aerial-brick-v3)" stroke="#68311c" strokeWidth={2.5} />
            <rect x={-198} y={-138} width={396} height={106} rx={2} fill="#e2cfb0" stroke="#947854" strokeWidth={2} />
            <rect x={-182} y={-122} width={364} height={74} fill="#cab28e" />
            {[-196, -118, -46, 46, 118, 196].map((px) => (
              <rect key={px} x={px - 5} y={-26} width={10} height={10} fill="#efe0c4" stroke="#8c6c4a" strokeWidth={1.2} />
            ))}

            {/* Lower Left Wing (roof + visible south brick wall) */}
            <rect x={-260} y={88} width={98} height={26} fill="url(#aerial-brick-v3)" stroke="#68311c" strokeWidth={1.8} />
            <rect x={-260} y={-34} width={98} height={124} rx={2} fill="url(#aerial-brick-v3)" stroke="#68311c" strokeWidth={2.2} />
            <rect x={-249} y={-23} width={76} height={102} fill="#dcc8a6" stroke="#947854" strokeWidth={1.5} />
            <rect x={-238} y={-12} width={54} height={80} fill="#c8b08c" />

            {/* Central Pediment Gatehouse & Fluttering Red Flag */}
            <rect x={-48} y={-18} width={96} height={26} rx={2} fill="#ead9bc" stroke="#7d3e22" strokeWidth={2} />
            <polygon points="-46,-18 0,-42 46,-18" fill="#c46844" stroke="#70351c" strokeWidth={1.8} />
            <g transform="translate(0, -40)">
              <line x1={0} y1={0} x2={0} y2={-36} stroke="#54321c" strokeWidth={2.6} />
              <path
                d={`M 0 -36 Q ${15 + Math.sin(f * 0.18) * 4} -32 30 ${-27 + Math.cos(f * 0.16) * 3} L 0 -19 Z`}
                fill="#c83226"
              />
            </g>

            {/* Courtyard Tulsi Mancha & flowering shrubs */}
            <rect x={60} y={64} width={22} height={22} rx={3} fill="#d6be96" stroke="#856542" strokeWidth={1.6} />
            <circle cx={71} cy={75} r={7} fill="#4f8834" />
            <circle cx={-125} cy={96} r={10} fill="#4f8434" />
            <circle cx={-123} cy={94} r={3} fill="#d94238" />
            <circle cx={142} cy={100} r={11} fill="#4f8434" />
            <circle cx={145} cy={98} r={3} fill="#fff4d6" />

            {/* Continuity trees matching Sample06_VedicHouse */}
            <OrganicPalm x={-165} y={-196} r={56} seed={91} f={f} />
            <OrganicPalm x={175} y={-192} r={58} seed={92} f={f} />
            <OrganicCanopy x={320} y={-68} r={82} seed={93} f={f} />
            <OrganicCanopy x={-325} y={-110} r={64} seed={94} f={f} />
            <OrganicBamboo x={285} y={88} r={46} seed={95} f={f} />
          </g>

          {/* =================================================================
              7. DENSE, INTERCONNECTED VILLAGE CANOPY (225 TREES/PALMS/BAMBOO)
             ================================================================= */}
          <g>
            {VILLAGE_CANOPY.map((t, idx) =>
              t.kind === "palm" ? (
                <OrganicPalm key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
              ) : t.kind === "bamboo" ? (
                <OrganicBamboo key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
              ) : (
                <OrganicCanopy key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
              ),
            )}
          </g>

          {/* =================================================================
              8. DRIFTING CLOUD SHADOWS OVER THE BENGAL LANDSCAPE (CINEMA DEPTH!)
             ================================================================= */}
          <g
            transform={`translate(${shadowShiftX - 240}, ${shadowShiftY - 120})`}
            filter="url(#ground-shadow-blur)"
            opacity={0.18}
          >
            <ellipse cx={680} cy={2240} rx={360} ry={190} fill="#0e2214" transform="rotate(-18 680 2240)" />
            <ellipse cx={1680} cy={1720} rx={420} ry={210} fill="#0e2214" transform="rotate(12 1680 1720)" />
            <ellipse cx={740} cy={1080} rx={390} ry={200} fill="#0e2214" transform="rotate(-14 740 1080)" />
          </g>
        </svg>
      </div>

      {/* Golden morning sun bloom in upper-right sky */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 82% 14%, rgba(255, 245, 206, 0.58) 0%, rgba(255, 224, 158, 0.2) 34%, rgba(255, 224, 158, 0) 64%)",
          pointerEvents: "none",
        }}
      />

      {/* Soft golden-morning horizon haze */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(224, 240, 236, 0.72) 0%, rgba(242, 235, 212, 0.34) 18%, rgba(242, 235, 212, 0) 42%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
