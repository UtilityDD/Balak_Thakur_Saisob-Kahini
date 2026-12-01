/**
 * Ujanchar-krishnanagar-drone (v2 Low-Orbit Cinema Pass — 480 frames / 20.0s @ 24fps):
 * Sweeping low-altitude orbit tour of Balak's childhood world (Ch. 4, 8–13):
 *   1. Low skim over natural fractal Titash River, reeds, cormorant ripples & 1920s hand-rowed ferry
 *   2. Close low orbit across the Playing Field (big mango tree, gentle cow & calf, banana grove)
 *   3. Sweeping S-orbit past Lababu's Pathshala (West) -> Krishnanagar Kachari (East, with compound tortoises)
 *   4. Low curved approach over Balak's Ujanchar mud-thatch house (matching Sample01's exact left/right layout)
 *      -> Seamless golden-haze descent into untouched gold-standard Sample01_UjancharHouse!
 *
 * Clean cinema frame — zero text labels.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { GhibliBirdFlock } from "../../ghibli_pipeline/core/GhibliLifeKit";
import { GhibliGrade } from "../../ghibli_pipeline/GhibliStage";
import { Sample01_UjancharHouse } from "../Sample01_UjancharHouse";

export const UJANCHAR_TOUR_FRAMES = 480; // 20.0s @ 24fps

function prng(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Organic multi-lobe Ghibli tree canopy with dappled sunlit leaf clusters */
const TourTree: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.045 + seed * 1.37) * 1.8;
  const v = prng(seed * 2.1);
  const deepCol = v > 0.6 ? "#1f4216" : "#294d1c";
  const midCol = v > 0.65 ? "#396a26" : v > 0.3 ? "#487a30" : "#568836";
  const hiCol = v > 0.5 ? "#7eae46" : "#90bc52";

  const lobes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + prng(seed + i * 3.7) * 0.45;
    const dist = r * (0.4 + prng(seed + i * 7.1) * 0.24);
    const lr = r * (0.38 + prng(seed + i * 11.3) * 0.18);
    return { lx: Math.cos(a) * dist, ly: Math.sin(a) * dist, lr };
  });

  return (
    <g transform={`translate(${x + sway * 0.35}, ${y})`}>
      <ellipse cx={-r * 0.44} cy={r * 0.46} rx={r * 1.15} ry={r * 0.9} fill="#122209" opacity={0.32} />
      <g transform={`translate(${-r * 0.16}, ${r * 0.16})`}>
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
          cx={l.lx * 0.52 + r * 0.2}
          cy={l.ly * 0.52 - r * 0.2}
          r={l.lr * 0.62}
          fill={hiCol}
          opacity={0.92}
        />
      ))}
      <circle cx={r * 0.28} cy={-r * 0.26} r={r * 0.22} fill="#cde074" opacity={0.62} />
      <circle cx={r * 0.05} cy={-r * 0.34} r={r * 0.15} fill="#d8e884" opacity={0.48} />
    </g>
  );
};

/** Natural asymmetrical curved Bengal coconut palm (zero starburst symmetry) */
const TourPalm: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.055 + seed * 1.9) * 2.4;
  const leanX = (prng(seed * 3.1) - 0.5) * r * 0.55;
  const leanY = -r * 0.36;
  const fronds = Array.from({ length: 9 }, (_, i) => {
    const baseAng = i * 40 + (prng(seed + i * 7.3) - 0.5) * 26 + seed * 19;
    const ang = baseAng + sway * (0.8 + prng(seed + i) * 0.5);
    const len = r * (0.68 + prng(seed + i * 5.3) * 0.46);
    const curve = (prng(seed + i * 11.1) - 0.35) * len * 0.36;
    return { ang, len, curve, isUnder: i < 4 };
  });

  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={-r * 0.44} cy={r * 0.38} rx={r * 0.82} ry={r * 0.52} fill="#12220a" opacity={0.26} />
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
          const col = fr.isUnder ? "#2b5622" : i % 2 === 0 ? "#467a30" : "#62963e";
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

/** Lush Bengal banana clump (কলাবাগান) */
const TourBanana: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.05 + seed) * 2;
  return (
    <g transform={`translate(${x + sway * 0.3}, ${y})`}>
      <ellipse cx={-r * 0.25} cy={r * 0.28} rx={r * 0.92} ry={r * 0.66} fill="#152a0c" opacity={0.28} />
      {Array.from({ length: 7 }, (_, i) => {
        const ang = i * 51 + seed * 17 + sway;
        const len = r * (0.72 + prng(seed + i * 3.1) * 0.36);
        return (
          <g key={i} transform={`rotate(${ang})`}>
            <ellipse cx={len * 0.48} cy={0} rx={len * 0.52} ry={r * 0.22} fill={i % 2 === 0 ? "#5a9234" : "#7ab046"} />
            <line x1={0} y1={0} x2={len * 0.95} y2={0} stroke="#c2dc78" strokeWidth={1.1} opacity={0.72} />
          </g>
        );
      })}
    </g>
  );
};

