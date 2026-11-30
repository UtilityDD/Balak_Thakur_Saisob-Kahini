/**
 * Medinimandal lane — the earth lane beside the ancestral brick-and-cream house.
 * One finite stretch of wall and one wooden gate. Not the two-storey vedic
 * front, not a palace, not the shrine wall across the frame, not a pond,
 * not the Ujanchar mud lane.
 *
 * Origin (x, y) is the lane. Up the screen is negative local y.
 * Default y is ROOM_GROUND (930).
 *
 * The wall runs local x 460–1440 only. Lane earth continues past both ends
 * (about −240…2160) and forward of the wall, so a zoom shows no ground edge.
 * Coping crest is local y −392 (392px). Gate-post caps end at local y −404.
 * Nothing in this file is taller than 404px, under the 420px wall limit,
 * so sky stays above the coping.
 *
 * Wooden gate, open, a figure can occupy it:
 *   clear opening local x = 866–1094 (centre 980)
 *   threshold local y = 0, the lane itself, not a raised sill
 *   head of the opening local y = −340 (DOOR_H − 60); an adult still fits
 *   the leaf is swung onto the left pier and stays left of local x 860
 *
 * MEDINI_STAND = { x: 980, y: 0 } — Balak on the lane, centre of that opening.
 * No second spot. No people drawn here.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { bricks, DOOR_H, MudMottle, ROOM_GROUND } from "../SvgRooms";

/** Balak on the lane, local to MediniLaneArch. Feet at the yard line. */
export const MEDINI_STAND = { x: 980, y: 0 } as const;

const WALL_L = 460;
const WALL_R = 1440;
const MID = (WALL_L + WALL_R) / 2;
/** Coping crest. Left is the high point of the wall face, 392px above the lane. */
const CREST_L = -392;
const CREST_M = -384;
const CREST_R = -388;
const BRICK_DROP = 20;
const BRICK_L = CREST_L + BRICK_DROP;
const BRICK_M = CREST_M + BRICK_DROP;
const BRICK_R = CREST_R + BRICK_DROP;
const WALL_BASE = -16;
const POST_W = 20;
const LEFT_POST = 846;
const RIGHT_POST = 1094;
const GATE_L = LEFT_POST + POST_W;
const GATE_R = RIGHT_POST;
/** Clear headroom. Shorter than DOOR_H so the coping can stay under 420px. */
const GATE_TOP = -(DOOR_H - 60);
/** Timber caps. Tallest mark in the file: 404px, still under 420. */
const POST_CAP = -404;

const brickTop = `M ${WALL_L} ${BRICK_L} Q ${MID} ${BRICK_M} ${WALL_R} ${BRICK_R}`;
const wallClip = `${brickTop} L ${WALL_R} ${WALL_BASE} L ${WALL_L} ${WALL_BASE} Z M ${GATE_L} 0 L ${GATE_L} ${GATE_TOP} L ${GATE_R} ${GATE_TOP} L ${GATE_R} 0 Z`;

const onGate = (px: number) => px > GATE_L - 36 && px < GATE_R + 36;

const PEBBLES = Array.from({ length: 16 }, (_, i) => ({
  x: -140 + hash(16 + i * 3.1) * 2080,
  y: 8 + hash(40 + i) * 34,
  rx: 1.7 + hash(70 + i) * 2.2,
  ry: 1.1 + hash(90 + i) * 1.1,
  pale: hash(110 + i) > 0.52,
})).filter((p) => !onGate(p.x));

const CHIPS = [548, 760, 1010, 1268, 1384].map((x, i) => ({
  x,
  w: 14 + hash(i + 3) * 12,
}));

