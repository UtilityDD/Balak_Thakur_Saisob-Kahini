/**
 * Place-standard yard for the seated-gesture library (Sample 1 / NatureShell craft).
 * Multiplane sky → far canopy → grass → earth seat → FG life. Not a flat paper void.
 */
import React from "react";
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
import { hash } from "../../cinematic/core/anim";

export const GESTURE_FLOOR = 860;

/** Contact grass + soft earth under a seated figure — feet and dhoti spill must meet ground. */
export const SeatedContactPad: React.FC<{ x: number; y: number; s?: number; f?: number; seed?: number }> = ({
  x, y, s = 1, f = 0, seed = 3,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
    <ellipse cx={0} cy={4} rx={168} ry={28} fill="#24330f" opacity={0.22} />
    <ellipse cx={0} cy={2} rx={140} ry={22} fill="#c4a878" opacity={0.55} />
    <ellipse cx={-8} cy={0} rx={110} ry={16} fill="#d4b888" opacity={0.4} />
    {/* packed-earth grit */}
    {Array.from({ length: 36 }, (_, i) => {
      const t = hash(seed + i);
      return (
        <ellipse
          key={i}
          cx={(t - 0.5) * 220}
          cy={(hash(seed + i * 3) - 0.5) * 28}
          rx={1.2 + hash(i) * 2.4}
          ry={0.8 + hash(i + 2) * 1.4}
          fill={i % 3 === 0 ? "#e6cc9c" : "#8c6a40"}
          opacity={0.55}
        />
      );
    })}
    {/* grass blades overlapping the feet / hem — Sample 1 grounding */}
    {Array.from({ length: 18 }, (_, i) => {
      const left = i % 2 === 0;
      const u = Math.floor(i / 2) / 9;
      const bx = left ? -95 - u * 40 : 70 + u * 48;
      const by = 2 + (hash(seed + i) - 0.5) * 10;
      const sway = Math.sin((f + i * 7) * 0.04) * 2.2;
      return (
        <g key={`g${i}`} transform={`translate(${bx}, ${by})`}>
          {[-2, -1, 0, 1, 2].map((k) => (
            <path
              key={k}
              d={`M ${k * 2.8} 2 Q ${k * 3.6 + sway} ${-10 - Math.abs(k)} ${k * 5.5 + sway * 1.2} ${-18 - Math.abs(k) * 2}`}
              fill="none"
              stroke={k % 2 ? "#7ea24a" : "#587f32"}
              strokeWidth={1.8}
              strokeLinecap="round"
              opacity={0.85}
            />
          ))}
        </g>
      );
    })}
    {/* tiny yard flowers */}
    {[
      [-70, 8], [-40, 12], [55, 10], [95, 6], [-110, 4], [120, 14],
    ].map(([fx, fy], i) => (
      <g key={`fl${i}`} transform={`translate(${fx}, ${fy})`} opacity={0.9}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={0} cy={-3} rx={2.2} ry={3.4} fill={i % 2 ? "#f5f0e8" : "#f0e090"} transform={`rotate(${a})`} />
        ))}
        <circle r={1.4} fill="#d0a040" />
      </g>
    ))}
  </g>
);

/**
 * Extra cloth/foot read helpers drawn around (not inside) SeatedChild —
 * soft hem shadow and toe contact ticks so feet don’t float on the pad.
 */
export const SeatedClothFootAccents: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({
  x, y, s = 1, f = 0,
}) => {
  const breath = Math.sin(f * 0.045) * 1.2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none" opacity={0.7}>
      {/* dhoti spill shade on earth */}
      <ellipse cx={-36 + breath * 0.3} cy={2} rx={48} ry={10} fill="#6a5840" opacity={0.18} />
      <ellipse cx={42 - breath * 0.2} cy={3} rx={40} ry={9} fill="#6a5840" opacity={0.16} />
      {/* sole contact under near/far foot zones */}
      <ellipse cx={-22} cy={6} rx={18} ry={5} fill="#3a2a18" opacity={0.2} />
      <ellipse cx={28} cy={7} rx={16} ry={4.5} fill="#3a2a18" opacity={0.18} />
    </g>
  );
};

export const GestureYardShell: React.FC<{
  lifeF: number;
  bn: string;
  en: string;
  phase?: string;
  /** tighter framing so hands/feet/cloth read at place-asset standard */
  close?: boolean;
  children: React.ReactNode;
}> = ({ lifeF, bn, en, phase, close, children }) => {
  const cam = close
    ? sampleCam(lifeF, { x: 0, y: 70, zoom: 1.42 }, { truck: 18, lift: 8, push: 1.12, lookUp: 8 })
    : sampleCam(lifeF, { x: 10, y: 40, zoom: 1.18 }, { truck: 36, lift: 10, push: 1.16, lookUp: 14 });

  return (
    <GhibliStage cam={cam} background="#c5e3b8" stable>
      <GhibliPreload files={PRELOAD} />
      <GhibliLayer depth={0.1} parallaxDrift={0.006} extraBlur={0.4}>
        <SvgSky kind="morning" f={lifeF} />
      </GhibliLayer>
      <GhibliLayer depth={0.105} extraBlur={1.1} parallaxDrift={0.012}>
        <GrassField y={390} h={620} f={lifeF} seed={5} kind="yard" />
      </GhibliLayer>
      <GhibliLayer depth={0.14} extraBlur={2.5} parallaxDrift={0.05}>
        <SvgFarCanopy y={175} f={lifeF} seed={4} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.22} extraBlur={1.5} parallaxDrift={0.035}>
        <SvgFarCanopy y={265} f={lifeF} seed={12} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.34} parallaxDrift={0.04}>
        <GhibliBirdFlock
          f={lifeF}
          lifeF={lifeF}
          start={12}
          dur={88}
          from={{ x: -40, y: 150 }}
          to={{ x: 1980, y: 130 }}
          count={4}
          formation="loose"
          loop
          s={0.7}
        />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={lifeF} intensity={0.7} seed={8} />
      </GhibliLayer>
      {children}
      <GhibliLayer depth={1.22} extraBlur={3.0}>
        <GhibliForegroundBokeh f={lifeF} zoom={cam.zoom} />
      </GhibliLayer>
      <GhibliGrade warmth={0.3} vignette={0.34} bloomAt={[76, 16]} paperOpacity={0.26} />
      <div
        style={{
          position: "absolute",
          left: 22,
          top: 16,
          zIndex: 40,
          maxWidth: 980,
          pointerEvents: "none",
          textShadow: "0 1px 0 rgba(255,250,240,0.7)",
        }}
      >
        <div style={{ fontFamily: BN_FONT, fontSize: 28, fontWeight: 700, color: "#2a1f14", lineHeight: 1.15 }}>{bn}</div>
        <div style={{ fontFamily: BN_FONT, fontSize: 16, color: "#4a3828" }}>{en}</div>
        {phase && (
          <div style={{ fontFamily: BN_FONT, fontSize: 14, color: "#6a5438", marginTop: 4 }}>phase · {phase}</div>
        )}
      </div>
    </GhibliStage>
  );
};

/** Side dressing that matches place library (pots, shiuli) without crowding the gesture. */
export const GestureYardDressing: React.FC<{ f: number; floor?: number }> = ({ f, floor = GESTURE_FLOOR }) => (
  <>
    <ClayPotRow x={1280} y={floor - 2} s={1.05} seed={4} />
    <ShiuliShrub x={1340} y={floor} s={1.05} f={f} seed={5} />
    <ShiuliShrub x={560} y={floor + 2} s={0.92} f={f} seed={6} />
  </>
);
