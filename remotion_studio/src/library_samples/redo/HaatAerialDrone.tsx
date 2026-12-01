/**
 * Gayali-haat (360 frames / 15.0s @ 24fps): 1-to-1 spatially consistent cinematic
 * aerial-to-ground view of Sample18_GayaliHaat (Ch. 16 — গয়ালী মান্দ্রার হাট).
 *
 * Exact continuity with Sample18_GayaliHaat:
 *   - Lush GREEN grassy riverbank meadow with separate worn-earth patches & winding footpaths
 *     (NEVER a giant beige rectangle — matches "earth worn only where people walk").
 *   - Exact hero landing zone (around x=1180, y=1540):
 *       * Big mango tree on the left
 *       * Large straw (khar) vegetable stall right beside it
 *       * Red-and-cream striped cloth stall behind-left
 *       * Cream-and-maroon striped cloth grain stall on the right near the river
 *       * Winding worn footpath -> wooden plank -> hero HaatNouka moored in the curving river
 *       * Directly across the narrow curving river: round thatched hut + haystack + leaning coconut palms
 *   - Wider haat context (Act 1 high drone): the bustling Tuesday haat spreads north/west across
 *     the green meadow with rainbow weaver yarn & pottery stalls, while 90+ wooden noukas line
 *     the upstream & downstream river bends and side canal ("সারা হাটখোলাকে ঘিরে রেখেছে অগণিত নৌকা").
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { GhibliBirdFlock } from "../../ghibli_pipeline/core/GhibliLifeKit";
import { GhibliGrade } from "../../ghibli_pipeline/GhibliStage";
import { Sample18_GayaliHaat } from "../Sample18_GayaliHaat";

export const GAYALI_HAAT_CINEMATIC_FRAMES = 360; // 15.0s @ 24fps

function prng(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Organic multi-lobe Ghibli tree canopy */
const HaatTree: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
  const sway = Math.sin(f * 0.045 + seed * 1.37) * 1.7;
  const v = prng(seed * 2.1);
  const deepCol = v > 0.55 ? "#214218" : "#2b4f1d";
  const midCol = v > 0.6 ? "#3f702b" : v > 0.3 ? "#4d7e33" : "#5a8c38";
  const hiCol = v > 0.5 ? "#86b44c" : "#97c156";

  const lobes = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 + prng(seed + i * 3.7) * 0.45;
    const dist = r * (0.4 + prng(seed + i * 7.1) * 0.24);
    const lr = r * (0.38 + prng(seed + i * 11.3) * 0.18);
    return { lx: Math.cos(a) * dist, ly: Math.sin(a) * dist, lr };
  });

  return (
    <g transform={`translate(${x + sway * 0.35}, ${y})`}>
      <ellipse cx={-r * 0.42} cy={r * 0.44} rx={r * 1.12} ry={r * 0.88} fill="#14240b" opacity={0.3} />
      <g transform={`translate(${-r * 0.15}, ${r * 0.15})`}>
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
          r={l.lr * 0.64}
          fill={hiCol}
          opacity={0.92}
        />
      ))}
      <circle cx={r * 0.26} cy={-r * 0.26} r={r * 0.23} fill="#d2e278" opacity={0.62} />
    </g>
  );
};

