/**
 * Cinema-grade rural Bengal morning courtyard for the seated-gesture library.
 * Multiplane sky → far canopy → softly out-of-focus courtyard veranda, tulsi mancha & palms →
 * overhanging mango boughs & golden sunbeams → woven Bengali madur mat on dappled courtyard earth →
 * terracotta pitcher, flower basket, drifting shiuli petals & soft foreground bokeh.
 */
import React from "react";
import { BN_FONT } from "../../cinematic/fonts";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliLayer,
  GrassField,
  PRELOAD,
} from "../DepthKit";
import {
  GhibliForegroundBokeh,
  GhibliGrade,
  GhibliPreload,
  GhibliStage,
} from "../../ghibli_pipeline/GhibliStage";
import { SvgSky, SvgFarCanopy } from "../SvgNature";
import { clamp, hash, lerp } from "../../cinematic/core/anim";
import { ghibliEase } from "../../ghibli_pipeline/core/ghibliActing";

export const GESTURE_FLOOR = 864;

/** Smooth, breathing cinematic portrait camera — zero shake, zero roll. */
export function gestureCinemaCam(lifeF: number, close?: boolean, totalFrames = 576) {
  const u = clamp(lifeF / Math.max(1, totalFrames), 0, 1);
  const ease = ghibliEase(u, 0.04, 0.04);
  // Subtle organic breathing drift (very slow, calm cinema glide)
  const driftX = Math.sin(lifeF * 0.0085) * (close ? 10 : 18);
  const driftY = Math.cos(lifeF * 0.0065) * (close ? 3.5 : 5);
  const breathZoom = Math.sin(lifeF * 0.011) * 0.012;
  if (close) {
    return {
      x: lerp(-12, 14, ease) + driftX,
      y: lerp(68, 56, ease) + driftY,
      zoom: lerp(1.38, 1.5, ease) + breathZoom,
      roll: 0,
    };
  }
  return {
    x: lerp(-16, 20, ease) + driftX,
    y: lerp(48, 38, ease) + driftY,
    zoom: lerp(1.2, 1.32, ease) + breathZoom,
    roll: 0,
  };
}

