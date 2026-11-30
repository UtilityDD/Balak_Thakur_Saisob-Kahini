/**
 * Inner-quarter shrine of the twelve brothers' Medinimandal house (ঠাকুরঘর).
 * A dark brick room opening off the andarmahal verandah: one small niche,
 * one red cloth, two oil lamps. Limewashed brick, red-oxide dado, a timber
 * bressumer. Not a public temple, not a palace, not the Ujanchar mud house.
 *
 * Origin (x, y) is the courtyard ground. Negative local y is above that ground.
 * The verandah and the shrine floor are one line, SHRINE_FLOOR px above it.
 * Place feet at world y = y + SHRINE_FLOOR (y defaults to ROOM_GROUND).
 *
 * Opening, clear, inside the brick arch (a figure can sit or stand here):
 *   local x = 908 .. 1172 (centre SHRINE_DOOR_X = 1040)
 *   local y = -496 .. -96 (crown to sill). Height is DOOR_H, 400.
 *   The timber sill is flush: its top edge is the floor, not a step.
 * Seat just inside the opening, on that floor, clear of the lamps:
 *   local x = 1040, local y = -96.
 * Verandah standing place, left of the left jamb and right of the pier:
 *   local x = 790, local y = -96.
 * The two lamps are drawn here (local 970 and 1110, base y = -172).
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { bricks, DOOR_H, ROOM_GROUND } from "../SvgRooms";

/** Verandah and shrine floor. Local y of every standing or seated foot. */
export const SHRINE_FLOOR = -96;
/** Centre of the clear doorway. The seat just inside is (SHRINE_DOOR_X, SHRINE_FLOOR). */
export const SHRINE_DOOR_X = 1040;
/** Verandah, left of the jamb. Charu's feet: (SHRINE_VERANDA_X, SHRINE_FLOOR). */
export const SHRINE_VERANDA_X = 790;

const FLOOR = SHRINE_FLOOR;
const CX = SHRINE_DOOR_X;
const R = 132;
const STILT = DOOR_H - R;
const SPRING = FLOOR - STILT;
const CROWN = SPRING - R;
const OPEN_L = CX - R;
const OPEN_R = CX + R;
const RING = 28;

const WALL_L = -480;
const WALL_R = 1980;
const WALL_TOP = -608;
const PARAPET_TOP = -692;
const BEAM_TOP = -626;
const BEAM_BOT = -566;

const PIER_L = 548;
const PIER_R = 1364;
const PIER_W = 76;

const NICHE_BASE = -258;
const NICHE_R = 28;
const NICHE_STILT = 48;
const NICHE_SPRING = NICHE_BASE - NICHE_STILT;

const LAMP_BASE = -172;
const LAMP_L = 970;
const LAMP_R = 1110;

const STEP_TOP = -44;
const STEP_L = CX - 160;
const STEP_W = 320;

function arcPoints(cx: number, springY: number, r: number, segments: number): Array<[number, number]> {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const a = Math.PI * (1 - i / segments);
    return [cx + Math.cos(a) * r, springY - Math.sin(a) * r];
  });
}

