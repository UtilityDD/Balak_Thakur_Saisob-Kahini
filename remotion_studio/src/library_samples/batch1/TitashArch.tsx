/**
 * Titash bank — one humble mud, bamboo, do-chala খড় hut on the kūl.
 * Smaller and simpler than the Ujanchar family house. This file does not call
 * FamilyHouseRoom. Not the Padma. Not a concrete ghat: the edge is crumbling earth.
 *
 * Origin is the bank ground at (x, y). Default y is ROOM_GROUND (930).
 * A boy stands on that ground in front of the hut, not in the doorway:
 * open bank is local x about 780–1560, local y = 0. Place the arch near x = 0–160
 * so a figure at world x ≈ 1180 lands on that open bank.
 *
 * Door, so a person can still enter: clear opening local x 300–450 (DOOR_W),
 * y -416 to -16 (DOOR_H 400 above the step). Timber frame just outside.
 * One worn mud step from y -16 down to the bank at y 0.
 *
 * Earthen bank lip: irregular kūl edge, local x -520–2200, crest about y 26–46,
 * crumbly face down to about y 98. The damp toe is stained earth. The river is not drawn here.
 *
 * Hut body about local x 16–750. Eave about y -400, ridge about y -590.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, DOOR_H, DOOR_W, MudMottle, ROOM_GROUND } from "../SvgRooms";

function qAt(t: number, a: number, c: number, b: number) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * c + t * t * b;
}

/** Front chala: s = 0 is the eave, s = 1 is the ridge. Ends match CHALA. */
function roofBand(s: number) {
  const bow = Math.sin(s * Math.PI) * 8;
  return {
    x0: lerp(-20, 24, s),
    xc: 380,
    x1: lerp(760, 730, s),
    y0: lerp(-406, -508, s) - bow,
    yc: lerp(-500, -640, s) - bow * 1.25,
    y1: lerp(-398, -498, s) - bow,
  };
}

const eaveX = (t: number) => qAt(t, -20, 380, 760);
const eaveY = (t: number) => qAt(t, -406, -500, -398);

const CHALA = "M -20 -406 Q 380 -500 760 -398 L 730 -498 Q 380 -640 24 -508 Z";
const FAR_CHALA = "M 24 -508 Q 380 -640 730 -498 L 708 -536 Q 380 -682 46 -542 Z";

const DOOR_X = 300;
const SILL = 16;

