import React, { useId } from "react";
import { staticFile } from "remotion";
import { clamp, hash, lerp, noise1 } from "../../cinematic/core/anim";
import { ContactShadow, GhibliCharFilterDefs, GhibliCutout, GhibliLayer } from "../GhibliStage";
import { GHIBLI_INK, GhibliBirdFlock, GhibliGroundCover } from "../core/GhibliLifeKit";
import {
  PondBankGroundCover,
  PondDragonflies,
  PondEdgePlants,
  PondFishRings,
  PondFloatingPetals,
  PondLilies,
  pondLilyCluster,
  PondReflection,
} from "../episode04/Ep04PondLife";

/**
 * Ep05RiverLife (`src/ghibli_pipeline/episode05_rewrite/Ep05RiverLife.tsx`): the LIVING Bengal river for the riverbank
 * stand-in of the Ghibli Episode 5 rewrite (Scene 03 shot 20c, Scene 05 AG14, the outro). Fine-tune pass 2026-11-28:
 * the director asked for "water visual, water reflection, flow, পানকৌড়ি, রাজহাঁস, butterflies around Balak Thakur".
 *
 * ---------------------------------------------------------------------------------------------------------------
 * USE (inside a <GhibliStage>; a drop-in replacement for RewriteKit's RiverbankStandIn)
 * ---------------------------------------------------------------------------------------------------------------
 *   <GhibliStage cam={cam}>
 *     <RiverbankLiving f={f} lifeF={lifeF} light="day" balak={{ x: 1400, y: 912, s: 0.6 }} tree={{ x: 1610, y: 912, h: 860 }}>
 *       <Ep05SeatedBalak x={1400} y={912} ... />      // SVG content, world px of the depth-1 plate (NOT a GhibliLayer)
 *     </RiverbankLiving>
 *     <GhibliGrade ... />
 *   </GhibliStage>
 *
 * - It draws: the Padma plate (`light="day"` re-grades it from sunset to afternoon gold exactly as Scene 03 did), the
 *   living water over the plate's water, the near bank (the grove floor WITHOUT its banana leaves, green and flowery:
 *   grass, wildflowers, kash), the jamun tree if `tree` is given, then `children`, then the foreground occluders
 *   (flowers at Balak's sides, butterflies, grass at the bottom corners).
 * - `children` are SVG elements in the plate's world px (the same numbers as RIVER_SEAT); they are drawn inside the
 *   component's own depth-1 layer, after GhibliCharFilterDefs. Pass figures, fallen jamun, dapple, etc.
 * - `balak` {x, y, s}: where Balak sits. Two small wildflower clumps are planted at his sides (nearer than him) and
 *   2-3 butterflies drift in, land on them, rest and drift away (never orbit him, never glow). Tall kash clumps
 *   keep clear of him. Omit it and the butterflies use a flower patch on the left bank.
 * - `tree` {x, y, h}: the jamun cut-out (tree_jamun_sketch, anchor at the trunk base) drawn on the bank at (x, y), h px
 *   tall, its base grassed, a soft rippling reflection of its crown in the water. Omit it if you draw your own tree.
 * - `light`: "day" (afternoon) or "sunset" (outro / AG14). `dusk` (0..1, optional) deepens the sunset bank and dims
 *   the glints (the outro's slow fade to night).
 * - `f` (story clock) is accepted for API symmetry; EVERYTHING alive runs on `lifeF` (keeps moving through pauses).
 *   Deterministic: seeded hashes only.
 *
 * ---------------------------------------------------------------------------------------------------------------
 * LIFE ON THE RIVER (world px of the plate; the river flows to screen RIGHT)
 * ---------------------------------------------------------------------------------------------------------------
 * - Flow: long light streaks and fine ripples drifting right (faster nearer), the far banks' painted reflections
 *   rippling, leaves and petals carried along, a little V of current behind the bamboo pole, lapping at the bank lip.
 * - Sun glints (a glitter path under the sunset sun at x ~1560; scattered sparkles in the day).
 * - শাপলা (white water lilies) and pink lotus clusters, reeds and water hyacinth along the near shore.
 * - পানকৌড়ি: one perched on a bamboo pole at x ~640 drying its spread wings (a quick flutter now and then), one
 *   swimming low mid-river (x 820..1180) that dives and resurfaces further downstream (see ep05RiverCormorantCues).
 * - রাজহাঁস: four white village geese paddling in a line round a long slow loop (x ~330..1070, y ~760..790), V wakes,
 *   turning one after another at the ends; the second goose rises and flaps its wings now and then (a honk).
 * - A far country boat with a patched square sail drifting along the far water; dragonflies over the shallows; fish
 *   rings; birds flying home across the sunset sky (sunset only).
 * - Balak's own reflection: he sits about 45 px in front of the lip on a raised bank, so a true mirror image would
 *   fall on the bank, not the water; none is drawn (see the report of 2026-11-28).
 *
 * Sound cues for the sound pass (all on the life clock): `ep05RiverCormorantCues(a, b)` lists the dive splashes and
 * resurfacings, `ep05RiverGooseFlaps(a, b)` the goose wing-flaps (honk); the water lapping is continuous.
 */

/* ================================================================================================================ */
/* Geometry                                                                                                          */
/* ================================================================================================================ */

const PLATE = "images/ghibli_ep05/card_outro_padma_sketch.png";
const FLOOR = "images/ghibli_ep05/grove_floor_sketch.png";
const JAMUN = "images/ghibli_ep05/tree_jamun_sketch.png";
const JAMUN_ANCHOR = { width: 934, height: 883, anchorX: 0.5, anchorY: 0.98 };
const PLATE_RECT = { x: -240, y: -135, w: 2400, h: 1350 };
const INK = GHIBLI_INK;

export const EP05_RIVER_FILES = [PLATE, FLOOR, JAMUN] as const;

/** The near bank's lip (the waterline in front of the figures), x -> y. The same line Scene 05's AG14 uses. */
export const EP05_RIVER_BANK_EDGE: ReadonlyArray<readonly [number, number]> = [
  [-340, 846],
  [120, 866],
  [520, 880],
  [900, 884],
  [1180, 872],
  [1480, 862],
  [1800, 876],
  [2280, 906],
];
export const ep05RiverBankEdgeY = (x: number): number => {
  const E = EP05_RIVER_BANK_EDGE;
  for (let i = 1; i < E.length; i++) {
    const [x0, y0] = E[i - 1];
    const [x1, y1] = E[i];
    if (x <= x1) return lerp(y0, y1, clamp((x - x0) / (x1 - x0)));
  }
  return E[E.length - 1][1];
};
const BANK_TOP_D = (() => {
  const E = EP05_RIVER_BANK_EDGE;
  let d = `M ${E[0][0]} ${E[0][1]}`;
  for (let i = 1; i < E.length; i++) {
    const [x0, y0] = E[i - 1];
    const [x1, y1] = E[i];
    d += ` Q ${x0 + (x1 - x0) * 0.5} ${(y0 + y1) / 2 + (i % 2 ? -7 : 6)} ${x1} ${y1}`;
  }
  return d;
})();
const BANK_PATH = `M -360 1340 L -360 846 L ${BANK_TOP_D.slice(2)} L 2360 906 L 2360 1340 Z`;

/** The far waterline of the plate (left bank, open far water, the right-hand spit), x -> y. */
const FAR_EDGE: Array<[number, number]> = [
  [-360, 664],
  [300, 662],
  [520, 656],
  [660, 644],
  [800, 628],
  [900, 614],
  [1240, 612],
  [1262, 668],
  [1500, 690],
  [1800, 700],
  [2360, 708],
];
const WATER_PATH = (() => {
  let d = `M ${FAR_EDGE[0][0]} ${FAR_EDGE[0][1]}`;
  for (let i = 1; i < FAR_EDGE.length; i++) d += ` L ${FAR_EDGE[i][0]} ${FAR_EDGE[i][1]}`;
  // down past the lip (the bank covers the rest)
  return `${d} L 2360 940 L -360 940 Z`;
})();

/** Perspective of things on the water: ~0.06 at the far waterline (y ~610), 1 at the near lip (y ~876). */
export const ep05RiverPersp = (y: number): number => clamp((y - 606) / 270, 0.06, 1.25);