/** Softly out-of-focus rural Bengal veranda, tulsi mancha & coconut palms for cinematic depth. */
const CourtyardBackdrop: React.FC<{ f: number }> = ({ f }) => {
  const palmSway = Math.sin(f * 0.022) * 2.2;
  const bananaSway = Math.sin(f * 0.026 + 1.3) * 1.8;
  return (
    <g pointerEvents="none">
      {/* Soft distant banana grove & coconut palms behind the courtyard */}
      <g transform={`translate(285, 555) rotate(${(palmSway * 0.6).toFixed(2)} 0 0)`} opacity={0.78}>
        <path d="M 0 0 Q -18 -130 -44 -285" stroke="#5d5342" strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M -2 0 Q -20 -130 -46 -285" stroke="#85755e" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
        {[
          [-44, -285, -145, -310, -210, -255],
          [-44, -285, -120, -345, -175, -335],
          [-44, -285, -30, -365, 20, -355],
          [-44, -285, 45, -330, 115, -285],
          [-44, -285, 30, -295, 92, -238],
          [-44, -285, -108, -275, -155, -210],
        ].map(([x0, y0, cx, cy, x1, y1], idx) => (
          <path
            key={`p1-${idx}`}
            d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1} Q ${cx - 8} ${cy + 18} ${x0} ${y0 + 6} Z`}
            fill={idx % 2 === 0 ? "#487439" : "#5d8b46"}
          />
        ))}
      </g>

      <g transform={`translate(1640, 565) rotate(${(-palmSway * 0.7).toFixed(2)} 0 0)`} opacity={0.74}>
        <path d="M 0 0 Q 22 -140 52 -300" stroke="#5c5140" strokeWidth={16} fill="none" strokeLinecap="round" />
        {[
          [52, -300, -45, -330, -110, -280],
          [52, -300, -15, -370, -60, -360],
          [52, -300, 75, -375, 130, -345],
          [52, -300, 145, -330, 210, -270],
          [52, -300, 120, -290, 175, -225],
          [52, -300, -10, -292, -55, -228],
        ].map(([x0, y0, cx, cy, x1, y1], idx) => (
          <path
            key={`p2-${idx}`}
            d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1} Q ${cx + 6} ${cy + 18} ${x0} ${y0 + 6} Z`}
            fill={idx % 2 === 0 ? "#456e38" : "#5c8846"}
          />
        ))}
      </g>

      {/* Left mid-ground: Rural Bengal thatched mud-plaster veranda (Ujanchar / Baidik Bari vernacular) */}
      <g transform="translate(80, 468)" opacity={0.86}>
        {/* Ground shadow under veranda */}
        <ellipse cx={275} cy={176} rx={290} ry={22} fill="#3d4928" opacity={0.28} />
        {/* Raised mud plinth (দাওয়া) */}
        <path d="M 10 140 L 535 140 L 548 175 L -2 175 Z" fill="#c9ad82" />
        <path d="M 10 140 L 535 140 L 538 148 L 8 148 Z" fill="#dfc79e" />
        <path d="M 10 162 L 544 162 L 548 175 L -2 175 Z" fill="#a88b62" opacity={0.65} />
        {/* Mud-plaster back wall in warm shade */}
        <rect x={42} y={14} width={455} height={126} fill="#bfa47c" />
        {/* Recessed wooden doorway */}
        <rect x={215} y={44} width={74} height={96} rx={2} fill="#4b3523" />
        <rect x={221} y={50} width={62} height={90} fill="#352417" />
        {/* Warm sunlit wall wash on right side */}
        <rect x={315} y={24} width={175} height={116} fill="#d7be94" opacity={0.45} />
        {/* Wooden veranda posts */}
        {[58, 188, 338, 474].map((px, idx) => (
          <g key={`post-${idx}`}>
            <rect x={px} y={10} width={14} height={132} fill="#5c412a" />
            <rect x={px + 2} y={10} width={4} height={132} fill="#7e5b3e" opacity={0.65} />
            {/* Simple wooden bracket */}
            <path d={`M ${px + 7} 26 L ${px - 10} 12 L ${px + 24} 12 Z`} fill="#4c3522" />
          </g>
        ))}
        {/* Deep eaves shadow */}
        <rect x={26} y={12} width={492} height={24} fill="#3c2a1b" opacity={0.48} />
        {/* Curved Bengali chala thatch roof */}
        <path
          d="M -24 20 Q 272 -6 566 20 L 516 -84 Q 272 -106 30 -84 Z"
          fill="#9d7b4a"
        />
        <path
          d="M -16 14 Q 272 -10 558 14 L 516 -84 Q 272 -104 30 -84 Z"
          fill="#b8945e"
          opacity={0.78}
        />
        {/* Sunlit upper thatch slope */}
        <path
          d="M 12 -46 Q 272 -70 530 -46 L 516 -84 Q 272 -106 30 -84 Z"
          fill="#d6b479"
          opacity={0.72}
        />
        {/* Thatch ridge pole */}
        <path d="M 28 -84 Q 272 -106 518 -84" stroke="#6f532e" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>

      {/* Right mid-ground: Traditional Bengal Tulsi Mancha (তুলসী মঞ্চ) & banana clump */}
      <g transform={`translate(1475, 588) rotate(${(bananaSway * 0.5).toFixed(2)} 0 0)`} opacity={0.82}>
        {[
          [-30, -20, -108, -110, -150, -68],
          [-18, -32, -62, -142, -98, -122],
          [10, -34, 48, -148, 96, -118],
          [24, -20, 108, -105, 148, -58],
        ].map(([x0, y0, cx, cy, x1, y1], idx) => (
          <path
            key={`ban-${idx}`}
            d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1} Q ${cx} ${cy + 26} ${x0} ${y0 + 12} Z`}
            fill={idx % 2 === 0 ? "#4e7c38" : "#689847"}
          />
        ))}
      </g>

      <g transform="translate(1395, 622)" opacity={0.88}>
        <ellipse cx={0} cy={14} rx={58} ry={12} fill="#3d4928" opacity={0.28} />
        {/* Stepped brick/plaster Tulsi altar */}
        <path d="M -44 10 L 44 10 L 48 16 L -48 16 Z" fill="#b48a62" />
        <rect x={-36} y={-2} width={72} height={12} fill="#cfa882" />
        <rect x={-26} y={-56} width={52} height={54} fill="#d7b48e" />
        <rect x={-26} y={-56} width={16} height={54} fill="#b8916b" opacity={0.45} />
        <rect x={-32} y={-64} width={64} height={9} rx={1} fill="#e2c39d" />
        {/* Small terracotta lamp niche */}
        <path d="M -6 -24 Q 0 -34 6 -24 L 6 -14 L -6 -14 Z" fill="#7c563a" opacity={0.75} />
        {/* Sacred Tulsi plant */}
        <g transform={`translate(0, -64) rotate(${(Math.sin(f * 0.03) * 1.4).toFixed(2)} 0 0)`}>
          <path d="M 0 0 L 0 -30 M 0 -10 L -16 -24 M 0 -14 L 16 -26" stroke="#5b432b" strokeWidth={2.5} fill="none" />
          {[
            [-14, -26, 13], [14, -28, 13], [0, -36, 15], [-9, -18, 10], [10, -18, 10], [0, -24, 12],
          ].map(([cx, cy, r], idx) => (
            <circle key={`tu-${idx}`} cx={cx} cy={cy} r={r} fill={idx % 2 === 0 ? "#3f7432" : "#568f40"} />
          ))}
        </g>
      </g>
    </g>
  );
};

/** Overhanging mango-tree foliage framing the upper corners like a natural portrait lens. */
const OverhangingCanopy: React.FC<{ f: number }> = ({ f }) => {
  const swayL = Math.sin(f * 0.024) * 1.2;
  const swayR = Math.sin(f * 0.021 + 1.8) * 1.1;
  return (
    <g pointerEvents="none">
      {/* Upper-left mango bough reaching gently into the zoomed portrait frame */}
      <g transform={`translate(220, 145) rotate(${swayL.toFixed(2)} 0 0)`}>
        <path d="M -80 15 Q 95 25 255 98" stroke="#4a3622" strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M 65 32 Q 165 55 235 128" stroke="#584129" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[
          [-15, -5, 118, 66, "#2c5422"],
          [105, 16, 122, 70, "#3a6b2b"],
          [225, 58, 98, 56, "#4d8036"],
          [305, 102, 74, 42, "#5f9342"],
          [48, 72, 98, 52, "#325e26"],
          [168, 96, 84, 46, "#437430"],
        ].map(([cx, cy, rx, ry, fill], idx) => (
          <ellipse key={`cl-${idx}`} cx={cx as number} cy={cy as number} rx={rx as number} ry={ry as number} fill={fill as string} opacity={0.86} />
        ))}
        {/* Sunlit hanging mango leaf clusters */}
        {Array.from({ length: 12 }, (_, i) => {
          const lx = 20 + i * 26;
          const ly = 36 + hash(i + 3) * 105;
          const rot = 145 + hash(i + 9) * 55;
          return (
            <path
              key={`ml-${i}`}
              d="M 0 0 Q 9 -14 0 -36 Q -9 -14 0 0 Z"
              fill={i % 3 === 0 ? "#8db757" : "#689842"}
              opacity={0.76}
              transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
            />
          );
        })}
      </g>

      {/* Upper-right mango bough */}
      <g transform={`translate(1700, 150) rotate(${swayR.toFixed(2)} 0 0)`}>
        <path d="M 80 18 Q -95 28 -240 94" stroke="#4a3622" strokeWidth={14} fill="none" strokeLinecap="round" />
        {[
          [10, -4, 115, 64, "#2b5021"],
          [-110, 18, 112, 64, "#39682a"],
          [-220, 62, 88, 50, "#4c7f36"],
          [-62, 74, 92, 48, "#356128"],
        ].map(([cx, cy, rx, ry, fill], idx) => (
          <ellipse key={`cr-${idx}`} cx={cx as number} cy={cy as number} rx={rx as number} ry={ry as number} fill={fill as string} opacity={0.84} />
        ))}
      </g>
    </g>
  );
};

/** Soft volumetric golden morning sunbeams slanting across the courtyard (Gaussian-feathered). */
const MorningSunbeams: React.FC<{ f: number }> = ({ f }) => {
  const pulse = 0.88 + 0.12 * Math.sin(f * 0.025);
  return (
    <g pointerEvents="none" opacity={(0.48 * pulse).toFixed(3)}>
      <defs>
        <linearGradient id="gy-sunbeam" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8dc" stopOpacity={0.65} />
          <stop offset="50%" stopColor="#ffeaad" stopOpacity={0.26} />
          <stop offset="100%" stopColor="#ffe8a8" stopOpacity={0} />
        </linearGradient>
        <filter id="gy-beam-blur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <g filter="url(#gy-beam-blur)">
        <polygon points="210,-60 480,-60 1240,1100 880,1100" fill="url(#gy-sunbeam)" />
        <polygon points="560,-60 760,-60 1560,1100 1300,1100" fill="url(#gy-sunbeam)" opacity={0.7} />
        <polygon points="100,-60 230,-60 760,1100 540,1100" fill="url(#gy-sunbeam)" opacity={0.55} />
      </g>
    </g>
  );
};

/** Slowly drifting sunlit dust motes & falling white-orange shiuli blossoms. */
const CourtyardParticles: React.FC<{ f: number }> = ({ f }) => (
  <g pointerEvents="none">
    {/* Warm golden dust motes catching morning sun */}
    {Array.from({ length: 18 }, (_, i) => {
      const seed = i * 17 + 5;
      const baseX = 240 + hash(seed) * 1440;
      const baseY = 160 + hash(seed + 1) * 740;
      const x = baseX + Math.sin(f * 0.015 + seed) * 28 + f * (0.14 + hash(seed + 2) * 0.12);
      const y = baseY + Math.cos(f * 0.018 + seed * 1.3) * 18 - f * 0.08;
      const wx = ((x % 1960) + 1960) % 1960 - 20;
      const wy = ((y % 980) + 980) % 980;
      const r = 1.6 + hash(seed + 3) * 2.6;
      const op = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(f * 0.04 + seed));
      return (
        <circle key={`mote-${i}`} cx={wx.toFixed(1)} cy={wy.toFixed(1)} r={r.toFixed(1)} fill="#fff6d4" opacity={op.toFixed(2)} />
      );
    })}

    {/* Slow-drifting fallen shiuli (night-flowering jasmine) petals */}
    {Array.from({ length: 7 }, (_, i) => {
      const seed = i * 29 + 11;
      const cycle = 260 + Math.floor(hash(seed) * 120);
      const t = ((f + Math.floor(hash(seed + 1) * cycle)) % cycle) / cycle;
      const x = 320 + hash(seed + 2) * 1280 + Math.sin(t * Math.PI * 3 + seed) * 44;
      const y = lerp(60, GESTURE_FLOOR + 35, t);
      const rot = t * 180 + seed * 15;
      const fade = Math.min(clamp(t * 7, 0, 1), clamp((1 - t) * 5, 0, 1));
      return (
        <g key={`shiuli-fall-${i}`} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`} opacity={(0.82 * fade).toFixed(2)}>
          {/* Tiny orange tube stem */}
          <line x1={0} y1={0} x2={0} y2={5.5} stroke="#e06f2b" strokeWidth={1.6} strokeLinecap="round" />
          {/* 5 delicate white petals */}
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-3.2} rx={1.7} ry={3.2} fill="#fcfaf2" transform={`rotate(${a})`} />
          ))}
          <circle r={1.2} fill="#e67e35" />
        </g>
      );
    })}
  </g>
);