/** Natural asymmetrical curved Bengal coconut palm (zero starburst pinwheel!) */
const HaatPalm: React.FC<{ x: number; y: number; r: number; seed: number; f: number }> = ({
  x,
  y,
  r,
  seed,
  f,
}) => {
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

/** Authentic 1920s Bengal wooden country boat (নৌকা): curved hull, bamboo ছই,
 *  visible মাঝি + animated wooden বৈঠা oar & soft curved oar-dip ripples (zero speedboat V-wakes!) */
const AerialNouka: React.FC<{
  x: number;
  y: number;
  rot: number;
  s?: number;
  seed: number;
  f: number;
  chhoi?: boolean;
  wake?: boolean;
}> = ({ x, y, rot, s = 1, seed, f, chhoi = true, wake = false }) => {
  const bob = Math.sin(f * 0.065 + seed * 1.7) * 1.1;
  const oarSwing = wake ? Math.sin(f * 0.14 + seed * 2) * 18 : 0;
  const rippleT = (f * 0.045 + seed * 0.37) % 1;
  const hullCol = prng(seed) > 0.5 ? "#5a391c" : "#4a2e16";
  const chhoiCol = prng(seed + 2) > 0.5 ? "#c29854" : "#b08646";
  return (
    <g transform={`translate(${x}, ${y + bob}) rotate(${rot}) scale(${s})`}>
      {wake && (
        <g fill="none" stroke="#d8f0ee" strokeLinecap="round">
          <ellipse cx={-20 - rippleT * 12} cy={0} rx={11 + rippleT * 12} ry={5 + rippleT * 5} strokeWidth={1.1} opacity={(1 - rippleT) * 0.26} />
          <circle cx={-18} cy={12} r={2.5 + rippleT * 7} strokeWidth={1} opacity={(1 - rippleT) * 0.28} />
        </g>
      )}
      <ellipse cx={-3} cy={5} rx={30} ry={6.5} fill="#102830" opacity={0.34} />
      <path d="M -34 0 C -24 -8, -8 -10, 4 -9.5 C 18 -9, 28 -5, 36 0 C 28 5, 18 9, 4 9.5 C -8 10, -24 8, -34 0 Z" fill={hullCol} stroke="#281608" strokeWidth={1.3} />
      {chhoi ? (
        <>
          <path d="M -12 -5 Q 0 -6.6 14 -5 L 14 5 Q 0 6.6 -12 5 Z" fill={chhoiCol} stroke="#62441c" strokeWidth={1} />
          <line x1={-11} y1={0} x2={13} y2={0} stroke="#e2c488" strokeWidth={1.1} />
        </>
      ) : (
        <>
          <circle cx={-8} cy={0} r={3.5} fill="#d67840" />
          <circle cx={0} cy={1} r={3.8} fill="#e8b850" />
          <circle cx={8} cy={-1} r={3.2} fill="#709e48" />
        </>
      )}
      {wake && (
        <g transform="translate(-19, 0)">
          <g transform={`rotate(${oarSwing})`}>
            <line x1={0} y1={0} x2={-4} y2={16} stroke="#8c6838" strokeWidth={1.5} strokeLinecap="round" />
            <ellipse cx={-4.5} cy={17} rx={2} ry={3.8} fill="#6b4b22" />
          </g>
          <circle cx={0} cy={0} r={3.2} fill="#f4efe0" />
          <circle cx={0.6} cy={-0.4} r={1.5} fill="#261a10" />
        </g>
      )}
    </g>
  );
};

/** 3D-extruded oblique market stall matching Sample18's exact bamboo/khar/mat/striped-cloth aesthetic */
const AerialHaatStall: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  roof: "khar" | "mat" | "cloth";
  clothCol?: [string, string];
  seed: number;
}> = ({ x, y, w, h, rot = 0, roof, clothCol = ["#c05a44", "#f0dcb0"], seed }) => {
  const wallH = 14;
  const darkFill = roof === "khar" ? "#9c7238" : roof === "mat" ? "#a68a58" : clothCol[0];
  const litFill = roof === "khar" ? "#d4ac64" : roof === "mat" ? "#cfb480" : clothCol[1];
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      <polygon
        points={`${-w / 2},${-h / 2} ${-w / 2 - 16},${-h / 2 + 16} ${-w / 2 - 16},${h / 2 + wallH + 12} ${w / 2 - 12},${h / 2 + wallH + 12} ${w / 2},${h / 2 + wallH}`}
        fill="#1a260c"
        opacity={0.34}
      />
      <rect x={-w / 2 + 3} y={h / 2 - 2} width={w - 6} height={wallH} fill="#46301a" opacity={0.82} />
      <line x1={-w / 2 + 4} y1={h / 2} x2={-w / 2 + 4} y2={h / 2 + wallH} stroke="#c8a05c" strokeWidth={2} />
      <line x1={w / 2 - 4} y1={h / 2} x2={w / 2 - 4} y2={h / 2 + wallH} stroke="#c8a05c" strokeWidth={2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={darkFill} stroke="#543818" strokeWidth={1.4} />
      <polygon points={`${-w / 2},${-h / 2} ${w / 2},${-h / 2} ${w / 2 - 2},0 ${-w / 2 + 2},0`} fill={litFill} opacity={0.94} />
      {/* Striped cloth pattern for cloth stalls (matches Sample18 CLOTH & GRAIN roofs!) */}
      {roof === "cloth" && (
        <g stroke={clothCol[0]} strokeWidth={4} opacity={0.55}>
          {Array.from({ length: Math.max(3, Math.floor(w / 18)) }, (_, i) => {
            const sx = -w / 2 + 10 + i * 18;
            return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx} y2={0} />;
          })}
        </g>
      )}
      {roof === "khar" && (
        <g stroke="#6c4b1e" strokeWidth={0.9} opacity={0.42}>
          <line x1={-w / 2 + 3} y1={-h * 0.24} x2={w / 2 - 3} y2={-h * 0.24} />
          <line x1={-w / 2 + 3} y1={h * 0.24} x2={w / 2 - 3} y2={h * 0.24} />
          {Array.from({ length: Math.max(4, Math.floor(w / 9)) }, (_, i) => {
            const sx = -w / 2 + 5 + i * 9 + (prng(seed + i) - 0.5) * 2.5;
            return <line key={i} x1={sx} y1={-h / 2 + 2} x2={sx + 1} y2={h / 2 - 2} />;
          })}
        </g>
      )}
      <line x1={-w / 2 + 2} y1={0} x2={w / 2 - 2} y2={0} stroke="#f4ddb0" strokeWidth={2.1} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};

/** Round thatched hut + haystack matching Sample18's FarShore across the river */
const FarShoreRoundHut: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={-12} cy={14} rx={36} ry={30} fill="#18260c" opacity={0.32} />
    <circle cx={0} cy={0} r={30} fill="#b88e48" stroke="#68481c" strokeWidth={1.6} />
    <path d="M -26 -14 A 30 30 0 0 1 26 -14 L 0 0 Z" fill="#dcba74" opacity={0.85} />
    <circle cx={0} cy={0} r={5} fill="#f2dca0" />
    {/* Haystack right next to the hut */}
    <ellipse cx={46} cy={22} rx={18} ry={16} fill="#18260c" opacity={0.28} />
    <circle cx={52} cy={16} r={17} fill="#cfa858" stroke="#7d5c24" strokeWidth={1.3} />
    <circle cx={55} cy={13} r={7} fill="#ecd088" opacity={0.8} />
  </g>
);

/** Curve of the west waterline of the curving river (matches Sample18's intimate curved river!) */
function riverWestX(y: number): number {
  // Gently curves from x~1500 at top (y=500) inward to x~1460 at hero landing (y=1540) then widens slightly south
  return 1490 - Math.sin(((y - 500) / 1800) * Math.PI) * 45 + (y > 1750 ? (y - 1750) * 0.08 : 0);
}