const n1 = (v: number) => v.toFixed(1);
const n2 = (v: number) => v.toFixed(2);
const sid = (raw: string, p: string) => `${p}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
const sstep = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const env = (t: number, a: number, rise: number, hold: number, fall: number) => {
  if (t < a) return 0;
  if (t < a + rise) return sstep((t - a) / rise);
  if (t < a + rise + hold) return 1;
  return 1 - sstep((t - a - rise - hold) / Math.max(1, fall));
};
const wrap = (v: number, lo: number, hi: number) => {
  const w = hi - lo;
  return lo + ((((v - lo) % w) + w) % w);
};

/* ================================================================================================================ */
/* Palettes                                                                                                          */
/* ================================================================================================================ */

interface RiverPalette {
  light: string;
  dark: string;
  glint: string;
  tintTop: string;
  tintBottom: string;
  tintAmount: number;
  sky: string;
  reflTint: string;
  wake: string;
  silhouette: string;
  sail: string;
  sailShade: string;
  goose: { body: string; shade: string; wing: string; bill: string; knob: string; refl: string };
  corm: { body: string; sheen: string; chin: string };
  /** feColorMatrix for the bank dressing (grass, flowers, kash), 0 = identity */
  dressing: string;
  edgeLight: string;
}

const PAL_DAY: RiverPalette = {
  light: "#fffaf0",
  dark: "#5f6a5c",
  glint: "#fffbe6",
  tintTop: "#b9cfc4",
  tintBottom: "#6f9890",
  tintAmount: 0.3,
  sky: "#f8f6ea",
  reflTint: "#8aa49a",
  wake: "#f6faf2",
  silhouette: "#4a3a2c",
  sail: "#efe4c8",
  sailShade: "#cdbb94",
  goose: { body: "#fbf8ef", shade: "#d9d2c0", wing: "#ece6d6", bill: "#e8892c", knob: "#d06f26", refl: "#e2e6dc" },
  corm: { body: "#2a2623", sheen: "#7a806a", chin: "#d9d0bc" },
  dressing: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",
  edgeLight: "#f6efd6",
};

const PAL_SUNSET: RiverPalette = {
  light: "#ffe9c6",
  dark: "#6a3e58",
  glint: "#fff0c2",
  tintTop: "#e8b49c",
  tintBottom: "#7a4a66",
  tintAmount: 0.26,
  sky: "#ffe6c4",
  reflTint: "#7a4a66",
  wake: "#ffe6c8",
  silhouette: "#3a2232",
  sail: "#f4c48e",
  sailShade: "#b67a62",
  goose: { body: "#fbe9da", shade: "#cfa4a0", wing: "#ecd2c4", bill: "#ec8a3a", knob: "#c8642c", refl: "#d8b0a8" },
  corm: { body: "#2a1e22", sheen: "#8a6a6a", chin: "#d6b8a8" },
  // warm, a little darker and less saturated (late light on the grass)
  dressing: "0.78 0.1 0.04 0 0.02  0.06 0.66 0.04 0 0.02  0.04 0.06 0.52 0 0.02  0 0 0 1 0",
  edgeLight: "#ffd9a6",
};

/* ================================================================================================================ */
/* The water surface                                                                                                 */
/* ================================================================================================================ */

const RiverSurface: React.FC<{ lifeF: number; pal: RiverPalette; sunset: boolean; dusk: number; clipId: string }> = ({ lifeF, pal, sunset, dusk, clipId }) => {
  const id = sid(useId(), "rvs");
  const X0 = -360;
  const W = 2720;
  return (
    <g pointerEvents="none" clipPath={`url(#${clipId})`}>
      <defs>
        <linearGradient id={`${id}-tint`} gradientUnits="userSpaceOnUse" x1={0} y1={612} x2={0} y2={900}>
          <stop offset={0} stopColor={pal.tintTop} stopOpacity={0} />
          <stop offset={0.25} stopColor={pal.tintTop} stopOpacity={0.5} />
          <stop offset={1} stopColor={pal.tintBottom} stopOpacity={1} />
        </linearGradient>
        <radialGradient id={`${id}-sky`}>
          <stop offset="0%" stopColor={pal.sky} stopOpacity={0.7} />
          <stop offset="60%" stopColor={pal.sky} stopOpacity={0.28} />
          <stop offset="100%" stopColor={pal.sky} stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* the water's own colour deepening toward the near bank, so the pale plate reads as a river */}
      <rect x={X0} y={600} width={W} height={340} fill={`url(#${id}-tint)`} opacity={pal.tintAmount} />

      {/* the bright sky reflected in long soft bands, drifting downstream */}
      {Array.from({ length: 8 }, (_, i) => {
        const h1 = hash(i * 5.3 + 2);
        const h2 = hash(i * 9.1 + 7);
        const y = 650 + h2 * 170;
        const p = ep05RiverPersp(y);
        const x = wrap(X0 + h1 * W + lifeF * (0.12 + h2 * 0.1) * (0.4 + p), X0 - 300, X0 + W + 300);
        return <ellipse key={i} cx={n1(x)} cy={n1(y)} rx={n1((180 + h1 * 260) * (0.5 + p * 0.6))} ry={n1((4 + h2 * 6) * (0.4 + p))} fill={`url(#${id}-sky)`} />;
      })}

      {/* flow streaks: long thin light lines carried downstream, nearer = longer and faster */}
      {Array.from({ length: 46 }, (_, i) => {
        const h1 = hash(i * 3.71 + 11);
        const h2 = hash(i * 6.13 + 17);
        const h3 = hash(i * 8.97 + 23);
        const y = 628 + Math.pow(h2, 0.85) * 240;
        const p = ep05RiverPersp(y);
        const len = (70 + h1 * 260) * (0.25 + p);
        const x = wrap(X0 + h1 * W + lifeF * (0.22 + h3 * 0.3) * (0.25 + p), X0 - 400, X0 + W + 200);
        const breathe = 0.5 + 0.5 * Math.sin(lifeF * (0.012 + h3 * 0.02) + i * 1.9);
        const yy = y + Math.sin(lifeF * 0.03 + i) * 0.8 * p;
        const o = (0.16 + 0.26 * h3) * (0.35 + 0.65 * breathe) * (sunset ? 1 - 0.4 * dusk : 1);
        return (
          <g key={i}>
            <path d={`M ${n1(x)} ${n1(yy)} L ${n1(x + len)} ${n1(yy + (h2 - 0.5) * 1.5)}`} stroke={pal.light} strokeWidth={n2(0.7 + 1.5 * p)} strokeLinecap="round" opacity={n2(o * 0.6)} />
            <path d={`M ${n1(x + len * 0.3)} ${n1(yy)} L ${n1(x + len * 0.62)} ${n1(yy)}`} stroke={pal.light} strokeWidth={n2(0.9 + 1.8 * p)} strokeLinecap="round" opacity={n2(o)} />
          </g>
        );
      })}

      {/* fine ripples: dark troughs and light crests drifting downstream */}
      {Array.from({ length: 26 }, (_, r) => {
        const y = 620 + Math.pow(r / 25, 1.3) * 260;
        const p = ep05RiverPersp(y);
        const n = Math.round(lerp(26, 12, clamp((y - 620) / 260)));
        return (
          <g key={r}>
            {Array.from({ length: n }, (_, i) => {
              const h1 = hash(r * 31.7 + i * 3.9);
              const h2 = hash(r * 7.3 + i * 11.1 + 5);
              const len = (8 + h1 * 28) * (0.2 + p);
              const x = wrap(X0 + (h1 * 0.6 + i / n) * W + lifeF * (0.16 + h2 * 0.16) * (0.3 + p), X0, X0 + W);
              const yy = y + (h2 - 0.5) * 7 * p + Math.sin(lifeF * 0.05 + h1 * 9) * 0.9 * p;
              const o = 0.5 + 0.5 * Math.sin(lifeF * (0.03 + h2 * 0.04) + h1 * 12);
              const light = h2 > 0.55;
              const sag = (light ? -1.2 : 1.2) * Math.max(0.3, p);
              return (
                <path
                  key={i}
                  d={`M ${n1(x - len / 2)} ${n1(yy)} Q ${n1(x)} ${n1(yy + sag)} ${n1(x + len / 2)} ${n1(yy)}`}
                  fill="none"
                  stroke={light ? pal.light : pal.dark}
                  strokeWidth={n2((light ? 0.9 : 0.8) * Math.max(0.55, p * 1.2))}
                  strokeLinecap="round"
                  opacity={n2((light ? 0.5 : 0.3) * o * (0.4 + 0.6 * p))}
                />
              );
            })}
          </g>
        );
      })}

      {/* sun on the water */}
      <g style={{ mixBlendMode: "screen" }}>
        {sunset
          ? // a glitter path under the low sun: flickering horizontal strokes, wider nearer
            Array.from({ length: 22 }, (_, i) => {
              const u = i / 21;
              const y = lerp(640, 850, u);
              const w = lerp(36, 200, u) * (0.7 + 0.6 * hash(i * 3.1));
              const dx = noise1(lifeF * 0.03 + i * 1.7, 5) * 26 * (0.4 + u) + Math.sin(lifeF * 0.02 + i) * 6;
              const op = (0.16 + 0.24 * (0.5 + 0.5 * Math.sin(lifeF * 0.11 + i * 2.3))) * (1 - 0.6 * dusk);
              return <rect key={i} x={n1(1560 - w / 2 + dx)} y={n1(y)} width={n1(w)} height={n2(2.2 + u * 2.8)} rx={1.6} fill={pal.glint} opacity={n2(op)} />;
            })
          : null}
        {Array.from({ length: 54 }, (_, i) => {
          const h1 = hash(i * 2.9 + 41);
          const h2 = hash(i * 6.1 + 43);
          const h3 = hash(i * 8.7 + 47);
          const inPath = i < 30;
          const x = inPath ? (sunset ? 1560 : 1150) + (h1 - 0.5) * (sunset ? 460 : 1200) + Math.sin(lifeF * 0.01 + i) * 10 : X0 + h1 * W;
          const y = 632 + Math.pow(h2, 0.8) * 230;
          const p = ep05RiverPersp(y);
          const tw = Math.pow(Math.max(0, Math.sin(lifeF * (0.05 + h3 * 0.06) + h1 * 31)), 10);
          if (tw < 0.03) return null;
          const big = h3 > 0.8 && p > 0.45;
          return (
            <g key={i} opacity={n2(tw * 0.95 * (1 - 0.55 * dusk))}>
              <ellipse cx={n1(x)} cy={n1(y)} rx={n1((3 + h3 * 5) * (0.3 + p))} ry={n2(0.8 * Math.max(0.7, p))} fill={pal.glint} />
              {big && <path d={`M ${n1(x)} ${n1(y - 4 * p)} L ${n1(x)} ${n1(y + 4 * p)}`} stroke={pal.glint} strokeWidth={0.8} />}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ================================================================================================================ */
/* Far sail boat                                                                                                     */
/* ================================================================================================================ */

const FarSailBoat: React.FC<{ x: number; y: number; s: number; lifeF: number; pal: RiverPalette }> = ({ x, y, s, lifeF, pal }) => {
  const rock = Math.sin(lifeF * 0.06) * 1.2;
  const bob = Math.sin(lifeF * 0.08) * 0.5;
  const billow = Math.sin(lifeF * 0.035) * 1.5;
  const art = (refl: boolean) => (
    <g>
      <path d="M -42 -2 Q 0 9 44 -4 L 38 -9 Q 0 -2 -36 -8 Z" fill={refl ? pal.reflTint : pal.silhouette} stroke={refl ? undefined : INK} strokeWidth={0.8} strokeOpacity={0.6} />
      <path d="M -24 -7 Q -12 -20 2 -8 Z" fill={refl ? pal.reflTint : pal.sailShade} stroke={refl ? undefined : INK} strokeWidth={0.6} strokeOpacity={0.5} />
      <path d="M 12 -7 L 12 -66" stroke={refl ? pal.reflTint : pal.silhouette} strokeWidth={1.6} />
      <path
        d={`M 13 -64 L 44 ${n1(-60 + billow * 0.3)} Q ${n1(48 + billow)} -38 42 -15 L 13 -12 Q ${n1(17 + billow * 0.6)} -38 13 -64 Z`}
        fill={refl ? pal.reflTint : pal.sail}
        stroke={refl ? undefined : INK}
        strokeWidth={0.7}
        strokeOpacity={0.55}
      />
      {!refl && (
        <g stroke={INK} strokeOpacity={0.3} strokeWidth={0.5} fill="none">
          <path d="M 14 -48 L 45 -45 M 14 -31 L 46 -29" />
          <path d="M 26 -63 L 26 -13" />
        </g>
      )}
      {!refl && <rect x={28} y={-44} width={9} height={10} fill={pal.sailShade} opacity={0.6} />}
      <g transform="translate(-34 -8)">
        <path d="M 0 0 L 0 -14" stroke={refl ? pal.reflTint : pal.silhouette} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={0} cy={-17} r={2.6} fill={refl ? pal.reflTint : pal.silhouette} />
        <path d="M 0 -10 L -10 8" stroke={refl ? pal.reflTint : pal.silhouette} strokeWidth={1.2} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${n1(x)} ${n1(y + bob)}) scale(${n2(s)})`} pointerEvents="none">
      <g opacity={0.3} transform={`scale(1 -0.7) skewX(${n2(Math.sin(lifeF * 0.1) * 3)})`}>{art(true)}</g>
      <g transform={`rotate(${n2(rock)})`}>{art(false)}</g>
      <path d="M -50 2 Q 0 6 52 1" stroke={pal.wake} strokeWidth={1} opacity={0.5} fill="none" />
    </g>
  );
};

/* ================================================================================================================ */
/* রাজহাঁস: white village geese                                                                                     */
/* ================================================================================================================ */

interface GooseState {
  tilt: number;
  neck: number;
  head: number;
  bob: number;
  flap: number;
  flapPh: number;
}

/** One white goose in local units (facing +x, waterline y = 0, about 66 px long, 48 px tall at s = 1). */
const gooseArt = (st: GooseState, refl: boolean, P: RiverPalette["goose"]) => {
  const ink = refl ? undefined : INK;
  const body = "M 24 -3 C 29 -10 22 -19 9 -20 C -3 -21 -17 -18 -25 -12 L -33 -16 C -32 -8 -28 -3 -21 -1 Z";
  const wing = "M 15 -13 C 6 -19 -11 -19 -24 -13 C -13 -8 4 -7 15 -13 Z";
  const raised = (a: number, far: boolean) => (
    <path
      d="M 8 -15 C 0 -28 -12 -40 -30 -46 C -25 -35 -19 -25 -12 -13 Z"
      fill={refl ? P.refl : far ? P.shade : P.wing}
      stroke={ink}
      strokeWidth={0.7}
      strokeOpacity={0.55}
      transform={`rotate(${n1(a)} 6 -15)`}
    />
  );
  const fa = -6 + Math.sin(st.flapPh) * 34;
  return (
    <g transform={`translate(0 ${n2(st.bob - st.flap * 3)}) rotate(${n1(st.tilt - st.flap * 8)} 2 -6)`}>
      {st.flap > 0.05 && raised(fa + 12, true)}
      <path d={body} fill={refl ? P.refl : P.body} stroke={ink} strokeWidth={0.8} strokeOpacity={0.6} strokeDasharray={refl ? undefined : "30 3 22 4 44 2"} />
      {!refl && <path d="M 24 -3 C 10 -6 -10 -6 -22 -3 L -21 -1 Z" fill={P.shade} opacity={0.75} />}
      {!refl && st.flap <= 0.05 && <path d={wing} fill={P.wing} stroke={ink} strokeWidth={0.6} strokeOpacity={0.5} />}
      {st.flap > 0.05 && raised(fa, false)}
      <g transform={`rotate(${n1(st.neck)} 15 -13)`}>
        <path d="M 11 -13 C 13 -27 13 -37 19 -45 L 25 -43 C 21 -36 20 -25 20 -12 Z" fill={refl ? P.refl : P.body} stroke={ink} strokeWidth={0.7} strokeOpacity={0.5} />
        <g transform={`rotate(${n1(st.head)} 22 -45)`}>
          <ellipse cx={22} cy={-45} rx={6.4} ry={5.1} fill={refl ? P.refl : P.body} stroke={ink} strokeWidth={0.7} strokeOpacity={0.6} />
          <path d="M 27 -46.5 L 36.5 -43.4 L 27.6 -41.6 Z" fill={refl ? P.refl : P.bill} stroke={ink} strokeWidth={0.5} strokeOpacity={0.55} />
          <circle cx={27.6} cy={-48} r={2.4} fill={refl ? P.refl : P.knob} />
          {!refl && <circle cx={24} cy={-46.4} r={0.95} fill="#1b130c" />}
        </g>
      </g>
    </g>
  );
};

/** The latest deterministic event start <= t (one chance per `period`, probability `prob`). */
const lastEvent = (t: number, period: number, seed: number, prob = 1): { at: number; k: number } => {
  const k0 = Math.floor(t / period);
  for (let k = k0; k >= k0 - 2; k--) {
    if (hash(k * 7.31 + seed * 3.7) > prob) continue;
    const at = k * period + Math.floor(hash(k * 1.97 + seed * 11.3) * period * 0.5);
    if (at <= t) return { at, k };
  }
  return { at: -Infinity, k: 0 };
};

const GEESE = { cx: 700, cy: 774, A: 370, B: 15, period: 2600, lag: 64, count: 4, phase: 0.18 };
const GOOSE_FLAP = { period: 420, seed: 5, prob: 0.85, frames: 44, off: 269 };

/** Life-clock frames in [a, b) where the second goose rises and flaps (a honk goes with it). */
export const ep05RiverGooseFlaps = (a: number, b: number): number[] => {
  const out: number[] = [];
  for (let k = Math.floor((a + GOOSE_FLAP.off) / GOOSE_FLAP.period) - 1; k <= Math.ceil((b + GOOSE_FLAP.off) / GOOSE_FLAP.period); k++) {
    if (hash(k * 7.31 + GOOSE_FLAP.seed * 3.7) > GOOSE_FLAP.prob) continue;
    const at = k * GOOSE_FLAP.period + Math.floor(hash(k * 1.97 + GOOSE_FLAP.seed * 11.3) * GOOSE_FLAP.period * 0.5) - GOOSE_FLAP.off;
    if (at >= a && at < b) out.push(at);
  }
  return out;
};

const RiverGeese: React.FC<{ lifeF: number; pal: RiverPalette }> = ({ lifeF, pal }) => {
  const id = sid(useId(), "rgs");
  const G = GEESE;
  const items = Array.from({ length: G.count }, (_, i) => {
    const t = lifeF - i * G.lag;
    const th = (t / G.period + G.phase) * Math.PI * 2;
    const x = G.cx + G.A * Math.cos(th) + noise1(lifeF * 0.004, i * 3) * 6;
    const y = G.cy + G.B * Math.sin(th) + noise1(lifeF * 0.005, i * 7) * 2;
    const vx = -Math.sin(th);
    const dir = vx >= 0 ? 1 : -1;
    const fx = dir * Math.max(0.2, Math.min(1, Math.abs(vx) * 3));
    const s = 1.4 * ep05RiverPersp(y);
    const paddle = Math.sin(lifeF * 0.2 + i * 2.1);
    let tilt = paddle * 0.9 + noise1(lifeF * 0.03, i) * 1.1;
    let neck = paddle * 2.5 + noise1(lifeF * 0.05, i + 9) * 4;
    let head = noise1(lifeF * 0.04, i + 21) * 10;
    let flap = 0;
    let dipT = -1;
    if (i === 1) {
      const ev = lastEvent(lifeF + GOOSE_FLAP.off, GOOSE_FLAP.period, GOOSE_FLAP.seed, GOOSE_FLAP.prob);
      flap = env(lifeF + GOOSE_FLAP.off - ev.at, 0, 8, GOOSE_FLAP.frames - 18, 10);
      if (flap > 0) neck = lerp(neck, -14, flap);
    } else if (i === 2 || i === 3) {
      const ev = lastEvent(lifeF, 190, 11 + i * 3, 0.75);
      const a = env(lifeF - ev.at, 0, 10, 24, 12);
      if (a > 0) {
        dipT = lifeF - ev.at;
        tilt = lerp(tilt, 24, a);
        neck = lerp(neck, 100, a);
        head = lerp(head, 10, a);
      }
    }
    return { i, x, y, s, fx, dir, st: { tilt, neck, head, bob: Math.sin(lifeF * 0.11 + i) * 0.6, flap, flapPh: lifeF * 0.55 } as GooseState, dipT, moving: Math.abs(vx) > 0.15 };
  }).sort((a, b) => a.y - b.y);
  const speed = (G.A * 2 * Math.PI) / G.period;
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id={`${id}-above`}>
          <rect x={-80} y={-90} width={160} height={90.6} />
        </clipPath>
        <clipPath id={`${id}-below`}>
          <rect x={-80} y={0.4} width={160} height={80} />
        </clipPath>
      </defs>
      {items.map(({ i, x, y, s, fx, dir, st, dipT, moving }) => (
        <g key={i} transform={`translate(${n1(x)} ${n1(y)}) scale(${n2(s)})`}>
          {/* V wake behind and rings at the breast */}
          {moving && (
            <g fill="none" stroke={pal.wake} strokeLinecap="round">
              {[-1, 1].map((side) =>
                [0, 1, 2, 3].map((k) => {
                  const ph = (((lifeF * speed * 0.02 + k * 0.25) % 1) + 1) % 1;
                  const t0 = (k + ph) / 4;
                  const t1 = t0 + 0.14;
                  const L = 96;
                  const p0 = { x: dir * (22 - t0 * L), y: 1 + side * t0 * 12 };
                  const p1 = { x: dir * (22 - t1 * L), y: 1 + side * t1 * 12 };
                  return <path key={`${side}${k}`} d={`M ${n1(p0.x)} ${n1(p0.y)} L ${n1(p1.x)} ${n1(p1.y)}`} strokeWidth={1.2} opacity={n2(0.55 * (1 - t0))} />;
                }),
              )}
              <ellipse cx={dir * 20} cy={1} rx={7} ry={1.8} strokeWidth={0.8} opacity={0.5} />
            </g>
          )}
          {dipT >= 0 && dipT < 60 && (
            <g fill="none" stroke={pal.wake}>
              {[0, 1].map((k) => {
                const t = dipT - 6 - k * 10;
                if (t < 0) return null;
                const r = 6 + t * 0.7;
                return <ellipse key={k} cx={dir * 30} cy={1} rx={n1(r)} ry={n1(r * 0.25)} strokeWidth={0.9} opacity={n2(0.6 * (1 - dipT / 60))} />;
              })}
            </g>
          )}
          {st.flap > 0.2 && (
            <g fill="none" stroke={pal.wake}>
              <ellipse cx={0} cy={1} rx={n1(26 + st.flap * 10)} ry={n1(3 + st.flap)} strokeWidth={0.9} opacity={n2(0.5 * st.flap)} />
            </g>
          )}
          <g clipPath={`url(#${id}-below)`} opacity={0.4}>
            <g transform={`scale(${n2(fx)} -0.8) skewX(${n2(Math.sin(lifeF * 0.13 + i) * 4)})`}>{gooseArt(st, true, pal.goose)}</g>
          </g>
          <ellipse cx={0} cy={1} rx={26} ry={2.4} fill="#2f3c3a" opacity={0.16} />
          <g clipPath={`url(#${id}-above)`}>
            <g transform={`scale(${n2(fx)} 1)`}>{gooseArt(st, false, pal.goose)}</g>
          </g>
        </g>
      ))}
    </g>
  );
};

/* ================================================================================================================ */
/* পানকৌড়ি: little cormorants                                                                                       */
/* ================================================================================================================ */

/** A little cormorant swimming low (facing +x, waterline 0, ~46 px long at s = 1): hump of back, upright neck, bill up. */
const cormSwimArt = (head: number, neck: number, refl: boolean, P: RiverPalette["corm"], reflCol: string) => {
  const ink = refl ? undefined : INK;
  const c = refl ? reflCol : P.body;
  return (
    <g>
      <path d="M -24 0 C -18 -7 2 -9 14 -5 L 17 0 Z" fill={c} stroke={ink} strokeWidth={0.7} strokeOpacity={0.6} />
      {!refl && <path d="M -16 -4 C -8 -7 2 -7 10 -5" stroke={P.sheen} strokeWidth={1.1} fill="none" opacity={0.8} />}
      <path d="M -24 0 L -30 -3 L -28 0 Z" fill={c} />
      <g transform={`rotate(${n1(neck)} 12 -4)`}>
        <path d="M 9 -4 C 11 -14 12 -22 15 -28 L 19 -27 C 17 -21 16 -12 16 -3 Z" fill={c} stroke={ink} strokeWidth={0.6} strokeOpacity={0.55} />
        <g transform={`rotate(${n1(head)} 17 -29)`}>
          <ellipse cx={17} cy={-29} rx={4.6} ry={3.6} fill={c} stroke={ink} strokeWidth={0.6} strokeOpacity={0.6} />
          <path d="M 20.5 -30.5 L 30 -33 L 30.4 -31.4 L 29.2 -31.2 L 21 -28.4 Z" fill={refl ? reflCol : "#3a302a"} stroke={ink} strokeWidth={0.4} strokeOpacity={0.6} />
          {!refl && <path d="M 16 -27 Q 18.5 -25.6 21 -27.6" stroke={P.chin} strokeWidth={1.1} fill="none" opacity={0.85} />}
          {!refl && <circle cx={18.6} cy={-30.2} r={0.8} fill="#9fc0a8" />}
        </g>
      </g>
    </g>
  );
};

const DIVER = { x: 820, y: 712, w: 360, h: 34, period: 330, off: 140 };

const diverStart = (k: number) => ({ x: DIVER.x + hash(k * 3.17 + 1.3) * DIVER.w * 0.7, y: DIVER.y + hash(k * 5.11 + 2.9) * DIVER.h });
const diverUp = (k: number) => {
  const a = diverStart(k);
  let x = a.x + 110 + hash(k * 7.7 + 0.4) * 80; // carried downstream underwater
  if (x > DIVER.x + DIVER.w) x = a.x - (60 + hash(k * 2.3) * 60);
  return { x, y: clamp(a.y + (hash(k * 9.3) - 0.5) * 18, DIVER.y, DIVER.y + DIVER.h) };
};

/** Life-clock frames in [a, b) of the swimming cormorant's dive splashes and resurfacings. */
export const ep05RiverCormorantCues = (a: number, b: number): Array<{ kind: "dive" | "surface"; at: number }> => {
  const out: Array<{ kind: "dive" | "surface"; at: number }> = [];
  for (let k = Math.floor((a + DIVER.off) / DIVER.period) - 1; k <= Math.ceil((b + DIVER.off) / DIVER.period); k++) {
    const base = k * DIVER.period - DIVER.off;
    const dive = base + 176;
    const up = base + 270;
    if (dive >= a && dive < b) out.push({ kind: "dive", at: dive });
    if (up >= a && up < b) out.push({ kind: "surface", at: up });
  }
  return out;
};

const Rings: React.FC<{ x: number; y: number; t: number; s: number; col: string; life?: number }> = ({ x, y, t, s, col, life = 70 }) => {
  if (t < 0 || t >= life) return null;
  return (
    <g fill="none" stroke={col}>
      {[0, 1, 2].map((k) => {
        const tt = t - k * 8;
        if (tt < 0) return null;
        const r = (3 + tt * 0.75) * s;
        return <ellipse key={k} cx={n1(x)} cy={n1(y)} rx={n1(r * 1.3)} ry={n1(r * 0.3)} strokeWidth={n2(1.3 * s)} opacity={n2(0.85 * (1 - t / life))} />;
      })}
    </g>
  );
};

const CormorantDiver: React.FC<{ lifeF: number; pal: RiverPalette }> = ({ lifeF, pal }) => {
  const id = sid(useId(), "rcd");
  const T = lifeF + DIVER.off;
  const k = Math.floor(T / DIVER.period);
  const t = T - k * DIVER.period;
  const pA = diverUp(k - 1);
  const pB = diverStart(k);
  const pC = diverUp(k);
  let pos = pA;
  let rot = 0;
  let lift = 0;
  let sink = 0;
  let hidden = false;
  let head = noise1(lifeF * 0.05, 3) * 12 - 6;
  let neck = noise1(lifeF * 0.03, 8) * 6;
  let face = pB.x >= pA.x ? 1 : -1;
  if (t < 170) {
    const m = sstep(t / 170);
    pos = { x: lerp(pA.x, pB.x, m) + Math.sin(lifeF * 0.2) * 0.3, y: lerp(pA.y, pB.y, m) };
    if (t > 150) head = lerp(head, 18, sstep((t - 150) / 12)); // eye on the water
  } else if (t < 184) {
    const u = (t - 170) / 14;
    pos = { x: pB.x + face * u * 16, y: pB.y };
    lift = Math.sin(u * Math.PI) * 9;
    rot = lerp(0, 150, sstep(u));
    sink = u > 0.45 ? (u - 0.45) * 60 : 0;
    neck = lerp(neck, 30, u);
  } else if (t < 270) {
    hidden = true;
    pos = pB;
  } else {
    face = pC.x >= pB.x ? 1 : -1;
    pos = pC;
    const u = clamp((t - 270) / 12);
    sink = (1 - sstep(u)) * 34;
    neck = lerp(-20, neck, sstep(u));
    if (t >= 284 && t < 304) head += Math.sin((t - 284) * 1.6) * 16 * (1 - (t - 284) / 20); // shakes the water off
  }
  const s = 1.25 * ep05RiverPersp(pos.y);
  const diveSplash = t - 176;
  const upSplash = t - 270;
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id={`${id}-above`}>
          <rect x={-90} y={-90} width={180} height={90.5} />
        </clipPath>
      </defs>
      <Rings x={pB.x + face * 10 * s} y={pB.y} t={diveSplash} s={s} col={pal.wake} life={84} />
      {diveSplash >= 0 && diveSplash < 12 &&
        Array.from({ length: 7 }, (_, j) => {
          const a = -Math.PI * (0.15 + (j / 6) * 0.7);
          const v = (2.4 + hash(j * 3.3) * 1.6) * s;
          const x = pB.x + face * 10 * s + Math.cos(a) * v * diveSplash;
          const y = pB.y + Math.sin(a) * v * diveSplash + 0.32 * diveSplash * diveSplash * s;
          return <circle key={j} cx={n1(x)} cy={n1(y)} r={n2(1.5 * s)} fill={pal.wake} opacity={n2(1 - diveSplash / 12)} />;
        })}
      {/* a few bubbles along its underwater track */}
      {t >= 196 && t < 266 &&
        [0, 1, 2].map((j) => {
          const bt = (t - 196 - j * 21) / 20;
          if (bt < 0 || bt > 1) return null;
          const u = clamp((t - 184) / 86) - j * 0.05;
          return <ellipse key={j} cx={n1(lerp(pB.x, pC.x, u))} cy={n1(lerp(pB.y, pC.y, u))} rx={n2((1.5 + bt * 4) * s)} ry={n2((0.5 + bt) * s)} fill="none" stroke={pal.wake} strokeWidth={0.8} opacity={n2(0.7 * (1 - bt))} />;
        })}
      <Rings x={pC.x} y={pC.y} t={upSplash} s={s} col={pal.wake} life={70} />
      {!hidden && (
        <g transform={`translate(${n1(pos.x)} ${n1(pos.y)}) scale(${n2(s)})`}>
          <g clipPath={`url(#${id}-above)`}>
            <g transform={`translate(0 ${n2(sink - lift)}) scale(${face} 1) rotate(${n1(rot)} 4 -6)`}>{cormSwimArt(head, neck, false, pal.corm, pal.reflTint)}</g>
          </g>
          {sink < 20 && rot < 40 && (
            <g opacity={0.3} transform={`scale(${face} -0.75)`}>
              {cormSwimArt(head, neck, true, pal.corm, pal.reflTint)}
            </g>
          )}
          <ellipse cx={0} cy={1} rx={22} ry={2.2} fill="#2a2a2a" opacity={0.14} />
        </g>
      )}
    </g>
  );
};

const POLE = { x: 640, base: 806, top: 724 };
const PERCH_FLUTTER = { period: 240, seed: 19, prob: 0.8, frames: 22 };

/** A little cormorant on a bamboo pole in the water, facing us, drying its spread wings; head turns; a quick flutter now and then. */
const CormorantPerched: React.FC<{ lifeF: number; pal: RiverPalette }> = ({ lifeF, pal }) => {
  const P = pal.corm;
  const p = ep05RiverPersp(POLE.base);
  const s = 1.15 * p;
  const lean = 6;
  const top = { x: POLE.x + lean, y: POLE.top };
  const ev = lastEvent(lifeF, PERCH_FLUTTER.period, PERCH_FLUTTER.seed, PERCH_FLUTTER.prob);
  const fl = env(lifeF - ev.at, 0, 4, PERCH_FLUTTER.frames - 8, 4);
  const sway = Math.sin(lifeF * 0.04) * 2 + Math.sin(lifeF * 1.1) * 14 * fl;
  // head turns: looks left, then right, now and then straight at the river
  const turnK = Math.floor(lifeF / 96);
  const want = hash(turnK * 4.7 + 2) > 0.5 ? 1 : -1;
  const prev = hash((turnK - 1) * 4.7 + 2) > 0.5 ? 1 : -1;
  const hf = lerp(prev, want, sstep((lifeF - turnK * 96) / 8));
  const wingD = (side: 1 | -1) => {
    const sx = side;
    return `M ${sx * 4} -27 C ${sx * 12} -33 ${sx * 22} -36 ${sx * 30} -33 C ${sx * 37} -30 ${sx * 41} -24 ${sx * 42} -17 L ${sx * 38} -14 L ${sx * 37} -9 L ${sx * 33} -8 L ${sx * 31} -3 L ${sx * 27} -4 L ${sx * 24} 0 L ${sx * 20} -3 C ${sx * 14} -8 ${sx * 8} -12 ${sx * 4} -14 Z`;
  };
  // current flowing past the pole: a small V of dashes downstream (right)
  return (
    <g pointerEvents="none">
      {/* the pole's reflection and the current round its foot */}
      <path d={`M ${POLE.x} ${POLE.base} L ${POLE.x - lean * 0.5 + Math.sin(lifeF * 0.12) * 1.5} ${POLE.base + 46 * p}`} stroke={pal.reflTint} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
      <g fill="none" stroke={pal.wake} strokeLinecap="round">
        {[-1, 1].map((side) =>
          [0, 1, 2, 3].map((k) => {
            const ph = (((lifeF * 0.012 + k * 0.25) % 1) + 1) % 1;
            const t0 = (k + ph) / 4;
            const t1 = t0 + 0.12;
            const L = 70 * p;
            return (
              <path
                key={`${side}${k}`}
                d={`M ${n1(POLE.x + 3 + t0 * L)} ${n1(POLE.base + 1 + side * t0 * 7 * p)} L ${n1(POLE.x + 3 + t1 * L)} ${n1(POLE.base + 1 + side * t1 * 7 * p)}`}
                strokeWidth={1.1}
                opacity={n2(0.6 * (1 - t0))}
              />
            );
          }),
        )}
        <ellipse cx={POLE.x} cy={POLE.base + 1} rx={6 + Math.sin(lifeF * 0.15) * 1.2} ry={1.6} strokeWidth={0.9} opacity={0.55} />
      </g>
      {/* the bamboo pole, and a thinner stake beside it */}
      <path d={`M ${POLE.x + 18} ${POLE.base + 2} L ${POLE.x + 22} ${POLE.top + 30}`} stroke="#8c7a4e" strokeWidth={2} strokeLinecap="round" />
      <path d={`M ${POLE.x} ${POLE.base} L ${top.x} ${top.y}`} stroke="#9a8556" strokeWidth={4.2} strokeLinecap="round" />
      <path d={`M ${POLE.x} ${POLE.base} L ${top.x} ${top.y}`} stroke={INK} strokeWidth={0.7} opacity={0.5} strokeDasharray="18 3" />
      {[0.3, 0.55, 0.8].map((u) => (
        <path key={u} d={`M ${n1(lerp(POLE.x, top.x, u) - 2.6)} ${n1(lerp(POLE.base, top.y, u))} l 5.2 0`} stroke={INK} strokeWidth={0.8} opacity={0.55} />
      ))}
      <path d={`M ${POLE.x + 1} ${POLE.top + 34} L ${POLE.x + 21} ${POLE.top + 40}`} stroke="#6a5a3a" strokeWidth={0.8} opacity={0.7} />
      {/* the bird */}
      <g transform={`translate(${n1(top.x)} ${n1(top.y + 1)}) scale(${n2(s)})`}>
        <path d="M -2 -6 L -5 9 L 0 9 L 2 -6 Z" fill={P.body} />
        {[-1, 1].map((side) => (
          <path key={side} d={wingD(side as 1 | -1)} fill={P.body} stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} transform={`rotate(${n1(side * -sway)} ${side * 4} -26)`} />
        ))}
        {[-1, 1].map((side) => (
          <g key={`s${side}`} transform={`rotate(${n1(side * -sway)} ${side * 4} -26)`} fill="none" stroke={P.sheen} strokeLinecap="round">
            <path d={`M ${side * 8} -28 C ${side * 18} -32 ${side * 28} -32 ${side * 36} -26`} strokeWidth={1} opacity={0.75} />
            {[0, 1, 2, 3, 4].map((q) => (
              <path key={q} d={`M ${side * (14 + q * 5)} ${-29 + q * 0.6} L ${side * (17 + q * 5.2)} ${-12 + q * 2.4}`} strokeWidth={0.7} opacity={0.55} />
            ))}
          </g>
        ))}
        <ellipse cx={0} cy={-18} rx={6.6} ry={13} fill={P.body} stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
        <path d="M -2 -26 C 0 -22 0 -14 -1 -8" stroke={P.sheen} strokeWidth={1} fill="none" opacity={0.6} />
        <path d="M -3 -2 L -4 2 M 2 -2 L 3 2" stroke="#2a2420" strokeWidth={1.2} />
        <path d="M -1 -29 C -1 -36 1 -40 2 -44 L 5 -43 C 4 -39 4 -34 4 -29 Z" fill={P.body} />
        <g transform={`translate(3 -46) scale(${n2(hf >= 0 ? Math.max(0.35, hf) : Math.min(-0.35, hf))} 1)`}>
          <ellipse cx={0} cy={0} rx={4.4} ry={3.6} fill={P.body} stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
          <path d="M 3 -1 L 11.5 0.4 L 11.6 1.8 L 10.6 1.6 L 3 2 Z" fill="#3a302a" />
          <path d="M -0.5 2 Q 2 3.6 4 1.8" stroke={P.chin} strokeWidth={1} fill="none" opacity={0.85} />
          <circle cx={1.6} cy={-0.8} r={0.75} fill="#9fc0a8" />
        </g>
      </g>
    </g>
  );
};

