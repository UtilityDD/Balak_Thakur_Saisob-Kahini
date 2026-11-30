/**
 * Vedic pond ghat — Medinimandal ancestral pond.
 * Burnt-clay brick flight, lime joints, foot-worn treads, moss only at the
 * waterline, and the near pond lip. A small terracotta ancestral wing sits
 * hazy behind the landing. Not the Ujanchar mud do-chala. Not a concrete ghat,
 * not steel railings, not a painted background, not a photograph of water.
 *
 * Origin (0, 0) is the near bank. Up the screen is negative.
 * Five full-width treads. The top one is the bank, wide enough to sit on.
 * The lower courses drop straight into the pond. They are not a narrow row.
 * The waterline is local y = 48.
 *
 * Ep05SeatedBalak sits on the grass behind the flight, not on a brick:
 *   VEDIC_POND_SEAT, local to the arch.
 * World: x = archX + that x, y = archY + that y.
 * One pond only, in front of him. No second pond behind him.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { ROOM_GROUND, bricks } from "../SvgRooms";

const RISE = 30;
const TOP = 14;
const SKEW = 16;
const COUNT = 3;
/** Pond surface. Courses below this are in the water. */
const WATER_Y = 52;
const X_L = -40;
const WIDTH = 1040;
const SIT_I = -1;

type Tread = { i: number; xL: number; xR: number; yTop: number };

/** i = 0 is the first course in front of the boy. Larger i drops into the one pond. */
const treads: Tread[] = Array.from({ length: COUNT }, (_, i) => {
  const yTop = 16 + i * RISE;
  const grow = i * 8;
  return { i, yTop, xL: X_L - grow, xR: X_L + WIDTH + grow };
});

/** On the grass bank, behind the flight. Not on a brick in the water. */
export const VEDIC_POND_SEAT = { x: X_L + WIDTH / 2, y: -6 };

const topPath = (s: Tread) =>
  `M ${s.xL} ${s.yTop} L ${s.xR} ${s.yTop} L ${s.xR - SKEW} ${s.yTop - TOP} L ${s.xL - SKEW} ${s.yTop - TOP} Z`;

const endPath = (s: Tread) =>
  `M ${s.xR} ${s.yTop} L ${s.xR - SKEW} ${s.yTop - TOP} L ${s.xR - SKEW} ${s.yTop - TOP + RISE} L ${s.xR} ${s.yTop + RISE} Z`;

const leftPath = (s: Tread) =>
  `M ${s.xL} ${s.yTop} L ${s.xL - SKEW} ${s.yTop - TOP} L ${s.xL - SKEW} ${s.yTop - TOP + RISE} L ${s.xL} ${s.yTop + RISE} Z`;

/** Round arch. Vertical tangents at the springing; crown is r above it (y-down). */
const archPath = (x: number, spring: number, sill: number, r: number) => {
  const c = spring - (r * 4) / 3;
  return `M ${x} ${sill} L ${x} ${spring} C ${x} ${c} ${x + 2 * r} ${c} ${x + 2 * r} ${spring} L ${x + 2 * r} ${sill} Z`;
};

function MossClump({ x, y, s = 1, seed }: { x: number; y: number; s?: number; seed: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {Array.from({ length: 5 }, (_, i) => {
        const hx = hash(seed + i * 2.3);
        const hy = hash(seed + i * 5.1);
        return (
          <ellipse
            key={i}
            cx={(hx - 0.5) * 28}
            cy={(hy - 0.5) * 9}
            rx={5 + hx * 13}
            ry={2.4 + hy * 4.2}
            fill={i % 3 === 0 ? "#2f5a34" : i % 3 === 1 ? "#5c8a46" : "#7aaa58"}
            opacity={0.5 + hy * 0.4}
          />
        );
      })}
    </g>
  );
}

