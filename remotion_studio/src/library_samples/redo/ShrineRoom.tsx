/**
 * The family shrine room (ঠাকুরঘর) seen through its door in the verandah wall.
 * Every sacred object is the series' own design from cinematic/sets/VedicHouseDay (Episode 4): the carved teak
 * khat with Gobinda, the stone Gopal and the shalagram, the brass lamps and the flower plate.
 * The door is dressed as the series' shrine door: teak frame, leaves folded back, maroon curtain tied to the left
 * jamb, mango-leaf toran. Nothing on an idol glows (BAL-05): the warm light is the lamps on the walls and floor.
 */
import React, { useId } from "react";
import { BrassLamp, FlowerPlate, KhatThrone, VhdDefs } from "../../cinematic/sets/VedicHouseDay";
import { GlowDefs } from "../../cinematic/fx/Fx";
import { BACK_Y, DOOR, doorPath } from "./ShrineGeo";

const flick = (f: number) => 0.9 + 0.06 * Math.sin(f * 0.23) + 0.04 * Math.sin(f * 0.57 + 1.3);

export const ShrineRoom: React.FC<{ f: number }> = ({ f }) => {
  const uid = `sr${useId().replace(/:/g, "")}`;
  const { cx, r, spring, crown } = DOOR;
  const L = cx - r;
  const R = cx + r;
  const fl = flick(f);
  const wallFoot = 786;
  return (
    <g>
      <GlowDefs />
      <VhdDefs />
      <defs>
        <clipPath id={`${uid}-door`}>
          <path d={doorPath()} />
        </clipPath>
        <linearGradient id={`${uid}-wall`} gradientUnits="userSpaceOnUse" x1={0} y1={crown} x2={0} y2={wallFoot}>
          <stop offset="0%" stopColor="#4a2814" />
          <stop offset="42%" stopColor="#8c5a2e" />
          <stop offset="100%" stopColor="#bd8850" />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} gradientUnits="userSpaceOnUse" x1={0} y1={wallFoot} x2={0} y2={BACK_Y}>
          <stop offset="0%" stopColor="#5c2416" />
          <stop offset="100%" stopColor="#8a3c26" />
        </linearGradient>
        <radialGradient id={`${uid}-warm`}>
          <stop offset="0%" stopColor="#ffd488" stopOpacity={0.75} />
          <stop offset="45%" stopColor="#ffac50" stopOpacity={0.34} />
          <stop offset="100%" stopColor="#ff8c30" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-edge`} gradientUnits="userSpaceOnUse" cx={cx - 40} cy={700} r={290}>
          <stop offset="45%" stopColor="#1c0a02" stopOpacity={0} />
          <stop offset="100%" stopColor="#1c0a02" stopOpacity={0.72} />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${uid}-door)`}>
        <rect x={L - 10} y={crown - 10} width={r * 2 + 20} height={BACK_Y - crown + 30} fill={`url(#${uid}-wall)`} />
        {/* the lamps light the whitewashed wall behind the khat */}
        <ellipse cx={cx - 112} cy={668} rx={150} ry={170} fill={`url(#${uid}-warm)`} opacity={fl} />
        <ellipse cx={cx + 118} cy={706} rx={130} ry={136} fill={`url(#${uid}-warm)`} opacity={0.8 * fl} />
        {/* inner corner of the room */}
        <path d={`M ${L - 10} ${crown} L ${L + 52} ${crown + 40} L ${L + 52} ${wallFoot} L ${L - 10} ${wallFoot + 34} Z`} fill="#2e1406" opacity={0.46} />
        <path d={`M ${L + 52} ${crown + 40} L ${L + 52} ${wallFoot}`} stroke="#2a1206" strokeWidth={2} opacity={0.6} />
        {/* red-oxide dado */}
        <rect x={L - 10} y={wallFoot - 58} width={r * 2 + 20} height={58} fill="#7c2c1a" />
        <rect x={L - 10} y={wallFoot - 61} width={r * 2 + 20} height={4} fill="#e0b478" opacity={0.7} />
        {/* timber ceiling beams */}
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={L - 10} y={crown + 30 + i * 28} width={r * 2 + 20} height={9 - i * 2} fill="#2c1608" />
            <rect x={L - 10} y={crown + 30 + i * 28} width={r * 2 + 20} height={2} fill="#9a6a38" opacity={0.6} />
          </g>
        ))}
        {/* floor running back from the sill */}
        <rect x={L - 10} y={wallFoot} width={r * 2 + 20} height={BACK_Y - wallFoot + 20} fill={`url(#${uid}-floor)`} />
        <path d={`M ${L - 10} ${wallFoot} L ${R + 10} ${wallFoot}`} stroke="#2e1006" strokeWidth={3} opacity={0.7} />
        {[-150, -70, 10, 90, 170].map((dx) => (
          <path key={dx} d={`M ${cx + dx * 0.82} ${wallFoot} L ${cx + dx * 1.04} ${BACK_Y + 8}`} stroke="#b4603c" strokeWidth={1.2} opacity={0.35} />
        ))}

        <KhatThrone x={cx - 40} y={810} s={0.56} f={f} />
        <ellipse cx={cx - 110} cy={724} rx={78} ry={84} fill={`url(#${uid}-warm)`} opacity={0.85 * fl} />
        <BrassLamp x={cx - 120} y={843} s={0.62} f={f} kind="pilsuj" seed={91} />
        <FlowerPlate x={cx - 12} y={838} s={0.56} />
        <BrassLamp x={cx + 58} y={838} s={0.95} f={f} kind="pradip" seed={93} />
        {/* warm pool on the floor */}
        <ellipse cx={cx - 40} cy={832} rx={210} ry={34} fill={`url(#${uid}-warm)`} opacity={0.55 * fl} />
        <rect x={L - 10} y={crown - 10} width={r * 2 + 20} height={BACK_Y - crown + 30} fill={`url(#${uid}-edge)`} />

        {/* the thickness of the wall: left reveal and soffit seen from the right */}
        <path
          d={`M ${L} ${BACK_Y} L ${L} ${spring} A ${r} ${spring - crown} 0 0 1 ${cx} ${crown} A ${r - 30} ${spring - crown - 20} 0 0 0 ${L + 40} ${spring + 8} L ${L + 40} ${BACK_Y - 16} Z`}
          fill="#a5764a"
        />
        <path d={`M ${L + 40} ${BACK_Y - 16} L ${L + 40} ${spring + 8} A ${r - 30} ${spring - crown - 20} 0 0 1 ${cx} ${crown}`} fill="none" stroke="#f0c488" strokeWidth={3} opacity={0.75} />
        <path
          d={`M ${cx} ${crown} A ${r} ${spring - crown} 0 0 1 ${R} ${spring} L ${R} ${BACK_Y} L ${R - 12} ${BACK_Y - 5} L ${R - 12} ${spring + 4} A ${r - 8} ${spring - crown - 14} 0 0 0 ${cx} ${crown} Z`}
          fill="#3c1e0c"
        />
      </g>
    </g>
  );
};

