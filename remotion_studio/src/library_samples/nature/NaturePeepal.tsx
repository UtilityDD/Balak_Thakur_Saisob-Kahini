/**
 * TREE-10 অশ্বত্থ — dedicated nature asset (Nature-peepal).
 *
 * Village ashvattha, not a mango with strings:
 * - pale fluted trunk + a hall of prop-root columns under the crown
 * - wide umbrella canopy (lower, flatter than mango)
 * - heart leaves with long drip tips reading on the silhouette
 * - ঝুরি as tapered roots / planted pillars — never a wire cage
 *
 * Feet at (x, y).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { BN_FONT } from "../../cinematic/fonts";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliLayer,
  GrassField,
  PRELOAD,
  sampleCam,
} from "../DepthKit";
import {
  GhibliForegroundBokeh,
  GhibliGrade,
  GhibliPreload,
  GhibliStage,
} from "../../ghibli_pipeline/GhibliStage";
import { SvgSky, SvgFarCanopy } from "../SvgNature";
import { ClayPotRow } from "../SampleLife";
import { ShiuliShrub } from "../VillageYardLife";

type XY = { x: number; y: number; s?: number; f?: number; seed?: number };
type Cluster = { cx: number; cy: number; r: number };

/** Heart body + long শিখর drip tip — silhouette must read peepal, not mango. */
const PEEPAL_LEAF =
  "M 0 0 C 9 -16 24 -18 28 -2 C 30 10 18 16 6 12 L 1.5 44 C 1 48 -1 48 -1.5 44 L -6 12 C -18 16 -30 10 -28 -2 C -24 -18 -9 -16 0 0 Z";

const DEEP = ["#2a4424", "#314c2a", "#243c20"];
const MID = ["#3c6432", "#48723a", "#355a2c"];
const LIT = ["#5a8848", "#6a9852", "#7aa85c"];
const NEW = ["#8ab060", "#a0c070", "#b8d080"]; // young lime tips

/**
 * Umbrella crown — wider than tall, hanging lower edge.
 * Back clusters first, front last.
 */
const CROWN: Cluster[] = [
  // back ridge
  { cx: -320, cy: -480, r: 110 }, { cx: -140, cy: -560, r: 125 }, { cx: 40, cy: -590, r: 135 },
  { cx: 220, cy: -550, r: 120 }, { cx: 380, cy: -460, r: 100 },
  // mid volume
  { cx: -400, cy: -380, r: 95 }, { cx: -240, cy: -400, r: 115 }, { cx: -60, cy: -450, r: 130 },
  { cx: 120, cy: -440, r: 125 }, { cx: 300, cy: -390, r: 110 }, { cx: 440, cy: -340, r: 80 },
  // front hanging curtain
  { cx: -340, cy: -280, r: 85 }, { cx: -160, cy: -300, r: 100 }, { cx: 20, cy: -310, r: 105 },
  { cx: 200, cy: -295, r: 95 }, { cx: 360, cy: -270, r: 78 },
  // low fringe
  { cx: -260, cy: -210, r: 60 }, { cx: -40, cy: -220, r: 70 }, { cx: 160, cy: -215, r: 65 }, { cx: 300, cy: -200, r: 55 },
];

/** Thick limbs tucked into the leaf mass — short exposed arcs only. */
const LIMBS: { d: string; w: number }[] = [
  { d: "M -28 -300 C -110 -315 -200 -310 -290 -285", w: 30 },
  { d: "M 22 -305 C 110 -322 205 -315 295 -288", w: 28 },
  { d: "M -12 -340 C -70 -400 -120 -450 -155 -490", w: 22 },
  { d: "M 14 -345 C 75 -405 130 -455 170 -490", w: 20 },
  { d: "M -18 -240 C -80 -250 -145 -245 -200 -225", w: 16 },
  { d: "M 16 -245 C 85 -258 150 -250 210 -228", w: 15 },
];

/**
 * Prop-root hall — ashvattha signature.
 * Uneven ages/spacing; thick planted pillars + thinner companions.
 */
const PROP_COLUMNS: { x: number; topY: number; botW: number; topW: number; lean?: number }[] = [
  // elders — nearly as thick as secondary trunks
  { x: -255, topY: -250, botW: 68, topW: 22, lean: -22 },
  { x: -145, topY: -280, botW: 78, topW: 26, lean: 14 },
  { x: -40, topY: -300, botW: 58, topW: 20, lean: -12 },
  { x: 70, topY: -295, botW: 72, topW: 24, lean: 18 },
  { x: 175, topY: -268, botW: 74, topW: 25, lean: -10 },
  { x: 275, topY: -240, botW: 55, topW: 18, lean: 20 },
  { x: -350, topY: -220, botW: 40, topW: 14, lean: -24 },
  { x: 365, topY: -215, botW: 38, topW: 13, lean: 22 },
  // two mid companions
  { x: -95, topY: -265, botW: 28, topW: 11, lean: 6 },
  { x: 120, topY: -275, botW: 26, topW: 10, lean: -8 },
];