/* ================================================================================================================ */
/* Floating leaves carried by the current                                                                            */
/* ================================================================================================================ */

const FloatingLeaves: React.FC<{ lifeF: number; count?: number; seed?: number }> = ({ lifeF, count = 8, seed = 3 }) => (
  <g pointerEvents="none">
    {Array.from({ length: count }, (_, i) => {
      const h1 = hash(i * 4.3 + seed);
      const h2 = hash(i * 7.9 + seed * 2);
      const y = 700 + h2 * 150;
      const p = ep05RiverPersp(y);
      const x = wrap(-400 + h1 * 2800 + lifeF * (0.3 + h1 * 0.25) * (0.3 + p), -400, 2400);
      const rot = h1 * 360 + lifeF * (h2 - 0.5) * 0.6;
      const bob = Math.sin(lifeF * 0.05 + i) * 0.6;
      const col = ["#7a8a3a", "#a8803a", "#6f7f34", "#c0903e"][i % 4];
      const s = 0.5 + p * 0.9;
      return (
        <g key={i} transform={`translate(${n1(x)} ${n1(y + bob)}) scale(${n2(s)} ${n2(s * 0.42)}) rotate(${n1(rot)})`}>
          <ellipse cx={0} cy={3} rx={10} ry={5} fill="#2f3c3a" opacity={0.16} />
          <path d="M -10 0 Q -2 -6 10 0 Q -2 6 -10 0 Z" fill={col} stroke={INK} strokeWidth={0.7} strokeOpacity={0.5} />
          <path d="M -9 0 L 9 0" stroke={INK} strokeWidth={0.5} opacity={0.45} />
        </g>
      );
    })}
  </g>
);