/** Small far ancestral wing: terracotta, cream bands, round brick arches, country tiles. */
function AncestralWing({ uid }: { uid: string }) {
  const arches = [-124, -8, 108];
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-plinth`}>
          <rect x={-200} y={-70} width={400} height={64} />
        </clipPath>
      </defs>
      {/* short return — the wing's depth, not a second house */}
      <path d="M 188 -250 L 262 -272 L 278 -18 L 200 0 Z" fill="#9a5840" />
      <path d="M 198 -246 L 252 -264 L 252 -228 L 198 -214 Z" fill="#c46a48" opacity={0.85} />
      {Array.from({ length: 4 }, (_, i) => (
        <path
          key={`ret${i}`}
          d={`M ${206 + i * 14} -236 q 6 -10 12 0`}
          fill="none"
          stroke="#7a3828"
          strokeWidth={2.4}
          opacity={0.7}
        />
      ))}

      {/* high brick plinth */}
      <path d="M -214 -6 L 206 -6 L 228 0 L -236 0 Z" fill="#8a4834" />
      <g clipPath={`url(#${uid}-plinth)`}>
        {bricks(-200, -70, 400, 64, 73)}
      </g>
      <rect x={-206} y={-78} width={412} height={11} fill="#e7ddd0" />
      <rect x={-206} y={-74} width={412} height={3} fill="#c4b49a" opacity={0.7} />
      <rect x={-200} y={-70} width={14} height={64} fill="#6a3424" opacity={0.28} />

      {/* terracotta wall, cream bands — not mud, not limewash bungalow */}
      <rect x={-196} y={-206} width={392} height={128} fill="#c48468" />
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse
          key={`st${i}`}
          cx={-150 + hash(80 + i) * 300}
          cy={-180 + hash(90 + i) * 80}
          rx={18 + hash(100 + i) * 28}
          ry={8 + hash(110 + i) * 10}
          fill={i % 2 ? "#a86848" : "#d09a78"}
          opacity={0.18}
        />
      ))}
      <rect x={-196} y={-132} width={392} height={8} fill="#efe6d8" />
      <rect x={-196} y={-206} width={392} height={11} fill="#efe6d8" />
      <rect x={-196} y={-206} width={10} height={128} fill="#6a3428" opacity={0.22} />

      {arches.map((ax) => (
        <g key={ax}>
          <path d={archPath(ax - 5, -158, -92, 31)} fill="#efe6d8" />
          <path d={archPath(ax, -154, -92, 26)} fill="#2c1a12" />
          <path d={archPath(ax + 4, -150, -96, 20)} fill="#3a2418" opacity={0.65} />
          <rect x={ax + 8} y={-148} width={7} height={52} fill="#f4ece0" opacity={0.18} />
          <rect x={ax} y={-96} width={52} height={6} fill="#6a4030" />
        </g>
      ))}

      {/* upper storey, smaller arches under the eaves */}
      <rect x={-186} y={-262} width={372} height={56} fill="#b87458" />
      <rect x={-186} y={-262} width={372} height={8} fill="#efe6d8" />
      {[-100, 8, 116].map((ax) => (
        <g key={`u${ax}`}>
          <path d={archPath(ax - 3, -246, -214, 18)} fill="#efe6d8" />
          <path d={archPath(ax, -244, -214, 15)} fill="#2a1810" />
        </g>
      ))}

      {/* country tile roof — low gable, not thatch, not a steel wing */}
      <path d="M -214 -262 L 4 -328 L 4 -304 L -196 -250 Z" fill="#c46248" />
      <path d="M 4 -328 L 214 -262 L 196 -250 L 4 -304 Z" fill="#9a4632" />
      <path d="M -214 -262 L 4 -328 L 214 -262 L 196 -250 L 4 -304 L -196 -250 Z" fill="none" stroke="#6a3020" strokeWidth={1.6} opacity={0.45} />
      {Array.from({ length: 14 }, (_, i) => {
        const t = i / 13;
        const y = lerp(-250, -304, t);
        const x0 = lerp(-196, 4, t);
        const x1 = lerp(-150, 4, t);
        return (
          <path
            key={`tl${i}`}
            d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y - 8} ${x1} ${y + 1}`}
            fill="none"
            stroke={i % 2 ? "#e08868" : "#8a4030"}
            strokeWidth={2.2}
            opacity={0.75}
          />
        );
      })}
      {Array.from({ length: 14 }, (_, i) => {
        const t = i / 13;
        const y = lerp(-250, -304, t);
        const x0 = lerp(196, 4, t);
        const x1 = lerp(150, 4, t);
        return (
          <path
            key={`tr${i}`}
            d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y - 7} ${x1} ${y + 1}`}
            fill="none"
            stroke="#6a3024"
            strokeWidth={2.1}
            opacity={0.8}
          />
        );
      })}
      {/* tile ends at the cut eave — the roof has thickness */}
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={`te${i}`}
          d={`M ${-188 + i * 24} -248 q 8 7 16 0 q -8 5 -16 0`}
          fill="#a84832"
          stroke="#6a3020"
          strokeWidth={0.6}
        />
      ))}
      <path d="M -8 -332 L 4 -344 L 16 -332 L 10 -308 L -2 -308 Z" fill="#a04430" />
      <path d="M -214 -270 L -196 -256 L -196 -246 L -214 -258 Z" fill="#6a3020" />
      <path d="M 214 -270 L 196 -256 L 196 -246 L 214 -258 Z" fill="#4a2418" />
    </g>
  );
}