/** Floor-to-crown opening. Counterclockwise, so it punches out of a clockwise wall. */
function archOpening(cx: number, springY: number, baseY: number, r: number): string {
  const pts = arcPoints(cx, springY, r, 16);
  const [lx, ly] = pts[0];
  const [rx, ry] = pts[pts.length - 1];
  const mid = pts
    .slice(1, -1)
    .map(([px, py]) => `L ${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(" ");
  return `M ${lx.toFixed(1)} ${baseY} L ${lx.toFixed(1)} ${ly.toFixed(1)} ${mid} L ${rx.toFixed(1)} ${ry.toFixed(1)} L ${rx.toFixed(1)} ${baseY} Z`;
}

function ringStone(cx: number, springY: number, t0: number, t1: number, rIn: number, rOut: number): string {
  const at = (t: number, r: number): [number, number] => {
    const a = Math.PI * (1 - t);
    return [cx + Math.cos(a) * r, springY - Math.sin(a) * r];
  };
  const i0 = at(t0, rIn);
  const im = at((t0 + t1) / 2, rIn);
  const i1 = at(t1, rIn);
  const o1 = at(t1, rOut);
  const om = at((t0 + t1) / 2, rOut);
  const o0 = at(t0, rOut);
  return `M ${i0[0].toFixed(1)} ${i0[1].toFixed(1)} Q ${im[0].toFixed(1)} ${im[1].toFixed(1)} ${i1[0].toFixed(1)} ${i1[1].toFixed(1)} L ${o1[0].toFixed(1)} ${o1[1].toFixed(1)} Q ${om[0].toFixed(1)} ${om[1].toFixed(1)} ${o0[0].toFixed(1)} ${o0[1].toFixed(1)} Z`;
}

/** Slow oil-lamp gutter, always in (0.45, 1). Two phases so the pair does not blink together. */
function lampFlick(f: number, phase: number): number {
  return 0.74 + 0.18 * Math.sin(f * 0.22 + phase) + 0.08 * Math.sin(f * 0.47 + phase * 1.4);
}

function OilLamp({
  cx, base, f, phase, wickSide,
}: {
  cx: number;
  base: number;
  f: number;
  phase: number;
  wickSide: 1 | -1;
}) {
  const flick = lampFlick(f, phase);
  const tall = 15 + Math.sin(f * 0.18 + phase) * 4.2 + Math.sin(f * 0.43 + phase) * 2.1;
  const lean = Math.sin(f * 0.16 + phase) * 2.3 * wickSide;
  const bowlY = base - 13;
  const wickX = cx + wickSide * 7;
  const tipX = wickX + lean;
  const tipY = bowlY - 6 - tall;
  return (
    <g>
      <ellipse cx={cx} cy={base + 3} rx={16} ry={4} fill="#120c08" opacity={0.45} />
      <path d={`M ${cx - 8} ${base} L ${cx - 5} ${base - 8} L ${cx + 5} ${base - 8} L ${cx + 8} ${base} Z`} fill="#5a3820" />
      <ellipse cx={cx} cy={bowlY} rx={11} ry={4.6} fill="#a68444" />
      <ellipse cx={cx - 2} cy={bowlY - 1.2} rx={6} ry={2.2} fill="#e6c888" opacity={0.85} />
      <path
        d={`M ${cx + wickSide * 6} ${bowlY} L ${cx + wickSide * 13} ${bowlY - 2} L ${cx + wickSide * 6} ${bowlY - 4} Z`}
        fill="#c4a060"
      />
      <path
        d={`M ${wickX - 3.2} ${bowlY - 5} Q ${wickX + lean * 0.35} ${bowlY - 6 - tall * 0.55} ${tipX} ${tipY} Q ${wickX + lean * 0.15} ${bowlY - 5 - tall * 0.42} ${wickX + 3.2} ${bowlY - 5} Z`}
        fill="#ffb04a"
        opacity={0.82 + 0.18 * flick}
      />
      <path
        d={`M ${wickX - 1.5} ${bowlY - 5} Q ${wickX + lean * 0.25} ${bowlY - 6 - tall * 0.4} ${tipX - lean * 0.15} ${tipY + 5.5} Q ${wickX} ${bowlY - 6 - tall * 0.28} ${wickX + 1.5} ${bowlY - 5} Z`}
        fill="#fff1c8"
        opacity={flick}
      />
      <ellipse cx={cx} cy={bowlY - 16} rx={30} ry={22} fill="#ffc27a" opacity={0.16 * flick} />
    </g>
  );
}

export const VedicShrineArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `shr${useId().replace(/:/g, "")}`;
  const opening = archOpening(CX, SPRING, FLOOR, R);
  const niche = archOpening(CX, NICHE_SPRING, NICHE_BASE, NICHE_R);
  const facade = `M ${WALL_L} ${WALL_TOP} L ${WALL_R} ${WALL_TOP} L ${WALL_R} ${FLOOR} L ${WALL_L} ${FLOOR} Z ${opening}`;
  const sway = Math.sin(f * 0.05) * 1.15 + Math.sin(f * 0.013 + 0.8) * 0.55;
  const hem = Math.sin(f * 0.05 + 0.4) * 3.4;
  const glowL = lampFlick(f, 0.4);
  const glowR = lampFlick(f, 2.4);
  const spill = (glowL + glowR) / 2;
  const wallH = FLOOR - WALL_TOP;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-lime`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4efe4" />
          <stop offset="55%" stopColor="#e4d8c4" />
          <stop offset="100%" stopColor="#cfc0a6" />
        </linearGradient>
        <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0c06" stopOpacity={0.5} />
          <stop offset="42%" stopColor="#1a0c06" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#1a0c06" stopOpacity={0.04} />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0604" />
          <stop offset="58%" stopColor="#1a100c" />
          <stop offset="100%" stopColor="#2a1812" />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a382c" />
          <stop offset="100%" stopColor="#3a2018" />
        </linearGradient>
        <radialGradient id={`${uid}-lamp`} cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor="#ffd7a4" stopOpacity={0.95} />
          <stop offset="48%" stopColor="#ffb15a" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#ffb15a" stopOpacity={0} />
        </radialGradient>
        <pattern id={`${uid}-bond`} width="28" height="16" patternUnits="userSpaceOnUse">
          <rect width="28" height="16" fill="#a86848" />
          <rect x="0.7" y="0.6" width="26.4" height="6.6" fill="#c47a52" />
          <rect x="0.7" y="8.5" width="12.2" height="6.4" fill="#a85d3c" />
          <rect x="14.6" y="8.5" width="12.6" height="6.4" fill="#8e4e34" />
          <path d="M 0 8 H 28 M 14 0 V 8 M 0 8 V 16 M 28 8 V 16" stroke="#5a2c18" strokeWidth="0.7" />
        </pattern>
        <pattern id={`${uid}-darkbond`} width="26" height="14" patternUnits="userSpaceOnUse">
          <rect width="26" height="14" fill="#140c08" />
          <rect x="0.6" y="0.5" width="24.6" height="5.6" fill="#3a2418" />
          <rect x="0.6" y="7.4" width="11.2" height="5.4" fill="#2a1810" />
          <rect x="13.2" y="7.4" width="12" height="5.4" fill="#24140e" />
          <path d="M 0 7 H 26 M 13 0 V 7 M 0 7 V 14 M 26 7 V 14" stroke="#0c0604" strokeWidth="0.6" />
        </pattern>
        <clipPath id={`${uid}-facade`} clipPathUnits="userSpaceOnUse">
          <path clipRule="evenodd" d={facade} />
        </clipPath>
        <clipPath id={`${uid}-room`} clipPathUnits="userSpaceOnUse">
          <path d={opening} />
        </clipPath>
        <clipPath id={`${uid}-plinth`} clipPathUnits="userSpaceOnUse">
          <rect x={-560} y={FLOOR + 12} width={2720} height={78} />
        </clipPath>
        <clipPath id={`${uid}-pierL`} clipPathUnits="userSpaceOnUse">
          <rect x={PIER_L} y={BEAM_BOT} width={PIER_W} height={FLOOR - BEAM_BOT} />
        </clipPath>
        <clipPath id={`${uid}-pierR`} clipPathUnits="userSpaceOnUse">
          <rect x={PIER_R} y={BEAM_BOT} width={PIER_W} height={FLOOR - BEAM_BOT} />
        </clipPath>
      </defs>

      <ContactShadow x={760} y={16} rx={1480} ry={26} opacity={0.36} sunDir={1} />

      {/* left thickness: the wall is a brick leaf, lime only on the face */}
      <path
        d={`M ${WALL_L - 46} ${PARAPET_TOP + 18} L ${WALL_L} ${PARAPET_TOP + 8} L ${WALL_L} ${FLOOR} L ${WALL_L - 18} ${FLOOR + 8} L ${WALL_L - 40} ${FLOOR + 4} Z`}
        fill="#7a4030"
      />
      <path
        d={`M ${WALL_L - 46} ${PARAPET_TOP + 18} L ${WALL_L} ${PARAPET_TOP + 8} L ${WALL_L} ${FLOOR} L ${WALL_L - 18} ${FLOOR + 8} L ${WALL_L - 40} ${FLOOR + 4} Z`}
        fill={`url(#${uid}-bond)`}
        opacity={0.45}
      />
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={`hdr${i}`}
          x={WALL_L - 34 + (i % 2) * 6}
          y={-160 - i * 58}
          width={20}
          height={11}
          rx={1}
          fill={i % 2 ? "#a86848" : "#6a3220"}
          stroke="#4a2414"
          strokeWidth={0.4}
        />
      ))}

      {/* dark room, seen only through the opening */}
      <g clipPath={`url(#${uid}-room)`}>
        <rect x={OPEN_L - 8} y={CROWN - 8} width={R * 2 + 16} height={DOOR_H + 16} fill={`url(#${uid}-room)`} />
        <rect x={OPEN_L - 8} y={CROWN - 8} width={R * 2 + 16} height={DOOR_H + 16} fill={`url(#${uid}-darkbond)`} opacity={0.85} />
        <path d={`M ${OPEN_L} ${FLOOR} L ${OPEN_L + 22} ${FLOOR - 6} L ${OPEN_L + 26} ${CROWN + 16} L ${OPEN_L} ${CROWN} Z`} fill="#0c0604" opacity={0.72} />
        <path d={`M ${OPEN_R} ${FLOOR} L ${OPEN_R - 18} ${FLOOR - 6} L ${OPEN_R - 22} ${CROWN + 18} L ${OPEN_R} ${CROWN} Z`} fill="#0c0604" opacity={0.55} />
        <path d={`M ${OPEN_L} ${CROWN + 4} L ${OPEN_R} ${CROWN + 2} L ${OPEN_R - 16} ${CROWN + 36} L ${OPEN_L + 16} ${CROWN + 34} Z`} fill="#0c0604" opacity={0.72} />
        {[0, 1].map((i) => (
          <g key={`bm${i}`}>
            <path
              d={`M ${OPEN_L + 18} ${CROWN + 22 + i * 14} L ${OPEN_R - 18} ${CROWN + 16 + i * 14}`}
              stroke="#3a2414"
              strokeWidth={7}
              strokeLinecap="round"
            />
            <path
              d={`M ${OPEN_L + 18} ${CROWN + 19 + i * 14} L ${OPEN_R - 18} ${CROWN + 13 + i * 14}`}
              stroke="#8a6844"
              strokeWidth={1.4}
              opacity={0.45}
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* red-oxide floor, near edge is the sill a figure sits on */}
        <path
          d={`M ${OPEN_L} ${FLOOR} L ${OPEN_R} ${FLOOR} L ${OPEN_R - 26} ${LAMP_BASE + 4} L ${OPEN_L + 26} ${LAMP_BASE + 4} Z`}
          fill={`url(#${uid}-floor)`}
        />
        <path
          d={`M ${OPEN_L + 8} ${FLOOR - 4} L ${OPEN_R - 8} ${FLOOR - 4} L ${OPEN_R - 30} ${LAMP_BASE + 8} L ${OPEN_L + 30} ${LAMP_BASE + 8} Z`}
          fill="#2a160e"
          opacity={0.28}
        />
        <ellipse cx={CX} cy={FLOOR - 12} rx={40} ry={8} fill="#1a0c08" opacity={0.32} />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={`scuff${i}`}
            d={`M ${OPEN_L + 36 + i * 52} ${FLOOR - 28 - (i % 2) * 10} q ${18 + hash(i) * 16} -4 ${40} 3`}
            fill="none"
            stroke="#6a3828"
            strokeWidth={4}
            opacity={0.28}
            strokeLinecap="round"
          />
        ))}

        {/* lamplight on the back wall — the only brightness in the room */}
        <ellipse cx={CX} cy={NICHE_BASE + 10} rx={86} ry={64} fill={`url(#${uid}-lamp)`} opacity={0.55 * spill} />
        <ellipse cx={LAMP_L} cy={LAMP_BASE - 28} rx={36} ry={28} fill={`url(#${uid}-lamp)`} opacity={0.7 * glowL} />
        <ellipse cx={LAMP_R} cy={LAMP_BASE - 28} rx={36} ry={28} fill={`url(#${uid}-lamp)`} opacity={0.7 * glowR} />

        {/* one niche. The brass mass stays under the cloth: no face, no arms, no attributes. */}
        <path d={niche} fill="#100806" />
        <path d={niche} fill="none" stroke="#e7dcc8" strokeWidth={6} />
        <path d={niche} fill="none" stroke="#2a160c" strokeWidth={2} opacity={0.7} transform="translate(0, 2)" />
        <path d={`M ${CX - NICHE_R - 6} ${NICHE_BASE} L ${CX + NICHE_R + 6} ${NICHE_BASE} L ${CX + NICHE_R + 4} ${NICHE_BASE + 12} L ${CX - NICHE_R - 4} ${NICHE_BASE + 12} Z`} fill="#cbb89a" />
        <path d={`M ${CX - NICHE_R - 6} ${NICHE_BASE} L ${CX + NICHE_R + 6} ${NICHE_BASE} L ${CX + NICHE_R + 4} ${NICHE_BASE + 3} L ${CX - NICHE_R - 4} ${NICHE_BASE + 3} Z`} fill="#f4efe4" opacity={0.8} />
        <ellipse cx={CX} cy={NICHE_BASE + 8} rx={16} ry={4.2} fill="#5a3c18" />
        <ellipse cx={CX} cy={NICHE_BASE + 6} rx={11} ry={3} fill="#d4b06a" />
        <path d={`M ${CX - 7} ${NICHE_BASE + 5} Q ${CX} ${NICHE_BASE - 6} ${CX + 6} ${NICHE_BASE + 6}`} fill="none" stroke="#f0d49a" strokeWidth={1.2} opacity={0.85} />

        <g transform={`rotate(${sway}, ${CX + 4}, ${NICHE_SPRING - NICHE_R + 4})`}>
          <line
            x1={CX - NICHE_R + 2}
            y1={NICHE_SPRING - NICHE_R + 6}
            x2={CX + NICHE_R + 8}
            y2={NICHE_SPRING - NICHE_R + 4}
            stroke="#5a3820"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d={`M ${CX - 16} ${NICHE_SPRING - NICHE_R + 8}
                L ${CX + 30} ${NICHE_SPRING - NICHE_R + 4}
                L ${CX + 46} ${NICHE_BASE + 16 + hem}
                Q ${CX + 18} ${NICHE_BASE + 28 + hem} ${CX + 4} ${NICHE_BASE + 8}
                L ${CX - 10} ${NICHE_BASE - 8} Z`}
            fill="#8e2420"
          />
          <path
            d={`M ${CX + 2} ${NICHE_SPRING - NICHE_R + 6}
                L ${CX + 26} ${NICHE_SPRING - NICHE_R + 4}
                L ${CX + 36} ${NICHE_BASE + 12 + hem}
                L ${CX + 12} ${NICHE_BASE + 6 + hem * 0.6} Z`}
            fill="#6a1614"
          />
          <path
            d={`M ${CX - 8} ${NICHE_SPRING - NICHE_R + 12} Q ${CX + 10} ${NICHE_SPRING - 10} ${CX + 6} ${NICHE_BASE - 20}`}
            fill="none"
            stroke="#c45a48"
            strokeWidth={1.6}
            opacity={0.75}
          />
        </g>

        <ellipse cx={LAMP_L} cy={LAMP_BASE - 8} rx={10} ry={16} fill="#0c0604" opacity={0.35} />
        <ellipse cx={LAMP_R} cy={LAMP_BASE - 8} rx={10} ry={16} fill="#0c0604" opacity={0.35} />
        <OilLamp cx={LAMP_L} base={LAMP_BASE} f={f} phase={0.4} wickSide={1} />
        <OilLamp cx={LAMP_R} base={LAMP_BASE} f={f} phase={2.4} wickSide={-1} />
      </g>

      {/* verandah wall: brick under a worn lime skim, red-oxide dado, hole at the shrine door */}
      <g clipPath={`url(#${uid}-facade)`}>
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill="#b56a44" />
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill={`url(#${uid}-bond)`} opacity={0.9} />
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill={`url(#${uid}-lime)`} opacity={0.78} />
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill={`url(#${uid}-shade)`} />
        <rect x={WALL_L} y={FLOOR - 108} width={WALL_R - WALL_L} height={108} fill="#8a4034" />
        <rect x={WALL_L} y={FLOOR - 108} width={WALL_R - WALL_L} height={5} fill="#6a3028" opacity={0.7} />
        <rect x={WALL_L} y={SPRING - 14} width={WALL_R - WALL_L} height={15} fill={`url(#${uid}-lime)`} />
        <rect x={WALL_L} y={SPRING - 14} width={WALL_R - WALL_L} height={3} fill="#fff6e6" opacity={0.55} />
        {[
          [260, -470, 48, 20],
          [760, -250, 64, 26],
          [1288, -420, 44, 18],
          [1680, -210, 70, 24],
          [-120, -300, 56, 22],
          [1500, -500, 36, 16],
        ].map(([fx, fy, fw, fh], i) => (
          <ellipse key={`flake${i}`} cx={fx} cy={fy} rx={fw} ry={fh} fill={i % 2 ? "#a85d3c" : "#c47a52"} opacity={0.9} />
        ))}
        {[
          [-220, -180],
          [300, -440],
          [760, -200],
          [1280, -160],
          [1604, -360],
          [1840, -240],
        ].map(([bx, by], i) => (
          <rect
            key={`rep${i}`}
            x={bx}
            y={by}
            width={24}
            height={11}
            rx={1}
            fill={hash(i + 4) > 0.5 ? "#8a4a32" : "#d09068"}
            stroke="#6a3220"
            strokeWidth={0.4}
          />
        ))}
        <path d={`M 760 -220 q 8 20 2 44 q -6 16 4 28`} fill="none" stroke="#6a5040" strokeWidth={1.1} opacity={0.45} />
        <path d={`M 1560 -400 q -6 18 2 36`} fill="none" stroke="#6a5040" strokeWidth={1} opacity={0.4} />
        {/* high vent, far left — a brick grille, not a second door */}
        <path d="M -98 -470 L -98 -424 Q -80 -458 -62 -424 L -62 -470 Z" fill="#1a100c" />
        <path d="M -104 -424 Q -80 -466 -56 -424" fill="none" stroke="#e7dcc8" strokeWidth={5} />
        {[-90, -78, -66].map((bx) => (
          <rect key={`vent${bx}`} x={bx} y={-466} width={4} height={40} rx={1} fill="#5a3820" />
        ))}
      </g>

      {/* timber frame on the rim, then the brick ring. The hole itself stays DOOR_H clear. */}
      <path
        d={arcPoints(CX, SPRING, R + 5, 14)
          .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
          .join(" ")}
        fill="none"
        stroke="#5a3820"
        strokeWidth={8}
      />
      <rect x={OPEN_L - 10} y={SPRING} width={10} height={STILT} fill="#5a3820" />
      <rect x={OPEN_R} y={SPRING} width={10} height={STILT} fill="#4a2c18" />
      <rect x={OPEN_L - 10} y={SPRING} width={3} height={STILT} fill="#c4a070" opacity={0.4} />
      <rect x={OPEN_R + 7} y={SPRING} width={3} height={STILT} fill="#2a140c" opacity={0.45} />

      {Array.from({ length: 9 }, (_, i) => {
        const slot = 1 / 9;
        const gap = 0.012;
        const t0 = i * slot + gap;
        const t1 = (i + 1) * slot - gap;
        const key = i === 4;
        const tone = key ? "#e6c2a4" : hash(i + 2) > 0.66 ? "#d09068" : hash(i + 2) > 0.33 ? "#c47a52" : "#a85d3c";
        return (
          <path
            key={`vous${i}`}
            d={ringStone(CX, SPRING, t0, t1, R - 1, R + RING + (key ? 6 : 0))}
            fill={tone}
            stroke="#5a2c18"
            strokeWidth={0.7}
          />
        );
      })}
      <path
        d={arcPoints(CX, SPRING, R - 1, 14)
          .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
          .join(" ")}
        fill="none"
        stroke="#1a0c08"
        strokeWidth={7}
        opacity={0.55}
      />
      <path
        d={arcPoints(CX, SPRING, R + RING, 14)
          .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
          .join(" ")}
        fill="none"
        stroke="#f0d8c0"
        strokeWidth={1.8}
        opacity={0.5}
      />
      <path
        d={`M ${OPEN_L} ${SPRING} L ${OPEN_L + 12} ${SPRING + 5} L ${OPEN_L + 8} ${FLOOR} L ${OPEN_L} ${FLOOR} Z`}
        fill="#2a140c"
        opacity={0.35}
      />

      {/* shutters folded back onto the wall, so the opening stays empty */}
      {[
        { x: OPEN_L - 36, shade: "#4a2c18" },
        { x: OPEN_R + 16, shade: "#3a2014" },
      ].map((s) => (
        <g key={s.x}>
          <rect x={s.x} y={SPRING + 4} width={20} height={STILT - 6} fill="#7a5232" />
          <rect x={s.x} y={SPRING + 4} width={4} height={STILT - 6} fill={s.shade} />
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1={s.x + 3}
              y1={SPRING + 28 + i * 48}
              x2={s.x + 18}
              y2={SPRING + 28 + i * 48}
              stroke="#5a3820"
              strokeWidth={1.2}
              opacity={0.55}
            />
          ))}
          {[0.22, 0.72].map((k) => (
            <rect key={k} x={s.x - 3} y={SPRING + STILT * k} width={16} height={6} rx={1} fill="#2c241c" />
          ))}
        </g>
      ))}

      {/* verandah piers, brick, clear of the door and of the standing place at x = 790 */}
      {[
        [PIER_L, 3],
        [PIER_R, 9],
      ].map(([px, seed]) => (
        <g key={px}>
          <path
            d={`M ${px - 10} ${BEAM_BOT + 16} L ${px + 2} ${BEAM_BOT + 12} L ${px + 2} ${FLOOR} L ${px - 12} ${FLOOR + 5} Z`}
            fill="#6a3220"
          />
          <path
            d={`M ${px + PIER_W - 4} ${BEAM_BOT + 12} L ${px + PIER_W + 10} ${BEAM_BOT + 18} L ${px + PIER_W + 8} ${FLOOR + 4} L ${px + PIER_W - 4} ${FLOOR} Z`}
            fill="#e2b898"
            opacity={0.8}
          />
          <g clipPath={`url(#${uid}-pier${px === PIER_L ? "L" : "R"})`}>{bricks(px, BEAM_BOT + 16, PIER_W, FLOOR - (BEAM_BOT + 16), seed)}</g>
          <rect x={px} y={BEAM_BOT + 16} width={8} height={FLOOR - (BEAM_BOT + 16)} fill="#3a1c0c" opacity={0.2} />
          <rect x={px + PIER_W - 6} y={BEAM_BOT + 16} width={6} height={FLOOR - (BEAM_BOT + 16)} fill="#fff6e6" opacity={0.16} />
          <rect x={px - 8} y={BEAM_BOT} width={PIER_W + 16} height={16} fill={`url(#${uid}-lime)`} />
          <rect x={px - 8} y={BEAM_BOT} width={PIER_W + 16} height={4} fill="#fff6e6" opacity={0.7} />
          <path d={`M ${px + 10} ${BEAM_BOT + 6} l 14 2 l -4 7 Z`} fill="#c47a52" />
        </g>
      ))}

      {/* timber bressumer and rafter tails — the verandah roof, not a temple spire */}
      <path d={`M ${WALL_L - 24} ${BEAM_TOP} L ${WALL_R + 30} ${BEAM_TOP - 4} L ${WALL_R + 22} ${BEAM_BOT} L ${WALL_L - 16} ${BEAM_BOT + 4} Z`} fill="#4a2c18" />
      <path d={`M ${WALL_L - 24} ${BEAM_TOP} L ${WALL_R + 30} ${BEAM_TOP - 4} L ${WALL_R + 26} ${BEAM_TOP + 8} L ${WALL_L - 18} ${BEAM_TOP + 10} Z`} fill="#6b4528" />
      <path d={`M ${WALL_L - 20} ${BEAM_TOP + 2} L ${WALL_R + 20} ${BEAM_TOP - 2}`} stroke="#c4a070" strokeWidth={2} opacity={0.45} />
      {Array.from({ length: 46 }, (_, i) => {
        const rx = WALL_L + 16 + i * 54;
        const drop = 8 + hash(i + 2) * 7;
        return (
          <g key={`raft${i}`}>
            <ellipse cx={rx} cy={BEAM_BOT + drop} rx={7} ry={4.6} fill="#3a2414" />
            <ellipse cx={rx - 1.4} cy={BEAM_BOT + drop - 1} rx={2.8} ry={1.8} fill="#c4a070" opacity={0.65} />
          </g>
        );
      })}

      <path d={`M ${WALL_L - 8} ${WALL_TOP + 4} L ${WALL_R + 10} ${WALL_TOP} L ${WALL_R + 6} ${PARAPET_TOP + 36} L ${WALL_L - 4} ${PARAPET_TOP + 40} Z`} fill="#a86848" />
      <path d={`M ${WALL_L - 8} ${WALL_TOP + 4} L ${WALL_R + 10} ${WALL_TOP} L ${WALL_R + 6} ${PARAPET_TOP + 36} L ${WALL_L - 4} ${PARAPET_TOP + 40} Z`} fill={`url(#${uid}-bond)`} opacity={0.4} />
      <path d={`M ${WALL_L - 16} ${PARAPET_TOP} L ${WALL_R + 20} ${PARAPET_TOP - 6} L ${WALL_R + 12} ${PARAPET_TOP + 22} L ${WALL_L - 8} ${PARAPET_TOP + 26} Z`} fill={`url(#${uid}-lime)`} />
      <path d={`M ${WALL_L - 16} ${PARAPET_TOP} L ${WALL_R + 20} ${PARAPET_TOP - 6} L ${WALL_R + 16} ${PARAPET_TOP + 4} L ${WALL_L - 10} ${PARAPET_TOP + 6} Z`} fill="#fff6e6" opacity={0.55} />
      <path d={`M 1508 ${PARAPET_TOP + 8} l 20 1 l -5 8 Z`} fill="#b56840" />
      {[420, 980, 1540].map((sx, i) => (
        <path
          key={`stain${i}`}
          d={`M ${sx} ${PARAPET_TOP + 24} q ${4 + i} 14 ${-2} ${22 + hash(i) * 12}`}
          fill="none"
          stroke="#6a5040"
          strokeWidth={1.2}
          opacity={0.35}
        />
      ))}

      {/* right return, lit on the arris */}
      <path d={`M ${WALL_R} ${PARAPET_TOP + 6} L ${WALL_R + 64} ${PARAPET_TOP + 28} L ${WALL_R + 64} ${FLOOR + 18} L ${WALL_R} ${FLOOR} Z`} fill="#8a4a32" />
      <path d={`M ${WALL_R} ${PARAPET_TOP + 6} L ${WALL_R + 64} ${PARAPET_TOP + 28} L ${WALL_R + 64} ${PARAPET_TOP + 40} L ${WALL_R} ${PARAPET_TOP + 16} Z`} fill="#f3ead4" />
      <path d={`M ${WALL_R} ${BEAM_TOP} L ${WALL_R + 58} ${BEAM_TOP + 16} L ${WALL_R + 58} ${BEAM_BOT + 8} L ${WALL_R} ${BEAM_BOT} Z`} fill="#4a2818" />

      {/* plinth, red-oxide floor edge, one household step up to the door */}
      <g clipPath={`url(#${uid}-plinth)`}>{bricks(-540, FLOOR + 14, 2680, 74, 91)}</g>
      <rect x={-540} y={FLOOR} width={2680} height={14} fill="#7a4034" />
      <rect x={-540} y={FLOOR} width={2680} height={3} fill="#c47a62" opacity={0.75} />
      <rect x={-540} y={FLOOR + 11} width={2680} height={3} fill="#4a2418" opacity={0.4} />
      {/* sill, flush with the floor. Top edge is local y = SHRINE_FLOOR. */}
      <rect x={OPEN_L - 8} y={FLOOR} width={R * 2 + 16} height={11} fill="#6b4528" />
      <rect x={OPEN_L - 8} y={FLOOR} width={R * 2 + 16} height={3} fill="#c4a070" opacity={0.7} />
      <path d={`M ${CX - 20} ${FLOOR + 4} l 16 3 l -6 4 Z`} fill="#4a2c18" opacity={0.5} />
      {[180, 640, 1500, 1900].map((cx, i) => (
        <path key={`chip${i}`} d={`M ${cx} ${FLOOR} l ${18 + i * 2} 0 l -5 9 Z`} fill="#a85d3c" />
      ))}
      {[240, 700, 1280, 1760].map((cx, i) => (
        <ellipse key={`salt${i}`} cx={cx} cy={FLOOR + 28} rx={26 + i * 3} ry={7} fill="#f4f0e8" opacity={0.13} />
      ))}

      <path d={`M ${STEP_L - 8} ${STEP_TOP} L ${STEP_L + 8} ${STEP_TOP + 5} L ${STEP_L + 8} ${-2} L ${STEP_L - 10} ${-4} Z`} fill="#5a2c18" />
      <rect x={STEP_L} y={STEP_TOP} width={STEP_W} height={-STEP_TOP} fill="#a85d3c" />
      <g>{bricks(STEP_L + 4, STEP_TOP + 8, STEP_W - 8, -STEP_TOP - 12, 17)}</g>
      <rect x={STEP_L - 4} y={STEP_TOP} width={STEP_W + 8} height={6} fill="#e7dcc8" />
      <rect x={STEP_L - 4} y={STEP_TOP + 5} width={STEP_W + 8} height={3} fill="#6a4030" opacity={0.4} />
      <rect x={STEP_L + STEP_W - 8} y={STEP_TOP} width={8} height={-STEP_TOP} fill="#fff6e6" opacity={0.14} />
      <path d={`M ${CX - 10} ${STEP_TOP} l 18 0 l -5 7 Z`} fill="#8a4a32" />

      {/* lamp spill on the threshold and the step. Same gutter as the two flames. */}
      <path
        d={`M ${OPEN_L + 24} ${FLOOR + 8} L ${OPEN_R - 24} ${FLOOR + 8} L ${OPEN_R + 36} ${STEP_TOP + 10} L ${OPEN_L - 28} ${STEP_TOP + 10} Z`}
        fill="#ffc27a"
        opacity={0.16 * spill}
      />
      <ellipse cx={CX} cy={STEP_TOP + 16} rx={150} ry={16} fill="#ffd7a4" opacity={0.1 * spill} />

      <path d="M -560 0 Q 1040 12 2240 0 L 2230 18 L -548 16 Z" fill="#5c4030" opacity={0.34} />
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse
          key={`peb${i}`}
          cx={-500 + i * 168 + hash(i) * 20}
          cy={8 + hash(i + 3) * 6}
          rx={3 + hash(i + 1) * 2.6}
          ry={1.8 + hash(i + 2) * 1.3}
          fill={hash(i) > 0.5 ? "#8a7a68" : "#d8d0c4"}
          opacity={0.7}
        />
      ))}
    </g>
  );
};