/** Sparse mid hangers only — thick pillars carry the look; thin strands must not become a cage. */
const HANG_BEARDS: { x: number; y: number; len: number; strands: number }[] = [
  { x: -320, y: -245, len: 120, strands: 3 },
  { x: -220, y: -265, len: 100, strands: 2 },
  { x: -80, y: -290, len: 110, strands: 3 },
  { x: 40, y: -295, len: 95, strands: 2 },
  { x: 170, y: -270, len: 115, strands: 3 },
  { x: 280, y: -245, len: 105, strands: 2 },
  { x: 390, y: -220, len: 90, strands: 2 },
  { x: -400, y: -210, len: 85, strands: 2 },
];

function blobPath(c: Cluster, seed: number) {
  const n = 14;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.84 + hash(seed + i) * 0.22;
    // flatter ellipse for umbrella silhouette
    return [c.cx + Math.cos(a) * c.r * k, c.cy + Math.sin(a) * c.r * 0.62 * k] as const;
  });
  const mid = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  return (
    `M ${m0[0]} ${m0[1]} ` +
    pts
      .map((p, i) => {
        const m = mid(p, pts[(i + 1) % n]);
        return `Q ${p[0]} ${p[1]} ${m[0]} ${m[1]}`;
      })
      .join(" ") +
    " Z"
  );
}

/** Planted prop column — thin at the limb, thick buttressed foot, slight S-curve. */
const PropColumn: React.FC<{
  x: number; topY: number; botW: number; topW: number; lean?: number; seed: number;
}> = ({ x, topY, botW, topW, lean = 0, seed }) => {
  const tipX = x + lean;
  const midY = topY * (0.42 + hash(seed) * 0.12);
  // strong S-bend so pillars never read as fence posts
  const midX = x + lean * 0.35 + (hash(seed + 1) - 0.5) * 36;
  const mid2Y = topY * 0.16;
  const mid2X = x + lean * 0.8 + (hash(seed + 2) - 0.5) * 22;
  const ht = topW / 2;
  const hb = botW / 2;
  const body = `
    M ${(x - ht).toFixed(1)} ${topY.toFixed(1)}
    C ${(midX - ht * 1.1).toFixed(1)} ${midY.toFixed(1)}
      ${(mid2X - hb * 0.9).toFixed(1)} ${mid2Y.toFixed(1)}
      ${(tipX - hb).toFixed(1)} -6
    L ${(tipX + hb).toFixed(1)} -6
    C ${(mid2X + hb * 0.9).toFixed(1)} ${mid2Y.toFixed(1)}
      ${(midX + ht * 1.1).toFixed(1)} ${midY.toFixed(1)}
      ${(x + ht).toFixed(1)} ${topY.toFixed(1)}
    Z`;
  return (
    <g>
      <ellipse cx={tipX} cy={5} rx={botW * 1.55} ry={9} fill="#24330f" opacity={0.3} />
      <path d={body} fill="#5a4630" />
      <path d={body} fill="#3a2c1c" opacity={0.45} transform="translate(-3.5,0)" />
      <path d={body} fill="#8a7458" opacity={0.35} transform="translate(2.5,-1)" />
      <path
        d={`M ${(x - ht * 0.1).toFixed(1)} ${(topY + 8).toFixed(1)}
            C ${(midX - 1).toFixed(1)} ${midY.toFixed(1)} ${(mid2X - 1).toFixed(1)} ${mid2Y.toFixed(1)}
            ${(tipX - hb * 0.15).toFixed(1)} -8`}
        fill="none"
        stroke="#9a8868"
        strokeWidth={Math.max(2.2, topW * 0.42)}
        strokeLinecap="round"
        opacity={0.55}
      />
      <path
        d={`M ${x.toFixed(1)} ${(topY + 18).toFixed(1)}
            C ${(midX + 2).toFixed(1)} ${midY.toFixed(1)} ${(mid2X + 1).toFixed(1)} ${mid2Y.toFixed(1)}
            ${tipX.toFixed(1)} -14`}
        fill="none"
        stroke="#3a2c1c"
        strokeWidth={2.6}
        opacity={0.42}
        strokeLinecap="round"
      />
      <path
        d={`M ${(tipX - hb).toFixed(1)} -6 Q ${(tipX - hb * 1.9).toFixed(1)} 5 ${(tipX - hb * 0.25).toFixed(1)} 10
            L ${(tipX + hb * 0.25).toFixed(1)} 10 Q ${(tipX + hb * 1.9).toFixed(1)} 5 ${(tipX + hb).toFixed(1)} -6 Z`}
        fill="#7a6650"
      />
      <ellipse cx={tipX - botW * 0.12} cy={-botW * 0.25} rx={3.5 + hash(seed) * 2.5} ry={6} fill="#3a2c1c" opacity={0.3} />
    </g>
  );
};