/** 130+ moored boats encircling the north, northwest, upstream & downstream reaches of the haat,
 *  leaving the exact Sample18 hero landing clearing clean for the single hero HaatNouka + upstream boat! */
const MOORED_BOATS = (() => {
  const list: { x: number; y: number; rot: number; s: number; seed: number; chhoi: boolean }[] = [];
  let idx = 1;

  // 1. Upstream east riverfront triple-pack (y = 660..1360 — 42 boats)
  for (let i = 0; i < 20; i++) {
    const y = 660 + i * 35;
    const wx = riverWestX(y);
    list.push({
      x: wx + 28 + (prng(idx * 3.1) - 0.5) * 10,
      y,
      rot: 158 + (prng(idx * 5.7) - 0.5) * 28,
      s: 0.76 + prng(idx * 7.3) * 0.26,
      seed: idx++,
      chhoi: prng(idx * 2.3) > 0.24,
    });
    list.push({
      x: wx + 78 + (prng(idx * 4.3) - 0.5) * 18,
      y: y + 14,
      rot: 152 + (prng(idx * 6.1) - 0.5) * 32,
      s: 0.74 + prng(idx * 8.9) * 0.26,
      seed: idx++,
      chhoi: prng(idx * 3.7) > 0.25,
    });
    if (i % 3 === 0) {
      list.push({
        x: wx + 132 + (prng(idx * 2.9) - 0.5) * 20,
        y: y + 20,
        rot: 148 + (prng(idx * 5.1) - 0.5) * 28,
        s: 0.72 + prng(idx * 6.5) * 0.24,
        seed: idx++,
        chhoi: true,
      });
    }
  }

  // 2. Downstream east riverfront double-pack (y = 1750..2480 — 34 boats)
  for (let i = 0; i < 18; i++) {
    const y = 1750 + i * 40;
    const wx = riverWestX(y);
    list.push({
      x: wx + 32 + (prng(idx * 3.5) - 0.5) * 12,
      y,
      rot: 164 + (prng(idx * 5.3) - 0.5) * 28,
      s: 0.78 + prng(idx * 7.1) * 0.28,
      seed: idx++,
      chhoi: prng(idx * 2.7) > 0.25,
    });
    list.push({
      x: wx + 86 + (prng(idx * 4.7) - 0.5) * 18,
      y: y + 16,
      rot: 156 + (prng(idx * 6.3) - 0.5) * 32,
      s: 0.75 + prng(idx * 8.3) * 0.26,
      seed: idx++,
      chhoi: prng(idx * 3.1) > 0.25,
    });
  }

  // 3. Northern canal dense double-row encircling the top of the haat (clearly visible in Act 1! x = 620..1460, y ~ 695)
  for (let i = 0; i < 28; i++) {
    const t = i / 27;
    const x = 1445 - t * 820;
    const canalY = 705 - Math.sin(t * Math.PI) * 38;
    list.push({
      x,
      y: canalY + (i % 2 === 0 ? 12 : -18) + (prng(idx * 3.3) - 0.5) * 8,
      rot: 86 + (prng(idx * 4.9) - 0.5) * 28,
      s: 0.74 + prng(idx * 6.7) * 0.26,
      seed: idx++,
      chhoi: prng(idx * 2.9) > 0.24,
    });
    if (i % 2 === 0) {
      list.push({
        x: x + 12,
        y: canalY - 42 + (prng(idx * 5.5) - 0.5) * 10,
        rot: 82 + (prng(idx * 4.1) - 0.5) * 32,
        s: 0.72 + prng(idx * 7.5) * 0.24,
        seed: idx++,
        chhoi: true,
      });
    }
  }

  // 4. North-West corner canal bend wrapping down the left-top edge (x ~ 580..650, y = 700..1180 — 18 boats)
  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    const y = 710 + t * 470;
    const x = 615 - Math.sin(t * Math.PI * 0.8) * 35 + (i % 2 === 0 ? -18 : 16);
    list.push({
      x,
      y,
      rot: 18 + (prng(idx * 5.9) - 0.5) * 32,
      s: 0.74 + prng(idx * 6.3) * 0.26,
      seed: idx++,
      chhoi: prng(idx * 3.3) > 0.28,
    });
  }

  return list;
})();

/** Arriving/departing boats moving gently along the river channel */
const MOVING_BOATS = [
  { x0: 1620, y0: 2360, dx: -30, dy: -280, rot: -96, s: 0.94, seed: 301 },
  { x0: 1660, y0: 1120, dx: -25, dy: 240, rot: 96, s: 0.92, seed: 302 },
  { x0: 1630, y0: 760, dx: -35, dy: 210, rot: 100, s: 0.88, seed: 303 },
  { x0: 1180, y0: 475, dx: 220, dy: 28, rot: 8, s: 0.86, seed: 304 },
  { x0: 740, y0: 485, dx: 240, dy: -12, rot: -4, s: 0.88, seed: 305 },
];

const YARN_COLORS = ["#f6f2e8", "#c83c32", "#3a6694", "#764488", "#e4b838", "#488a42", "#d86c28", "#e08434"];