/** Authentic 1920s hand-rowed Titash ferry boat (গয়ালী নৌকা) with boatman & oar */
const TitashBoat: React.FC<{
  x: number;
  y: number;
  rot: number;
  s?: number;
  seed: number;
  f: number;
  rowing?: boolean;
}> = ({ x, y, rot, s = 1, seed, f, rowing = true }) => {
  const bob = Math.sin(f * 0.06 + seed) * 1.1;
  const oarSwing = rowing ? Math.sin(f * 0.14 + seed * 2) * 18 : 0;
  const rippleT = (f * 0.045 + seed * 0.37) % 1;
  return (
    <g transform={`translate(${x}, ${y + bob}) rotate(${rot}) scale(${s})`}>
      {rowing && (
        <g fill="none" stroke="#d8f0ee" strokeLinecap="round">
          <ellipse cx={-20 - rippleT * 12} cy={0} rx={12 + rippleT * 14} ry={5 + rippleT * 6} strokeWidth={1.1} opacity={(1 - rippleT) * 0.28} />
          <circle cx={-18} cy={13} r={3 + rippleT * 8} strokeWidth={1} opacity={(1 - rippleT) * 0.3} />
        </g>
      )}
      <ellipse cx={-2} cy={5} rx={30} ry={7} fill="#102b32" opacity={0.34} />
      <path d="M -38 0 C -26 -8.5, -10 -10.5, 4 -10 C 18 -9.5, 30 -5.5, 40 0 C 30 5.5, 18 9.5, 4 10 C -10 10.5, -26 8.5, -38 0 Z" fill="#52361b" stroke="#261508" strokeWidth={1.3} />
      <path d="M -11 -5.8 C -2 -7.2, 10 -7.2, 18 -5.4 L 18 5.4 C 10 7.2, -2 7.2, -11 5.8 Z" fill="#b48f52" stroke="#5a4018" strokeWidth={1.1} />
      <line x1={-10} y1={0} x2={17} y2={0} stroke="#e2c68a" strokeWidth={1.2} />
      {rowing && (
        <g transform="translate(-21, 0)">
          <g transform={`rotate(${oarSwing})`}>
            <line x1={0} y1={0} x2={-4} y2={18} stroke="#8c6838" strokeWidth={1.6} strokeLinecap="round" />
            <ellipse cx={-4.5} cy={19} rx={2.2} ry={4.2} fill="#6b4b22" />
          </g>
          <circle cx={0} cy={0} r={3.4} fill="#f4efe0" />
          <circle cx={0.6} cy={-0.4} r={1.6} fill="#261a10" />
        </g>
      )}
    </g>
  );
};