/** Mid-air ঝুরি beard — several irregular hanging strands from one node. */
const JhuriBeard: React.FC<{
  x: number; y: number; len: number; strands: number; f: number; seed: number;
}> = ({ x, y, len, strands, f, seed }) => {
  const breeze = noise2D(`ashb-${seed}`, f * 0.045, 0.25);
  return (
    <g>
      {Array.from({ length: strands }, (_, i) => {
        const k = seed * 11 + i * 7;
        const ox = (hash(k) - 0.5) * 18;
        const startX = x + ox;
        const startY = y + hash(k + 1) * 8;
        const reach = hash(k + 2) > 0.72;
        const L = reach ? Math.abs(startY) - 8 - hash(k + 3) * 12 : len * (0.4 + hash(k + 3) * 0.55);
        const tipY = Math.min(-4, startY + L);
        const sway = breeze * (2.5 + i * 0.8) + (hash(k + 4) - 0.5) * 6;
        const midX = startX + sway * 0.5;
        const tipX = startX + sway;
        const topW = 1.6 + hash(k + 5) * 2.2;
        const botW = reach ? topW * 2.4 : topW * (0.85 + hash(k + 6) * 0.5);
        const ht = topW / 2;
        const hb = botW / 2;
        const body = `
          M ${(startX - ht).toFixed(1)} ${startY.toFixed(1)}
          C ${(midX - ht).toFixed(1)} ${((startY + tipY) * 0.5).toFixed(1)}
            ${(tipX - hb).toFixed(1)} ${((startY + tipY) * 0.78).toFixed(1)}
            ${(tipX - hb).toFixed(1)} ${tipY.toFixed(1)}
          L ${(tipX + hb).toFixed(1)} ${tipY.toFixed(1)}
          C ${(tipX + hb).toFixed(1)} ${((startY + tipY) * 0.78).toFixed(1)}
            ${(midX + ht).toFixed(1)} ${((startY + tipY) * 0.5).toFixed(1)}
            ${(startX + ht).toFixed(1)} ${startY.toFixed(1)}
          Z`;
        return (
          <g key={i}>
            <path d={body} fill="#5e4a34" opacity={0.92} />
            <path
              d={`M ${startX.toFixed(1)} ${(startY + 2).toFixed(1)} Q ${midX.toFixed(1)} ${((startY + tipY) * 0.55).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
              fill="none"
              stroke="#8a7458"
              strokeWidth={topW * 0.35}
              strokeLinecap="round"
              opacity={0.5}
            />
            {reach && <ellipse cx={tipX} cy={3} rx={hb * 1.6} ry={4} fill="#2a1c10" opacity={0.25} />}
          </g>
        );
      })}
    </g>
  );
};

export const PeepalTree: React.FC<XY & { density?: number }> = ({
  x, y, s = 1, f = 0, seed = 10, density = 1,
}) => {
  const nDeep = Math.round(18 * density);
  const nMid = Math.round(40 * density);
  const nLit = Math.round(20 * density);
  const nNew = Math.round(8 * density);

  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={10} cy={8} rx={280} ry={26} fill="#24330f" opacity={0.3} />

      {/* —— main trunk: pale fluted peepal bark (not mango brown) —— */}
      <path
        d="M -95 14 Q -60 2 -48 -55 C -36 -170 -40 -300 -50 -420 L 42 -428 C 38 -300 44 -165 55 -52 Q 66 0 105 12
           Q 58 4 36 16 Q 14 -2 -4 16 Q -28 0 -50 16 Q -70 4 -95 14 Z"
        fill="#7a6a52"
      />
      <path
        d="M 42 -428 C 38 -300 44 -165 55 -52 Q 66 0 105 12 Q 72 4 48 14 C 12 -100 4 -250 8 -424 Z"
        fill="#9a8868"
      />
      <path
        d="M -50 -420 C -40 -300 -36 -170 -48 -55 Q -60 2 -95 14 Q -58 10 -40 -6 C -14 -140 -18 -280 -28 -422 Z"
        fill="#5a4a36"
      />
      {/* fluting / ribs */}
      {[-32, -12, 6, 22].map((bx, i) => (
        <path
          key={bx}
          d={`M ${bx} ${-390 + i * 12} C ${bx + 8} -280 ${bx - 6} -160 ${bx + 4} ${-40 - i * 6}`}
          fill="none"
          stroke="#3e3224"
          strokeWidth={2.8}
          opacity={0.4}
          strokeLinecap="round"
        />
      ))}
      {/* pale plate patches on bark — soft, not a punched hole */}
      <ellipse cx={-18} cy={-180} rx={14} ry={28} fill="#b0a088" opacity={0.28} />
      <ellipse cx={16} cy={-290} rx={11} ry={20} fill="#b0a088" opacity={0.22} />
      <ellipse cx={-8} cy={-80} rx={7} ry={11} fill="#3a2c1c" opacity={0.22} />

      {/* buttress toes of main trunk */}
      <path d="M -95 12 Q -140 6 -155 14 Q -120 18 -80 16 Z" fill="#6a5a44" />
      <path d="M 105 10 Q 150 4 165 12 Q 130 16 90 14 Z" fill="#8a7858" />
      <path d="M -50 14 Q -70 22 -40 24 Q -20 18 -4 16 Z" fill="#5a4a36" />

      {/* limbs — soft, mostly swallowed by crown */}
      {LIMBS.map((b, i) => (
        <g key={`limb${i}`} opacity={0.72}>
          <path d={b.d} fill="none" stroke="#6a5840" strokeWidth={b.w} strokeLinecap="round" />
          <path
            d={b.d}
            fill="none"
            stroke="#a09070"
            strokeWidth={b.w * 0.28}
            strokeLinecap="round"
            opacity={0.45}
            transform="translate(3,-2)"
          />
        </g>
      ))}

      {/* umbrella crown first (back→front clusters) */}
      {CROWN.map((c, ci) => {
        const dx = noise2D(`ash-${seed}`, f * 0.03, ci * 0.7) * 2.4;
        const dy = noise2D(`ash-y-${seed}`, f * 0.026, ci * 0.9) * 1.5;
        const k = seed * 97 + ci * 131;
        const leaf = (
          i: number,
          tones: string[],
          spread: [number, number],
          bias: [number, number],
          tipHang = 0.75,
        ) => {
          const a = hash(k + i * 3.7) * Math.PI * 2;
          const d = spread[0] + Math.sqrt(hash(k + i * 5.3)) * (spread[1] - spread[0]);
          const px = c.cx + Math.cos(a) * c.r * d + bias[0] * c.r;
          const py = c.cy + Math.sin(a) * c.r * 0.62 * d + bias[1] * c.r;
          const rot = (Math.atan2(Math.sin(a) + tipHang, Math.cos(a)) * 180) / Math.PI + (hash(k + i) - 0.5) * 36;
          const fringe = ci >= 11;
          const sc = (fringe ? 0.95 : 0.65) + hash(k + i * 2.2) * (fringe ? 0.6 : 0.45);
          return (
            <path
              key={i}
              d={PEEPAL_LEAF}
              fill={tones[i % tones.length]}
              transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`}
            />
          );
        };
        return (
          <g key={ci} transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>
            <path d={blobPath(c, k)} fill={DEEP[ci % 3]} />
            {Array.from({ length: nDeep }, (_, i) => leaf(i, DEEP, [0.72, 1.08], [0, 0.08], 0.9))}
            {Array.from({ length: nMid }, (_, i) => leaf(i + 200, MID, [0.1, 1.0], [0.04, -0.04], 0.75))}
            {Array.from({ length: nLit }, (_, i) => leaf(i + 500, LIT, [0.05, 0.6], [0.18, -0.22], 0.55))}
            {Array.from({ length: nNew }, (_, i) => leaf(i + 800, NEW, [0.05, 0.45], [0.22, -0.3], 0.45))}
          </g>
        );
      })}

      {/* prop-root hall IN FRONT of underside — must read as thick pillars */}
      {PROP_COLUMNS.map((c, i) => (
        <PropColumn key={`pc${i}`} {...c} seed={seed + i * 17} />
      ))}
      {HANG_BEARDS.map((h, i) => (
        <JhuriBeard
          key={`hb${i}`}
          x={h.x}
          y={h.y}
          len={h.len}
          strands={h.strands}
          f={f}
          seed={seed * 19 + i * 23}
        />
      ))}

      {/* a few leaf tufts in front of pillars — depth, not a cage cover */}
      {[
        [-200, -175], [30, -190], [160, -175], [-90, -160], [250, -155],
      ].map(([tx, ty], i) => {
        const rot = -18 + hash(seed + i) * 36;
        const sc = 1.0 + hash(seed + i * 3) * 0.45;
        return (
          <g key={`tuft${i}`} transform={`translate(${tx}, ${ty}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`} opacity={0.9}>
            <ellipse cx={0} cy={0} rx={20} ry={12} fill={DEEP[i % 3]} />
            {[0, 1, 2, 3, 4].map((j) => (
              <path
                key={j}
                d={PEEPAL_LEAF}
                fill={MID[(i + j) % 3]}
                transform={`translate(${(j - 2) * 8}, ${(j % 2) * 5}) rotate(${j * 28 - 45}) scale(0.85)`}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
};

const FLOOR = 840;

/** Quiet yard — one ashvattha hero. Earth path under the prop-root hall. */
export const NatureScenePeepal: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cam = sampleCam(f, { x: 10, y: 55, zoom: 1.18 }, { truck: 28, lift: 14, push: 1.28, lookUp: 40 });

  return (
    <GhibliStage cam={cam} background="#c5e3b8" stable>
      <GhibliPreload files={PRELOAD} />
      <GhibliLayer depth={0.1} parallaxDrift={0.006} extraBlur={0.4}>
        <SvgSky kind="morning" f={f} />
      </GhibliLayer>
      <GhibliLayer depth={0.105} extraBlur={1.1} parallaxDrift={0.012}>
        <GrassField y={390} h={620} f={f} seed={3} kind="yard" />
      </GhibliLayer>
      <GhibliLayer depth={0.14} extraBlur={2.4} parallaxDrift={0.05}>
        <SvgFarCanopy y={180} f={f} seed={4} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.22} extraBlur={1.6} parallaxDrift={0.035}>
        <SvgFarCanopy y={270} f={f} seed={11} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock
          f={f}
          lifeF={f}
          start={8}
          dur={90}
          from={{ x: -60, y: 160 }}
          to={{ x: 2000, y: 120 }}
          count={5}
          formation="loose"
          loop
          s={0.75}
        />
      </GhibliLayer>
      <GhibliLayer depth={0.7}>
        <GhibliAtmosphericHaze f={f} intensity={0.75} seed={6} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={FLOOR - 10} h={250} f={f} seed={19} path={false} />
        {/* worn earth under the tree — not Sample01 door path */}
        <ellipse cx={960} cy={FLOOR + 8} rx={220} ry={48} fill="#c4a878" opacity={0.55} />
        <ellipse cx={960} cy={FLOOR + 6} rx={160} ry={32} fill="#d4b888" opacity={0.45} />
        <PeepalTree x={960} y={FLOOR} s={0.98} f={f} seed={10} density={1.1} />
        <ClayPotRow x={1200} y={FLOOR} s={0.95} seed={4} />
        <ShiuliShrub x={1260} y={FLOOR + 2} s={1.0} f={f} seed={5} />
        <ShiuliShrub x={680} y={FLOOR + 4} s={0.88} f={f} seed={6} />
      </GhibliLayer>
      <GhibliLayer depth={1.22} extraBlur={3.1}>
        <GhibliForegroundBokeh f={f} zoom={cam.zoom} />
      </GhibliLayer>
      <GhibliGrade warmth={0.3} vignette={0.34} bloomAt={[78, 18]} paperOpacity={0.26} />
      <div
        style={{
          position: "absolute",
          left: 22,
          top: 16,
          zIndex: 40,
          maxWidth: 900,
          pointerEvents: "none",
          textShadow: "0 1px 0 rgba(255,250,240,0.7)",
        }}
      >
        <div style={{ fontFamily: BN_FONT, fontSize: 28, fontWeight: 700, color: "#2a1f14", lineHeight: 1.15 }}>
          অশ্বত্থ — ছাতা-ছত্র, ঝুরির স্তম্ভ
        </div>
        <div style={{ fontFamily: BN_FONT, fontSize: 16, color: "#4a3828" }}>
          Nature-peepal · umbrella crown · prop-root hall · pale fluted bark
        </div>
      </div>
    </GhibliStage>
  );
};

export const NaturePeepalComp: React.FC = () => <NatureScenePeepal />;
