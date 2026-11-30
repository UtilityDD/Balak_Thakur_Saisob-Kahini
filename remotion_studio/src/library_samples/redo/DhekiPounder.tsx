/**
 * Place 13: the dheki itself, drawn so a child can name every part. One long heavy log; an axle through it between
 * two short forked posts (পোয়া); at the head a wooden pestle (মুষল / মোনা) with an iron shoe over a mortar (গড়)
 * sunk in the earth floor; at the short end the flattened treadle where the foot presses, with a hollow under it.
 * World coordinates (ground-locked layer). Everything that moves is computed from one angle, so the foot stays on
 * the treadle and the pestle stays fixed to the beam in every frame.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";

/** The axle. */
export const PIVOT = { x: 806, y: 868 };
/** Distances along the beam from the axle: tail end, the sole of the pressing foot, the pestle, the head end. */
const D_TAIL = -158;
export const D_FOOT = -112;
const D_PESTLE = 292;
const D_HEAD = 326;
const HALF_TAIL = 14;
const HALF_HEAD = 21;
const PESTLE_LEN = 84;
export const MORTAR = { x: 1100, y: 930 };

const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)));

/** 0 = pestle in the mortar, treadle up; 1 = foot pressed down, pestle high. A 48 frame stroke. */
export function dhekiLift(f: number) {
  const u = (((f - 48 + 20) % 48) + 48) % 48;
  if (u < 16) return ease(u / 16);
  if (u < 27) return 1;
  if (u < 33) return 1 - Math.pow((u - 27) / 6, 2);
  return 0;
}

/** A short dust-and-grain burst just after the pestle lands. */
export function dhekiThud(f: number) {
  const u = (((f - 48 + 20) % 48) + 48) % 48;
  return u >= 33 && u < 43 ? 1 - (u - 33) / 10 : 0;
}

export const beamAngle = (lift: number) => lerp(3.6, 18.5, lift);

/** A point at distance d along the beam and o across it (negative = above the centre line). */
export function beamPoint(lift: number, d: number, o = 0) {
  const a = (-beamAngle(lift) * Math.PI) / 180;
  return { x: PIVOT.x + d * Math.cos(a) - o * Math.sin(a), y: PIVOT.y + d * Math.sin(a) + o * Math.cos(a) };
}

/** Where the sole of the pressing foot rests: the top of the treadle. */
export const treadlePoint = (lift: number) => beamPoint(lift, D_FOOT, -HALF_TAIL - 1);

/** One short forked post of the fulcrum, set in the floor. */
const ForkPost: React.FC<{ x: number; base: number; top: number; w: number; wood: string; far?: boolean }> = ({ x, base, top, w, wood, far }) => (
  <g>
    <ellipse cx={x} cy={base + 1} rx={w * 0.95} ry={w * 0.26} fill="#7c5a38" />
    <ellipse cx={x - w * 0.5} cy={base + 3} rx={w * 0.9} ry={w * 0.18} fill="#3a2410" opacity={0.28} />
    <path
      d={`M ${x - w / 2 - 2} ${base} L ${x - w / 2} ${top + 6} Q ${x - w / 2 + 1} ${top - 8} ${x - w * 0.22} ${top - 7} L ${x - w * 0.06} ${top + 9} L ${x + w * 0.12} ${top - 5} Q ${x + w / 2} ${top - 8} ${x + w / 2} ${top + 6} L ${x + w / 2 + 2} ${base} Q ${x} ${base + 7} ${x - w / 2 - 2} ${base} Z`}
      fill={`url(#${wood})`}
      stroke="#2a170a"
      strokeWidth={1.6}
    />
    <path d={`M ${x + w * 0.22} ${top + 6} L ${x + w * 0.26} ${base - 4}`} stroke="#d3a46c" strokeWidth={3} opacity={0.45} strokeLinecap="round" />
    <path d={`M ${x - w * 0.18} ${top + 16} q -2 ${(base - top) * 0.4} 2 ${(base - top) * 0.66}`} fill="none" stroke="#2e1a0a" strokeWidth={1.5} opacity={0.6} />
    {far && <path d={`M ${x - w / 2} ${top} L ${x + w / 2} ${top} L ${x + w / 2 + 2} ${base} L ${x - w / 2 - 2} ${base} Z`} fill="#2a1608" opacity={0.28} />}
  </g>
);