/* ================================================================================================================ */
/* Bank dressing: kash, wildflowers                                                                                  */
/* ================================================================================================================ */

/** কাশফুল: a clump of tall kash grass with feathery white plumes nodding in the breeze (base at x, y). */
const KashClump: React.FC<{ x: number; y: number; s: number; lifeF: number; seed: number; plume: string }> = ({ x, y, s, lifeF, seed, plume }) => (
  <g pointerEvents="none">
    <ellipse cx={x} cy={y + 2 * s} rx={30 * s} ry={5 * s} fill="#2a3018" opacity={0.2} />
    {Array.from({ length: 11 }, (_, i) => {
      const h = hash(seed * 3.3 + i * 1.9);
      const bx = x + (i - 5) * 4.2 * s;
      const H = (60 + h * 70) * s;
      const sway = Math.sin(lifeF * 0.04 + i * 0.7 + seed) * 5 * s;
      const lean = (i - 5) * 4 * s + (h - 0.5) * 16 * s + sway;
      return (
        <path
          key={`b${i}`}
          d={`M ${n1(bx - 1.6 * s)} ${n1(y)} Q ${n1(bx + lean * 0.4)} ${n1(y - H * 0.6)} ${n1(bx + lean)} ${n1(y - H)} Q ${n1(bx + lean * 0.4 + 1.2 * s)} ${n1(y - H * 0.55)} ${n1(bx + 1.6 * s)} ${n1(y)} Z`}
          fill={["#5f7a3a", "#738e44", "#4f6a30", "#86a050"][i % 4]}
          opacity={0.95}
        />
      );
    })}
    {Array.from({ length: 6 }, (_, i) => {
      const h = hash(seed * 5.7 + i * 2.3);
      const bx = x + (i - 2.5) * 7 * s;
      const H = (110 + h * 50) * s;
      const sway = Math.sin(lifeF * 0.035 + i * 0.9 + seed) * 7 * s + noise1(lifeF * 0.02, seed + i) * 3 * s;
      const tip = { x: bx + (i - 2.5) * 6 * s + sway, y: y - H };
      const mid = { x: bx + (i - 2.5) * 2 * s + sway * 0.4, y: y - H * 0.55 };
      const droop = 14 * s;
      return (
        <g key={`p${i}`}>
          <path d={`M ${n1(bx)} ${n1(y)} Q ${n1(mid.x)} ${n1(mid.y)} ${n1(tip.x)} ${n1(tip.y)}`} stroke="#8a8a5a" strokeWidth={n2(1 * s)} fill="none" />
          {/* the plume: a soft body and fine silky hairs fanning down from the tip, blown with the breeze */}
          {Array.from({ length: 5 }, (_, k) => {
            const u = k / 4;
            const px = tip.x + (sway >= 0 ? 1 : -1) * u * droop * 0.7;
            const py = tip.y + u * 34 * s;
            return (
              <ellipse
                key={`e${k}`}
                cx={n1(px)}
                cy={n1(py)}
                rx={n2((6.5 - u * 2.5) * s)}
                ry={n2((10 - u * 3) * s)}
                fill={plume}
                stroke={k % 2 ? "#a89a7c" : INK}
                strokeWidth={0.5}
                strokeOpacity={0.35}
                opacity={n2(0.62 + 0.3 * (1 - u))}
                transform={`rotate(${n1(sway * 2.5 + (u - 0.5) * 16)} ${n1(px)} ${n1(py)})`}
              />
            );
          })}
          {Array.from({ length: 12 }, (_, k) => {
            const u = k / 11;
            const ox = tip.x + (sway >= 0 ? 1 : -1) * u * droop * 0.6;
            const oy = tip.y + u * 30 * s;
            const side = k % 2 ? 1 : -1;
            const L = (9 + 6 * (1 - Math.abs(u - 0.35))) * s;
            const blow = sway * 0.8 + (sway >= 0 ? 3 : -3) * s;
            return (
              <path
                key={`h${k}`}
                d={`M ${n1(ox)} ${n1(oy)} q ${n1(side * L * 0.5 + blow * 0.3)} ${n1(L * 0.2)} ${n1(side * L * 0.7 + blow)} ${n1(L * 0.75)}`}
                stroke={k % 3 === 0 ? "#b6a88a" : plume}
                strokeWidth={n2(1.3 * s)}
                fill="none"
                strokeLinecap="round"
                opacity={0.9}
              />
            );
          })}
          <path d={`M ${n1(tip.x)} ${n1(tip.y - 4 * s)} q ${n1((sway >= 0 ? 1 : -1) * 4 * s)} ${n1(16 * s)} ${n1((sway >= 0 ? 1 : -1) * droop * 0.7)} ${n1(34 * s)}`} stroke={INK} strokeWidth={0.5} opacity={0.28} fill="none" />
        </g>
      );
    })}
  </g>
);