/** Feathery aerial bamboo clump (বাঁশঝাড়) */
const TourBamboo: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.06 + seed) * 2.0;
  return (
    <g transform={`translate(${x + sway * 0.4}, ${y})`}>
      <ellipse cx={-r * 0.3} cy={r * 0.32} rx={r * 0.94} ry={r * 0.7} fill="#15260c" opacity={0.25} />
      {Array.from({ length: 11 }, (_, i) => {
        const a = (i / 11) * Math.PI * 2 + prng(seed + i) * 0.35;
        const len = r * (0.65 + prng(seed + i * 4.1) * 0.44);
        const cx = Math.cos(a) * len * 0.5;
        const cy = Math.sin(a) * len * 0.5;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={len * 0.46}
            ry={r * 0.16}
            fill={i % 2 === 0 ? "#538632" : "#78aa46"}
            opacity={0.86}
            transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`}
          />
        );
      })}
      <circle cx={0} cy={0} r={r * 0.22} fill="#a4c65e" opacity={0.85} />
    </g>
  );
};

/** Clean, finished Medinimondal-style oblique architecture (matches CSS rotateX perspective cleanly!) */
const TourBuilding: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  kind: "mudThatch" | "tinPathshala" | "limeKachari";
  seed: number;
}> = ({ x, y, w, h, rot = 0, kind, seed }) => {
  const wallH = kind === "limeKachari" ? 26 : kind === "tinPathshala" ? 18 : 16;
  const wallFill = kind === "limeKachari" ? "#ece4ce" : kind === "tinPathshala" ? "#bfa678" : "#ad8b60";
  const roofDark = kind === "limeKachari" ? "#b46848" : kind === "tinPathshala" ? "#6c8492" : "#9c743a";
  const roofLit = kind === "limeKachari" ? "#d8c6a6" : kind === "tinPathshala" ? "#a8beca" : "#d6af66";

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      {/* Soft cast morning shadow */}
      <polygon
        points={`${-w / 2},${-h / 2} ${-w / 2 - 18},${-h / 2 + 18} ${-w / 2 - 18},${h / 2 + wallH + 12} ${w / 2 - 12},${h / 2 + wallH + 12} ${w / 2},${h / 2 + wallH}`}
        fill="#14220a"
        opacity={0.34}
      />
      {/* Visible south wall */}
      <rect x={-w / 2 + 3} y={h / 2 - 2} width={w - 6} height={wallH} fill={wallFill} stroke="#5a4326" strokeWidth={1.3} />
      {kind === "limeKachari" ? (
        <>
          {[-w * 0.3, -w * 0.1, w * 0.1, w * 0.3].map((ax, i) => (
            <rect key={i} x={ax - 10} y={h / 2 + 4} width={20} height={wallH - 6} rx={6} fill="#362414" opacity={0.84} />
          ))}
        </>
      ) : (
        <>
          <rect x={-w / 2 + 3} y={h / 2 - 2} width={w - 6} height={5} fill="#2b1e10" opacity={0.5} />
          <rect x={-8} y={h / 2 + 3} width={16} height={wallH - 5} fill="#2d2014" opacity={0.84} />
          {w > 100 && (
            <>
              <rect x={-w * 0.34} y={h / 2 + 4} width={13} height={8} fill="#281c12" opacity={0.78} />
              <rect x={w * 0.22} y={h / 2 + 4} width={13} height={8} fill="#281c12" opacity={0.78} />
            </>
          )}
        </>
      )}

      {/* Roof */}
      {kind === "limeKachari" ? (
        <>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={roofDark} stroke="#6b3822" strokeWidth={1.8} />
          <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} fill={roofLit} stroke="#8c7456" strokeWidth={1.4} />
        </>
      ) : (
        <>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={roofDark} stroke="#4e3618" strokeWidth={1.5} />
          <polygon points={`${-w / 2},${-h / 2} ${w / 2},${-h / 2} ${w / 2 - 2},0 ${-w / 2 + 2},0`} fill={roofLit} />
          {kind === "tinPathshala" ? (
            <g stroke="#4e6470" strokeWidth={0.9} opacity={0.45}>
              {Array.from({ length: Math.max(5, Math.floor(w / 9)) }, (_, i) => {
                const sx = -w / 2 + 5 + i * 9;
                return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx} y2={h / 2 - 2} />;
              })}
            </g>
          ) : (
            <g stroke="#6c4b1e" strokeWidth={0.95} opacity={0.42}>
              <line x1={-w / 2 + 3} y1={-h * 0.25} x2={w / 2 - 3} y2={-h * 0.25} />
              <line x1={-w / 2 + 3} y1={h * 0.25} x2={w / 2 - 3} y2={h * 0.25} />
              {Array.from({ length: Math.max(5, Math.floor(w / 8)) }, (_, i) => {
                const sx = -w / 2 + 5 + i * 8 + (prng(seed + i) - 0.5) * 2.5;
                return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx + 1} y2={h / 2 - 2} />;
              })}
            </g>
          )}
          <line x1={-w / 2 + 2} y1={0} x2={w / 2 - 2} y2={0} stroke={kind === "tinPathshala" ? "#e6f0f6" : "#f2d89c"} strokeWidth={2.5} strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

/** Scattered rural neighbor homesteads tucked into shady groves across Ujanchar & Krishnanagar */
const NEIGHBOR_HOMESTEADS = [
  { x: 640, y: 2220, rot: -6, seed: 901 },
  { x: 1710, y: 2260, rot: 8, seed: 902 },
  { x: 560, y: 1840, rot: 4, seed: 903 },
  { x: 1840, y: 1620, rot: -5, seed: 904 },
  { x: 610, y: 1520, rot: 7, seed: 905 },
  { x: 1760, y: 1080, rot: -4, seed: 906 },
  { x: 680, y: 940, rot: 5, seed: 907 },
  { x: 1640, y: 760, rot: -7, seed: 908 },
  { x: 760, y: 660, rot: 3, seed: 909 },
];

/** Natural rural Bengal ponds (পুকুর) with organic banks & lily pads */
const VILLAGE_PONDS = [
  { x: 1640, y: 1740, rx: 86, ry: 56 },
  { x: 740, y: 2080, rx: 78, ry: 50 },
  { x: 1580, y: 2080, rx: 72, ry: 48 },
  { x: 780, y: 1100, rx: 68, ry: 44 },
  { x: 1560, y: 960, rx: 76, ry: 50 },
];

/** 245 dense Ujanchar & Krishnanagar trees, palms & banana clumps framing every clearing */
const TOUR_FLORA = Array.from({ length: 245 }, (_, i) => {
  const side = i % 2 === 0 ? -1 : 1;
  const band = Math.floor(i / 2);
  const y = 2540 - band * 17.2 + (prng(i * 3.1) - 0.5) * 56;
  let x = 1200 + side * (135 + Math.pow(prng(i * 7.3), 0.78) * 940);

  // Keep central playing field open (x ~ 800..1380, y ~ 1620..2020)
  if (y > 1610 && y < 2030 && x > 780 && x < 1400) {
    x = side < 0 ? 670 - prng(i * 4.1) * 290 : 1480 + prng(i * 4.1) * 320;
  }
  // Keep Kachari compound open (x ~ 1360..1740, y ~ 1210..1520)
  if (y > 1200 && y < 1530 && x > 1340 && x < 1760) {
    x = 1800 + prng(i * 3.9) * 260;
  }
  // Keep Pathshala clearing open (x ~ 680..1020, y ~ 1160..1440)
  if (y > 1150 && y < 1450 && x > 660 && x < 1040) {
    x = 560 - prng(i * 2.7) * 240;
  }
  // Keep Ujanchar House yard open (x ~ 920..1480, y ~ 500..900)
  if (y < 910 && y > 480 && x > 900 && x < 1500) {
    x = side < 0 ? 800 - prng(i * 5.2) * 280 : 1560 + prng(i * 5.2) * 280;
  }
  // Keep winding main lane clear
  if (Math.abs(x - 1185) < 88) {
    x = side < 0 ? 1030 - prng(i * 6.3) * 180 : 1310 + prng(i * 6.3) * 180;
  }

  const rKind = prng(i * 13.7);
  const kind: "tree" | "palm" | "banana" = rKind > 0.78 ? "palm" : rKind > 0.62 ? "banana" : "tree";
  return {
    x,
    y,
    r: kind === "palm" ? 32 + prng(i * 9.3) * 20 : kind === "banana" ? 26 + prng(i * 8.1) * 14 : 28 + prng(i * 9.7) * 34,
    seed: i + 31,
    kind,
  };
});

/** Scattered Bengal meadow wildflowers (yellow, white, pink specks matching Sample01 yard!) */
const WILDFLOWERS = Array.from({ length: 80 }, (_, i) => ({
  x: 680 + prng(i * 6.7) * 1040,
  y: 620 + prng(i * 9.1) * 1840,
  col: i % 3 === 0 ? "#fff6d8" : i % 3 === 1 ? "#f2c84b" : "#e88a96",
}));

export const UjancharKrishnanagarDroneComp: React.FC = () => {
  const f = useCurrentFrame();

  // LOW-ALTITUDE SWEEPING ORBIT CHOREOGRAPHY (f 0..370):
  //   0–105f:   Low skim over Titash River & 1920s hand-rowed boats (x~1180, y~2680)
  //   105–190f: Banks west-to-east across Playing Field, big mango, cow & Banana Grove (x~1080 -> 1360, y~1880)
  //   190–285f: Sweeping S-orbit close over Lababu's Pathshala (x~920, y~1320) -> Krishnanagar Kachari (x~1460, y~1340)
  //   285–370f: Low curved orbit & descent straight onto Ujanchar House courtyard (x~1195, y~715)
  const flightT = interpolate(f, [0, 368], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const focusX = interpolate(
    flightT,
    [0, 0.22, 0.42, 0.58, 0.74, 0.88, 1],
    [1190, 1110, 1260, 960, 1410, 1230, 1195],
  );
  const focusY = interpolate(
    flightT,
    [0, 0.22, 0.42, 0.58, 0.74, 0.88, 1],
    [2720, 2120, 1790, 1340, 1320, 940, 710],
  );
  // True sweeping drone orbit yaw/roll as it curves around each landmark
  const orbitRoll = interpolate(
    flightT,
    [0, 0.25, 0.45, 0.62, 0.78, 1],
    [-1.2, 3.2, -3.6, 4.2, -3.4, 0],
  );
  // Dramatic LOW-ALTITUDE pitch & close zoom for rich detail (capped at 48 deg so horizon stays lush & edge-free!)
  const tiltDeg = interpolate(flightT, [0, 0.35, 0.75, 1], [36, 44, 47, 48]);
  const zoom = interpolate(flightT, [0, 0.35, 0.7, 1], [1.42, 1.68, 1.84, 2.42], {
    easing: Easing.inOut(Easing.quad),
  });

  const aerialVisible = f <= 378;
  const aerialOpacity = interpolate(f, [338, 372], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Act 4: Seamless descent into untouched gold-standard Sample01_UjancharHouse (f 332..480)
  const houseVisible = f >= 332;
  const houseOpacity = interpolate(f, [336, 372], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const houseSettle = interpolate(f, [336, 408], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const houseScale = interpolate(houseSettle, [0, 1], [1.09, 1]);
  const houseOffsetY = interpolate(houseSettle, [0, 1], [-26, 0]);
  const houseLocalF = Math.max(0, Math.min(95, (f - 336) * 0.66));

  const handoffMist = interpolate(f, [330, 356, 386], [0, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introFade = interpolate(f, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shadowShiftX = f * 1.35;
  const shadowShiftY = f * 0.58;

  return (
    <AbsoluteFill style={{ background: "#c8e0b8", opacity: introFade }}>
      {/* Acts 1–3: Low-Orbit Aerial Tour */}
      {aerialVisible && (
        <AbsoluteFill
          style={{
            opacity: aerialOpacity,
            background: "linear-gradient(180deg, #98c8e6 0%, #dcead0 36%, #66923f 100%)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, #84bee4 0%, #cce4ec 20%, #f5ecd2 40%, rgba(245,236,210,0) 62%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 2400,
              height: 3600,
              marginLeft: -1200,
              marginTop: -1800,
              transform: `perspective(1200px) rotateX(${tiltDeg}deg) rotateZ(${orbitRoll}deg) scale(${zoom}) translate(${1200 - focusX}px, ${1800 - focusY}px)`,
              transformOrigin: "50% 50%",
              willChange: "transform",
            }}
          >
            <svg width={2400} height={3600} viewBox="0 0 2400 3600">
              <defs>
                <linearGradient id="ujan-land-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#608e3a" />
                  <stop offset="45%" stopColor="#75a146" />
                  <stop offset="100%" stopColor="#4f7b30" />
                </linearGradient>

                <linearGradient id="titash-water-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#307082" />
                  <stop offset="48%" stopColor="#478e9a" />
                  <stop offset="82%" stopColor="#5ea4ac" />
                  <stop offset="100%" stopColor="#2c6476" />
                </linearGradient>

                <radialGradient id="titash-sun-v2" cx="64%" cy="36%" r="50%">
                  <stop offset="0%" stopColor="#fff5cc" stopOpacity={0.56} />
                  <stop offset="45%" stopColor="#ffdf94" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                </radialGradient>

                <filter id="ujan-mottle-v2" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.0085" numOctaves="4" seed="52" result="m" />
                  <feColorMatrix
                    in="m"
                    type="matrix"
                    values="0 0 0 0 0.14  0 0 0 0 0.24  0 0 0 0 0.08  0 0 0 0.30 0"
                  />
                </filter>

                <filter id="titash-natural-v2" x="-8%" y="-8%" width="116%" height="116%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="4" seed="27" result="n" />
                  <feDisplacementMap in="SourceGraphic" in2="n" scale="28" xChannelSelector="R" yChannelSelector="G" />
                </filter>

                {/* Organic fractal shoreline for worn-earth yards & 1920s metho-poth dirt lanes (zero smooth ribbon edges!) */}
                <filter id="yard-natural-edge" x="-14%" y="-14%" width="128%" height="128%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="17" result="y" />
                  <feDisplacementMap in="SourceGraphic" in2="y" scale="22" xChannelSelector="R" yChannelSelector="G" />
                </filter>

                <filter id="road-natural-edge" x="-12%" y="-5%" width="124%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="4" seed="41" result="r" />
                  <feDisplacementMap in="SourceGraphic" in2="r" scale="18" xChannelSelector="R" yChannelSelector="G" />
                </filter>

                <filter id="ujan-soft-blur-v2" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="34" />
                </filter>

                <filter id="ujan-cloud-shadow-v2" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="46" />
                </filter>
              </defs>

              <rect x={0} y={0} width={2400} height={3600} fill="url(#ujan-land-v2)" />

              {/* Soft feathered meadow & golden-green field variations */}
              <g filter="url(#ujan-soft-blur-v2)" opacity={0.54}>
                <ellipse cx={1120} cy={1800} rx={440} ry={270} fill="#8eb754" />
                <ellipse cx={440} cy={1940} rx={360} ry={240} fill="#80aa48" />
                <ellipse cx={1940} cy={1880} rx={380} ry={250} fill="#92b856" />
                <ellipse cx={480} cy={1040} rx={340} ry={220} fill="#85ae4c" />
                <ellipse cx={1920} cy={960} rx={360} ry={230} fill="#7ea646" />
              </g>

              {/* Soft feathered rural woodland understory pockets (never sharp dark ovals!) */}
              <g filter="url(#ujan-soft-blur-v2)" fill="#355e24" opacity={0.44}>
                <ellipse cx={620} cy={2240} rx={240} ry={160} />
                <ellipse cx={1760} cy={2180} rx={260} ry={170} />
                <ellipse cx={1820} cy={1660} rx={220} ry={150} />
                <ellipse cx={580} cy={1560} rx={210} ry={140} />
                <ellipse cx={720} cy={820} rx={230} ry={150} />
                <ellipse cx={1680} cy={800} rx={240} ry={155} />
              </g>

              <rect x={0} y={0} width={2400} height={2680} filter="url(#ujan-mottle-v2)" opacity={0.78} />

              {/* Scattered Bengal wildflowers across the meadows */}
              <g opacity={0.78}>
                {WILDFLOWERS.map((wf, i) => (
                  <circle key={i} cx={wf.x} cy={wf.y} r={2.2} fill={wf.col} />
                ))}
              </g>

              {/* 5 Natural rural Bengal ponds (পুকুর) with organic banks, lily pads & morning water glints */}
              {VILLAGE_PONDS.map((p, i) => (
                <g key={i} transform={`translate(${p.x}, ${p.y})`}>
                  <g filter="url(#yard-natural-edge)">
                    <ellipse cx={0} cy={0} rx={p.rx + 14} ry={p.ry + 10} fill="#3c6b32" opacity={0.62} />
                    <ellipse cx={0} cy={0} rx={p.rx} ry={p.ry} fill="#3e7c72" />
                    <ellipse cx={12} cy={-7} rx={p.rx * 0.44} ry={p.ry * 0.24} fill="#dff2d8" opacity={0.28} />
                  </g>
                  <circle cx={-p.rx * 0.35} cy={p.ry * 0.25} r={6} fill="#5c9640" opacity={0.85} />
                  <circle cx={-p.rx * 0.22} cy={p.ry * 0.32} r={4.5} fill="#5c9640" opacity={0.85} />
                  <circle cx={-p.rx * 0.34} cy={p.ry * 0.24} r={2} fill="#f9d2dc" />
                </g>
              ))}

              {/* 9 Scattered rural neighbor homesteads tucked into shady groves across Ujanchar & Krishnanagar */}
              {NEIGHBOR_HOMESTEADS.map((nh) => (
                <g key={nh.seed} transform={`translate(${nh.x}, ${nh.y})`}>
                  <ellipse cx={0} cy={14} rx={86} ry={58} fill="#c4aa7c" opacity={0.76} filter="url(#yard-natural-edge)" />
                  <TourBuilding x={-10} y={-8} w={84} h={38} rot={nh.rot} kind="mudThatch" seed={nh.seed} />
                  <TourBuilding x={36} y={24} w={52} h={24} rot={-nh.rot} kind="mudThatch" seed={nh.seed + 10} />
                  <circle cx={-48} cy={28} r={12} fill="#cfa858" stroke="#7d5c24" strokeWidth={1} />
                  <TourPalm x={-64} y={-34} r={38} seed={nh.seed + 20} f={f} />
                  <TourBamboo x={66} y={-28} r={34} seed={nh.seed + 30} f={f} />
                </g>
              ))}

              {/* =================================================================
                  1. SOUTH: NATURAL CURVING TITASH RIVER (তিতাস নদ)
                 ================================================================= */}
              <g filter="url(#titash-natural-v2)">
                <path
                  d="M -60 2565 C 420 2480, 960 2625, 1460 2555 C 1920 2495, 2220 2540, 2460 2580 L 2460 3640 L -60 3640 Z"
                  fill="#bfa370"
                />
                <path
                  d="M -60 2625 C 420 2540, 960 2685, 1460 2615 C 1920 2555, 2220 2600, 2460 2640 L 2460 3640 L -60 3640 Z"
                  fill="url(#titash-water-v2)"
                />
              </g>
              <ellipse cx={1360} cy={2920} rx={840} ry={310} fill="url(#titash-sun-v2)" />

              {/* Water-hyacinth & reed clumps along Titash mud bank */}
              <g fill="#3a6e34" opacity={0.65}>
                {[
                  [940, 2610, 32, 12], [1040, 2630, 24, 10], [1345, 2615, 30, 11], [1510, 2595, 26, 10],
                ].map(([rx, ry, rw, rh], i) => (
                  <ellipse key={i} cx={rx} cy={ry} rx={rw} ry={rh} />
                ))}
              </g>

              {/* Gentle river shimmer & cormorant (পানকৌড়ি) ring */}
              <g fill="none" strokeLinecap="round">
                {Array.from({ length: 24 }, (_, i) => {
                  const wy = 2660 + i * 32;
                  const wx = ((i * 250 + f * 1.4) % 2560) - 160;
                  return (
                    <path key={i} d={`M ${wx} ${wy} Q ${wx + 48} ${wy - 4} ${wx + 96} ${wy}`} stroke="#eef8f6" strokeWidth={1.8} opacity={0.28} />
                  );
                })}
                <ellipse cx={1295} cy={2720} rx={10 + (f % 28) * 0.7} ry={5 + (f % 28) * 0.35} stroke="#eefaf8" strokeWidth={1.4} opacity={Math.max(0, 0.5 - (f % 28) * 0.017)} />
              </g>
              <circle cx={1295} cy={2720} r={3.2} fill="#1f2422" />

              {/* 1920s hand-rowed Titash ferry boats */}
              <TitashBoat x={1080 + f * 0.18} y={2740} rot={-12} s={1.08} seed={1} f={f} rowing />
              <TitashBoat x={1540 - f * 0.15} y={2810} rot={168} s={0.96} seed={2} f={f} rowing />
              <TitashBoat x={1228} y={2652} rot={14} s={0.94} seed={3} f={f} rowing={false} />

              {/* =================================================================
                  2. NATURAL 1920s RURAL BENGAL METHO-POTH (মেঠো পথ — BEATEN-EARTH FOOTPATH)
                     Fractal-displaced irregular grass-encroached edges, flared forks,
                     subtle grassy center tufts & dusty soil mottling — ZERO smooth ribbon strokes!
                 ================================================================= */}
              <g filter="url(#road-natural-edge)">
                {/* Soft dusty-grassy transitional verge (variable width, flared at river & forks) */}
                <path
                  d="M 1160 2625 C 1205 2390, 1130 2140, 1168 1880 C 1202 1640, 1126 1400, 1172 1140 C 1190 990, 1178 860, 1166 750 L 1228 750 C 1214 860, 1222 990, 1202 1140 C 1164 1400, 1236 1640, 1200 1880 C 1162 2140, 1244 2390, 1228 2625 Z"
                  fill="#9ca062"
                  opacity={0.72}
                />
                {/* Main beaten-earth soil body (irregular organic width, flares into river mud & courtyard) */}
                <path
                  d="M 1172 2622 C 1212 2390, 1140 2140, 1176 1880 C 1208 1640, 1134 1400, 1180 1140 C 1196 990, 1186 860, 1176 755 L 1216 755 C 1206 860, 1212 990, 1194 1140 C 1156 1400, 1226 1640, 1192 1880 C 1154 2140, 1232 2390, 1216 2622 Z"
                  fill="#c2a675"
                  opacity={0.94}
                />
                {/* Lighter foot-worn ochre inner trail */}
                <path
                  d="M 1194 2610 C 1222 2390, 1148 2140, 1184 1880 C 1216 1640, 1144 1400, 1187 1140 C 1202 990, 1195 860, 1195 760"
                  fill="none"
                  stroke="#d9c090"
                  strokeWidth={11}
                  strokeLinecap="round"
                  opacity={0.78}
                />
                {/* Natural flared dirt forks to Kachari (East) & Pathshala (West) */}
                <ellipse cx={1184} cy={1445} rx={36} ry={22} fill="#c2a675" opacity={0.88} />
                <ellipse cx={1172} cy={1355} rx={34} ry={20} fill="#c2a675" opacity={0.88} />
                <path
                  d="M 1180 1445 C 1265 1440, 1345 1385, 1485 1392"
                  fill="none"
                  stroke="#c2a675"
                  strokeWidth={19}
                  strokeLinecap="round"
                />
                <path
                  d="M 1182 1445 C 1265 1440, 1345 1385, 1485 1392"
                  fill="none"
                  stroke="#d8be8e"
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={0.72}
                />
                <path
                  d="M 1174 1355 C 1075 1350, 995 1310, 885 1316"
                  fill="none"
                  stroke="#c2a675"
                  strokeWidth={18}
                  strokeLinecap="round"
                />
                <path
                  d="M 1172 1355 C 1075 1350, 995 1310, 885 1316"
                  fill="none"
                  stroke="#d8be8e"
                  strokeWidth={7.5}
                  strokeLinecap="round"
                  opacity={0.72}
                />
              </g>

              {/* Grass tufts encroaching naturally along the edges & center of the metho-poth */}
              <g fill="#5b8836" opacity={0.65}>
                {[
                  [1174, 2460, 7], [1214, 2320, 6], [1162, 2150, 7], [1198, 1980, 6],
                  [1182, 1810, 5], [1206, 1660, 7], [1156, 1510, 6], [1192, 1240, 6],
                  [1176, 1080, 7], [1204, 930, 6], [1178, 845, 5],
                  [1290, 1422, 5], [1375, 1398, 6], [1045, 1336, 5], [965, 1320, 6],
                ].map(([gx, gy, gr], i) => (
                  <ellipse key={i} cx={gx} cy={gy} rx={gr} ry={gr * 0.65} />
                ))}
              </g>

              {/* =================================================================
                  3. UJANCHAR PLAYING FIELD (খেলার মাঠ), BIG MANGO, COW & BANANA GROVE
                 ================================================================= */}
              <TourTree x={985} y={1785} r={76} seed={401} f={f} />
              {/* Gentle white zebu cow + tiny calf grazing on the lush grass (Ep. 5!) */}
              <g transform="translate(1078, 1848)">
                <ellipse cx={-2} cy={4} rx={12} ry={5.5} fill="#182b0c" opacity={0.28} />
                <ellipse cx={0} cy={0} rx={11} ry={6} fill="#f4efe2" stroke="#8a7c66" strokeWidth={0.9} />
                <circle cx={10} cy={-1} r={3.4} fill="#e8e0d0" />
                {/* Calf nearby */}
                <ellipse cx={24} cy={14} rx={6.5} ry={3.8} fill="#f2ead8" stroke="#8a7c66" strokeWidth={0.7} />
              </g>
              {/* Village boys playing on the field */}
              {[[1125, 1755], [1160, 1782], [1095, 1796], [1142, 1814]].map(([kx, ky], i) => (
                <g key={i} transform={`translate(${kx}, ${ky})`}>
                  <circle cx={0} cy={0} r={3.2} fill="#f7f3e6" />
                  <circle cx={0} cy={-0.6} r={1.5} fill="#261a10" />
                </g>
              ))}
              {/* Dense Banana Grove (কলাবাগান — Ep. 5) east of the field */}
              {[
                [1420, 1850, 36], [1485, 1820, 34], [1455, 1905, 38], [1525, 1885, 32],
                [1405, 1935, 30], [1495, 1965, 34], [1565, 1930, 30],
              ].map(([bx, by, br], i) => (
                <TourBanana key={i} x={bx} y={by} r={br} seed={600 + i} f={f} />
              ))}

              {/* =================================================================
                  4. LABABU'S PATHSHALA (West) & KRISHNANAGAR KACHARI (East)
                     Organic fractal-edged yards (zero geometric ovals!)
                 ================================================================= */}
              {/* Krishnanagar Kachari — kept lime-washed estate office + compound tortoises (Ch. 8!) */}
              <g transform="translate(1525, 1345)">
                <ellipse cx={0} cy={12} rx={148} ry={96} fill="#c4aa7c" opacity={0.8} filter="url(#yard-natural-edge)" />
                <TourBuilding x={0} y={-10} w={152} h={68} rot={-2} kind="limeKachari" seed={701} />
                {/* Two tiny compound tortoises resting on the grassy verge (Ch. 8 detail!) */}
                <ellipse cx={-68} cy={52} rx={5.5} ry={3.8} fill="#4c5c34" stroke="#283218" strokeWidth={0.8} />
                <ellipse cx={-54} cy={60} rx={4.8} ry={3.4} fill="#526238" stroke="#283218" strokeWidth={0.8} />
                <TourPalm x={-108} y={-58} r={46} seed={702} f={f} />
                <TourTree x={118} y={-48} r={54} seed={703} f={f} />
              </g>

              {/* Lababu's Pathshala — neat new tin chouchala schoolhouse + students on mats */}
              <g transform="translate(865, 1300)">
                <ellipse cx={0} cy={14} rx={124} ry={82} fill="#c6ad80" opacity={0.82} filter="url(#yard-natural-edge)" />
                <TourBuilding x={0} y={-6} w={120} h={54} rot={4} kind="tinPathshala" seed={711} />
                {/* Woven palm mat & seated village children outside the veranda */}
                <rect x={-34} y={32} width={68} height={18} rx={2} fill="#b89858" stroke="#7a5e28" strokeWidth={0.9} />
                {[[-22, 40], [-7, 42], [8, 40], [22, 41]].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r={3.2} fill="#f7f3e6" />
                    <circle cx={cx} cy={cy - 0.6} r={1.4} fill="#261a10" />
                  </g>
                ))}
                <TourPalm x={-90} y={-48} r={42} seed={712} f={f} />
                <TourTree x={94} y={-42} r={50} seed={713} f={f} />
              </g>

              {/* =================================================================
                  5. DESTINATION (NORTH): BALAK'S UJANCHAR FAMILY HOUSE (উজানচরের ঘর)
                     Exact 1-to-1 left/right continuity with Sample01_UjancharHouse (f425.png):
                       - Tall coconut palm rear-left
                       - Big lush mango tree on the right
                       - Tulsi mancha front-left of doorway
                       - Red hibiscus bushes & clay pots along the yard edge
                       - Haystack & bamboo fence on the right!
                 ================================================================= */}
              <g transform="translate(1195, 695)">
                {/* Organic worn-earth courtyard (fractal edges — zero geometric oval!) */}
                <ellipse cx={0} cy={38} rx={174} ry={96} fill="#cbb182" opacity={0.86} filter="url(#yard-natural-edge)" />
                {/* Rustic woven bamboo fence perimeter (solid weathered bamboo rail + dark corner/line posts, no CAD dashes!) */}
                <path
                  d="M -46 96 L -186 96 L -186 -98 L 186 -98 L 186 96 L 46 96"
                  fill="none"
                  stroke="#6e542a"
                  strokeWidth={4.5}
                  strokeLinejoin="round"
                  opacity={0.86}
                />
                <path
                  d="M -46 96 L -186 96 L -186 -98 L 186 -98 L 186 96 L 46 96"
                  fill="none"
                  stroke="#bfa066"
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                  opacity={0.78}
                />
                {[
                  [-46, 96], [-116, 96], [-186, 96], [-186, 0], [-186, -98],
                  [-62, -98], [62, -98], [186, -98], [186, 0], [186, 96], [116, 96], [46, 96],
                ].map(([px, py], i) => (
                  <circle key={i} cx={px} cy={py} r={3.6} fill="#4c3618" />
                ))}
                {/* Main humble mud-wall do-chala খড় family house (Sample01_UjancharHouse!) */}
                <TourBuilding x={0} y={-32} w={178} h={76} rot={0} kind="mudThatch" seed={801} />
                {/* Side kitchen lean-to hut (west) */}
                <TourBuilding x={-124} y={14} w={68} h={34} rot={-6} kind="mudThatch" seed={802} />
                {/* Canonical Tulsi Mancha front-left of the doorway (matches f425.png!) */}
                <rect x={-52} y={24} width={20} height={20} rx={3} fill="#d6be96" stroke="#856542" strokeWidth={1.5} />
                <circle cx={-42} cy={34} r={7} fill="#4f8834" />
                {/* Three terracotta pots beside doorway (matches f425.png!) */}
                <circle cx={20} cy={28} r={4} fill="#b85a38" />
                <circle cx={29} cy={29} r={4.2} fill="#c4663e" />
                <circle cx={38} cy={28} r={3.8} fill="#b85a38" />
                {/* Red hibiscus bush (front-left) & golden haystack (front-right — matches f425.png!) */}
                <circle cx={-105} cy={52} r={11} fill="#3f782e" />
                <circle cx={-103} cy={50} r={3} fill="#d63830" />
                <circle cx={136} cy={62} r={18} fill="#cfa858" stroke="#7d5c24" strokeWidth={1.3} />
                <circle cx={140} cy={58} r={7} fill="#ebd088" opacity={0.8} />
                {/* Exact continuity trees: tall palm rear-left, big mango on right! */}
                <TourPalm x={-128} y={-108} r={52} seed={810} f={f} />
                <TourTree x={196} y={-26} r={68} seed={812} f={f} />
                <TourTree x={-198} y={-50} r={54} seed={813} f={f} />
                {/* Far-horizon misty Bengal jungle treeline behind Ujanchar House (matches Sample01 far jungle!) */}
                {[
                  [-340, -360, 68], [-220, -390, 74], [-95, -350, 64], [35, -380, 72],
                  [165, -355, 68], [295, -385, 76], [420, -350, 64],
                  [-270, -250, 56], [-15, -240, 52], [240, -255, 58],
                ].map(([tx, ty, tr], i) => (
                  <TourTree key={`far${i}`} x={tx} y={ty} r={tr} seed={840 + i} f={f} />
                ))}
              </g>

              {/* 6. DENSE SURROUNDING VILLAGE FLORA (245 TREES, PALMS & BANANA CLUMPS) */}
              <g>
                {TOUR_FLORA.map((t, idx) =>
                  t.kind === "palm" ? (
                    <TourPalm key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
                  ) : t.kind === "banana" ? (
                    <TourBanana key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
                  ) : (
                    <TourTree key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
                  ),
                )}
              </g>

              {/* 7. DRIFTING CLOUD SHADOWS OVER THE BENGAL LANDSCAPE */}
              <g
                transform={`translate(${shadowShiftX - 220}, ${shadowShiftY - 100})`}
                filter="url(#ujan-cloud-shadow-v2)"
                opacity={0.17}
              >
                <ellipse cx={680} cy={2240} rx={380} ry={190} fill="#0e2214" transform="rotate(-18 680 2240)" />
                <ellipse cx={1680} cy={1620} rx={420} ry={210} fill="#0e2214" transform="rotate(14 1680 1620)" />
                <ellipse cx={740} cy={960} rx={390} ry={195} fill="#0e2214" transform="rotate(-12 740 960)" />
              </g>
            </svg>
          </div>

          {/* Volumetric golden morning sunbeams, cloud wisps & soaring birds */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <defs>
              <linearGradient id="ujan-sunbeam-v2" x1="100%" y1="0%" x2="10%" y2="100%">
                <stop offset="0%" stopColor="#fff7d4" stopOpacity={0.28} />
                <stop offset="55%" stopColor="#ffe7a6" stopOpacity={0.09} />
                <stop offset="100%" stopColor="#ffe7a6" stopOpacity={0} />
              </linearGradient>
              <filter id="ujan-wisp-v2" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="28" />
              </filter>
            </defs>

            <g style={{ mixBlendMode: "screen" }}>
              <polygon points="1540,-40 1760,-40 1120,1120 760,1120" fill="url(#ujan-sunbeam-v2)" opacity={0.72} />
              <polygon points="1780,-40 1960,-40 1480,1120 1220,1120" fill="url(#ujan-sunbeam-v2)" opacity={0.55} />
            </g>

            <g filter="url(#ujan-wisp-v2)" opacity={0.26}>
              <ellipse cx={1980 - (f * 6.2) % 2400} cy={180} rx={280} ry={64} fill="#fffdf5" />
              <ellipse cx={2320 - (f * 5.0) % 2600} cy={870} rx={320} ry={70} fill="#fff9ea" />
            </g>

            <GhibliBirdFlock
              f={f}
              lifeF={f}
              start={0}
              dur={170}
              from={{ x: -160, y: 330 }}
              to={{ x: 2120, y: 175 }}
              count={6}
              formation="loose"
              loop
              s={1.12}
            />
          </svg>

          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(224, 240, 236, 0.7) 0%, rgba(242, 235, 212, 0.32) 18%, rgba(242, 235, 212, 0) 42%)",
              pointerEvents: "none",
            }}
          />

          <GhibliGrade warmth={0.3} vignette={0.32} bloomAt={[80, 15]} paperOpacity={0.22} />
        </AbsoluteFill>
      )}

      {/* Act 4: Seamless descent into untouched gold-standard Sample01_UjancharHouse (zero text overlay) */}
      {houseVisible && (
        <AbsoluteFill
          className="ujanchar-tour-hero-house"
          style={{
            opacity: houseOpacity,
            transform: `translateY(${houseOffsetY}px) scale(${houseScale})`,
            transformOrigin: "50% 48%",
            overflow: "hidden",
          }}
        >
          <style>{`.ujanchar-tour-hero-house div[style*="z-index: 40"][style*="top: 16px"] { display: none !important; }`}</style>
          <Sample01_UjancharHouse localF={houseLocalF} />
        </AbsoluteFill>
      )}

      {/* Warm golden morning mist veil masking the aerial -> ground camera handoff */}
      {handoffMist > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 68% 26%, rgba(255, 246, 214, 0.92) 0%, rgba(244, 232, 198, 0.72) 56%, rgba(218, 230, 202, 0.48) 100%)",
            opacity: handoffMist,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