/**
 * Woven Bengali reed mat (মাদুর / আসন) over dappled packed courtyard earth.
 * Perspective-correct rectangular reed mat with woven terracotta border (পাড়),
 * soft ground contact shadow, and scattered shiuli blossoms.
 */
export const SeatedContactPad: React.FC<{ x: number; y: number; s?: number; f?: number; seed?: number }> = ({
  x,
  y,
  s = 1,
  f = 0,
  seed = 3,
}) => {
  // Perspective trapezoid corners: narrower in back (y = -24), wider in front (y = 26)
  const backX = 128;
  const frontX = 156;
  const backY = -24;
  const frontY = 26;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      {/* Soft courtyard earth bed & dappled morning canopy light */}
      <ellipse cx={0} cy={8} rx={218} ry={38} fill="#7e6c4b" opacity={0.2} />
      <ellipse cx={-12} cy={4} rx={186} ry={31} fill="#c4a678" opacity={0.44} />
      <ellipse cx={24} cy={6} rx={140} ry={22} fill="#e8d09e" opacity={0.32} />

      {/* Packed earth grit around the mat */}
      {Array.from({ length: 24 }, (_, i) => {
        const t = hash(seed + i);
        return (
          <ellipse
            key={`grit-${i}`}
            cx={(t - 0.5) * 340}
            cy={6 + (hash(seed + i * 3) - 0.5) * 44}
            rx={1.4 + hash(i) * 2.4}
            ry={0.8 + hash(i + 2) * 1.3}
            fill={i % 3 === 0 ? "#edd4a4" : "#8b6940"}
            opacity={0.45}
          />
        );
      })}

      {/* Cast shadow beneath the woven madur */}
      <path
        d={`M ${-backX - 3} ${backY + 4} L ${backX + 3} ${backY + 4} L ${frontX + 8} ${frontY + 6} Q 0 ${frontY + 11} ${-frontX - 8} ${frontY + 6} Z`}
        fill="#2d2214"
        opacity={0.28}
      />

      {/* Woven Bengali Madur (মাদুর / আসন) — clean perspective trapezoid */}
      <g>
        <path
          d={`M ${-backX} ${backY} Q 0 ${backY - 2} ${backX} ${backY} L ${frontX} ${frontY} Q 0 ${frontY + 4} ${-frontX} ${frontY} Z`}
          fill="#d9bc82"
          stroke="#8c693d"
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        {/* Warm sunlit center sheen */}
        <path
          d={`M ${-backX + 18} ${backY + 3} L ${backX - 18} ${backY + 3} L ${frontX - 20} ${frontY - 3} L ${-frontX + 20} ${frontY - 3} Z`}
          fill="#e9d19c"
          opacity={0.58}
        />
        {/* Traditional terracotta-red woven side borders (পাড়) cleanly following mat edges */}
        <polygon
          points={`${-backX + 6},${backY + 1} ${-backX + 18},${backY + 1} ${-frontX + 21},${frontY - 1} ${-frontX + 7},${frontY - 1}`}
          fill="#9e3d28"
          opacity={0.78}
        />
        <polygon
          points={`${backX - 18},${backY + 1} ${backX - 6},${backY + 1} ${frontX - 7},${frontY - 1} ${frontX - 21},${frontY - 1}`}
          fill="#9e3d28"
          opacity={0.78}
        />
        {/* Fine woven reed ribs across the mat */}
        {[-18, -12, -6, 0, 6, 12, 18, 22].map((ry, idx) => {
          const u = (ry - backY) / (frontY - backY);
          const halfW = lerp(backX, frontX, u) - 8;
          return (
            <line
              key={`rib-${idx}`}
              x1={(-halfW).toFixed(1)}
              y1={ry}
              x2={halfW.toFixed(1)}
              y2={ry}
              stroke={idx % 2 === 0 ? "#b8955a" : "#ebd6a7"}
              strokeWidth={1.0}
              opacity={0.55}
            />
          );
        })}
        {/* Subtle center weave seam */}
        <line x1={0} y1={backY + 1} x2={0} y2={frontY + 1} stroke="#9e7a47" strokeWidth={0.85} opacity={0.32} />
      </g>

      {/* Soft grass tufts framing the outer edges of the earth patch */}
      {Array.from({ length: 14 }, (_, i) => {
        const left = i % 2 === 0;
        const u = Math.floor(i / 2) / 7;
        const bx = left ? -164 - u * 48 : 158 + u * 50;
        const by = 4 + (hash(seed + i) - 0.5) * 14;
        const sway = Math.sin((f + i * 7) * 0.036) * 1.9;
        return (
          <g key={`g-${i}`} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}>
            {[-2, -1, 0, 1, 2].map((k) => (
              <path
                key={k}
                d={`M ${k * 2.6} 2 Q ${k * 3.4 + sway} ${-9 - Math.abs(k)} ${k * 5 + sway * 1.15} ${-16 - Math.abs(k) * 2}`}
                fill="none"
                stroke={k % 2 ? "#7aa047" : "#557d30"}
                strokeWidth={1.65}
                strokeLinecap="round"
                opacity={0.82}
              />
            ))}
          </g>
        );
      })}

      {/* Scattered fallen shiuli blossoms (white petals + orange stem) around the mat */}
      {[
        [-132, 16], [-104, 21], [-172, 6], [116, 18], [148, 12], [174, 20], [66, 23], [-56, 24],
      ].map(([fx, fy], i) => (
        <g key={`shiuli-${i}`} transform={`translate(${fx}, ${fy}) rotate(${i * 37})`} opacity={0.92}>
          <line x1={0} y1={0} x2={0} y2={4.5} stroke="#df6c28" strokeWidth={1.4} strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-2.6} rx={1.6} ry={2.8} fill="#fdfaf2" transform={`rotate(${a})`} />
          ))}
          <circle r={1.1} fill="#e57b32" />
        </g>
      ))}
    </g>
  );
};