type FlowerKind = "white" | "yellow" | "pink";
/** The point a butterfly lands on for a wildflower clump at (x, y) of size s. */
const flowerTop = (x: number, y: number, s: number) => ({ x: x + 2 * s, y: y - 25 * s });

/** A clump of small wildflowers (daisy-white, mustard-yellow or lajjaboti-pink), leaves and stems, base at (x, y). */
const FlowerClump: React.FC<{ x: number; y: number; s: number; lifeF: number; seed: number; kind: FlowerKind }> = ({ x, y, s, lifeF, seed, kind }) => {
  const col = kind === "white" ? "#fbf8ee" : kind === "yellow" ? "#f2c83a" : "#ee9bc0";
  const eye = kind === "white" ? "#e6b23a" : kind === "yellow" ? "#b8782a" : "#f4d0e0";
  const top = flowerTop(x, y, s);
  const heads = [
    { x: top.x, y: top.y, r: 1 },
    { x: x - 9 * s, y: y - 17 * s, r: 0.8 },
    { x: x + 11 * s, y: y - 15 * s, r: 0.75 },
    { x: x - 3 * s, y: y - 11 * s, r: 0.65 },
    { x: x + 16 * s, y: y - 22 * s, r: 0.7 },
  ];
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={y + 1.5 * s} rx={22 * s} ry={4 * s} fill="#26301a" opacity={0.2} />
      {Array.from({ length: 9 }, (_, i) => {
        const h = hash(seed * 2.7 + i * 3.1);
        const bx = x + (i - 4) * 3.6 * s;
        const H = (12 + h * 12) * s;
        const sway = Math.sin(lifeF * 0.05 + i + seed) * 1.2 * s;
        const lean = (i - 4) * 2.2 * s + sway;
        return (
          <path
            key={`l${i}`}
            d={`M ${n1(bx - 1.8 * s)} ${n1(y)} Q ${n1(bx + lean * 0.4)} ${n1(y - H * 0.6)} ${n1(bx + lean)} ${n1(y - H)} Q ${n1(bx + lean * 0.3 + 1.6 * s)} ${n1(y - H * 0.5)} ${n1(bx + 1.8 * s)} ${n1(y)} Z`}
            fill={["#4f6c30", "#62803a", "#76944a"][i % 3]}
          />
        );
      })}
      {heads.map((hd, k) => {
        const sway = Math.sin(lifeF * 0.045 + k * 1.3 + seed) * 1.1 * s;
        const hx = hd.x + sway;
        const r = hd.r * s;
        return (
          <g key={k}>
            <path d={`M ${n1(x + (hd.x - x) * 0.3)} ${n1(y)} Q ${n1((x + hx) / 2)} ${n1((y + hd.y) / 2 + 2 * s)} ${n1(hx)} ${n1(hd.y)}`} stroke="#5a7634" strokeWidth={n2(0.9 * s)} fill="none" />
            {kind === "pink" ? (
              <>
                {Array.from({ length: 10 }, (_, q) => {
                  const a = (q / 10) * Math.PI * 2;
                  return <path key={q} d={`M ${n1(hx)} ${n1(hd.y)} l ${n1(Math.cos(a) * 4.2 * r)} ${n1(Math.sin(a) * 4.2 * r)}`} stroke={col} strokeWidth={n2(0.9 * s)} />;
                })}
                <circle cx={n1(hx)} cy={n1(hd.y)} r={n2(1.6 * r)} fill={col} />
              </>
            ) : (
              <>
                {[0, 1, 2, 3, 4, 5].map((q) => (
                  <ellipse key={q} cx={n1(hx + Math.cos(q * 1.047) * 2.6 * r)} cy={n1(hd.y + Math.sin(q * 1.047) * 1.8 * r)} rx={n2(2.1 * r)} ry={n2(1.3 * r)} fill={col} stroke={INK} strokeWidth={0.3} strokeOpacity={0.35} />
                ))}
                <circle cx={n1(hx)} cy={n1(hd.y)} r={n2(1.1 * r)} fill={eye} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================================================================ */
/* Butterflies near Balak: drift in, land on a flower beside him, rest, drift away (never orbit, never glow)         */
/* ================================================================================================================ */

const BUTTERFLY_KINDS = [
  { wing: "#f2d23e", edge: "#3a2a12", spot: "#3a2a12" },
  { wing: "#f6f2e4", edge: "#5a4a3a", spot: "#6a5a4a" },
  { wing: "#e7913a", edge: "#2a1a10", spot: "#fbf3e6" },
];

const RiverButterflies: React.FC<{ flowers: Array<{ x: number; y: number }>; lifeF: number; s: number; awayFromX?: number }> = ({ flowers, lifeF, s, awayFromX }) => (
  <g pointerEvents="none">
    {flowers.map((fl, i) => {
      const K = BUTTERFLY_KINDS[i % BUTTERFLY_KINDS.length];
      const P = 380 + i * 66;
      const T = lifeF + i * 151;
      const c = Math.floor(T / P);
      const t = T - c * P;
      // it comes and goes on the flower's OUTER side (never across Balak), from a new spot each visit
      const side = awayFromX === undefined ? (hash(c * 3.7 + i * 11) > 0.5 ? 1 : -1) : fl.x >= awayFromX ? 1 : -1;
      const from = { x: fl.x + side * (200 + hash(c * 5.1 + i) * 110) * s, y: fl.y - (60 + hash(c * 2.9 + i) * 70) * s };
      const to = { x: fl.x + side * (160 + hash(c * 6.3 + i) * 120) * s, y: fl.y - (130 + hash(c * 4.4 + i) * 70) * s };
      const IN = 120;
      const REST = 150;
      let x: number;
      let y: number;
      let open: number;
      let face: number;
      let op = 1;
      if (t < IN) {
        const u = t / IN;
        const m = sstep(u);
        const wob = (1 - m) * 18 * s;
        x = lerp(from.x, fl.x, m) + noise1(lifeF * 0.05, i * 7 + c) * wob;
        y = lerp(from.y, fl.y - 1.5 * s, m) + Math.sin(u * Math.PI * 3) * 10 * s * (1 - m) - Math.abs(Math.sin(lifeF * 0.33 + i)) * 4 * s * (1 - m);
        open = Math.abs(Math.sin(lifeF * 0.8 + i * 2)) * (1 - 0.5 * sstep((u - 0.85) / 0.15));
        face = from.x > fl.x ? -1 : 1;
        op = sstep(t / 20);
      } else if (t < IN + REST) {
        x = fl.x + Math.sin(lifeF * 0.045 + i) * 0.4 * s;
        y = fl.y - 1.5 * s + Math.sin(lifeF * 0.045 + i) * 0.5 * s;
        open = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(lifeF * 0.09 + i)); // slow basking
        face = from.x > fl.x ? -1 : 1;
      } else {
        const u = (t - IN - REST) / (P - IN - REST);
        const m = sstep(u);
        x = lerp(fl.x, to.x, m) + noise1(lifeF * 0.05, i * 9 + c) * 16 * s * m;
        y = lerp(fl.y - 1.5 * s, to.y, Math.sqrt(m)) + Math.sin(u * Math.PI * 4) * 8 * s * m;
        open = Math.abs(Math.sin(lifeF * 0.8 + i * 2));
        face = to.x > fl.x ? 1 : -1;
        op = 1 - sstep((u - 0.75) / 0.25);
      }
      return (
        <g key={i} opacity={n2(op)} transform={`translate(${n1(x)} ${n1(y)}) scale(${n2(s * face)} ${n2(s)})`}>
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`scale(${n2(sd * (0.2 + 0.8 * open))} 1)`}>
              <path d="M 0 0 C 3 -9 11 -10 11 -4 C 11 -1 6 1 0 0 Z" fill={K.wing} stroke={K.edge} strokeWidth={0.55} />
              <path d="M 0 0 C 5 1 9 4 7 8 C 4 9 1 5 0 0 Z" fill={K.wing} stroke={K.edge} strokeWidth={0.55} />
              <circle cx={8} cy={-5} r={1} fill={K.spot} opacity={0.65} />
            </g>
          ))}
          <path d="M 0 -3 L 0 5" stroke="#2a1d12" strokeWidth={1.2} strokeLinecap="round" />
          <path d="M 0 -3 L -2 -7 M 0 -3 L 2 -7" stroke="#2a1d12" strokeWidth={0.4} />
        </g>
      );
    })}
  </g>
);

/** Wildflower clumps scattered over the bank (world px): small near the lip, larger toward the camera. */
const MEADOW: Array<{ x: number; y: number; s: number; kind: FlowerKind }> = Array.from({ length: 30 }, (_, i) => {
  const h1 = hash(i * 3.91 + 7);
  const h2 = hash(i * 6.37 + 3);
  const x = -300 + ((i + h1 * 0.8) / 30) * 2560;
  const lip = ep05RiverBankEdgeY(x);
  const y = lip + 24 + Math.pow(h2, 1.4) * 150;
  const kinds: FlowerKind[] = ["white", "yellow", "pink"];
  return { x, y, s: 0.7 + ((y - lip) / 170) * 0.8, kind: kinds[Math.floor(hash(i * 9.1) * 3)] };
}).sort((a, b) => a.y - b.y);

/* ================================================================================================================ */
/* The near bank (the grove floor WITHOUT its banana leaves, mirror-tiled seamlessly)                                */
/* ================================================================================================================ */

// grove_floor_sketch.png is 5440 x 1200 with fallen banana leaves at x ~360-1690 and ~3690-4960: use the clean middle.
const FLOOR_VB = { x: 1720, w: 1920, h: 1200 };
const FloorTile: React.FC<{ x: number; y: number; w: number; h: number; flip?: boolean }> = ({ x, y, w, h, flip }) => (
  <svg x={x} y={y} width={w} height={h} viewBox={`${FLOOR_VB.x} 0 ${FLOOR_VB.w} ${FLOOR_VB.h}`} preserveAspectRatio="none" overflow="hidden">
    <g transform={flip ? `translate(${2 * FLOOR_VB.x + FLOOR_VB.w} 0) scale(-1 1)` : undefined}>
      <image href={staticFile(FLOOR)} x={0} y={0} width={5440} height={1200} preserveAspectRatio="none" />
    </g>
  </svg>
);

/* ================================================================================================================ */
/* RiverbankLiving                                                                                                   */
/* ================================================================================================================ */

export interface RiverbankLivingProps {
  /** story clock (accepted for symmetry; the river runs on lifeF) */
  f: number;
  /** real frame: everything alive */
  lifeF: number;
  light?: "day" | "sunset";
  /** where Balak sits (world px of the plate): butterflies and flowers beside him, kash kept clear of him */
  balak?: { x: number; y: number; s: number };
  /** the jamun tree: trunk base (x, y) on the bank and height h; drawn with its reflection */
  tree?: { x: number; y: number; h: number };
  /** 0..1, sunset only: the light going (darker bank, fewer glints) */
  dusk?: number;
  children?: React.ReactNode;
}

export const RiverbankLiving: React.FC<RiverbankLivingProps> = ({ lifeF, light = "day", balak, tree, dusk = 0, children }) => {
  const uid = sid(useId(), "rbl");
  const sunset = light === "sunset";
  const pal = sunset ? PAL_SUNSET : PAL_DAY;
  const dk = sunset ? clamp(dusk) : 0;
  const ids = {
    grade: `${uid}-grade`,
    water: `${uid}-water`,
    bank: `${uid}-bank`,
    dress: `${uid}-dress`,
    treeDusk: `${uid}-tree`,
    bankDusk: `${uid}-bankdusk`,
    tileMask: `${uid}-tile`,
  };
  const bk = balak ? balak.s / 0.6 : 1;
  const nearBalak = (x: number, r: number) => (balak ? Math.abs(x - balak.x) < r * bk : false);

  // flowers beside Balak (nearer than him) and their landing points
  const flowerSpots = balak
    ? [
        { x: balak.x - 104 * bk, y: balak.y + 10 * bk, kind: "white" as FlowerKind, s: 0.95 * bk },
        { x: balak.x + 112 * bk, y: balak.y + 14 * bk, kind: "yellow" as FlowerKind, s: 1.0 * bk },
        { x: balak.x - 180 * bk, y: balak.y + 4 * bk, kind: "pink" as FlowerKind, s: 0.85 * bk },
      ]
    : [
        { x: 520, y: 930, kind: "white" as FlowerKind, s: 1 },
        { x: 640, y: 940, kind: "yellow" as FlowerKind, s: 1 },
      ];
  const landing = flowerSpots.slice(0, 3).map((p) => flowerTop(p.x, p.y, p.s));

  // the plate's afternoon re-grade (Scene 03's colour matrix) for day light
  const plateFilter = sunset ? undefined : `url(#${ids.grade})`;
  const plateImage = <image href={staticFile(PLATE)} x={PLATE_RECT.x} y={PLATE_RECT.y} width={PLATE_RECT.w} height={PLATE_RECT.h} preserveAspectRatio="xMidYMid slice" filter={plateFilter} />;
  const gradeDef = (
    <filter id={ids.grade} colorInterpolationFilters="sRGB">
      <feColorMatrix type="hueRotate" values="10" />
      <feColorMatrix type="saturate" values="0.55" />
      <feComponentTransfer>
        <feFuncR type="linear" slope="1.0" intercept="0.03" />
        <feFuncG type="linear" slope="1.0" intercept="0.02" />
        <feFuncB type="linear" slope="0.94" intercept="0.0" />
      </feComponentTransfer>
    </filter>
  );
  const treeImage = tree ? (
    <g filter={sunset ? `url(#${ids.treeDusk})` : undefined}>
      <GhibliCutout file={JAMUN} anchor={JAMUN_ANCHOR} x={tree.x} y={tree.y} targetHeight={tree.h} />
    </g>
  ) : null;

  // edge plants along the near shore (kept off Balak's x so nothing stands behind his face)
  const edgeClumps = [
    { x: -60, kind: "reeds" as const, s: 1.1 },
    { x: 260, kind: "hyacinth" as const, s: 0.9 },
    { x: 470, kind: "reeds" as const, s: 1 },
    { x: 980, kind: "kalmi" as const, s: 0.9, dir: -1 },
    { x: 1250, kind: "reeds" as const, s: 0.9 },
    { x: 2060, kind: "reeds" as const, s: 1.1 },
    { x: 2230, kind: "hyacinth" as const, s: 0.9 },
  ]
    .filter((c) => !nearBalak(c.x, 120))
    .map((c, i) => ({ ...c, y: ep05RiverBankEdgeY(c.x) - 2, seed: 31 + i * 7 }));
  const lilies = [
    ...pondLilyCluster(130, ep05RiverBankEdgeY(130) - 14, 150, 9, 3, 11, 0.5),
    ...pondLilyCluster(720, ep05RiverBankEdgeY(720) - 12, 190, 11, 7, 12, 0.55),
    ...pondLilyCluster(1120, ep05RiverBankEdgeY(1120) - 14, 120, 7, 11, 11, 0.5),
    ...pondLilyCluster(1960, ep05RiverBankEdgeY(1960) - 14, 170, 9, 13, 12, 0.5),
    ...pondLilyCluster(420, 812, 90, 5, 17, 8, 0.4),
  ]
    .filter((L) => !nearBalak(L.x, 90))
    .sort((a, b) => a.y - b.y);
  const kash = [
    { x: -150, s: 1.15, seed: 2 },
    { x: 360, s: 0.95, seed: 5 },
    { x: 880, s: 1.05, seed: 9 },
    { x: 1150, s: 0.9, seed: 12 },
    { x: 2200, s: 1.2, seed: 15 },
  ].filter((k) => !nearBalak(k.x, 200) && !(tree && Math.abs(k.x - tree.x) < 180));
  const coverPatches = [
    { x: -120, w: 300 },
    { x: 260, w: 260 },
    { x: 640, w: 300 },
    { x: 1020, w: 260 },
    { x: 1360, w: 220 },
    { x: 1720, w: 240 },
    { x: 2100, w: 300 },
  ]
    .filter((p) => !nearBalak(p.x, 110))
    .map((p, i) => ({ x: p.x, y: ep05RiverBankEdgeY(p.x) + 22, w: p.w, s: 0.95, ferns: 1, flowers: 5, seed: 41 + i * 9 }));

  return (
    <>
      {/* 1) the plate: sky, far banks and the painted water */}
      <GhibliLayer depth={1}>
        <defs>{gradeDef}</defs>
        {plateImage}
      </GhibliLayer>

      {/* 2) water, bank, tree, the figures and the foreground: one depth-1 layer so nothing slides against the plate */}
      <GhibliLayer depth={1}>
        <defs>
          {gradeDef}
          <clipPath id={ids.water}>
            <path d={WATER_PATH} />
          </clipPath>
          <clipPath id={ids.bank}>
            <path d={BANK_PATH} />
          </clipPath>
          <filter id={ids.dress} x="-5%" y="-30%" width="110%" height="140%" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={pal.dressing} />
          </filter>
          <filter id={ids.treeDusk} x="-5%" y="-5%" width="110%" height="110%">
            <feColorMatrix type="matrix" values="0.24 0.05 0.03 0 0.08  0.04 0.17 0.04 0 0.045  0.06 0.06 0.21 0 0.085  0 0 0 1 0" />
          </filter>
          <linearGradient id={`${ids.tileMask}-g`} gradientUnits="userSpaceOnUse" x1={880} y1={0} x2={1040} y2={0}>
            <stop offset={0} stopColor="#fff" stopOpacity={0} />
            <stop offset={1} stopColor="#fff" stopOpacity={1} />
          </linearGradient>
          <mask id={ids.tileMask} maskUnits="userSpaceOnUse" x={860} y={800} width={1520} height={560}>
            <rect x={860} y={800} width={1520} height={560} fill={`url(#${ids.tileMask}-g)`} />
          </mask>
          <linearGradient id={ids.bankDusk} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2a774" stopOpacity={0.5} />
            <stop offset="35%" stopColor="#8a5068" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#3c2236" stopOpacity={0.78} />
          </linearGradient>
        </defs>

        {/* the far banks' painted reflections, now rippling with the current */}
        <PondReflection waterY={664} lifeF={lifeF} x0={-360} x1={900} depth={150} fadeIn={10} fadeOut={30} mirror={false} opacity={1} tint={pal.reflTint} tintAmount={0.06} darken={1} ripple={3.6} wavelength={1.1} speed={0.4} blur={0} octaves={1} seed={9}>
          {plateImage}
        </PondReflection>
        <PondReflection waterY={690} lifeF={lifeF} x0={1240} x1={2360} depth={150} fadeIn={12} fadeOut={30} mirror={false} opacity={1} tint={pal.reflTint} tintAmount={0.06} darken={1} ripple={3.6} wavelength={1.1} speed={0.4} blur={0} octaves={1} seed={13}>
          {plateImage}
        </PondReflection>

        {/* the jamun tree's crown reflected in the water beside the trunk (soft, faded, rippling, offset by the flow) */}
        {tree && (
          <PondReflection
            waterY={ep05RiverBankEdgeY(tree.x) - 0.2 * tree.h}
            lifeF={lifeF}
            x0={tree.x - tree.h * 0.75}
            x1={tree.x + tree.h * 0.6}
            depth={0.36 * tree.h}
            fadeIn={28}
            clip={WATER_PATH}
            opacity={sunset ? 0.3 : 0.26}
            tint={pal.reflTint}
            tintAmount={0.45}
            darken={0.85}
            ripple={6}
            wavelength={1.2}
            speed={0.5}
            blur={1.2}
            octaves={1}
            seed={21}
          >
            <g transform="translate(14 0)">{treeImage}</g>
          </PondReflection>
        )}

        <RiverSurface lifeF={lifeF} pal={pal} sunset={sunset} dusk={dk} clipId={ids.water} />

        {/* far and mid river life */}
        <FarSailBoat x={wrap(-300 + lifeF * 0.12 + 1100, -300, 2300)} y={642} s={0.62} lifeF={lifeF} pal={pal} />
        <g clipPath={`url(#${ids.water})`}>
          <PondFishRings region={{ x: 160, y: 736, w: 1200, h: 90 }} lifeF={lifeF} slots={2} period={170} s={0.75} squash={0.25} seed={23} />
          <FloatingLeaves lifeF={lifeF} />
          <CormorantDiver lifeF={lifeF} pal={pal} />
          <RiverGeese lifeF={lifeF} pal={pal} />
          {tree && <PondFloatingPetals region={{ x: tree.x - tree.h * 0.55, y: ep05RiverBankEdgeY(tree.x) - 46, w: tree.h * 0.6, h: 30 }} lifeF={lifeF} count={6} s={0.7} seed={29} />}
        </g>
        <CormorantPerched lifeF={lifeF} pal={pal} />
        <PondLilies lilies={lilies} lifeF={lifeF} s={1} />
        <PondDragonflies
          zones={[
            { x: 250, y: 790, w: 380, h: 44 },
            { x: 980, y: 800, w: 280, h: 40 },
          ]}
          lifeF={lifeF}
          s={0.75}
        />
        {sunset && (
          <>
            <GhibliBirdFlock f={lifeF} lifeF={lifeF} start={0} dur={300} from={{ x: 2050, y: 250 }} to={{ x: 250, y: 120 }} count={7} formation="v" s={0.8} loop />
            <GhibliBirdFlock f={lifeF} lifeF={lifeF} start={140} dur={340} from={{ x: 2100, y: 360 }} to={{ x: 500, y: 230 }} count={4} formation="loose" s={0.6} loop />
          </>
        )}

        {/* the near bank: the painted floor in an organic cut, no banana leaves */}
        <g clipPath={`url(#${ids.bank})`}>
          <FloorTile x={-360} y={826} w={1400} h={520} />
          {/* the second tile overlaps the first by 160 px and fades in across it (no mirror seam, no hard joint) */}
          <g mask={`url(#${ids.tileMask})`}>
            <FloorTile x={880} y={826} w={1480} h={520} />
          </g>
          {sunset ? (
            <>
              <rect x={-360} y={820} width={2720} height={520} fill={`url(#${ids.bankDusk})`} />
              <rect x={-360} y={820} width={2720} height={520} fill="#2a1626" opacity={0.16 + 0.24 * dk} />
            </>
          ) : (
            <rect x={-360} y={820} width={2720} height={520} fill="#f3e2b0" opacity={0.08} />
          )}
          {/* the damp lip: darker earth right at the water */}
          <path d={BANK_TOP_D} stroke="#4a3a24" strokeWidth={10} fill="none" opacity={0.22} transform="translate(0 5)" />
        </g>
        {/* water lapping at the lip: short bright arcs coming and going */}
        <g fill="none" stroke={pal.edgeLight} strokeLinecap="round">
          {Array.from({ length: 30 }, (_, i) => {
            const x = -300 + i * 90 + hash(i * 3.3) * 50;
            const y = ep05RiverBankEdgeY(x);
            const ph = (lifeF * 0.025 + hash(i * 5.1)) % 1;
            const off = ph * 7;
            const a = Math.sin(ph * Math.PI) * (sunset ? 0.55 - 0.25 * dk : 0.6);
            const w = 26 + hash(i * 7.7) * 30;
            return <path key={i} d={`M ${n1(x - w / 2)} ${n1(y - 3 - off)} Q ${n1(x)} ${n1(y - 5 - off)} ${n1(x + w / 2)} ${n1(y - 3 - off)}`} strokeWidth={1.2} opacity={n2(a)} />;
          })}
        </g>
        <path d={BANK_TOP_D} stroke={pal.edgeLight} strokeWidth={2} fill="none" opacity={0.45} />
        <path d={BANK_TOP_D} stroke={INK} strokeWidth={1.1} fill="none" opacity={0.45} transform="translate(0 2)" />

        {/* green, flowery bank dressing (warmed for the sunset) */}
        <g filter={sunset ? `url(#${ids.dress})` : undefined}>
          <PondEdgePlants clumps={edgeClumps} lifeF={lifeF} />
          <PondBankGroundCover patches={coverPatches} lifeF={lifeF} />
          {kash.map((k) => (
            <KashClump key={k.seed} x={k.x} y={ep05RiverBankEdgeY(k.x) + 14} s={k.s} lifeF={lifeF} seed={k.seed} plume={sunset ? "#f8dcc4" : "#f7f3ea"} />
          ))}
        </g>

        {/* a meadow of small wildflowers across the bank (nearer rows larger), kept clear of Balak */}
        <g filter={sunset ? `url(#${ids.dress})` : undefined}>
          {MEADOW.filter((m) => !nearBalak(m.x, 150) && !(tree && Math.abs(m.x - tree.x) < 0.14 * tree.h && m.y < tree.y + 20)).map((m, i) => (
            <FlowerClump key={i} x={m.x} y={m.y} s={m.s} lifeF={lifeF} seed={i * 7 + 101} kind={m.kind} />
          ))}
        </g>

        {/* the jamun tree on the bank, its base in the grass */}
        {tree && (
          <>
            <ContactShadow x={tree.x} y={tree.y + 2} rx={0.17 * tree.h} ry={0.02 * tree.h} opacity={0.3} castStretch={1.2} />
            {treeImage}
            <g filter={sunset ? `url(#${ids.dress})` : undefined}>
              <GhibliGroundCover x={tree.x} y={tree.y + 4} w={0.3 * tree.h} s={0.9} lifeF={lifeF} preset="grove" litter />
            </g>
          </>
        )}

        {/* the figures */}
        <GhibliCharFilterDefs f={lifeF} />
        {children}

        {/* foreground: flowers at Balak's sides, butterflies, grass at the bottom corners */}
        <g filter={sunset ? `url(#${ids.dress})` : undefined}>
          {flowerSpots.map((p, i) => (
            <FlowerClump key={i} x={p.x} y={p.y} s={p.s} lifeF={lifeF} seed={i * 13 + 5} kind={p.kind} />
          ))}
          <PondBankGroundCover
            patches={[
              { x: -140, y: 1100, w: 380, s: 1.6, ferns: 2, flowers: 6, seed: 71 },
              { x: 2080, y: 1110, w: 380, s: 1.6, ferns: 2, flowers: 6, seed: 83 },
            ]}
            lifeF={lifeF}
            shadows={false}
          />
          <KashClump x={-230} y={1110} s={1.7} lifeF={lifeF} seed={91} plume={sunset ? "#f8dcc4" : "#f7f3ea"} />
          <KashClump x={2210} y={1120} s={1.7} lifeF={lifeF} seed={97} plume={sunset ? "#f8dcc4" : "#f7f3ea"} />
          <RiverButterflies flowers={landing.slice(0, sunset ? 2 : 3)} lifeF={lifeF} s={1.1 * bk} awayFromX={balak?.x} />
        </g>
      </GhibliLayer>
    </>
  );
};
