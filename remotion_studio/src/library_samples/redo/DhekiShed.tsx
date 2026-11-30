/**
 * Place 13: the open pounding shed (ঢেঁকিঘর). A low plastered earth floor seen a little from above, three rear
 * posts and two stout front posts standing on it, a low split-bamboo fence on one rear bay only, and a thick
 * do-chala straw roof whose shaded underside (rafters, purlins) shows beneath the front eave. No walls, no door:
 * it is a work shed, not the family veranda. World coordinates, ground-locked. Sun from the right.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";
import { BambooPost, MudMottle } from "../SvgRooms";

const q = (t: number, a: number, c: number, b: number) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * c + t * t * b;

/* front eave, rear eave, ridge: all quadratic curves, x runs linearly with t */
const EAVE = { x0: 318, x1: 1622, y0: 556, yc: 520, y1: 548 };
const REAR = { x0: 408, x1: 1538, y0: 618, yc: 592, y1: 612 };
const RIDGE = { x0: 492, x1: 1466, y0: 428, yc: 358, y1: 420 };
type Line = typeof EAVE;
const ex = (l: Line, t: number) => lerp(l.x0, l.x1, t);
const ey = (l: Line, t: number) => q(t, l.y0, l.yc, l.y1);
const tAt = (l: Line, x: number) => (x - l.x0) / (l.x1 - l.x0);

const FLOOR_TOP = "M 412 842 Q 960 828 1534 840 L 1652 958 Q 980 978 306 962 Z";

export const DhekiFloor: React.FC = () => {
  const uid = `dfl${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a98356" />
          <stop offset="45%" stopColor="#c8a674" />
          <stop offset="100%" stopColor="#d3b380" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <path d={FLOOR_TOP} />
        </clipPath>
      </defs>
      <ellipse cx={940} cy={988} rx={720} ry={18} fill="#24380f" opacity={0.28} />
      {/* thickness of the low mud plinth */}
      <path d="M 306 962 Q 980 978 1652 958 L 1658 984 Q 980 1004 300 988 Z" fill="#8f6a42" />
      <path d="M 306 962 Q 980 978 1652 958 L 1653 966 Q 980 986 305 970 Z" fill="#e0c290" opacity={0.7} />
      <MudMottle x={316} y={966} w={1320} h={26} seed={131} />
      <path d={FLOOR_TOP} fill={`url(#${uid}-top)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        <MudMottle x={320} y={838} w={1320} h={132} seed={133} />
        {/* cow-dung wash strokes */}
        {Array.from({ length: 30 }, (_, i) => {
          const x = 340 + hash(i * 7) * 1250;
          const y = 852 + hash(i * 11) * 104;
          return <path key={i} d={`M ${x} ${y} q 36 ${-10 + hash(i) * 6} ${78} 1`} fill="none" stroke={i % 2 ? "#e6c897" : "#93703f"} strokeWidth={4} opacity={0.2} strokeLinecap="round" />;
        })}
        {/* shade of the roof over the back of the floor */}
        <path d="M 400 828 L 1560 826 L 1590 878 Q 980 900 366 882 Z" fill="#3a2208" opacity={0.18} />
        <path d="M 380 830 L 1580 828 L 1566 856 Q 980 868 396 858 Z" fill="#3a2208" opacity={0.16} />
        {/* sunlight falling in from the right */}
        <path d="M 1420 838 L 1660 838 L 1660 970 L 1330 972 Z" fill="#ffe4a8" opacity={0.2} />
        {/* spilled paddy and rice round the mortar and the baskets */}
        {Array.from({ length: 230 }, (_, i) => {
          const near = i < 150;
          const cx = near ? 1100 + (hash(i * 3) - 0.5) * (hash(i) > 0.5 ? 300 : 190) : 380 + hash(i * 13) * 1200;
          const cy = near ? 938 + (hash(i * 5) - 0.5) * 46 : 878 + hash(i * 17) * 82;
          return <ellipse key={i} cx={cx} cy={cy} rx={3} ry={1.35} fill={i % 4 === 0 ? "#fbf0cf" : i % 4 === 1 ? "#8f6c28" : "#ecc968"} transform={`rotate(${hash(i * 9) * 180} ${cx} ${cy})`} />;
        })}
      </g>
      <path d="M 306 962 Q 980 978 1652 958" fill="none" stroke="#ecd2a0" strokeWidth={2.4} opacity={0.7} />
    </g>
  );
};

const Footing: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <ellipse cx={x - r * 0.9} cy={y + 3} rx={r * 1.7} ry={r * 0.28} fill="#3a2208" opacity={0.26} />
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.34} fill="#9a7448" />
    <ellipse cx={x} cy={y - 3} rx={r * 0.72} ry={r * 0.26} fill="#b99262" />
  </g>
);