/**
 * Extra cloth/foot contact occlusion drawn on the madur under SeatedChild —
 * single soft radial-feathered ambient shadow so Balak sits with natural weight on the mat.
 */
export const SeatedClothFootAccents: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({
  x,
  y,
  s = 1,
  f = 0,
}) => {
  const breath = Math.sin(f * 0.042) * 0.6;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <defs>
        <radialGradient id="gy-seat-ao" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#463118" stopOpacity={0.34} />
          <stop offset="58%" stopColor="#5a4122" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#5a4122" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={breath * 0.3} cy={3} rx={88} ry={13.5} fill="url(#gy-seat-ao)" />
    </g>
  );
};

/** Authentic Bengali courtyard props beside Balak: terracotta water pitcher, brass ghoti, and flower basket (সাজি). */
export const GestureYardDressing: React.FC<{ f: number; floor?: number }> = ({ f, floor = GESTURE_FLOOR }) => (
  <g pointerEvents="none">
    {/* Right side: Brass water ghoti (ঘটি) & small terracotta pitcher (কলসী) */}
    <g transform={`translate(1255, ${floor + 6})`}>
      <ellipse cx={0} cy={4} rx={52} ry={10} fill="#3a2d1a" opacity={0.24} />
      {/* Terracotta pitcher */}
      <g transform="translate(18, 0)">
        <ellipse cx={0} cy={-26} rx={24} ry={25} fill="#b8643c" />
        <ellipse cx={-6} cy={-32} rx={11} ry={14} fill="#d48358" opacity={0.62} />
        <ellipse cx={8} cy={-20} rx={12} ry={14} fill="#8a4424" opacity={0.35} />
        {/* Pitcher neck & flared rim */}
        <path d="M -9 -48 Q -6 -58 -13 -64 L 13 -64 Q 6 -58 9 -48 Z" fill="#a85732" />
        <ellipse cx={0} cy={-64} rx={13} ry={3.4} fill="#7a3a1e" stroke="#d4845a" strokeWidth={1.2} />
      </g>
      {/* Small brass ghoti beside it */}
      <g transform="translate(-26, 2)">
        <ellipse cx={0} cy={-14} rx={14} ry={13} fill="#c99b3b" />
        <ellipse cx={-4} cy={-17} rx={5.5} ry={7} fill="#f0d27a" opacity={0.7} />
        <path d="M -6 -25 Q -4 -31 -9 -35 L 9 -35 Q 4 -31 6 -25 Z" fill="#b8892e" />
        <ellipse cx={0} cy={-35} rx={9} ry={2.4} fill="#8a621c" stroke="#edd078" strokeWidth={1} />
      </g>
    </g>

    {/* Left side: Woven bamboo flower basket (ফুলের সাজি) with fresh red jaba & white shiuli */}
    <g transform={`translate(668, ${floor + 10})`}>
      <ellipse cx={0} cy={5} rx={44} ry={9} fill="#3a2d1a" opacity={0.24} />
      {/* Woven basket bowl */}
      <path d="M -32 -16 Q -28 4 0 5 Q 28 4 32 -16 Z" fill="#c79e5e" stroke="#7d5d30" strokeWidth={1.3} />
      <path d="M -28 -8 Q 0 -2 28 -8" fill="none" stroke="#9b763f" strokeWidth={1.2} />
      <path d="M -22 -2 Q 0 3 22 -2" fill="none" stroke="#9b763f" strokeWidth={1.1} />
      <ellipse cx={0} cy={-16} rx={32} ry={7.5} fill="#8d6836" stroke="#dfc082" strokeWidth={1.6} />
      {/* Green bel leaves & red hibiscus (জবা) + shiuli flowers tucked inside */}
      <ellipse cx={-14} cy={-19} rx={10} ry={5} fill="#467834" transform="rotate(-18 -14 -19)" />
      <ellipse cx={16} cy={-18} rx={9} ry={4.5} fill="#52873d" transform="rotate(20 16 -18)" />
      {[
        [-10, -21, "#d93b34"],
        [8, -22, "#e34a3f"],
        [-1, -24, "#cf2f2a"],
      ].map(([fx, fy, col], idx) => (
        <g key={`jb-${idx}`} transform={`translate(${fx as number}, ${fy as number})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-4} rx={3.4} ry={4.6} fill={col as string} transform={`rotate(${a})`} />
          ))}
          <circle r={1.8} fill="#f2cf5c" />
        </g>
      ))}
      {[-18, 0, 18, 12].map((sx, idx) => (
        <g key={`bs-${idx}`} transform={`translate(${sx}, ${-17 - (idx % 2) * 3})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-2.2} rx={1.4} ry={2.4} fill="#fdfaf2" transform={`rotate(${a})`} />
          ))}
          <circle r={1} fill="#e06f2b" />
        </g>
      ))}
    </g>

    {/* Subtle living foreground grass edge at lower corners */}
    {[
      [190, floor + 58, 1.15],
      [1720, floor + 62, 1.2],
    ].map(([gx, gy, gs], idx) => {
      const sway = Math.sin(f * 0.03 + idx * 2) * 2.4;
      return (
        <g key={`fg-tuft-${idx}`} transform={`translate(${gx}, ${gy}) scale(${gs})`} opacity={0.72}>
          {[-4, -2, 0, 2, 4].map((k) => (
            <path
              key={k}
              d={`M ${k * 7} 10 Q ${k * 9 + sway} -24 ${k * 13 + sway * 1.4} ${-48 - Math.abs(k) * 5}`}
              fill="none"
              stroke={k % 2 === 0 ? "#4a732a" : "#67923c"}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    })}
  </g>
);

export const GestureYardShell: React.FC<{
  lifeF: number;
  bn: string;
  en: string;
  phase?: string;
  /** tighter framing so hands/feet/cloth read at place-asset standard */
  close?: boolean;
  totalFrames?: number;
  children: React.ReactNode;
}> = ({ lifeF, bn, en, phase, close, totalFrames = 576, children }) => {
  const cam = gestureCinemaCam(lifeF, close, totalFrames);

  return (
    <GhibliStage cam={cam} background="#c5e3b8" stable>
      <GhibliPreload files={PRELOAD} />
      <GhibliLayer depth={0.08} parallaxDrift={0.005} extraBlur={0.5}>
        <SvgSky kind="morning" f={lifeF} />
      </GhibliLayer>
      <GhibliLayer depth={0.12} extraBlur={2.8} parallaxDrift={0.025}>
        <SvgFarCanopy y={195} f={lifeF} seed={4} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.2} extraBlur={1.8} parallaxDrift={0.022}>
        <SvgFarCanopy y={278} f={lifeF} seed={12} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.24} extraBlur={1.4} parallaxDrift={0.014}>
        <GrassField y={425} h={620} f={lifeF} seed={5} kind="yard" />
      </GhibliLayer>
      <GhibliLayer depth={0.34} parallaxDrift={0.032}>
        <GhibliBirdFlock
          f={lifeF}
          lifeF={lifeF}
          start={18}
          dur={110}
          from={{ x: -60, y: 165 }}
          to={{ x: 1980, y: 140 }}
          count={4}
          formation="loose"
          loop
          s={0.62}
        />
      </GhibliLayer>
      {/* Softly out-of-focus rural Bengal veranda, tulsi mancha & palms */}
      <GhibliLayer depth={0.42} extraBlur={2.1} parallaxDrift={0.018}>
        <CourtyardBackdrop f={lifeF} />
      </GhibliLayer>
      <GhibliLayer depth={0.62}>
        <GhibliAtmosphericHaze f={lifeF} intensity={0.62} seed={8} />
      </GhibliLayer>
      {/* Soft overhanging mango boughs framing top corners */}
      <GhibliLayer depth={0.78} extraBlur={1.4} parallaxDrift={0.012}>
        <OverhangingCanopy f={lifeF} />
      </GhibliLayer>
      {/* Volumetric morning sunbeams behind/around Balak */}
      <GhibliLayer depth={0.86}>
        <MorningSunbeams f={lifeF} />
      </GhibliLayer>
      {/* Hero plane: Balak on woven madur + courtyard props */}
      {children}
      {/* Drifting golden dust motes & falling shiuli blossoms */}
      <GhibliLayer depth={1.08}>
        <CourtyardParticles f={lifeF} />
      </GhibliLayer>
      <GhibliLayer depth={1.24} extraBlur={3.2}>
        <GhibliForegroundBokeh f={lifeF} zoom={cam.zoom} />
      </GhibliLayer>
      <GhibliGrade warmth={0.34} vignette={0.38} bloomAt={[24, 14]} paperOpacity={0.22} />

      {/* Clean, refined cinematic title badge (never collides with sky sun) */}
      <div
        style={{
          position: "absolute",
          left: 26,
          bottom: 24,
          zIndex: 40,
          padding: "10px 18px 11px",
          borderRadius: 12,
          background: "rgba(252, 245, 232, 0.78)",
          border: "1px solid rgba(132, 98, 60, 0.28)",
          boxShadow: "0 6px 20px rgba(34, 24, 12, 0.16)",
          backdropFilter: "blur(6px)",
          maxWidth: 740,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: BN_FONT,
            fontSize: 25,
            fontWeight: 700,
            color: "#2a1d11",
            lineHeight: 1.2,
          }}
        >
          {bn}
        </div>
        <div
          style={{
            fontFamily: BN_FONT,
            fontSize: 14,
            color: "#523d28",
            marginTop: 2,
          }}
        >
          {en}
          {phase ? ` · ${phase}` : ""}
        </div>
      </div>
    </GhibliStage>
  );
};