/** Teak frame, folded door leaves, curtain, toran and sill around the opening. */
export const ShrineDoorDressing: React.FC<{ f: number }> = ({ f }) => {
  const { cx, r, spring, crown } = DOOR;
  const L = cx - r;
  const R = cx + r;
  return (
    <g>
      {/* folded-back leaves lying against the wall */}
      {[
        { x: L - 76, lit: "#7c4a24", dark: "#5a3016" },
        { x: R + 20, lit: "#6a3c1c", dark: "#48240e" },
      ].map((p, i) => (
        <g key={i}>
          <path d={`M ${p.x + 8} ${spring + 8} l 56 0 l 0 ${BACK_Y - spring - 12} l -56 0 Z`} fill="#2a1206" opacity={0.26} />
          <rect x={p.x} y={spring} width={56} height={BACK_Y - spring - 6} fill={p.lit} />
          <rect x={i ? p.x + 46 : p.x} y={spring} width={10} height={BACK_Y - spring - 6} fill={p.dark} />
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <rect x={p.x + 9} y={spring + 14 + k * 74} width={38} height={58} rx={3} fill="none" stroke="#3a1c0a" strokeWidth={3} />
              <path d={`M ${p.x + 11} ${spring + 70 + k * 74} l 34 0`} stroke="#b4804a" strokeWidth={1.6} opacity={0.6} />
              {[16, 40].map((dx) => <circle key={dx} cx={p.x + dx} cy={spring + 9 + k * 74} r={2.6} fill="#d8a84a" />)}
            </g>
          ))}
        </g>
      ))}
      {/* teak frame, then the brick ring and its lime moulding */}
      <path d={doorPath(7)} fill="none" stroke="#552a10" strokeWidth={15} />
      <path d={doorPath(2)} fill="none" stroke="#a86c36" strokeWidth={2.5} opacity={0.8} />
      {Array.from({ length: 21 }, (_, i) => {
        const a0 = Math.PI * (1 - i / 21) - 0.012;
        const a1 = Math.PI * (1 - (i + 1) / 21) + 0.012;
        const at = (a: number, g: number) => `${(cx + Math.cos(a) * (r + g)).toFixed(1)} ${(spring - Math.sin(a) * (spring - crown + g)).toFixed(1)}`;
        return <path key={i} d={`M ${at(a0, 15)} L ${at(a0, 42)} L ${at(a1, 42)} L ${at(a1, 15)} Z`} fill={["#b96844", "#a65a3a", "#c97c52", "#98503a"][(i * 3) % 4]} />;
      })}
      <path d={`M ${cx - r - 47} ${spring} A ${r + 47} ${spring - crown + 47} 0 0 1 ${cx + r + 47} ${spring}`} fill="none" stroke="#f2e4c6" strokeWidth={10} />
      <path d={`M ${cx - r - 52} ${spring} A ${r + 52} ${spring - crown + 52} 0 0 1 ${cx + r + 52} ${spring}`} fill="none" stroke="#7a3c20" strokeWidth={2} opacity={0.6} />
      {[L - 34, R + 34].map((x) => (
        <g key={x}>
          <rect x={x - 26} y={spring - 2} width={52} height={15} rx={2} fill="#efdfbe" />
          <rect x={x - 22} y={spring + 13} width={44} height={6} fill="#4a2008" opacity={0.35} />
        </g>
      ))}
      {/* maroon curtain tied back to the left jamb */}
      <g transform={`rotate(${(Math.sin(f * 0.045) * 0.35).toFixed(3)} ${L + 40} ${crown + 80})`}>
        <path d={`M ${L + 2} ${spring - 40} Q ${L + 34} ${crown + 28} ${L + 112} ${crown + 18} Q ${L + 68} ${spring - 10} ${L + 22} ${spring + 70} Q ${L + 38} ${spring + 150} ${L + 28} ${BACK_Y - 6} L ${L + 2} ${BACK_Y - 4} Z`} fill="#7e1c20" />
        <path d={`M ${L + 90} ${crown + 28} Q ${L + 58} ${spring - 18} ${L + 17} ${spring + 66} M ${L + 54} ${crown + 46} Q ${L + 32} ${spring - 24} ${L + 10} ${spring + 62} M ${L + 13} ${spring + 76} Q ${L + 22} ${spring + 160} ${L + 17} ${BACK_Y - 8}`} fill="none" stroke="#560d12" strokeWidth={4} />
        <path d={`M ${L + 110} ${crown + 20} Q ${L + 70} ${spring - 8} ${L + 23} ${spring + 70} Q ${L + 38} ${spring + 150} ${L + 28} ${BACK_Y - 6}`} fill="none" stroke="#c4484a" strokeWidth={2.4} opacity={0.7} />
        <path d={`M ${L + 1} ${spring + 70} L ${L + 26} ${spring + 68}`} stroke="#e4b452" strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* mango-leaf toran strung under the crown */}
      <path d={`M ${L + 6} ${spring - 22} Q ${cx} ${spring - 98} ${R - 6} ${spring - 22}`} fill="none" stroke="#8a6a30" strokeWidth={2} />
      {Array.from({ length: 19 }, (_, i) => {
        const t = (i + 0.5) / 19;
        const x = L + 6 + (R - L - 12) * t;
        const y = spring - 22 - 152 * t * (1 - t);
        const sw = Math.sin(f * 0.05 + i * 0.9) * 1.6;
        return (
          <g key={i} transform={`translate(${x}, ${y}) rotate(${sw})`}>
            <path d="M 0 0 C -9 10 -6 24 0 33 C 6 24 9 10 0 0 Z" fill={i % 2 ? "#3e7a2e" : "#5e9c3a"} />
            <path d="M 0 2 L 0 28" stroke="#a4c86a" strokeWidth={1} opacity={0.7} />
            {i % 4 === 2 && <circle cx={0} cy={2} r={5} fill="#f4a01c" />}
          </g>
        );
      })}
      {/* teak sill, the child's seat */}
      <path d={`M ${L - 18} ${BACK_Y - 2} L ${R + 18} ${BACK_Y - 2} L ${R + 26} ${BACK_Y + 10} L ${L - 26} ${BACK_Y + 10} Z`} fill="#8a5228" />
      <path d={`M ${L - 18} ${BACK_Y - 2} L ${R + 18} ${BACK_Y - 2}`} stroke="#d49a5c" strokeWidth={3} />
      <rect x={L - 26} y={BACK_Y + 10} width={r * 2 + 52} height={12} fill="#54280e" />
    </g>
  );
};