export const MediniLaneArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `md${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.075) * 1.7;
  const leaf = [
    { x: 856, y: GATE_TOP + 12 },
    { x: 790, y: GATE_TOP + 30 },
    { x: 774, y: -8 },
    { x: 856, y: 0 },
  ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-terra`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d09068" />
          <stop offset="48%" stopColor="#c47a52" />
          <stop offset="100%" stopColor="#9a5438" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1c0c" stopOpacity={0.32} />
          <stop offset="46%" stopColor="#ffd8a8" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0d0" stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id={`${uid}-cream`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f1e4" />
          <stop offset="55%" stopColor="#e7dcc8" />
          <stop offset="100%" stopColor="#cfc1a6" />
        </linearGradient>
        <linearGradient id={`${uid}-earth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b88960" />
          <stop offset="42%" stopColor="#c4a078" />
          <stop offset="100%" stopColor="#8d6844" />
        </linearGradient>
        <linearGradient id={`${uid}-yard`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a3424" />
          <stop offset="100%" stopColor="#2a1c12" />
        </linearGradient>
        <clipPath id={`${uid}-wall`}>
          <path clipRule="evenodd" d={wallClip} />
        </clipPath>
      </defs>

      {/* Earth lane. Wide past the wall ends, and forward of the wall, so the stretch cannot fill the frame. */}
      <path
        d="M -260 -4 C 80 -22, 460 -18, 860 -14 C 1180 -20, 1680 -10, 2140 -6 L 2180 16 L -280 18 Z"
        fill="#9a7048"
      />
      <path
        d="M -240 44 C 120 28, 420 16, 780 24 C 1100 32, 1500 14, 1860 26 C 2060 34, 2140 22, 2180 30 L 2200 58 L -260 60 Z"
        fill={`url(#${uid}-earth)`}
      />
      <path
        d="M -220 40 C 160 30, 520 36, 900 32 C 1280 28, 1700 40, 2080 34 L 2060 52 C 1600 58, 980 48, 400 54 C 40 50, -160 46, -230 42 Z"
        fill="#7a5538"
        opacity={0.45}
      />
      <MudMottle x={-200} y={-8} w={2360} h={62} seed={181} />
      <path
        d="M -160 16 C 240 26, 520 10, 820 18 C 1240 28, 1600 12, 2060 20"
        fill="none"
        stroke="#6a4630"
        strokeWidth={6}
        opacity={0.22}
        strokeLinecap="round"
      />
      <path
        d="M -80 30 C 300 22, 640 34, 980 26 C 1360 18, 1720 32, 2100 24"
        fill="none"
        stroke="#d4b48a"
        strokeWidth={4}
        opacity={0.2}
        strokeLinecap="round"
      />
      {PEBBLES.map((p, i) => (
        <ellipse
          key={`peb${i}`}
          cx={p.x}
          cy={p.y}
          rx={p.rx}
          ry={p.ry}
          fill={p.pale ? "#e4d4bc" : "#6a5040"}
          opacity={0.8}
        />
      ))}
      {/* Loose bricks fallen off the stretch. Kept out of the gateway. */}
      {[
        [560, 18, 12],
        [640, 26, -8],
        [1288, 16, 16],
        [1364, 28, -14],
      ].map(([bx, by, rot], i) => (
        <g key={`fall${i}`} transform={`translate(${bx} ${by}) rotate(${rot})`}>
          <rect x={-11} y={-5} width={22} height={10} rx={1} fill={i % 2 ? "#a85d3c" : "#c47a52"} stroke="#6a3220" strokeWidth={0.5} />
          <rect x={-11} y={-5} width={22} height={2.2} fill="#e2b898" opacity={0.35} />
        </g>
      ))}
      <ContactShadow x={960} y={16} rx={520} ry={16} opacity={0.32} sunDir={1} />
      <ContactShadow x={812} y={10} rx={64} ry={9} opacity={0.24} sunDir={1} />
      <ellipse cx={680} cy={8} rx={150} ry={12} fill="#3a2414" opacity={0.16} />
      <ellipse cx={1260} cy={10} rx={140} ry={11} fill="#3a2414" opacity={0.14} />

      {/* Through the opening: wall thickness and shaded earth, not another building. */}
      <g>
        <rect x={GATE_L} y={GATE_TOP} width={GATE_R - GATE_L} height={-GATE_TOP - 24} fill={`url(#${uid}-yard)`} />
        <path
          d={`M ${GATE_L + 8} 2 L ${GATE_R - 8} 2 L ${GATE_R - 28} -70 L ${GATE_L + 26} -64 Z`}
          fill="#6a4a32"
        />
        <path
          d={`M ${GATE_L} ${GATE_TOP} L ${GATE_L + 26} ${GATE_TOP + 14} L ${GATE_L + 26} -6 L ${GATE_L} 2 Z`}
          fill="#5a3020"
        />
        <path
          d={`M ${GATE_R} ${GATE_TOP} L ${GATE_R - 22} ${GATE_TOP + 12} L ${GATE_R - 22} -4 L ${GATE_R} 2 Z`}
          fill="#c48460"
        />
        <path
          d={`M ${GATE_L} ${GATE_TOP} L ${GATE_R} ${GATE_TOP} L ${GATE_R - 22} ${GATE_TOP + 14} L ${GATE_L + 26} ${GATE_TOP + 16} Z`}
          fill="#3a2418"
        />
        <path
          d={`M ${GATE_L + 26} ${GATE_TOP + 16} L ${GATE_R - 22} ${GATE_TOP + 14} L ${GATE_R - 22} ${GATE_TOP + 22} L ${GATE_L + 26} ${GATE_TOP + 24} Z`}
          fill="#e7dcc8"
          opacity={0.35}
        />
      </g>
      <ellipse cx={MEDINI_STAND.x} cy={2} rx={32} ry={8} fill="#8a6244" opacity={0.38} />
      <ellipse cx={MEDINI_STAND.x - 8} cy={1} rx={13} ry={4.2} fill="#d4b48a" opacity={0.42} />

      {/* End of the stretch: the wall has a thickness, then the lane continues. */}
      <path d={`M ${WALL_L} ${BRICK_L} L ${WALL_L - 42} ${BRICK_L + 16} L ${WALL_L - 36} 8 L ${WALL_L} 0 Z`} fill="#7a4030" />
      <path d={`M ${WALL_L - 4} ${CREST_L} L ${WALL_L - 46} ${CREST_L + 18} L ${WALL_L - 42} ${BRICK_L + 16} L ${WALL_L} ${BRICK_L} Z`} fill="#e4d6c0" />
      <path d={`M ${WALL_L - 4} ${CREST_L} L ${WALL_L - 46} ${CREST_L + 18} L ${WALL_L - 44} ${CREST_L + 12} L ${WALL_L - 2} ${CREST_L + 2} Z`} fill="#fff6e8" opacity={0.55} />
      <path d={`M ${WALL_R} ${BRICK_R} L ${WALL_R + 44} ${BRICK_R + 16} L ${WALL_R + 38} 10 L ${WALL_R} 2 Z`} fill="#c48460" />
      <path d={`M ${WALL_R + 4} ${CREST_R} L ${WALL_R + 48} ${CREST_R + 16} L ${WALL_R + 44} ${BRICK_R + 16} L ${WALL_R} ${BRICK_R} Z`} fill="#f7f1e4" />
      {[0, 1, 2].map((i) => (
        <path
          key={`course${i}`}
          d={`M ${WALL_L - 4} ${-70 - i * 90} L ${WALL_L - 34} ${-58 - i * 88}`}
          stroke="#6a3220"
          strokeWidth={0.9}
          opacity={0.4}
        />
      ))}

      <path d={`M ${WALL_L} ${WALL_BASE} L ${GATE_L - 6} ${WALL_BASE} L ${GATE_L - 2} 4 L ${WALL_L - 6} 6 Z`} fill="#a85d3c" />
      <g>{bricks(WALL_L, WALL_BASE + 2, GATE_L - WALL_L - 8, 12, 7)}</g>
      <path d={`M ${GATE_R + 6} ${WALL_BASE} L ${WALL_R} ${WALL_BASE + 2} L ${WALL_R + 4} 8 L ${GATE_R + 2} 4 Z`} fill="#c47a52" />
      <g>{bricks(GATE_R + 4, WALL_BASE + 2, WALL_R - GATE_R - 8, 12, 9)}</g>
      <path d={`M ${WALL_L} ${WALL_BASE} L ${GATE_L - 6} ${WALL_BASE} L ${GATE_L - 8} ${WALL_BASE + 4} L ${WALL_L} ${WALL_BASE + 4} Z`} fill={`url(#${uid}-cream)`} />
      <path d={`M ${GATE_R + 6} ${WALL_BASE} L ${WALL_R} ${WALL_BASE + 2} L ${WALL_R} ${WALL_BASE + 6} L ${GATE_R + 4} ${WALL_BASE + 4} Z`} fill={`url(#${uid}-cream)`} />

      <g clipPath={`url(#${uid}-wall)`}>
        <rect x={WALL_L - 8} y={CREST_L} width={WALL_R - WALL_L + 20} height={-CREST_L + 8} fill={`url(#${uid}-terra)`} />
        {bricks(WALL_L - 4, BRICK_L, WALL_R - WALL_L + 12, -BRICK_L + WALL_BASE, 181)}
        <rect x={WALL_L} y={BRICK_L} width={WALL_R - WALL_L} height={-BRICK_L + WALL_BASE} fill={`url(#${uid}-sun)`} />
        <path d="M 500 -348 L 690 -360 L 760 -292 L 560 -258 L 478 -312 Z" fill="#f3ead8" opacity={0.92} />
        <path d="M 520 -150 L 730 -168 L 780 -96 L 500 -78 L 486 -128 Z" fill="#e7dcc8" opacity={0.88} />
        <path d="M 780 -246 L 854 -258 L 842 -200 L 756 -208 Z" fill="#f7f1e4" opacity={0.8} />
        <path d="M 1136 -336 L 1330 -350 L 1392 -274 L 1188 -246 L 1116 -300 Z" fill="#f4efe4" opacity={0.9} />
        <path d="M 1164 -196 L 1368 -208 L 1344 -132 L 1172 -124 Z" fill="#e6d8c4" opacity={0.86} />
        <rect x={WALL_L} y={-188} width={WALL_R - WALL_L} height={13} fill={`url(#${uid}-cream)`} />
        <rect x={WALL_L} y={-188} width={WALL_R - WALL_L} height={3} fill="#fff6e8" opacity={0.65} />
        <rect x={WALL_L} y={-176} width={WALL_R - WALL_L} height={2.4} fill="#8a7058" opacity={0.4} />
        {[590, 740, 1188, 1348].map((sx, i) => (
          <path key={`chip${i}`} d={`M ${sx} -188 l ${16 + i * 2} 0 l ${-6} 12 Z`} fill="#b56840" />
        ))}
        <path d="M 612 -300 q 8 24 2 46 q -4 18 3 28" fill="none" stroke="#5a2c18" strokeWidth={1.15} opacity={0.45} />
        <path d="M 1244 -250 q 5 18 -2 34 q 4 14 0 26" fill="none" stroke="#5a2c18" strokeWidth={1} opacity={0.4} />
        <ellipse cx={620} cy={-40} rx={36} ry={10} fill="#f7f4ee" opacity={0.16} />
        <ellipse cx={1310} cy={-36} rx={28} ry={8} fill="#f7f4ee" opacity={0.14} />
        <path d="M 1180 -372 q 4 18 -1 30" fill="none" stroke="#6a4228" strokeWidth={1.3} opacity={0.28} />
        <rect x={1276} y={-52} width={24} height={13} fill="#3a2418" />
        <rect x={1304} y={-50} width={20} height={11} rx={0.6} fill="#d09068" stroke="#6a3220" strokeWidth={0.4} />
      </g>

      {/* Cream coping. Its crest stays at −392; the back edge of the top is −400. */}
      <path
        d={`M ${WALL_L - 8} ${CREST_L} Q ${MID} ${CREST_M} ${WALL_R + 8} ${CREST_R} L ${WALL_R + 4} ${CREST_R - 8} Q ${MID} ${CREST_M - 6} ${WALL_L - 4} ${CREST_L - 8} Z`}
        fill="#fff6e8"
      />
      <path
        d={`M ${WALL_L - 8} ${CREST_L} Q ${MID} ${CREST_M} ${WALL_R + 8} ${CREST_R} L ${WALL_R + 4} ${BRICK_R + 1} Q ${MID} ${BRICK_M + 1} ${WALL_L - 4} ${BRICK_L + 1} Z`}
        fill={`url(#${uid}-cream)`}
      />
      <path
        d={`M ${WALL_L - 8} ${CREST_L} Q ${MID} ${CREST_M} ${WALL_R + 8} ${CREST_R}`}
        fill="none"
        stroke="#fffaf2"
        strokeWidth={2}
        opacity={0.7}
      />
      {CHIPS.map((c, i) => (
        <path key={`cope${i}`} d={`M ${c.x} ${lerp(CREST_L, CREST_R, (c.x - WALL_L) / (WALL_R - WALL_L)) + 2} l ${c.w} 0 l ${-4} 9 Z`} fill="#b56840" />
      ))}

      {/* Worn cream reveal, brick showing through. It stops at the clear opening. */}
      <rect x={GATE_L - 30} y={GATE_TOP - 8} width={28} height={WALL_BASE - (GATE_TOP - 8)} fill={`url(#${uid}-cream)`} />
      <rect x={GATE_R + 2} y={GATE_TOP - 8} width={28} height={WALL_BASE - (GATE_TOP - 8)} fill={`url(#${uid}-cream)`} />
      <path d={`M ${GATE_L - 22} ${GATE_TOP + 40} l 16 0 l -5 14 Z`} fill="#c47a52" />
      <path d={`M ${GATE_R + 8} -180 l 18 0 l -4 12 Z`} fill="#a85d3c" />

      {/* Timber posts. Caps are the tallest point, local y −404. */}
      {[LEFT_POST, RIGHT_POST].map((px, i) => (
        <g key={`post${px}`}>
          <rect x={px} y={POST_CAP + 16} width={POST_W} height={-POST_CAP - 12} fill={i === 0 ? "#5a3820" : "#7a5232"} />
          <rect x={px} y={POST_CAP + 16} width={4} height={-POST_CAP - 12} fill="#3a2414" opacity={0.35} />
          <rect x={px + POST_W - 4} y={POST_CAP + 16} width={4} height={-POST_CAP - 12} fill="#e2c4a0" opacity={i === 0 ? 0.12 : 0.28} />
          {[0.22, 0.48, 0.74].map((t, k) => (
            <line
              key={k}
              x1={px + 3}
              y1={lerp(POST_CAP + 28, -8, t)}
              x2={px + POST_W - 3}
              y2={lerp(POST_CAP + 30, -6, t)}
              stroke="#4a3018"
              strokeWidth={1}
              opacity={0.35}
            />
          ))}
          <path d={`M ${px - 2} ${POST_CAP + 16} L ${px + POST_W / 2} ${POST_CAP} L ${px + POST_W + 2} ${POST_CAP + 16} Z`} fill="#6b4528" />
          <path d={`M ${px + 2} ${POST_CAP + 15} L ${px + POST_W / 2} ${POST_CAP + 3} L ${px + POST_W / 2} ${POST_CAP + 16} Z`} fill="#c4a070" opacity={0.35} />
        </g>
      ))}

      <rect x={LEFT_POST - 4} y={GATE_TOP - 20} width={RIGHT_POST + POST_W - LEFT_POST + 8} height={22} fill="#6b4528" />
      <rect x={LEFT_POST - 4} y={GATE_TOP - 20} width={RIGHT_POST + POST_W - LEFT_POST + 8} height={4} fill="#e2c4a0" opacity={0.35} />
      <rect x={LEFT_POST - 4} y={GATE_TOP - 2} width={RIGHT_POST + POST_W - LEFT_POST + 8} height={4} fill="#3a2414" opacity={0.35} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`lintel${i}`}
          x1={LEFT_POST + 8}
          y1={GATE_TOP - 16 + i * 4}
          x2={RIGHT_POST + 8}
          y2={GATE_TOP - 15 + i * 4}
          stroke="#5a3820"
          strokeWidth={0.8}
          opacity={0.35}
        />
      ))}

      <rect x={GATE_L} y={GATE_TOP} width={6} height={-GATE_TOP} fill="#2a140c" opacity={0.45} />
      <rect x={GATE_R - 3} y={GATE_TOP} width={4} height={-GATE_TOP} fill="#e2b898" opacity={0.35} />

      {/* Open leaf, parked on the left pier. The opening stays empty. */}
      <path d={`M ${leaf[0].x} ${leaf[0].y} L ${leaf[1].x} ${leaf[1].y} L ${leaf[2].x} ${leaf[2].y} L ${leaf[3].x} ${leaf[3].y} Z`} fill="#6b4528" />
      <path d={`M ${leaf[1].x} ${leaf[1].y} L ${leaf[1].x - 12} ${leaf[1].y + 6} L ${leaf[2].x - 12} ${leaf[2].y + 2} L ${leaf[2].x} ${leaf[2].y} Z`} fill="#4a3018" />
      {Array.from({ length: 5 }, (_, i) => {
        const t0 = i / 5;
        const t1 = (i + 1) / 5;
        const a = {
          x: lerp(leaf[0].x, leaf[3].x, t0),
          y: lerp(leaf[0].y, leaf[3].y, t0),
        };
        const b = {
          x: lerp(leaf[1].x, leaf[2].x, t0),
          y: lerp(leaf[1].y, leaf[2].y, t0),
        };
        const c = {
          x: lerp(leaf[1].x, leaf[2].x, t1),
          y: lerp(leaf[1].y, leaf[2].y, t1),
        };
        const d = {
          x: lerp(leaf[0].x, leaf[3].x, t1),
          y: lerp(leaf[0].y, leaf[3].y, t1),
        };
        const tone = i % 2 ? "#7a5232" : "#8a6244";
        return (
          <path
            key={`plank${i}`}
            d={`M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z`}
            fill={tone}
            stroke="#4a3018"
            strokeWidth={1}
          />
        );
      })}
      <path d={`M 846 -46 L 792 ${GATE_TOP + 48}`} stroke="#5a3820" strokeWidth={7} strokeLinecap="round" />
      <path d={`M 848 -44 L 794 ${GATE_TOP + 50}`} stroke="#c4a070" strokeWidth={1.6} opacity={0.35} strokeLinecap="round" />
      {[0.28, 0.62].map((t, i) => {
        const hx = lerp(850, 800, t);
        const hy = lerp(-20, GATE_TOP + 36, t);
        const fx = lerp(844, 786, t);
        const fy = lerp(-8, GATE_TOP + 52, t);
        return (
          <path
            key={`ledge${i}`}
            d={`M ${hx} ${hy} L ${fx} ${fy}`}
            stroke="#5a3820"
            strokeWidth={6}
            strokeLinecap="round"
          />
        );
      })}
      {/* Strap hinges and a short jute tie. The tie moves about a degree and a half. */}
      {[0.22, 0.7].map((t, i) => {
        const y0 = lerp(GATE_TOP + 24, -28, t);
        return (
          <g key={`hinge${i}`}>
            <path d={`M ${LEFT_POST + 4} ${y0} Q 830 ${y0 + 8} 800 ${y0 + 16}`} fill="none" stroke="#2c2420" strokeWidth={5} strokeLinecap="round" />
            <circle cx={LEFT_POST + 10} cy={y0} r={2.4} fill="#4a4038" />
            <circle cx={808} cy={y0 + 14} r={2.1} fill="#4a4038" />
          </g>
        );
      })}
      <circle cx={786} cy={-150} r={5} fill="none" stroke="#2c2420" strokeWidth={2} />
      <g transform={`translate(786 -150) rotate(${sway})`}>
        <path d="M 0 4 Q 2 18 -1 36" fill="none" stroke="#8a6238" strokeWidth={2.1} strokeLinecap="round" />
        <path d="M -1 36 q 4 6 -2 10" fill="none" stroke="#6a4a28" strokeWidth={1.6} strokeLinecap="round" />
      </g>
      <path d={`M ${RIGHT_POST + 4} -150 l 10 0 l -2 8 l -8 2 Z`} fill="#2c2420" />

      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={`moss${i}`}
          cx={WALL_L + 18 + i * 22}
          cy={-6}
          rx={7 + hash(i + 12) * 6}
          ry={2.4}
          fill={i % 2 ? "#3f6a38" : "#5d7a40"}
          opacity={0.45}
        />
      ))}
    </g>
  );
};