export const TitashArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `ti${useId().replace(/:/g, "")}`;
  const doorTop = -(DOOR_H + SILL);
  const posts = [
    { x: 46, top: -404, lean: -0.45, seed: 84 },
    { x: 286, top: -436, lean: -0.2, seed: 86 },
    { x: 468, top: -434, lean: 0.28, seed: 88 },
    { x: 704, top: -400, lean: 0.5, seed: 90 },
  ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06a" />
          <stop offset="55%" stopColor="#b8875a" />
          <stop offset="100%" stopColor="#9e6e44" />
        </linearGradient>
        <linearGradient id={`${uid}-sunwall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1e08" stopOpacity={0.22} />
          <stop offset="58%" stopColor="#ffd890" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffd890" stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id={`${uid}-eaveshade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e0e02" stopOpacity={0.55} />
          <stop offset="50%" stopColor="#1e0e02" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#1e0e02" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-roofsun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2204" stopOpacity={0.34} />
          <stop offset="52%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0b4" stopOpacity={0.28} />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6240" />
          <stop offset="100%" stopColor="#6a4a28" />
        </linearGradient>
        <linearGradient id={`${uid}-thatch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2c47a" />
          <stop offset="38%" stopColor="#c9a35a" />
          <stop offset="100%" stopColor="#9a7438" />
        </linearGradient>
        <pattern id={`${uid}-khor`} width="34" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-7)">
          <rect width="34" height="48" fill="#c9a35a" />
          <line x1="1" y1="-4" x2="5" y2="52" stroke="#e8c878" strokeWidth="1.3" />
          <line x1="7" y1="0" x2="8.5" y2="48" stroke="#a8823e" strokeWidth="1.05" />
          <line x1="12" y1="-6" x2="17" y2="54" stroke="#d4b46a" strokeWidth="1.4" />
          <line x1="19" y1="2" x2="20" y2="46" stroke="#8e6a32" strokeWidth="0.85" />
          <line x1="23" y1="-3" x2="28" y2="51" stroke="#b89048" strokeWidth="1.1" />
          <line x1="30" y1="1" x2="32" y2="47" stroke="#e8c878" strokeWidth="0.9" opacity="0.75" />
        </pattern>
        <pattern id={`${uid}-khor-far`} width="18" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(9)">
          <rect width="18" height="28" fill="#8e6a32" />
          <line x1="2" y1="0" x2="4" y2="28" stroke="#a8823e" strokeWidth="1.1" />
          <line x1="8" y1="0" x2="7" y2="28" stroke="#6a4a20" strokeWidth="0.9" />
          <line x1="13" y1="0" x2="15" y2="28" stroke="#c4a060" strokeWidth="0.8" opacity="0.7" />
        </pattern>
        <clipPath id={`${uid}-chala`}>
          <path d={CHALA} />
        </clipPath>
        <clipPath id={`${uid}-front`}>
          <path d="M 448 -40 L 456 -386 Q 492 -406 528 -396 L 692 -390 Q 726 -380 722 -40 Z" />
        </clipPath>
        <clipPath id={`${uid}-lip`}>
          <path d="M -520 24 C -300 40 -80 26 160 42 C 380 28 560 46 760 30 C 980 44 1220 26 1480 40 C 1720 28 1960 44 2200 32 L 2200 102 C 1880 90 1500 108 1100 92 C 700 110 300 94 -40 108 C -280 92 -460 104 -520 96 Z" />
        </clipPath>
      </defs>

      <ContactShadow x={370} y={10} rx={390} ry={16} opacity={0.36} />

      {/* mud core so the cutaway never opens onto sky */}
      <path d="M 36 -468 L 734 -462 L 734 -36 L 36 -36 Z" fill="#8f6842" />

      {/* cutaway room: side wall removed, packed-earth floor receding */}
      <path d="M 48 -108 L 292 -112 L 318 -36 L 28 -34 Z" fill="#b88a58" />
      <path d="M 48 -108 L 292 -112 L 286 -100 L 54 -98 Z" fill="#6a4428" opacity={0.28} />
      {[0, 1].map((i) => (
        <path
          key={`sc${i}`}
          d={`M ${80 + i * 90} -62 q ${28 + i * 6} -6 ${64} 3`}
          fill="none"
          stroke="#a57a4a"
          strokeWidth={5}
          opacity={0.22}
          strokeLinecap="round"
        />
      ))}
      <path d="M 48 -108 L 44 -460 L 300 -464 L 300 -108 Z" fill={`url(#${uid}-room)`} />
      <MudMottle x={48} y={-460} w={252} h={352} seed={81} />
      <rect x={48} y={-460} width={252} height={14} fill="#3a2414" opacity={0.32} />
      <path d="M 48 -460 L 300 -464 L 300 -424 L 48 -420 Z" fill="#2a1608" opacity={0.24} />
      <line x1={56} y1={-392} x2={286} y2={-396} stroke="#9c7c42" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
      <line x1={58} y1={-394} x2={284} y2={-398} stroke="#f0dc9a" strokeWidth={2} opacity={0.35} strokeLinecap="round" />
      {[0, 1].map((i) => (
        <ellipse key={`wn${i}`} cx={110 + i * 120} cy={-394} rx={5} ry={3.2} fill="#5a3c1c" />
      ))}
      {[90, 168, 236].map((xx, i) => (
        <g key={`rf${xx}`} opacity={0.5}>
          <line
            x1={xx}
            y1={-448}
            x2={xx + (i - 1) * 5}
            y2={-120}
            stroke="#c6a056"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <line
            x1={xx - 1.5}
            y1={-446}
            x2={xx + (i - 1) * 5 - 1.5}
            y2={-122}
            stroke="#f0dc9a"
            strokeWidth={2}
            opacity={0.4}
          />
          <ellipse cx={xx + (i - 1) * 2} cy={-300} rx={4.5} ry={3.4} fill="#5a3c1c" />
        </g>
      ))}
      {/* one high vent: dark hole, bamboo bars, no glass */}
      <rect x={78} y={-352} width={52} height={40} fill="#1a1008" />
      <rect x={74} y={-356} width={60} height={6} fill="#6b4528" />
      <rect x={74} y={-316} width={60} height={6} fill="#6b4528" />
      {[0, 1, 2].map((i) => (
        <BambooBar key={`iv${i}`} x={84 + i * 14} y={-350} h={32} seed={11 + i} />
      ))}
      <path d="M 48 -460 L 96 -460 L 88 -108 L 48 -108 Z" fill="#1c0e04" opacity={0.18} />
      <path d="M 48 -460 L 16 -40 L 48 -108 Z" fill="#8a6240" />
      <path d="M 300 -464 L 332 -40 L 300 -108 Z" fill="#7a5638" />

      {/* low mud plinth under the hut only — not a brick ghat, not a long veranda */}
      <path d="M 4 -48 L 752 -42 L 766 8 L -8 10 Z" fill="#a8794a" />
      <path d="M 4 -48 L 752 -42 L 744 -34 L 12 -40 Z" fill="#c9a06c" />
      <path d="M -4 1 L 762 0 L 766 8 L -8 10 Z" fill="#7e5632" opacity={0.55} />
      <MudMottle x={4} y={-46} w={748} h={54} seed={83} />
      {[70, 210, 390, 560, 680].map((bx, i) => (
        <rect
          key={bx}
          x={bx}
          y={-24 + (i % 2) * 5}
          width={22 + hash(i + 3) * 8}
          height={11}
          rx={1}
          fill={hash(i + 1) > 0.5 ? "#c47a52" : "#a85d3c"}
          opacity={0.5}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      ))}

      {/* mud bleed so the plinth sits in the bank */}
      <path
        d="M -28 4 C 36 -8 140 14 260 2 C 400 16 540 -4 680 6 C 760 14 800 4 812 12 C 740 26 420 20 140 28 C 20 22 -16 16 -28 12 Z"
        fill="#9a7048"
      />

      {/* left jamb pier */}
      <path d="M 206 -44 L 212 -398 Q 240 -416 268 -406 L 302 -402 L 302 -16 L 206 -20 Z" fill={`url(#${uid}-mud)`} />
      <path d="M 206 -44 L 212 -398 L 228 -394 L 222 -36 Z" fill="#6a4428" opacity={0.55} />
      <path d={`M ${posts[1].x - 8} -390 L ${posts[1].x + 4} -390 L ${posts[1].x - 22} -40 L ${posts[1].x - 36} -40 Z`} fill="#4a2a10" opacity={0.14} />

      {/* short front wall — no veranda wing */}
      <path d="M 448 -40 L 456 -386 Q 492 -406 528 -396 L 692 -390 Q 726 -380 722 -40 Z" fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-front)`}>
        <MudMottle x={448} y={-400} w={280} h={364} seed={82} />
        <rect x={448} y={-400} width={280} height={340} fill={`url(#${uid}-sunwall)`} />
      </g>
      <rect x={478} y={-378} width={220} height={12} fill="#2a1608" opacity={0.26} />
      {[posts[2], posts[3]].map((p) => (
        <path
          key={`ps${p.x}`}
          d={`M ${p.x - 10} -378 L ${p.x + 5} -378 L ${p.x - 26} -40 L ${p.x - 42} -40 Z`}
          fill="#4a2a10"
          opacity={0.16}
        />
      ))}
      <g>
        <rect x={548} y={-268} width={58} height={46} fill="#2c1c10" />
        <rect x={544} y={-272} width={66} height={7} fill="#6b4528" />
        <rect x={544} y={-226} width={66} height={7} fill="#6b4528" />
        {[0, 1, 2].map((i) => (
          <BambooBar key={`fw${i}`} x={556 + i * 16} y={-266} h={38} seed={21 + i} />
        ))}
        <rect x={548} y={-268} width={6} height={46} fill="#0a0604" opacity={0.4} />
      </g>

      {/* doorway: 400 px clear above the step, leaf ajar, a person can walk in */}
      <rect x={DOOR_X} y={doorTop} width={DOOR_W} height={DOOR_H} fill="#120c08" />
      <rect x={DOOR_X} y={doorTop} width={8} height={DOOR_H} fill="#0a0604" opacity={0.5} />
      <path
        d={`M ${DOOR_X + 8} ${doorTop + 6} L ${DOOR_X - 18} ${doorTop + 26} L ${DOOR_X - 28} ${-SILL - 14} L ${DOOR_X + 8} ${-SILL} Z`}
        fill="#7a5232"
      />
      <path
        d={`M ${DOOR_X - 18} ${doorTop + 26} L ${DOOR_X - 24} ${doorTop + 30} L ${DOOR_X - 34} ${-SILL - 10} L ${DOOR_X - 28} ${-SILL - 14} Z`}
        fill="#5a3820"
      />
      {[0, 1, 2].map((i) => (
        <line
          key={`pl${i}`}
          x1={DOOR_X - 16}
          y1={doorTop + 48 + i * 100}
          x2={DOOR_X + 2}
          y2={doorTop + 40 + i * 100}
          stroke="#5a3820"
          strokeWidth={2}
          opacity={0.5}
        />
      ))}
      <rect x={DOOR_X - 12} y={doorTop - 14} width={DOOR_W + 24} height={14} fill="#6b4528" />
      <rect x={DOOR_X - 12} y={doorTop} width={12} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_X + DOOR_W} y={doorTop} width={12} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_X - 6} y={-SILL - 4} width={DOOR_W + 12} height={10} rx={2} fill="#7a5230" />
      <rect x={DOOR_X - 6} y={-SILL - 4} width={DOOR_W + 12} height={3} fill="#c09060" opacity={0.7} />
      <path
        d={`M ${DOOR_X - 10} ${-SILL} L ${DOOR_X + DOOR_W + 10} ${-SILL} L ${DOOR_X + DOOR_W + 24} -4 L ${DOOR_X - 22} -4 Z`}
        fill="#c9a06c"
      />
      <path
        d={`M ${DOOR_X - 22} -4 L ${DOOR_X + DOOR_W + 24} -4 L ${DOOR_X + DOOR_W + 32} 6 L ${DOOR_X - 30} 6 Z`}
        fill="#97693f"
      />

      {/* worn earth in front of the step; the boy is not required to stand on it */}
      <path d="M 228 2 C 300 12 390 -4 470 6 C 530 18 548 32 500 38 C 390 32 280 40 214 30 Z" fill="#b88958" />

      {/* round bamboo eave beam, under the thatch */}
      <path d="M 28 -384 Q 380 -468 734 -376" stroke="#c6a056" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M 30 -386 Q 380 -470 732 -378" stroke="#f0dc9a" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0.22, 0.42, 0.62, 0.82].map((t, i) => (
        <ellipse key={`en${i}`} cx={eaveX(t)} cy={eaveY(t) + 24} rx={7} ry={4} fill="#5a3c1c" />
      ))}

      {/* shade the thatch throws across the mud */}
      <path d="M 8 -392 Q 380 -468 748 -382 L 740 -318 Q 380 -386 16 -328 Z" fill={`url(#${uid}-eaveshade)`} />

      {/* far slope: darker, more weathered */}
      <path d={FAR_CHALA} fill={`url(#${uid}-khor-far)`} />
      <path d={FAR_CHALA} fill="#5a3c18" opacity={0.3} />

      {/* do-chala front: two slopes, eave stays near level, straw courses, not a gold slab */}
      <path d="M -20 -406 Q 380 -500 760 -398 L 766 -378 Q 380 -472 -14 -384 Z" fill="#4a3018" opacity={0.5} />
      <path d={CHALA} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-chala)`}>
        <path d={CHALA} fill={`url(#${uid}-khor)`} opacity={0.72} />
        <path d="M 60 -486 Q 380 -600 690 -478 Q 380 -548 78 -462 Z" fill="#f0dc9a" opacity={0.16} />
        {Array.from({ length: 6 }, (_, c) => {
          const s0 = 0.08 + c * 0.13;
          const a = roofBand(s0);
          const b = roofBand(s0 + 0.042);
          return (
            <g key={`c${c}`}>
              <path
                d={`M ${a.x0} ${a.y0} Q ${a.xc} ${a.yc} ${a.x1} ${a.y1} L ${b.x1} ${b.y1} Q ${b.xc} ${b.yc} ${b.x0} ${b.y0} Z`}
                fill="#6a4a20"
                opacity={0.13 + (c % 2) * 0.05}
              />
              <path
                d={`M ${a.x0} ${a.y0} Q ${a.xc} ${a.yc} ${a.x1} ${a.y1}`}
                fill="none"
                stroke="#5a3c18"
                strokeWidth={2.3}
                opacity={0.3}
              />
            </g>
          );
        })}
        {Array.from({ length: 42 }, (_, i) => {
          const t = (i + hash(i) * 0.4) / 42;
          const a = roofBand(0.04 + hash(i + 2) * 0.06);
          const b = roofBand(0.7 + hash(i + 4) * 0.24);
          const x0 = qAt(t, a.x0, a.xc, a.x1) + (hash(i + 1) - 0.5) * 12;
          const y0 = qAt(t, a.y0, a.yc, a.y1);
          const x1 = qAt(t, b.x0, b.xc, b.x1) + (hash(i + 5) - 0.5) * 14;
          const y1 = qAt(t, b.y0, b.yc, b.y1);
          const col = hash(i) > 0.66 ? "#8e6a32" : hash(i) > 0.33 ? "#e8c878" : "#b89048";
          return (
            <path
              key={`s${i}`}
              d={`M ${x0} ${y0} Q ${x0 + (hash(i + 3) - 0.5) * 14} ${(y0 + y1) / 2} ${x1} ${y1}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.5 : 0.9}
              fill="none"
              opacity={0.36 + hash(i + 6) * 0.4}
            />
          );
        })}
        <ellipse cx={560} cy={-460} rx={64} ry={14} fill="#6a4a20" opacity={0.14} />
        <rect x={-40} y={-700} width={860} height={280} fill={`url(#${uid}-roofsun)`} />
      </g>

      {/* thick cut edge of the straw, then the hanging fringe */}
      <path d="M -20 -406 Q 380 -500 760 -398 L 764 -382 Q 380 -478 -16 -388 Z" fill="#8a662c" />
      <path d="M -18 -392 Q 380 -484 762 -384 L 764 -382 Q 380 -478 -16 -388 Z" fill="#4e3414" />
      <path d="M -20 -406 Q 380 -500 760 -398" fill="none" stroke="#f2d890" strokeWidth={2.6} opacity={0.75} />
      {Array.from({ length: 7 }, (_, i) => {
        const t = 0.1 + i * 0.12;
        const px = eaveX(t);
        const py = eaveY(t);
        return (
          <g key={`rt${i}`}>
            <line x1={px} y1={py + 14} x2={px + 7} y2={py + 32} stroke="#c6a056" strokeWidth={6} strokeLinecap="round" />
            <line x1={px + 1.3} y1={py + 16} x2={px + 7} y2={py + 30} stroke="#f0dc9a" strokeWidth={1.7} opacity={0.4} />
          </g>
        );
      })}
      {Array.from({ length: 64 }, (_, i) => {
        const t = (i + hash(i * 3) * 0.5) / 64;
        const px = eaveX(t);
        const py = eaveY(t);
        return (
          <line
            key={`e${i}`}
            x1={px}
            y1={py}
            x2={px + (hash(i) - 0.5) * 4}
            y2={py + 8 + hash(i + 5) * 7}
            stroke={i % 3 ? "#5a3c16" : "#d9b86c"}
            strokeWidth={1.25}
            opacity={0.72}
          />
        );
      })}
      {Array.from({ length: 52 }, (_, i) => {
        const t = i / 51;
        const clump = hash(i * 2) > 0.78;
        const px = eaveX(t) + (hash(i) - 0.5) * (clump ? 5 : 9);
        const py = eaveY(t);
        const len = 10 + hash(i + 2) * 18 + (clump ? 7 : 0);
        const col = hash(i) > 0.6 ? "#8e6a32" : hash(i) > 0.3 ? "#c9a35a" : "#d4b46a";
        return (
          <path
            key={`f${i}`}
            d={`M ${px} ${py} Q ${px + (hash(i) - 0.5) * 6} ${py + len * 0.45} ${px + (hash(i + 1) - 0.5) * 5} ${py + len}`}
            stroke={col}
            strokeWidth={1.1 + hash(i) * 1.05}
            fill="none"
            strokeLinecap="round"
            opacity={0.8}
          />
        );
      })}

      {/* gable thickness: straw ends, not a flat card */}
      <path d="M -20 -406 L 24 -508 L 8 -524 L -36 -414 Z" fill="#a8823e" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`gl${i}`}
          x1={lerp(-20, 24, i / 4)}
          y1={lerp(-406, -508, i / 4)}
          x2={lerp(-32, 10, i / 4)}
          y2={lerp(-414, -520, i / 4)}
          stroke="#6a4a20"
          strokeWidth={1.15}
          opacity={0.55}
        />
      ))}
      <path d="M 760 -398 L 730 -498 L 748 -512 L 778 -406 Z" fill="#8e6a32" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`gr${i}`}
          x1={lerp(760, 730, i / 4)}
          y1={lerp(-398, -498, i / 4)}
          x2={lerp(774, 746, i / 4)}
          y2={lerp(-406, -510, i / 4)}
          stroke="#5a3c18"
          strokeWidth={1.1}
          opacity={0.5}
        />
      ))}

      {/* ridge cap, bamboo pole, jute ties, a few tufts */}
      <path d="M 44 -522 Q 380 -668 712 -514 Q 380 -644 56 -530 Z" fill="#c9a35a" />
      <path d="M 44 -522 Q 380 -668 712 -514 Q 380 -644 56 -530 Z" fill={`url(#${uid}-khor)`} opacity={0.66} />
      <path d="M 36 -512 Q 380 -644 722 -504" stroke="#c6a056" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M 42 -516 Q 380 -648 716 -508" stroke="#f0dc9a" strokeWidth={2.1} fill="none" opacity={0.45} strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const t = (i + 0.5) / 6;
        const px = lerp(80, 680, t);
        const py = lerp(-518, -508, t) - Math.sin(t * Math.PI) * 78;
        return (
          <g key={`tuft${i}`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <path
                key={k}
                d={`M ${px} ${py} L ${px + (k - 2) * 4.5 + (hash(i + k) - 0.5) * 3} ${py - 8 - hash(i + k) * 7}`}
                stroke={k % 2 ? "#e8c878" : "#8e6a32"}
                strokeWidth={1.3}
                strokeLinecap="round"
              />
            ))}
            <path d={`M ${px - 8} ${py + 1} Q ${px} ${py - 6} ${px + 8} ${py + 2}`} stroke="#8a6238" strokeWidth={2} fill="none" />
            <path d={`M ${px - 8} ${py + 5} Q ${px} ${py + 11} ${px + 8} ${py + 4}`} stroke="#5a3c1c" strokeWidth={1.7} fill="none" />
            <path d={`M ${px - 5} ${py + 3} Q ${px} ${py + 7} ${px + 5} ${py + 2.5}`} stroke="#d4b46a" strokeWidth={0.9} fill="none" opacity={0.55} />
          </g>
        );
      })}
      <ellipse cx={30} cy={-516} rx={8} ry={6} fill="#5a3a18" />
      <ellipse cx={30} cy={-516} rx={4.4} ry={3.1} fill="#c6a056" />
      <ellipse cx={718} cy={-508} rx={7} ry={5} fill="#5a3a18" />
      <ellipse cx={718} cy={-508} rx={3.8} ry={2.6} fill="#c6a056" />

      {posts.map((p) => (
        <BambooPost key={p.x} x={p.x} top={p.top} bot={4} lean={p.lean} seed={p.seed} />
      ))}

      {/* earthen bank lip: crumbling kūl, damp toe, no steps and no concrete coping */}
      <g>
        <path
          d="M -520 30 C -340 44 -160 26 40 40 C 220 28 400 46 600 32 C 820 42 1040 26 1280 40 C 1520 28 1740 46 1960 32 C 2080 38 2160 30 2200 34 L 2200 100 C 1900 88 1560 110 1200 94 C 820 112 460 90 120 106 C -160 92 -380 108 -520 96 Z"
          fill="#a67a48"
        />
        <path
          d="M -520 30 C -340 44 -160 26 40 40 C 220 28 400 46 600 32 C 820 42 1040 26 1280 40 C 1520 28 1740 46 1960 32 C 2080 38 2160 30 2200 34 L 2200 48 C 1880 56 1500 40 1120 54 C 760 42 400 58 80 46 C -180 56 -380 42 -520 50 Z"
          fill="#c9a06c"
          opacity={0.85}
        />
        <path
          d="M -520 72 C -260 84 40 68 320 86 C 640 70 980 90 1340 74 C 1680 92 1980 76 2200 84 L 2200 100 C 1900 88 1560 110 1200 94 C 820 112 460 90 120 106 C -160 92 -380 108 -520 96 Z"
          fill="#5c3a22"
          opacity={0.55}
        />
        <g clipPath={`url(#${uid}-lip)`}>
          <MudMottle x={-520} y={24} w={1400} h={78} seed={85} />
          <MudMottle x={860} y={24} w={1360} h={78} seed={87} />
        </g>
        {Array.from({ length: 16 }, (_, i) => {
          const t = (i + 0.35) / 16;
          const px = lerp(-480, 2140, t) + (hash(90 + i) - 0.5) * 36;
          const py = 30 + hash(100 + i) * 14;
          const d = 7 + hash(110 + i) * 12;
          return (
            <path
              key={`nick${i}`}
              d={`M ${px - d} ${py} L ${px + (hash(i) - 0.4) * 4} ${py + d * 1.35} L ${px + d * 0.7} ${py + 2}`}
              fill={hash(i + 4) > 0.5 ? "#7a5434" : "#6a4428"}
            />
          );
        })}
        {Array.from({ length: 11 }, (_, i) => {
          const t = (i + 0.2) / 11;
          const px = lerp(-400, 2000, t) + (hash(120 + i) - 0.5) * 28;
          const py = 58 + hash(130 + i) * 28;
          return (
            <ellipse
              key={`pb${i}`}
              cx={px}
              cy={py}
              rx={3 + hash(140 + i) * 4}
              ry={2 + hash(150 + i) * 2.2}
              fill={hash(i + 8) > 0.55 ? "#d8c4a4" : "#6e5034"}
              opacity={0.8}
            />
          );
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const t = (i + hash(i)) / 18;
          const px = lerp(-460, 2100, t);
          const py = 34 + hash(160 + i) * 10;
          return (
            <path
              key={`root${i}`}
              d={`M ${px} ${py} q ${3 + hash(i) * 5} ${6} ${1} ${10 + hash(i + 2) * 8}`}
              fill="none"
              stroke="#5a3820"
              strokeWidth={0.9}
              opacity={0.45}
            />
          );
        })}
      </g>

      {/* a little cooking smoke above the ridge; the hut is lived in */}
      {[0, 1].map((k) => {
        const t = ((f + k * 34) % 100) / 100;
        return (
          <ellipse
            key={`sm${k}`}
            cx={390 + Math.sin(t * 4 + k) * 10 + t * 16}
            cy={-600 - t * 70}
            rx={7 + t * 12}
            ry={5 + t * 8}
            fill="#f4efe8"
            opacity={0.2 * (1 - t)}
          />
        );
      })}
    </g>
  );
};