export const VedicPondArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `vp${useId().replace(/:/g, "")}`;
  const waveY = (px: number) =>
    WATER_Y + Math.sin(px * 0.011 + f * 0.045) * 2.1 + Math.sin(px * 0.0045 + 0.8) * 1.3;
  const lipXs: number[] = [];
  for (let px = -980; px <= 2360; px += 40) lipXs.push(px);
  const waterD = [
    `M -980 ${waveY(-980).toFixed(1)}`,
    ...lipXs.map((px) => `L ${px} ${waveY(px).toFixed(1)}`),
    `L 2360 360 L -980 360 Z`,
  ].join(" ");

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a1c10" stopOpacity={0.38} />
          <stop offset="18%" stopColor="#3a1c10" stopOpacity={0} />
          <stop offset="100%" stopColor="#f0d0b0" stopOpacity={0.12} />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff0dc" stopOpacity={0.28} />
          <stop offset="55%" stopColor="#fff0dc" stopOpacity={0} />
          <stop offset="100%" stopColor="#4a2414" stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id={`${uid}-wet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c4038" stopOpacity={0} />
          <stop offset="45%" stopColor="#1c4038" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#143830" stopOpacity={0.55} />
        </linearGradient>
        <linearGradient id={`${uid}-pond`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9f6f1" />
          <stop offset="7%" stopColor="#c5e4d8" />
          <stop offset="18%" stopColor="#7eb8a8" />
          <stop offset="46%" stopColor="#3d7c70" />
          <stop offset="100%" stopColor="#163e3c" />
        </linearGradient>
        <linearGradient id={`${uid}-skyref`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4fbf8" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#f4fbf8" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-bank`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4b090" />
          <stop offset="40%" stopColor="#a88458" />
          <stop offset="100%" stopColor="#7a5a38" />
        </linearGradient>
        <filter id={`${uid}-far`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="1.15" />
        </filter>
        <filter id={`${uid}-ripple`} x="-8%" y="-30%" width="116%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.007 0.04" numOctaves="2" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id={`${uid}-pondclip`}>
          <path d={waterD} />
        </clipPath>
        {treads.map((s) => (
          <clipPath id={`${uid}-top-${s.i}`} key={`ct${s.i}`}>
            <path d={topPath(s)} />
          </clipPath>
        ))}
        {treads.map((s) => (
          <clipPath id={`${uid}-face-${s.i}`} key={`cf${s.i}`}>
            <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} />
          </clipPath>
        ))}
      </defs>

      <ContactShadow x={280} y={8} rx={640} ry={20} opacity={0.3} />
      <ellipse cx={1040} cy={6} rx={180} ry={12} fill="#1a140c" opacity={0.18} />

      {/* one wide flight in front of the boy. The courses drop into the single near pond. */}
      {treads.map((s) => {
        const wet = s.yTop + RISE > WATER_Y - 6 ? (s.yTop >= WATER_Y - RISE ? 0.85 : 0.4) : 0;
        return (
          <g key={s.i}>
            <path d={leftPath(s)} fill={s.i < 2 ? "#8a4632" : "#6a4038"} />
            <path d={endPath(s)} fill={s.i < 2 ? "#6a4038" : "#8a4632"} />
            <path d={endPath(s)} fill="#3a2014" opacity={0.18} />
            {[0.35, 0.7].map((t) => (
              <line
                key={t}
                x1={s.xR - SKEW * 0.35}
                y1={s.yTop - TOP * 0.15 + RISE * t}
                x2={s.xR - SKEW * 0.85}
                y2={s.yTop - TOP * 0.85 + RISE * t}
                stroke="#e6d2bc"
                strokeWidth={0.8}
                opacity={0.35}
              />
            ))}

            <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} fill="#c07850" />
            <g clipPath={`url(#${uid}-face-${s.i})`}>{bricks(s.xL, s.yTop, s.xR - s.xL, RISE, 20 + s.i * 3)}</g>
            <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} fill={`url(#${uid}-face)`} />
            <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} fill={`url(#${uid}-sun)`} />
            {wet > 0 && (
              <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} fill={`url(#${uid}-wet)`} opacity={wet} />
            )}
            {/* shadow directly under the nosing */}
            <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={5} fill="#3a1c10" opacity={0.4} />

            <path d={topPath(s)} fill={s.i === SIT_I ? "#e0b088" : "#d09a72"} />
            <g clipPath={`url(#${uid}-top-${s.i})`}>
              {bricks(s.xL - SKEW, s.yTop - TOP, s.xR - s.xL + SKEW, TOP, 40 + s.i)}
            </g>
            <path d={topPath(s)} fill="#fff2e0" opacity={s.i === SIT_I ? 0.16 : 0.08} />
            <path
              d={`M ${s.xL - SKEW} ${s.yTop - TOP} L ${s.xR - SKEW} ${s.yTop - TOP}`}
              stroke="#5a301c"
              strokeWidth={1.5}
              opacity={0.4}
            />
            <path
              d={`M ${s.xL + 3} ${s.yTop + 0.5} L ${s.xR - 3} ${s.yTop + 0.5}`}
              stroke="#f6e0c8"
              strokeWidth={s.i === SIT_I ? 3.4 : 2.6}
              strokeLinecap="round"
              opacity={0.75}
            />

            {/* foot wear, salt on the dry treads, chips — not a machine grid */}
            {s.i === 0 &&
              [0.3, 0.72].map((t, n) => (
                <ellipse
                  key={`salt${n}`}
                  cx={s.xL + (s.xR - s.xL) * t}
                  cy={s.yTop + 16 + n * 8}
                  rx={10 + hash(200 + s.i + n) * 12}
                  ry={4}
                  fill="#f7f1e8"
                  opacity={0.22}
                />
              ))}
            {[0.18, 0.62, 0.86].map((t, n) => {
              const h = hash(220 + s.i * 9 + n);
              if (h < 0.35 || (s.i === SIT_I && t > 0.3 && t < 0.75)) return null;
              const cx = s.xL + (s.xR - s.xL) * t;
              return (
                <path
                  key={`chip${n}`}
                  d={`M ${cx} ${s.yTop + 1} l ${5 + h * 9} 2 l ${-3} ${3 + h * 5} l ${-9} -1 Z`}
                  fill="#4a2818"
                  opacity={0.55}
                />
              );
            })}
          </g>
        );
      })}

      {/* moss only where the brick meets the water */}
      <MossClump x={760} y={16} s={0.9} seed={71} />
      <MossClump x={860} y={22} s={0.7} seed={74} />

      {/* pond — the flight runs down into this. SVG water, reflective, a few ripples. */}
      <path d={waterD} fill={`url(#${uid}-pond)`} />
      <g clipPath={`url(#${uid}-pondclip)`}>
        <path d={waterD} fill={`url(#${uid}-skyref)`} />
        <ellipse cx={-120} cy={WATER_Y + 18} rx={280} ry={10} fill="#f7fffb" opacity={0.22} />
        <ellipse cx={1500} cy={WATER_Y + 22} rx={340} ry={11} fill="#f4fbf8" opacity={0.16} />
        {/* the ghat, turned over in the water and pulled a little by the ripple */}
        <g filter={`url(#${uid}-ripple)`} opacity={0.34}>
          <g transform={`translate(0 ${WATER_Y}) scale(1 -1) translate(0 ${-WATER_Y})`}>
            {treads.filter((s) => s.yTop < WATER_Y).map((s) => (
              <g key={`rf${s.i}`}>
                <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE * 0.7} fill="#8d5340" />
                <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={4} fill="#e7d2bc" opacity={0.7} />
              </g>
            ))}
            <rect x={treads[0].xL} y={treads[0].yTop} width={treads[0].xR - treads[0].xL} height={10} fill="#c48468" />
          </g>
        </g>
        <ellipse cx={-200} cy={WATER_Y + 70} rx={90} ry={16} fill="#6a4034" opacity={0.12} />
        {([
          { x: -260, y: 72, rx: 28 },
          { x: 160, y: 118, rx: 16 },
          { x: 430, y: 64, rx: 22 },
          { x: 1180, y: 96, rx: 36 },
          { x: 1680, y: 58, rx: 20 },
          { x: 1960, y: 130, rx: 26 },
        ] as const).map((rip, i) => {
          const show = 0.5 + 0.5 * Math.sin(f * 0.08 + i * 1.7);
          if (show < 0.42) return null;
          const o = (show - 0.42) * 0.7;
          const cy = rip.y + Math.sin(f * 0.05 + i) * 1.4;
          return (
            <g key={`rip${i}`} opacity={o}>
              <ellipse cx={rip.x} cy={cy + 3} rx={rip.rx} ry={rip.rx * 0.22} fill="none" stroke="#1a403c" strokeWidth={1.3} />
              <ellipse cx={rip.x} cy={cy} rx={rip.rx} ry={rip.rx * 0.2} fill="none" stroke="#f4fffb" strokeWidth={1.15} />
            </g>
          );
        })}
        <ellipse cx={640 + Math.sin(f * 0.03) * 18} cy={WATER_Y + 34} rx={54} ry={4} fill="#f7fffc" opacity={0.28} />
        <ellipse cx={1540 + Math.sin(f * 0.025 + 1) * 14} cy={WATER_Y + 78} rx={36} ry={3} fill="#f7fffc" opacity={0.16} />
      </g>
      {/* the lower courses again, full width, so the flight is one ghat going into the water */}
      {treads.filter((s) => s.yTop + RISE > WATER_Y).map((s) => (
        <g key={`down${s.i}`} opacity={s.i >= 4 ? 0.72 : 1}>
          <path d={leftPath(s)} fill="#5d6e68" />
          <path d={endPath(s)} fill="#4e6460" />
          <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} fill={s.i >= 3 ? "#7a6a58" : "#a86848"} />
          <g clipPath={`url(#${uid}-face-${s.i})`}>{bricks(s.xL, s.yTop, s.xR - s.xL, RISE, 20 + s.i * 3)}</g>
          <rect x={s.xL} y={s.yTop} width={s.xR - s.xL} height={RISE} fill={`url(#${uid}-wet)`} opacity={0.28 + s.i * 0.08} />
          <path d={topPath(s)} fill={s.i >= 3 ? "#8f8474" : "#c4a090"} />
          <path d={`M ${s.xL} ${s.yTop} L ${s.xR} ${s.yTop}`} stroke="#e7fff6" strokeWidth={2.2} opacity={0.4} />
        </g>
      ))}
    </g>
  );
};