const WoodDefs: React.FC<{ uid: string }> = ({ uid }) => (
  <defs>
    <linearGradient id={`${uid}-post`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#4a2a14" />
      <stop offset="62%" stopColor="#7c4c26" />
      <stop offset="100%" stopColor="#9a6636" />
    </linearGradient>
    <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#8a532a" />
      <stop offset="55%" stopColor="#6c3e1e" />
      <stop offset="100%" stopColor="#40230f" />
    </linearGradient>
  </defs>
);

/** Behind the beam: the hollow under the treadle, the far post, and the far half of the mortar. */
export const DhekiBack: React.FC = () => {
  const uid = `dpb${useId().replace(/:/g, "")}`;
  const t = beamPoint(1, D_TAIL + 30);
  return (
    <g>
      <WoodDefs uid={uid} />
      {/* soft shadow of the whole log on the floor */}
      <ellipse cx={868} cy={940} rx={252} ry={13} fill="#3a240e" opacity={0.24} />
      {/* the shallow hollow the treadle drops into */}
      <ellipse cx={t.x} cy={936} rx={44} ry={9} fill="#6a4828" />
      <ellipse cx={t.x + 3} cy={938} rx={33} ry={5.5} fill="#40280f" />
      <ForkPost x={PIVOT.x + 24} base={912} top={PIVOT.y - 40} w={25} wood={`${uid}-post`} far />
      {/* mortar: a stone collar set flush in the floor, the dark bowl, paddy and white rice inside */}
      <ellipse cx={MORTAR.x} cy={MORTAR.y + 2} rx={84} ry={25} fill="#8a6a46" />
      <ellipse cx={MORTAR.x} cy={MORTAR.y} rx={68} ry={20} fill="#aca08e" />
      <ellipse cx={MORTAR.x} cy={MORTAR.y} rx={68} ry={20} fill="none" stroke="#6a5c4c" strokeWidth={2} />
      <ellipse cx={MORTAR.x} cy={MORTAR.y - 1} rx={50} ry={13.5} fill="#2c1c10" />
      <ellipse cx={MORTAR.x} cy={MORTAR.y + 2.5} rx={42} ry={9} fill="#c9a352" />
      {Array.from({ length: 46 }, (_, i) => (
        <ellipse
          key={i}
          cx={MORTAR.x + (hash(i * 3) - 0.5) * 72}
          cy={MORTAR.y + 2 + (hash(i * 5) - 0.5) * 11}
          rx={3.3}
          ry={1.4}
          fill={i % 3 === 0 ? "#fbf2d6" : i % 3 === 1 ? "#e9cc7c" : "#b98f3e"}
          transform={`rotate(${hash(i) * 180} ${MORTAR.x + (hash(i * 3) - 0.5) * 72} ${MORTAR.y + 2 + (hash(i * 5) - 0.5) * 11})`}
        />
      ))}
    </g>
  );
};

/** The log, pestle, front lip of the mortar, the near post and the axle. */
export const DhekiFront: React.FC<{ f: number }> = ({ f }) => {
  const uid = `dpf${useId().replace(/:/g, "")}`;
  const lift = dhekiLift(f);
  const thud = dhekiThud(f);
  const ang = beamAngle(lift);
  const L = (d: number, o: number) => `${d} ${o}`;
  const body = `M ${L(D_TAIL, -HALF_TAIL + 3)} Q ${L(D_TAIL + 2, -HALF_TAIL)} ${L(D_TAIL + 12, -HALF_TAIL)} L ${L(-60, -HALF_TAIL - 1)} C ${L(20, -19)} ${L(180, -HALF_HEAD)} ${L(D_HEAD - 12, -HALF_HEAD - 1)} Q ${L(D_HEAD + 7, -HALF_HEAD + 2)} ${L(D_HEAD + 8, 0)} Q ${L(D_HEAD + 7, HALF_HEAD)} ${L(D_HEAD - 12, HALF_HEAD + 1)} C ${L(180, HALF_HEAD + 3)} ${L(20, 19)} ${L(-60, HALF_TAIL + 2)} L ${L(D_TAIL + 10, HALF_TAIL)} Q ${L(D_TAIL - 3, HALF_TAIL - 2)} ${L(D_TAIL, -HALF_TAIL + 3)} Z`;
  const pt = beamPoint(lift, D_PESTLE, 0);
  return (
    <g>
      <WoodDefs uid={uid} />
      {/* pestle: fixed through the head, square to the log, with an iron shoe */}
      <g transform={`translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${(-ang).toFixed(2)})`}>
        <path d={`M -19 -4 L -16 ${PESTLE_LEN - 18} L 16 ${PESTLE_LEN - 18} L 19 -4 Z`} fill={`url(#${uid}-post)`} stroke="#2a170a" strokeWidth={1.8} />
        <path d={`M 8 14 L 8 ${PESTLE_LEN - 22}`} stroke="#d3a46c" strokeWidth={4} opacity={0.45} strokeLinecap="round" />
        <path d={`M -18 ${PESTLE_LEN - 20} L -16 ${PESTLE_LEN - 4} Q 0 ${PESTLE_LEN + 9} 16 ${PESTLE_LEN - 4} L 18 ${PESTLE_LEN - 20} Q 0 ${PESTLE_LEN - 13} -18 ${PESTLE_LEN - 20} Z`} fill="#4c4a48" stroke="#1c1a18" strokeWidth={1.4} />
        <path d={`M 5 ${PESTLE_LEN - 14} L 9 ${PESTLE_LEN - 3}`} stroke="#c9c4bc" strokeWidth={3} opacity={0.65} strokeLinecap="round" />
      </g>
      {/* the heavy log */}
      <g transform={`translate(${PIVOT.x}, ${PIVOT.y}) rotate(${(-ang).toFixed(2)})`}>
        <path d={body} fill={`url(#${uid}-side)`} stroke="#2a170a" strokeWidth={2} strokeLinejoin="round" />
        {/* the adzed top face catches the light */}
        <path d={`M ${D_TAIL + 6} ${-HALF_TAIL + 0.5} L -60 ${-HALF_TAIL} C 20 -18 180 ${-HALF_HEAD} ${D_HEAD - 10} ${-HALF_HEAD} L ${D_HEAD - 2} ${-HALF_HEAD + 8} C 200 -11 30 -9 -60 -6 L ${D_TAIL + 2} -6 Z`} fill="#bd8650" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${D_TAIL + 20 + i * 26} ${-1 + i * 4.4} C ${-20 + i * 30} ${-5 + i * 5} ${150 - i * 20} ${3 + i * 4} ${D_HEAD - 20 - i * 34} ${-3 + i * 5}`} fill="none" stroke="#2e180a" strokeWidth={1.5} opacity={0.5} />
        ))}
        <path d={`M -40 -11 C 40 -15 150 -12 250 -17`} fill="none" stroke="#e6b87a" strokeWidth={1.6} opacity={0.65} />
        <ellipse cx={128} cy={3} rx={9} ry={5} fill="#40230f" />
        <ellipse cx={128} cy={3} rx={4} ry={2} fill="#2a1408" />
        {/* end grain at the head */}
        <ellipse cx={D_HEAD + 1} cy={0} rx={8} ry={HALF_HEAD - 1} fill="#c4925a" stroke="#2a170a" strokeWidth={1.5} />
        <ellipse cx={D_HEAD + 1.5} cy={0} rx={4.5} ry={12} fill="none" stroke="#7a4e28" strokeWidth={1.4} />
        <ellipse cx={D_HEAD + 2} cy={0} rx={1.8} ry={5} fill="#7a4e28" />
        {/* iron band beside the pestle, and the pestle tenon showing on top */}
        <path d={`M ${D_PESTLE - 36} ${-HALF_HEAD - 1} L ${D_PESTLE - 25} ${-HALF_HEAD - 1} L ${D_PESTLE - 25} ${HALF_HEAD + 1} L ${D_PESTLE - 36} ${HALF_HEAD + 1} Z`} fill="#45423f" />
        <rect x={D_PESTLE - 14} y={-HALF_HEAD - 9} width={28} height={13} rx={3} fill="#6c3e1e" stroke="#2a170a" strokeWidth={1.5} />
        <ellipse cx={D_PESTLE} cy={-HALF_HEAD - 8} rx={11} ry={3.4} fill="#c4925a" />
        {/* the treadle: worn pale and smooth by years of feet */}
        <path d={`M ${D_TAIL + 6} ${-HALF_TAIL} L ${D_FOOT + 34} ${-HALF_TAIL - 0.5} L ${D_FOOT + 28} -6 L ${D_TAIL + 6} -6 Z`} fill="#dcae74" opacity={0.85} />
      </g>
      {/* near fork post, in front of the log, and the wooden axle passing through both posts */}
      <ForkPost x={PIVOT.x - 6} base={950} top={PIVOT.y - 30} w={33} wood={`${uid}-post`} />
      <path d={`M ${PIVOT.x - 6} ${PIVOT.y} L ${PIVOT.x + 30} ${PIVOT.y - 16}`} stroke="#3a2010" strokeWidth={11} strokeLinecap="round" />
      <ellipse cx={PIVOT.x - 7} cy={PIVOT.y} rx={10.5} ry={11} fill="#c4925a" stroke="#2a170a" strokeWidth={2.2} />
      <ellipse cx={PIVOT.x - 7} cy={PIVOT.y} rx={4.2} ry={4.6} fill="#7a4e28" />
      {/* front lip of the mortar covers the pestle's iron shoe when it lands */}
      <path d={`M ${MORTAR.x - 68} ${MORTAR.y} C ${MORTAR.x - 56} ${MORTAR.y + 27} ${MORTAR.x + 56} ${MORTAR.y + 27} ${MORTAR.x + 68} ${MORTAR.y} L ${MORTAR.x + 50} ${MORTAR.y - 1} C ${MORTAR.x + 38} ${MORTAR.y + 16} ${MORTAR.x - 38} ${MORTAR.y + 16} ${MORTAR.x - 50} ${MORTAR.y - 1} Z`} fill="#aca08e" />
      <path d={`M ${MORTAR.x - 50} ${MORTAR.y - 1} C ${MORTAR.x - 38} ${MORTAR.y + 16} ${MORTAR.x + 38} ${MORTAR.y + 16} ${MORTAR.x + 50} ${MORTAR.y - 1}`} fill="none" stroke="#e0d6c2" strokeWidth={3} />
      <path d={`M ${MORTAR.x - 68} ${MORTAR.y} C ${MORTAR.x - 56} ${MORTAR.y + 27} ${MORTAR.x + 56} ${MORTAR.y + 27} ${MORTAR.x + 68} ${MORTAR.y}`} fill="none" stroke="#6a5c4c" strokeWidth={2.4} />
      {thud > 0 &&
        Array.from({ length: 16 }, (_, i) => {
          const dir = (i / 15 - 0.5) * 2;
          const k = 1 - thud;
          return (
            <ellipse
              key={i}
              cx={MORTAR.x + dir * (22 + k * 62)}
              cy={MORTAR.y - 4 - Math.sin(k * Math.PI) * (12 + hash(i) * 22)}
              rx={3}
              ry={1.5}
              fill={i % 2 ? "#fbf2d6" : "#e4c372"}
              opacity={thud}
            />
          );
        })}
    </g>
  );
};

/** The waist-high bamboo rail the woman holds while she treads: two short posts behind the dheki and a cross bar. */
export const RAIL_Y = 770;
export const DhekiRail: React.FC = () => (
  <g>
    {[576, 760].map((x, i) => (
      <g key={x}>
        <ellipse cx={x} cy={905} rx={13} ry={4} fill="#5a3818" opacity={0.45} />
        <path d={`M ${x - 7} 904 L ${x - 6} ${RAIL_Y - 12} Q ${x} ${RAIL_Y - 17} ${x + 6} ${RAIL_Y - 12} L ${x + 7} 904 Z`} fill="#b08c48" stroke="#5a3c1c" strokeWidth={1.4} />
        <path d={`M ${x + 2} ${RAIL_Y - 6} L ${x + 2.5} 900`} stroke="#ecd592" strokeWidth={2.4} opacity={0.7} />
        <path d={`M ${x - 7} ${828 + i * 14} L ${x + 7} ${827 + i * 14}`} stroke="#5a3c1c" strokeWidth={4} />
      </g>
    ))}
    <path d={`M 554 ${RAIL_Y + 3} Q 668 ${RAIL_Y - 2} 784 ${RAIL_Y}`} stroke="#6a4a22" strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d={`M 554 ${RAIL_Y + 2} Q 668 ${RAIL_Y - 3} 784 ${RAIL_Y - 1}`} stroke="#c9a556" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d={`M 558 ${RAIL_Y - 1} Q 668 ${RAIL_Y - 6} 780 ${RAIL_Y - 4}`} stroke="#f2e0a0" strokeWidth={2.4} fill="none" opacity={0.75} />
    {[576, 760].map((x) => (
      <path key={x} d={`M ${x - 8} ${RAIL_Y - 7} L ${x + 8} ${RAIL_Y + 8} M ${x + 8} ${RAIL_Y - 7} L ${x - 8} ${RAIL_Y + 8}`} stroke="#6b4a24" strokeWidth={3} />
    ))}
  </g>
);