/** Outer village & far-shore trees (leaving the hero Sample18 clearing & river clean) */
const HAAT_TREES = Array.from({ length: 116 }, (_, i) => {
  const zone = i % 3;
  let x = 0;
  let y = 0;
  if (zone === 0) {
    // Western village groves behind the green haat meadow
    x = 120 + prng(i * 4.3) * 560;
    y = 660 + prng(i * 7.1) * 1680;
  } else if (zone === 1) {
    // Far eastern riverbank across the curving river (matches Sample18 FarShore!)
    y = 480 + prng(i * 8.3) * 2040;
    x = riverWestX(y) + 320 + prng(i * 5.7) * 420;
    // Keep FarShoreRoundHut clearing open at (1860, 1460)
    if (y > 1360 && y < 1560 && x < 1940) x = 1970 + prng(i * 2.1) * 240;
  } else {
    // Northern & southern outer groves
    x = 240 + prng(i * 6.1) * 1680;
    y = i % 2 === 0 ? 180 + prng(i * 3.7) * 220 : 2460 + prng(i * 3.7) * 320;
  }
  return {
    x,
    y,
    r: 28 + prng(i * 9.1) * 36,
    seed: i + 41,
    palm: prng(i * 11.7) > 0.7,
  };
});

/** Extended Tuesday Haat stalls north & south of the hero Sample18 clearing */
const EXTENDED_STALLS: {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  roof: "khar" | "mat" | "cloth";
  clothCol?: [string, string];
}[] = [
  // Far stalls directly behind the hero clearing (matches FAR_MAT, FAR_KHAR, FAR_BLUE in Sample18!)
  { x: 1090, y: 1295, w: 86, h: 38, rot: 4, roof: "mat" },
  { x: 1225, y: 1280, w: 80, h: 36, rot: -5, roof: "khar" },
  { x: 1355, y: 1300, w: 74, h: 34, rot: 3, roof: "cloth", clothCol: ["#54708c", "#e8d8b0"] },
  // Upstream haat stalls along the green meadow (rainbow weaver & pottery section)
  { x: 960, y: 1120, w: 96, h: 42, rot: -3, roof: "khar" },
  { x: 1150, y: 1095, w: 104, h: 44, rot: 4, roof: "cloth", clothCol: ["#b84838", "#f4d898"] },
  { x: 1330, y: 1125, w: 92, h: 40, rot: -4, roof: "mat" },
  { x: 920, y: 920, w: 94, h: 42, rot: 5, roof: "cloth", clothCol: ["#52748e", "#ece0c0"] },
  { x: 1120, y: 895, w: 102, h: 44, rot: -2, roof: "khar" },
  { x: 1310, y: 930, w: 90, h: 40, rot: 3, roof: "cloth", clothCol: ["#c05a44", "#f0dcb0"] },
  { x: 1020, y: 740, w: 96, h: 42, rot: -4, roof: "mat" },
  { x: 1230, y: 745, w: 92, h: 40, rot: 2, roof: "khar" },
  // Downstream haat stalls south of the hero clearing
  { x: 1020, y: 1850, w: 98, h: 44, rot: -5, roof: "khar" },
  { x: 1245, y: 1875, w: 92, h: 42, rot: 4, roof: "mat" },
  { x: 960, y: 2040, w: 96, h: 42, rot: 3, roof: "cloth", clothCol: ["#b86438", "#f0d8a4"] },
  { x: 1190, y: 2065, w: 100, h: 44, rot: -3, roof: "khar" },
];