/** Rear posts, the low bamboo fence in the right-hand bay, and the shaded underside of the roof. */
export const DhekiShedRear: React.FC = () => {
  const uid = `dsr${useId().replace(/:/g, "")}`;
  const under = `M ${EAVE.x0 + 6} ${EAVE.y0} Q ${(EAVE.x0 + EAVE.x1) / 2} ${EAVE.yc} ${EAVE.x1 - 6} ${EAVE.y1} L ${REAR.x1} ${REAR.y1} Q ${(REAR.x0 + REAR.x1) / 2} ${REAR.yc} ${REAR.x0} ${REAR.y0} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-under`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c2710" />
          <stop offset="100%" stopColor="#7a5628" />
        </linearGradient>
      </defs>
      {/* low split-bamboo fence, right rear bay only: stakes in the floor, two rails */}
      <g>
        {Array.from({ length: 21 }, (_, i) => {
          const x = 1218 + i * 14.2;
          const top = 774 + hash(i * 3) * 9;
          return (
            <g key={i}>
              <path d={`M ${x} 848 L ${x + 0.5} ${top} L ${x + 4.5} ${top - 7} L ${x + 9} ${top} L ${x + 9.5} 848 Z`} fill={i % 3 === 0 ? "#a07c40" : i % 3 === 1 ? "#b8944e" : "#8c6a36"} />
              <path d={`M ${x + 7} ${top + 2} L ${x + 7.2} 845`} stroke="#e6cc88" strokeWidth={1.4} opacity={0.6} />
            </g>
          );
        })}
        {[794, 826].map((y) => (
          <g key={y}>
            <path d={`M 1210 ${y + 2} Q 1360 ${y - 3} 1522 ${y}`} stroke="#5a3c1c" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M 1212 ${y} Q 1360 ${y - 5} 1520 ${y - 2}`} stroke="#c6a056" strokeWidth={4.5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <ellipse cx={1368} cy={850} rx={170} ry={6} fill="#3a2208" opacity={0.25} />
      </g>
      {[
        { x: 446, bot: 846, seed: 21, lean: -0.3 },
        { x: 972, bot: 838, seed: 25, lean: 0.2 },
        { x: 1500, bot: 846, seed: 33, lean: 0.35 },
      ].map((p) => (
        <g key={p.x}>
          <Footing x={p.x} y={p.bot} r={19} />
          <BambooPost x={p.x} top={592} bot={p.bot} lean={p.lean} seed={p.seed} thin />
        </g>
      ))}
      <path d={under} fill={`url(#${uid}-under)`} />
      {/* rafters running back under the straw */}
      {Array.from({ length: 15 }, (_, i) => {
        const t = (i + 0.5) / 15;
        return (
          <g key={i}>
            <line x1={ex(EAVE, t)} y1={ey(EAVE, t)} x2={ex(REAR, t)} y2={ey(REAR, t)} stroke="#a8843f" strokeWidth={7} strokeLinecap="round" />
            <line x1={ex(EAVE, t) + 1.5} y1={ey(EAVE, t)} x2={ex(REAR, t) + 1.5} y2={ey(REAR, t)} stroke="#e0c378" strokeWidth={2} opacity={0.6} />
          </g>
        );
      })}
      {Array.from({ length: 120 }, (_, i) => {
        const t = hash(i * 3 + 1);
        const k = hash(i * 7 + 2);
        const x = lerp(ex(EAVE, t), ex(REAR, t), k);
        const y = lerp(ey(EAVE, t), ey(REAR, t), k);
        return <line key={i} x1={x} y1={y} x2={x + (hash(i) - 0.5) * 22} y2={y + 4 + hash(i + 4) * 5} stroke="#c39c52" strokeWidth={1.2} opacity={0.45} />;
      })}
      {/* rear eave beam and its straw lip */}
      <path d={`M ${REAR.x0 - 8} ${REAR.y0 + 2} Q ${(REAR.x0 + REAR.x1) / 2} ${REAR.yc + 2} ${REAR.x1 + 8} ${REAR.y1 + 2}`} stroke="#5a3c1c" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d={`M ${REAR.x0 - 8} ${REAR.y0} Q ${(REAR.x0 + REAR.x1) / 2} ${REAR.yc} ${REAR.x1 + 8} ${REAR.y1}`} stroke="#c6a056" strokeWidth={6} fill="none" strokeLinecap="round" />
      {Array.from({ length: 130 }, (_, i) => {
        const t = (i + hash(i)) / 130;
        const x = ex(REAR, t);
        const y = ey(REAR, t) + 3;
        return <line key={i} x1={x} y1={y} x2={x + (hash(i * 5) - 0.5) * 7} y2={y + 4 + hash(i * 9) * 11} stroke={i % 2 ? "#a8823e" : "#7a5a2a"} strokeWidth={1.7} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** The two front posts, the front slope of straw with its thickness, fringe and ridge. */
export const DhekiShedFront: React.FC<{ f: number }> = ({ f }) => {
  const uid = `dsf${useId().replace(/:/g, "")}`;
  const mid = (EAVE.x0 + EAVE.x1) / 2;
  const rmid = (RIDGE.x0 + RIDGE.x1) / 2;
  const chala = `M ${EAVE.x0} ${EAVE.y0} Q ${mid} ${EAVE.yc} ${EAVE.x1} ${EAVE.y1} Q ${EAVE.x1 - 56} ${EAVE.y1 - 88} ${RIDGE.x1} ${RIDGE.y1} Q ${rmid} ${RIDGE.yc} ${RIDGE.x0} ${RIDGE.y0} Q ${EAVE.x0 + 62} ${EAVE.y0 - 86} ${EAVE.x0} ${EAVE.y0} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-straw`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4c67c" />
          <stop offset="45%" stopColor="#c9a25a" />
          <stop offset="100%" stopColor="#a07a3a" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2204" stopOpacity={0.34} />
          <stop offset="55%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0b4" stopOpacity={0.3} />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <path d={chala} />
        </clipPath>
      </defs>
      {/* stout front posts on mud footings */}
      {[
        { x: 372, lean: -0.35, seed: 41, t: tAt(EAVE, 372) },
        { x: 1562, lean: 0.4, seed: 47, t: tAt(EAVE, 1562) },
      ].map((p) => (
        <g key={p.x}>
          <Footing x={p.x} y={956} r={31} />
          <g transform={`translate(${p.x}, 0) scale(1.35, 1) translate(${-p.x}, 0)`}>
            <BambooPost x={p.x} top={ey(EAVE, p.t) - 6} bot={956} lean={p.lean} seed={p.seed} />
          </g>
        </g>
      ))}
      {/* eave beam tied on the post heads */}
      <path d={`M ${EAVE.x0 + 14} ${EAVE.y0 + 9} Q ${mid} ${EAVE.yc + 9} ${EAVE.x1 - 14} ${EAVE.y1 + 9}`} stroke="#5a3c1c" strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={`M ${EAVE.x0 + 14} ${EAVE.y0 + 7} Q ${mid} ${EAVE.yc + 7} ${EAVE.x1 - 14} ${EAVE.y1 + 7}`} stroke="#bf9a52" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M ${EAVE.x0 + 18} ${EAVE.y0 + 4} Q ${mid} ${EAVE.yc + 4} ${EAVE.x1 - 18} ${EAVE.y1 + 4}`} stroke="#ecd592" strokeWidth={2.4} fill="none" opacity={0.65} />
      {[372, 1562].map((x) => {
        const y = ey(EAVE, tAt(EAVE, x)) + 8;
        return <path key={x} d={`M ${x - 16} ${y - 10} L ${x + 16} ${y + 12} M ${x + 16} ${y - 10} L ${x - 16} ${y + 12} M ${x - 15} ${y} L ${x + 15} ${y + 2}`} stroke="#6b4a24" strokeWidth={3.4} fill="none" />;
      })}
      {/* straw ends: the thickness of the roof at the two gable edges */}
      <path d={`M ${EAVE.x0} ${EAVE.y0} Q ${EAVE.x0 + 62} ${EAVE.y0 - 86} ${RIDGE.x0} ${RIDGE.y0} L ${RIDGE.x0 - 24} ${RIDGE.y0 + 8} Q ${EAVE.x0 + 30} ${EAVE.y0 - 70} ${EAVE.x0 - 22} ${EAVE.y0 + 10} Z`} fill="#8a6730" />
      <path d={`M ${EAVE.x1} ${EAVE.y1} Q ${EAVE.x1 - 56} ${EAVE.y1 - 88} ${RIDGE.x1} ${RIDGE.y1} L ${RIDGE.x1 + 20} ${RIDGE.y1 + 7} Q ${EAVE.x1 - 24} ${EAVE.y1 - 72} ${EAVE.x1 + 22} ${EAVE.y1 + 8} Z`} fill="#c9a45c" />
      <path d={chala} fill={`url(#${uid}-straw)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {/* four courses of thatch, each with its shadow and hanging straw ends */}
        {[0.74, 0.5, 0.27, 0.04].map((k, row) => {
          const yAt = (t: number) => lerp(ey(EAVE, t), ey(RIDGE, t), k) + (noise2D("dheki-course", t * 9, row) * 6);
          const pts = Array.from({ length: 41 }, (_, i) => {
            const t = -0.04 + (i / 40) * 1.08;
            return `${(250 + t * 1440).toFixed(0)} ${yAt((250 + t * 1440 - EAVE.x0) / (EAVE.x1 - EAVE.x0)).toFixed(1)}`;
          });
          return (
            <g key={row}>
              <path d={`M ${pts.join(" L ")}`} stroke="#4e3410" strokeWidth={9} fill="none" opacity={0.34} transform="translate(-2, 7)" />
              <path d={`M ${pts.join(" L ")}`} stroke="#ead08a" strokeWidth={2.4} fill="none" opacity={0.65} />
              {Array.from({ length: 190 }, (_, i) => {
                const x = 300 + (i + hash(row * 97 + i)) * 7.1;
                const y = yAt((x - EAVE.x0) / (EAVE.x1 - EAVE.x0)) - 5;
                const len = 9 + hash(row * 31 + i * 3) * 17;
                return <line key={i} x1={x} y1={y} x2={x + (x - 970) * 0.014 + (hash(i + row) - 0.5) * 5} y2={y + len} stroke={i % 3 === 0 ? "#f0d894" : i % 3 === 1 ? "#8a6428" : "#b8903e"} strokeWidth={1.6} opacity={0.85} />;
              })}
            </g>
          );
        })}
        {/* loose straws down the slope */}
        {Array.from({ length: 420 }, (_, i) => {
          const x = 310 + hash(i * 3 + 5) * 1320;
          const y = 372 + hash(i * 7 + 9) * 180;
          const len = 20 + hash(i * 11) * 34;
          return <line key={i} x1={x} y1={y} x2={x + (x - 970) * 0.03} y2={y + len} stroke={i % 2 ? "#f2dc9a" : "#7c5a24"} strokeWidth={1.1} opacity={0.42} />;
        })}
        <ellipse cx={640} cy={470} rx={110} ry={34} fill="#6a4a1c" opacity={0.2} />
        <ellipse cx={1180} cy={498} rx={80} ry={24} fill="#5c6a2a" opacity={0.16} />
        <path d={chala} fill={`url(#${uid}-sun)`} />
      </g>
      {/* thick eave lip and its uneven fringe */}
      <path d={`M ${EAVE.x0 - 6} ${EAVE.y0 + 2} Q ${mid} ${EAVE.yc + 1} ${EAVE.x1 + 6} ${EAVE.y1 + 2}`} stroke="#8e6a2e" strokeWidth={12} fill="none" strokeLinecap="round" />
      {Array.from({ length: 300 }, (_, i) => {
        const t = (i + hash(i * 13)) / 300;
        const x = ex(EAVE, t);
        const y = ey(EAVE, t) + 1;
        const len = 7 + hash(i * 19) * 13 + (hash(i * 23) > 0.93 ? 12 : 0);
        const sway = noise2D("dheki-fringe", f * 0.03, i * 0.11) * 1.4;
        return <line key={i} x1={x} y1={y} x2={x + (hash(i * 29) - 0.5) * 8 + sway} y2={y + len} stroke={i % 3 === 0 ? "#e2c478" : i % 3 === 1 ? "#a57e36" : "#735220"} strokeWidth={2} strokeLinecap="round" />;
      })}
      <path d={`M ${EAVE.x0 - 4} ${EAVE.y0 - 2} Q ${mid} ${EAVE.yc - 3} ${EAVE.x1 + 4} ${EAVE.y1 - 2}`} stroke="#e8cc84" strokeWidth={3.4} fill="none" opacity={0.7} />
      {/* ridge roll of straw, its bamboo and jute ties */}
      <path d={`M ${RIDGE.x0 - 26} ${RIDGE.y0 + 8} Q ${rmid} ${RIDGE.yc - 2} ${RIDGE.x1 + 22} ${RIDGE.y1 + 7}`} stroke="#866028" strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d={`M ${RIDGE.x0 - 24} ${RIDGE.y0 + 4} Q ${rmid} ${RIDGE.yc - 6} ${RIDGE.x1 + 20} ${RIDGE.y1 + 3}`} stroke="#b89246" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M ${RIDGE.x0 - 14} ${RIDGE.y0 - 2} Q ${rmid} ${RIDGE.yc - 12} ${RIDGE.x1 + 12} ${RIDGE.y1 - 3}`} stroke="#dcbc70" strokeWidth={4} fill="none" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.5) / 9;
        const x = ex(RIDGE, t);
        const y = ey(RIDGE, t) + 2;
        return (
          <g key={i}>
            <path d={`M ${x - 4} ${y - 11} L ${x + 3} ${y + 12} M ${x + 5} ${y - 11} L ${x - 5} ${y + 12}`} stroke="#5a3c18" strokeWidth={2.6} />
            <path d={`M ${x} ${y - 10} l -8 -13 M ${x} ${y - 10} l 2 -16 M ${x} ${y - 10} l 10 -11`} stroke="#c9a456" strokeWidth={1.8} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