export const HaatAerialDroneComp: React.FC = () => {
  const f = useCurrentFrame();

  const droneT = interpolate(f, [0, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Starts wide over the green haat meadow + curving boat-lined river (x=1220, y=1320),
  // glides south over the rainbow yarn stalls & lands directly onto the exact Sample18 hero clearing (x=1240, y=1545)!
  const focusX = interpolate(droneT, [0, 0.48, 1], [1220, 1210, 1260]);
  const focusY = interpolate(droneT, [0, 0.48, 1], [1260, 1410, 1545]);
  const tiltDeg = interpolate(droneT, [0, 0.55, 1], [23, 38, 50]);
  const bankRoll = Math.sin(droneT * Math.PI * 1.2) * 1.6;
  const zoom = interpolate(droneT, [0, 0.5, 1], [1.04, 1.38, 2.25], {
    easing: Easing.inOut(Easing.quad),
  });

  const aerialVisible = f <= 262;
  const aerialOpacity = interpolate(f, [224, 256], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Act 3: Seamless descent into untouched canonical Sample18_GayaliHaat (f 218..360)
  const groundVisible = f >= 218;
  const groundOpacity = interpolate(f, [222, 256], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const groundSettle = interpolate(f, [222, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const groundScale = interpolate(groundSettle, [0, 1], [1.08, 1]);
  const groundOffsetY = interpolate(groundSettle, [0, 1], [-24, 0]);
  const groundLocalF = Math.max(0, Math.min(95, (f - 222) * 0.72));

  const handoffMist = interpolate(f, [216, 240, 268], [0, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introFade = interpolate(f, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shadowShiftX = f * 1.25;
  const shadowShiftY = f * 0.52;

  return (
    <AbsoluteFill style={{ background: "#c8dfb8", opacity: introFade }}>
      {/* Acts 1 & 2: 1-to-1 Consistent Aerial Drone over Sample18's Green Meadow & Curving River */}
      {aerialVisible && (
        <AbsoluteFill
          style={{
            opacity: aerialOpacity,
            background: "linear-gradient(180deg, #98c6e4 0%, #e6dfbe 36%, #6a9240 100%)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, #88bcdf 0%, #d4e0d2 22%, #f6e4bc 42%, rgba(246,228,188,0) 64%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 2400,
              height: 3000,
              marginLeft: -1200,
              marginTop: -1500,
              transform: `perspective(1250px) rotateX(${tiltDeg}deg) rotateZ(${bankRoll}deg) scale(${zoom}) translate(${1200 - focusX}px, ${1500 - focusY}px)`,
              transformOrigin: "50% 50%",
              willChange: "transform",
            }}
          >
            <svg width={2400} height={3000} viewBox="0 0 2400 3000">
              <defs>
                {/* Lush green meadow palette matching Sample18_GayaliHaat's HaatMeadow */}
                <linearGradient id="haat-meadow-v3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#65943c" />
                  <stop offset="48%" stopColor="#7aa64a" />
                  <stop offset="100%" stopColor="#588434" />
                </linearGradient>

                <linearGradient id="haat-river-v3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#357688" />
                  <stop offset="48%" stopColor="#4c94a0" />
                  <stop offset="82%" stopColor="#66aab0" />
                  <stop offset="100%" stopColor="#306b7c" />
                </linearGradient>

                <radialGradient id="haat-sun-v3" cx="68%" cy="42%" r="48%">
                  <stop offset="0%" stopColor="#fff4c4" stopOpacity={0.56} />
                  <stop offset="45%" stopColor="#ffd98a" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                </radialGradient>

                <filter id="haat-mottle-v3" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="4" seed="63" result="m" />
                  <feColorMatrix
                    in="m"
                    type="matrix"
                    values="0 0 0 0 0.14  0 0 0 0 0.24  0 0 0 0 0.08  0 0 0 0.28 0"
                  />
                </filter>

                <filter id="haat-shadow-v3" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="42" />
                </filter>

                {/* Natural organic fractal edge displacement for river/canal banks & worn-earth paths */}
                <filter id="haat-river-natural" x="-8%" y="-6%" width="116%" height="112%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="4" seed="37" result="rn" />
                  <feDisplacementMap in="SourceGraphic" in2="rn" scale="26" xChannelSelector="R" yChannelSelector="G" />
                </filter>

                <filter id="haat-earth-natural" x="-12%" y="-6%" width="124%" height="112%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="49" result="en" />
                  <feDisplacementMap in="SourceGraphic" in2="en" scale="22" xChannelSelector="R" yChannelSelector="G" />
                </filter>

                <filter id="haat-soft-blur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="34" />
                </filter>

                <pattern id="haat-furrows-v3" width="22" height="22" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="6" x2="22" y2="6" stroke="#476a26" strokeWidth="1" opacity="0.22" />
                  <line x1="0" y1="16" x2="22" y2="16" stroke="#b4d26e" strokeWidth="0.85" opacity="0.22" />
                </pattern>
              </defs>

              {/* Lush GREEN riverside meadow across the entire haat (matches Sample18!) */}
              <rect x={0} y={0} width={2400} height={3000} fill="url(#haat-meadow-v3)" />

              {/* Soft feathered rural Bengal meadow & distant paddy tone variations (zero sharp rectangles!) */}
              <g filter="url(#haat-soft-blur)" opacity={0.54}>
                <ellipse cx={280} cy={1120} rx={320} ry={240} fill="#8db44e" />
                <ellipse cx={260} cy={1760} rx={340} ry={260} fill="#96bc54" />
                <ellipse cx={2140} cy={960} rx={320} ry={240} fill="#88af4a" />
                <ellipse cx={2120} cy={1680} rx={340} ry={260} fill="#92b852" />
              </g>

              {/* Procedural organic watercolor grass mottling */}
              <rect x={0} y={0} width={2400} height={3000} filter="url(#haat-mottle-v3)" opacity={0.76} />

              {/* Rural ponds (পুকুর) & neighbor huts on the outer village banks for natural variety */}
              {[
                { x: 410, y: 1580, rx: 74, ry: 48 },
                { x: 2040, y: 1120, rx: 78, ry: 50 },
                { x: 2060, y: 1840, rx: 72, ry: 46 },
              ].map((p, i) => (
                <g key={i} transform={`translate(${p.x}, ${p.y})`}>
                  <g filter="url(#haat-earth-natural)">
                    <ellipse cx={0} cy={0} rx={p.rx + 12} ry={p.ry + 9} fill="#3c6b32" opacity={0.6} />
                    <ellipse cx={0} cy={0} rx={p.rx} ry={p.ry} fill="#3e7c72" />
                    <ellipse cx={12} cy={-7} rx={p.rx * 0.42} ry={p.ry * 0.24} fill="#dff2d8" opacity={0.28} />
                  </g>
                  <circle cx={-p.rx * 0.34} cy={p.ry * 0.22} r={5.5} fill="#5c9640" opacity={0.85} />
                  <circle cx={-p.rx * 0.32} cy={p.ry * 0.2} r={2} fill="#f9d2dc" />
                </g>
              ))}
              {[
                { x: 380, y: 1320, rot: -5, seed: 821 },
                { x: 430, y: 1890, rot: 6, seed: 822 },
                { x: 1990, y: 900, rot: -4, seed: 823 },
                { x: 2010, y: 2060, rot: 5, seed: 824 },
              ].map((nh) => (
                <g key={nh.seed} transform={`translate(${nh.x}, ${nh.y})`}>
                  <ellipse cx={0} cy={12} rx={76} ry={52} fill="#c4aa7c" opacity={0.76} filter="url(#haat-earth-natural)" />
                  <AerialHaatStall x={-6} y={-4} w={76} h={34} rot={nh.rot} roof="khar" seed={nh.seed} />
                  <circle cx={42} cy={22} r={11} fill="#cfa858" stroke="#7d5c24" strokeWidth={1} />
                </g>
              ))}

              {/* =================================================================
                  NATURAL ORGANIC RIVER (RIGHT) + NORTH-WEST CANAL (FRACTAL BANKS!)
                 ================================================================= */}
              <g filter="url(#haat-river-natural)">
                {/* Sloping muddy riverbanks */}
                <path
                  d="M 1455 -40 C 1495 420, 1425 980, 1418 1520 C 1412 1980, 1515 2480, 1595 3040 L 1855 3040 C 1785 2480, 1720 1980, 1735 1520 C 1748 980, 1780 420, 1745 -40 Z"
                  fill="#bfa26e"
                />
                {/* North + North-West canal wrapping around the upper haat */}
                <path
                  d="M 520 1240 C 510 960, 520 710, 620 620 C 860 580, 1180 590, 1560 635 L 1560 775 C 1180 730, 880 720, 710 750 C 660 810, 650 1010, 650 1240 Z"
                  fill="#bfa26e"
                />
                {/* River water */}
                <path
                  d="M 1485 -40 C 1525 420, 1455 980, 1448 1520 C 1442 1980, 1545 2480, 1625 3040 L 1818 3040 C 1752 2480, 1688 1980, 1702 1520 C 1715 980, 1748 420, 1712 -40 Z"
                  fill="url(#haat-river-v3)"
                />
                {/* North + North-West canal water */}
                <path
                  d="M 548 1240 C 538 960, 548 730, 638 645 C 865 606, 1180 616, 1560 660 L 1560 750 C 1180 706, 875 696, 688 732 C 638 795, 626 1005, 626 1240 Z"
                  fill="url(#haat-river-v3)"
                />
              </g>
              {/* Golden afternoon sun reflection on river */}
              <ellipse cx={1610} cy={1540} rx={220} ry={660} fill="url(#haat-sun-v3)" />

              {/* Animated gentle river ripples */}
              <g fill="none" strokeLinecap="round">
                {Array.from({ length: 28 }, (_, i) => {
                  const wy = 460 + i * 82;
                  const wx = riverWestX(wy) + 45 + ((i * 53 + f * 1.2) % 150);
                  return (
                    <path
                      key={i}
                      d={`M ${wx} ${wy} Q ${wx + 32} ${wy - 4} ${wx + 64} ${wy}`}
                      stroke="#fff4cc"
                      strokeWidth={1.9}
                      opacity={0.34}
                    />
                  );
                })}
              </g>

              {/* =================================================================
                  ORGANIC GRASS-NIBBLED WORN-EARTH FOOTPATHS & TRADING PATCHES
                  (fractal-displaced edges — zero smooth geometric ellipses or ribbons!)
                 ================================================================= */}
              <g filter="url(#haat-earth-natural)">
                {/* Main winding village footpath running north-south through the green meadow */}
                <path
                  d="M 1185 2180 C 1170 1940, 1215 1740, 1185 1545 C 1160 1380, 1125 1200, 1140 980 C 1152 840, 1125 720, 1135 675"
                  fill="none"
                  stroke="#c5aa7a"
                  strokeWidth={50}
                  strokeLinecap="round"
                  opacity={0.92}
                />
                <path
                  d="M 1185 2180 C 1170 1940, 1215 1740, 1185 1545 C 1160 1380, 1125 1200, 1140 980 C 1152 840, 1125 720, 1135 675"
                  fill="none"
                  stroke="#d9c090"
                  strokeWidth={18}
                  strokeLinecap="round"
                  opacity={0.72}
                />
                {/* Branch path from hero clearing east to the wooden plank & boat */}
                <path
                  d="M 1190 1555 C 1280 1560, 1365 1545, 1455 1545"
                  fill="none"
                  stroke="#c5aa7a"
                  strokeWidth={36}
                  strokeLinecap="round"
                  opacity={0.92}
                />
                {/* Separate worn trading earth patches under stall clusters (GREEN grass stays visible between!) */}
                {[
                  { cx: 1185, cy: 1555, rx: 145, ry: 68 },
                  { cx: 1030, cy: 1595, rx: 105, ry: 48 },
                  { cx: 1320, cy: 1495, rx: 95, ry: 44 },
                  { cx: 1135, cy: 1300, rx: 155, ry: 52 },
                  { cx: 1130, cy: 1105, rx: 195, ry: 64 },
                  { cx: 1120, cy: 910, rx: 185, ry: 58 },
                  { cx: 1120, cy: 1940, rx: 165, ry: 62 },
                ].map((w, i) => (
                  <ellipse key={i} cx={w.cx} cy={w.cy} rx={w.rx} ry={w.ry} fill="#c7ac7c" opacity={0.88} />
                ))}
              </g>

              {/* =================================================================
                  ABUNDANT 8-COLOR WEAVER YARN RACKS (সবচেয়ে বেশী পাওয়া যায় সূতো)
                  + TERRACOTTA POTTERY ROWS + THOUSANDS OF COCONUTS & PUMPKINS
                 ================================================================= */}
              {/* Vibrant draped yarn racks & woven mats across the northern haat */}
              {Array.from({ length: 24 }, (_, i) => {
                const col = YARN_COLORS[i % YARN_COLORS.length];
                const col2 = YARN_COLORS[(i + 3) % YARN_COLORS.length];
                const rx = 865 + (i % 6) * 84 + (Math.floor(i / 6) % 2) * 18;
                const ry = 825 + Math.floor(i / 6) * 102;
                return (
                  <g key={i} transform={`translate(${rx}, ${ry})`}>
                    <ellipse cx={-3} cy={8} rx={24} ry={12} fill="#1b260c" opacity={0.25} />
                    {/* Bamboo yarn display rack with hanging skeins */}
                    <rect x={-22} y={-12} width={44} height={24} rx={3} fill="#b89862" stroke="#6c4f22" strokeWidth={1.1} />
                    <rect x={-19} y={-9} width={18} height={18} rx={2} fill={col} stroke="#3c2a14" strokeWidth={0.8} />
                    <rect x={2} y={-9} width={17} height={18} rx={2} fill={col2} stroke="#3c2a14" strokeWidth={0.8} />
                    {/* Skein strand lines */}
                    <line x1={-16} y1={-4} x2={-4} y2={-4} stroke="#ffffff" strokeWidth={1.2} opacity={0.45} />
                    <line x1={5} y1={2} x2={16} y2={2} stroke="#ffffff" strokeWidth={1.2} opacity={0.45} />
                  </g>
                );
              })}

              {/* Dense terracotta pottery (হাঁড়ি-কলসী-সরা) & huge coconut/pumpkin/radish heaps */}
              {[
                { x: 860, y: 1210, col: "#b85a38", count: 11 }, // pottery
                { x: 930, y: 1320, col: "#c4663e", count: 10 }, // pottery
                { x: 1340, y: 1220, col: "#5d923a", count: 12 }, // green coconuts
                { x: 1365, y: 1020, col: "#e09234", count: 11 }, // golden pumpkins
                { x: 850, y: 1010, col: "#f2efe6", count: 10 }, // white radishes
                { x: 960, y: 1760, col: "#5d923a", count: 10 }, // coconuts
                { x: 1290, y: 1780, col: "#e09234", count: 10 }, // pumpkins
              ].map((m, i) => (
                <g key={i} transform={`translate(${m.x}, ${m.y})`}>
                  {Array.from({ length: m.count }, (_, j) => {
                    const ang = (j / m.count) * Math.PI * 2;
                    const rad = j === 0 ? 0 : 8 + (j % 3) * 6;
                    return (
                      <circle
                        key={j}
                        cx={Math.cos(ang) * rad}
                        cy={Math.sin(ang) * rad * 0.72}
                        r={4.8}
                        fill={m.col}
                        stroke="#4c2c14"
                        strokeWidth={0.75}
                      />
                    );
                  })}
                </g>
              ))}

              {/* Extended stalls north & south of the hero clearing */}
              {EXTENDED_STALLS.map((st, idx) => (
                <AerialHaatStall key={idx} {...st} seed={idx + 21} />
              ))}

              {/* =================================================================
                  EXACT 1-TO-1 HERO SAMPLE18_GAYALIHAAT LANDING ZONE (x~1185, y~1545)
                  Every landmark matches f310.png in exact relative position & color!
                 ================================================================= */}
              {/* 1. Large straw (khar) vegetable stall — front-left */}
              <AerialHaatStall x={1025} y={1555} w={118} h={52} rot={-8} roof="khar" seed={1} />
              {/* 2. Red-and-cream striped cloth stall — mid-left behind VEG */}
              <AerialHaatStall x={1125} y={1455} w={86} h={40} rot={6} roof="cloth" clothCol={["#c05a44", "#f0dcb0"]} seed={2} />
              {/* 3. Cream-and-maroon striped cloth grain stall — mid-right beside river */}
              <AerialHaatStall x={1315} y={1470} w={104} h={46} rot={-3} roof="cloth" clothCol={["#9c4434", "#eadcb8"]} seed={3} />

              {/* Terracotta pots, fish baskets on woven mat & pumpkins in the hero clearing */}
              <g transform="translate(1095, 1605)">
                <circle cx={-8} cy={0} r={5} fill="#b85a38" />
                <circle cx={2} cy={4} r={5.5} fill="#c4663e" />
                <circle cx={10} cy={-2} r={4.5} fill="#b85a38" />
              </g>
              {/* Fish baskets on woven mat by the water's edge (exact Sample18 foreground-right!) */}
              <g transform="translate(1345, 1600)">
                <rect x={-28} y={-14} width={56} height={28} rx={2} fill="#c8a868" stroke="#7c5c28" strokeWidth={1} />
                <circle cx={-12} cy={0} r={9} fill="#d6e2e4" stroke="#8a6838" strokeWidth={1.4} />
                <circle cx={10} cy={-2} r={9} fill="#d6e2e4" stroke="#8a6838" strokeWidth={1.4} />
                <circle cx={0} cy={8} r={7} fill="#d6e2e4" stroke="#8a6838" strokeWidth={1.4} />
              </g>

              {/* Hero wooden plank (HaatPlank) reaching from bank to the exact hero HaatNouka! */}
              <g transform="translate(1445, 1555)">
                <rect x={-10} y={-5} width={54} height={10} fill="#9c7442" stroke="#4c3214" strokeWidth={1.2} />
                <line x1={-8} y1={0} x2={42} y2={0} stroke="#d4b078" strokeWidth={1.2} />
              </g>
              {/* Hero HaatNouka right at the plank + smaller boat just upstream (exact match to f310.png!) */}
              <AerialNouka x={1525} y={1565} rot={168} s={1.25} seed={999} f={f} chhoi />
              <AerialNouka x={1515} y={1455} rot={174} s={0.78} seed={998} f={f} chhoi />

              {/* Big lush mango tree directly to the left of the VEG stall (exact match to f310.png!) */}
              <HaatTree x={885} y={1535} r={76} seed={501} f={f} />

              {/* Directly across the narrow curving river: Sample18's exact FarShore round hut + haystack + leaning palms! */}
              <FarShoreRoundHut x={1825} y={1455} />
              <HaatPalm x={1765} y={1510} r={54} seed={502} f={f} />
              <HaatPalm x={1795} y={1380} r={48} seed={503} f={f} />
              <HaatTree x={1875} y={1555} r={56} seed={504} f={f} />

              {/* Bustling Tuesday crowd (155 villagers clustered around yarn, pottery, veg stalls & ghat!) */}
              {Array.from({ length: 155 }, (_, i) => {
                const vx = 835 + prng(i * 5.3) * 575;
                const vy = 775 + prng(i * 8.9) * 1245;
                const step = Math.sin(f * 0.08 + i) * 1.4;
                const dress =
                  i % 6 === 0 ? "#c8563c" : i % 8 === 0 ? "#e6be58" : i % 11 === 0 ? "#4e7696" : "#f8f4e8";
                return (
                  <g key={i} transform={`translate(${vx + step}, ${vy})`}>
                    <circle cx={-2} cy={3} r={3.8} fill="#261c10" opacity={0.26} />
                    <circle cx={0} cy={0} r={3.5} fill={dress} />
                    <circle cx={0} cy={-0.6} r={1.6} fill="#261a12" />
                  </g>
                );
              })}

              {/* =================================================================
                  RING OF 76+ MOORED BOATS & ARRIVING BOATS ALONG THE RIVER & CANAL
                 ================================================================= */}
              {MOORED_BOATS.map((b) => (
                <AerialNouka key={b.seed} {...b} f={f} />
              ))}
              {MOVING_BOATS.map((mb) => {
                const prog = (f / 260) % 1;
                return (
                  <AerialNouka
                    key={mb.seed}
                    x={mb.x0 + mb.dx * prog}
                    y={mb.y0 + mb.dy * prog}
                    rot={mb.rot}
                    s={mb.s}
                    seed={mb.seed}
                    f={f}
                    chhoi
                    wake
                  />
                );
              })}

              {/* Surrounding lush village & far-shore trees */}
              {HAAT_TREES.map((t, idx) =>
                t.palm ? (
                  <HaatPalm key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
                ) : (
                  <HaatTree key={idx} x={t.x} y={t.y} r={t.r} seed={t.seed} f={f} />
                ),
              )}

              {/* Drifting cloud shadows */}
              <g
                transform={`translate(${shadowShiftX - 180}, ${shadowShiftY - 80})`}
                filter="url(#haat-shadow-v3)"
                opacity={0.16}
              >
                <ellipse cx={680} cy={1280} rx={360} ry={180} fill="#102214" transform="rotate(-16 680 1280)" />
                <ellipse cx={1660} cy={1840} rx={400} ry={190} fill="#102214" transform="rotate(14 1660 1840)" />
              </g>
            </svg>
          </div>

          {/* Volumetric golden afternoon sunbeams + soaring birds + foreground cloud wisps */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <defs>
              <linearGradient id="haat-sunbeam-v3" x1="100%" y1="0%" x2="10%" y2="100%">
                <stop offset="0%" stopColor="#fff4c8" stopOpacity={0.28} />
                <stop offset="55%" stopColor="#ffdf94" stopOpacity={0.09} />
                <stop offset="100%" stopColor="#ffdf94" stopOpacity={0} />
              </linearGradient>
              <filter id="haat-wisp-v3" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="26" />
              </filter>
            </defs>

            <g style={{ mixBlendMode: "screen" }}>
              <polygon points="1520,-40 1760,-40 1100,1120 740,1120" fill="url(#haat-sunbeam-v3)" opacity={0.7} />
              <polygon points="1780,-40 1960,-40 1460,1120 1200,1120" fill="url(#haat-sunbeam-v3)" opacity={0.54} />
            </g>

            <g filter="url(#haat-wisp-v3)" opacity={0.24}>
              <ellipse cx={1960 - (f * 6.2) % 2400} cy={180} rx={270} ry={62} fill="#fffdf4" />
              <ellipse cx={2280 - (f * 4.8) % 2600} cy={870} rx={310} ry={68} fill="#fff7e4" />
            </g>

            <GhibliBirdFlock
              f={f}
              lifeF={f}
              start={0}
              dur={150}
              from={{ x: -160, y: 310 }}
              to={{ x: 2120, y: 170 }}
              count={7}
              formation="loose"
              loop
              s={1.1}
            />
          </svg>

          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(236, 240, 224, 0.65) 0%, rgba(246, 232, 198, 0.28) 18%, rgba(246, 232, 198, 0) 42%)",
              pointerEvents: "none",
            }}
          />

          <GhibliGrade warmth={0.34} vignette={0.32} bloomAt={[80, 14]} paperOpacity={0.22} />
        </AbsoluteFill>
      )}

      {/* Act 3: Seamless descent into untouched canonical Sample18_GayaliHaat */}
      {groundVisible && (
        <AbsoluteFill
          className="gayali-haat-hero-ground"
          style={{
            opacity: groundOpacity,
            transform: `translateY(${groundOffsetY}px) scale(${groundScale})`,
            transformOrigin: "50% 48%",
            overflow: "hidden",
          }}
        >
          <style>{`.gayali-haat-hero-ground div[style*="z-index: 40"][style*="top: 16px"] { display: none !important; }`}</style>
          <Sample18_GayaliHaat localF={groundLocalF} />
        </AbsoluteFill>
      )}

      {/* Golden afternoon mist veil masking the aerial -> ground camera handoff */}
      {handoffMist > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 68% 24%, rgba(255, 244, 206, 0.92) 0%, rgba(245, 230, 192, 0.72) 56%, rgba(216, 228, 198, 0.48) 100%)",
            opacity: handoffMist,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
