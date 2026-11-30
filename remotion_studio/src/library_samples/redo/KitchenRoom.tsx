/**
 * The cook-room wing: a closed mud bay with the door, the open cutaway kitchen (side walls, floor in
 * perspective, shaded back wall, soot above the stove), the turned right end, the plinth and the do-chala thatch.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { BambooBar, BambooPost, MudMottle } from "../SvgRooms";
import { BACK, CHULHA, COOK_DOOR, PLINTH_TOP, ROOM, YARD } from "./KitchenGeo";

const Defs: React.FC<{ u: string }> = ({ u }) => (
  <defs>
    <linearGradient id={`${u}-mud`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#bd9564" />
      <stop offset="60%" stopColor="#b48458" />
      <stop offset="100%" stopColor="#976844" />
    </linearGradient>
    <linearGradient id={`${u}-back`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#8e6440" />
      <stop offset="45%" stopColor="#9a6e48" />
      <stop offset="100%" stopColor="#7c5436" />
    </linearGradient>
    <linearGradient id={`${u}-sideL`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#b88c5e" />
      <stop offset="100%" stopColor="#86603e" />
    </linearGradient>
    <linearGradient id={`${u}-sideR`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#4e3220" />
      <stop offset="100%" stopColor="#664630" />
    </linearGradient>
    <linearGradient id={`${u}-floor`} gradientUnits="userSpaceOnUse" x1={0} y1={BACK.foot} x2={0} y2={ROOM.front}>
      <stop offset="0%" stopColor="#8a623e" />
      <stop offset="55%" stopColor="#ad8156" />
      <stop offset="100%" stopColor="#c69a68" />
    </linearGradient>
    <linearGradient id={`${u}-shade`} gradientUnits="userSpaceOnUse" x1={0} y1={ROOM.top} x2={0} y2={ROOM.top + 190}>
      <stop offset="0%" stopColor="#170a02" stopOpacity={0.72} />
      <stop offset="55%" stopColor="#170a02" stopOpacity={0.26} />
      <stop offset="100%" stopColor="#170a02" stopOpacity={0} />
    </linearGradient>
    <linearGradient id={`${u}-soot`} gradientUnits="userSpaceOnUse" x1={0} y1={BACK.top} x2={0} y2={780}>
      <stop offset="0%" stopColor="#140b05" stopOpacity={0.86} />
      <stop offset="45%" stopColor="#1c1008" stopOpacity={0.56} />
      <stop offset="100%" stopColor="#24150a" stopOpacity={0} />
    </linearGradient>
    <linearGradient id={`${u}-thatch`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#c8a25a" />
      <stop offset="45%" stopColor="#b88e48" />
      <stop offset="100%" stopColor="#92703a" />
    </linearGradient>
    <linearGradient id={`${u}-roofsun`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#3a2204" stopOpacity={0.34} />
      <stop offset="55%" stopColor="#3a2204" stopOpacity={0} />
      <stop offset="100%" stopColor="#ffeeb0" stopOpacity={0.34} />
    </linearGradient>
    <filter id={`${u}-soft`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="9" />
    </filter>
    <filter id={`${u}-lick`} x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" />
    </filter>
    <clipPath id={`${u}-backclip`}>
      <rect x={BACK.x0} y={BACK.top} width={BACK.x1 - BACK.x0} height={BACK.foot - BACK.top} />
    </clipPath>
  </defs>
);

/**
 * Soot above the stove, built the way smoke leaves it: a thin brown wash, then many narrow tongues that lick
 * upward and lean apart, grain in the plaster, and a black crust where the wall meets the rafters.
 */
const Soot: React.FC<{ u: string }> = ({ u }) => {
  const cx = CHULHA.x + 6;
  const top = BACK.top;
  const tongue = (x: number, foot: number, w: number, lean: number) =>
    `M ${x} ${foot} C ${x - w} ${foot - (foot - top) * 0.34} ${x - w * 0.7 + lean * 0.4} ${foot - (foot - top) * 0.7} ${x - w + lean} ${top - 4}
      L ${x + w + lean} ${top - 4} C ${x + w * 0.5 + lean * 0.5} ${foot - (foot - top) * 0.7} ${x + w} ${foot - (foot - top) * 0.34} ${x} ${foot} Z`;
  return (
    <g>
      <g clipPath={`url(#${u}-backclip)`}>
        <path
          d={`M ${cx - 30} 756 C ${cx - 70} 678 ${cx - 118} 628 ${cx - 170} ${top - 12} L ${cx + 186} ${top - 12} C ${cx + 124} 626 ${cx + 74} 682 ${cx + 36} 756 Z`}
          fill={`url(#${u}-soot)`}
          opacity={0.6}
          filter={`url(#${u}-soft)`}
        />
        <g filter={`url(#${u}-lick)`}>
          {Array.from({ length: 52 }, (_, i) => {
            const t = (i + hash(i * 3) * 0.8) / 52 - 0.5;
            const foot = 610 + Math.abs(t) * 40 + hash(i * 7 + 2) * 130 * (1 - Math.abs(t));
            return <path key={i} d={tongue(cx + t * 168, foot, 3 + hash(i * 5) * 8, t * 118 + (hash(i * 9) - 0.5) * 22)} fill={i % 3 === 0 ? "#3a2210" : "#1a0d05"} opacity={0.1 + hash(i * 13) * 0.18} />;
          })}
        </g>
        {Array.from({ length: 80 }, (_, i) => {
          const rise = Math.pow(hash(i * 11 + 1), 0.6);
          const x = cx + (hash(i * 7 + 3) - 0.5) * (80 + rise * 270);
          return <circle key={`g${i}`} cx={x} cy={744 - rise * 192} r={0.6 + hash(i * 5) * 1.1} fill="#150a03" opacity={0.1 + rise * 0.24} />;
        })}
        {/* old smoke browns the whole top of the wall */}
        <path d={`M ${BACK.x0} ${top} L ${BACK.x1} ${top} L ${BACK.x1} ${top + 34} Q ${cx} ${top + 56} 960 ${top + 22} L ${BACK.x0} ${top + 16} Z`} fill="#1e1006" opacity={0.4} filter={`url(#${u}-soft)`} />
      </g>
      <ellipse cx={cx + 6} cy={(ROOM.top + BACK.top) / 2 + 8} rx={190} ry={26} fill="#0c0501" opacity={0.6} filter={`url(#${u}-soft)`} />
    </g>
  );
};

const Interior: React.FC<{ u: string }> = ({ u }) => {
  const { x0, x1, top, front } = ROOM;
  const vx = 1124;
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={front - top} fill="#3c2414" />
      {/* back wall: hand-plastered mud, a lime-washed dado worn at the foot */}
      <rect x={BACK.x0} y={BACK.top} width={BACK.x1 - BACK.x0} height={BACK.foot - BACK.top} fill={`url(#${u}-back)`} />
      <MudMottle x={BACK.x0} y={BACK.top} w={BACK.x1 - BACK.x0} h={BACK.foot - BACK.top} seed={91} />
      <path d={`M ${BACK.x0} 754 Q 960 748 1120 756 T ${BACK.x1} 752 L ${BACK.x1} ${BACK.foot} L ${BACK.x0} ${BACK.foot} Z`} fill="#6c462a" opacity={0.62} />
      <path d={`M ${BACK.x0} 754 Q 960 748 1120 756 T ${BACK.x1} 752`} fill="none" stroke="#c9a475" strokeWidth={2.4} opacity={0.6} />
      <Soot u={u} />

      {/* ceiling: the underside of the thatch, rafters running back, a tie beam */}
      <path d={`M ${x0} ${top} L ${x1} ${top} L ${BACK.x1} ${BACK.top} L ${BACK.x0} ${BACK.top} Z`} fill="#35200f" />
      {Array.from({ length: 11 }, (_, i) => {
        const xf = x0 + 20 + i * ((x1 - x0 - 40) / 10);
        const xb = BACK.x0 + 10 + i * ((BACK.x1 - BACK.x0 - 20) / 10);
        const nearSoot = Math.abs(xb - CHULHA.x) < 120;
        return (
          <g key={i}>
            <line x1={xf} y1={top + 2} x2={xb} y2={BACK.top} stroke={nearSoot ? "#2c1a0a" : "#8e6c36"} strokeWidth={8} />
            <line x1={xf + 2} y1={top + 2} x2={xb + 1} y2={BACK.top} stroke="#d8b868" strokeWidth={1.6} opacity={nearSoot ? 0.12 : 0.45} />
          </g>
        );
      })}

      {/* left side wall (lit by the sun from the right) with a jali vent and a niche */}
      <path d={`M ${x0} ${top} L ${BACK.x0} ${BACK.top} L ${BACK.x0} ${BACK.foot} L ${x0} ${front} Z`} fill={`url(#${u}-sideL)`} />
      <path d="M 698 596 L 742 614 L 742 686 L 698 680 Z" fill="#f3dfae" />
      <path d="M 698 596 L 742 614 L 742 686 L 698 680 Z" fill="#8aa45a" opacity={0.28} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={708 + i * 12} y1={600 + i * 5} x2={708 + i * 12} y2={681 + i * 2} stroke="#5a3c1c" strokeWidth={4.5} />
      ))}
      <path d="M 694 590 L 746 610 L 746 618 L 694 599 Z M 694 678 L 746 685 L 746 692 L 694 688 Z" fill="#5e3c20" />
      <path d={`M ${BACK.x0} ${BACK.top} L ${BACK.x0} ${BACK.foot}`} stroke="#3a2210" strokeWidth={4} opacity={0.5} />
      {/* right side wall in shade, with an arched niche */}
      <path d={`M ${x1} ${top} L ${BACK.x1} ${BACK.top} L ${BACK.x1} ${BACK.foot} L ${x1} ${front} Z`} fill={`url(#${u}-sideR)`} />
      <path d="M 1504 696 L 1504 654 Q 1520 632 1542 646 L 1542 694 Z" fill="#241206" />
      <path d="M 1500 698 L 1546 696 L 1546 703 L 1500 705 Z" fill="#8e6840" />
      <path d="M 1514 696 q -6 -14 4 -18 l 8 0 q 12 4 6 18 Z" fill="#8e4524" />
      <path d={`M ${BACK.x1} ${BACK.top} L ${BACK.x1} ${BACK.foot}`} stroke="#1c0e04" strokeWidth={5} opacity={0.55} />

      {/* the floor, swept and smeared with mud wash, running back in perspective */}
      <path d={`M ${x0} ${front} L ${BACK.x0} ${BACK.foot} L ${BACK.x1} ${BACK.foot} L ${x1} ${front} Z`} fill={`url(#${u}-floor)`} />
      {Array.from({ length: 9 }, (_, i) => {
        const xf = x0 + 40 + i * ((x1 - x0 - 80) / 8);
        const xb = lerp(xf, vx, 0.2);
        return <path key={i} d={`M ${xb} ${BACK.foot + 4} Q ${(xf + xb) / 2 + (hash(i) - 0.5) * 20} 846 ${xf} ${front - 4}`} fill="none" stroke="#8c6038" strokeWidth={1.6} opacity={0.2} />;
      })}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={`s${i}`} d={`M ${800 + hash(i * 3) * 620} ${806 + hash(i * 5) * 86} q 34 -8 70 2`} fill="none" stroke="#dcb682" strokeWidth={5} opacity={0.2} strokeLinecap="round" />
      ))}
      <path d={`M ${BACK.x0} ${BACK.foot} L ${BACK.x1} ${BACK.foot} L ${BACK.x1} ${BACK.foot + 12} L ${BACK.x0} ${BACK.foot + 12} Z`} fill="#24120a" opacity={0.3} />
      {/* daylight falling in over the front of the floor */}
      <path d={`M ${x0 + 12} ${front - 2} L 760 842 L 1140 846 L 1110 ${front - 2} Z`} fill="#ffdc98" opacity={0.14} />

      {/* shade under the eave */}
      <rect x={x0} y={top} width={x1 - x0} height={190} fill={`url(#${u}-shade)`} />
    </g>
  );
};

/** The closed bay with the doorway, the thick cut edges of the walls, the turned end and the plinth. */
export const KitchenWalls: React.FC = () => {
  const u = `kr${useId().replace(/:/g, "")}`;
  const D = COOK_DOOR;
  const bay = `M 292 ${PLINTH_TOP} L 296 470 L ${ROOM.x0} 470 L ${ROOM.x0} ${PLINTH_TOP} Z M ${D.x0} ${D.sill} L ${D.x0} ${D.head} L ${D.x1} ${D.head} L ${D.x1} ${D.sill} Z`;
  return (
    <g>
      <Defs u={u} />
      <Interior u={u} />

      {/* turned right end of the wing: lit side face with thickness, a woven bamboo gable above */}
      <path d={`M 1594 474 L 1694 500 L 1694 884 L 1594 ${PLINTH_TOP} Z`} fill="#c89a68" />
      <MudMottle x={1600} y={500} w={86} h={370} seed={17} />
      <path d="M 1594 474 L 1694 500 L 1694 562 L 1594 556 Z" fill="#2a1406" opacity={0.3} />
      <path d="M 1622 640 L 1668 646 L 1668 706 L 1622 704 Z" fill="#22120a" />
      {[0, 1, 2].map((i) => <BambooBar key={i} x={1628 + i * 13} y={642 + i} h={62} seed={i + 30} />)}
      <path d="M 1616 634 L 1674 641 L 1674 650 L 1616 644 Z M 1616 701 L 1674 704 L 1674 712 L 1616 710 Z" fill="#6b4528" />

      {/* closed bay: mud wall with the doorway cut through it */}
      <rect x={D.x0} y={D.head} width={D.x1 - D.x0} height={D.sill - D.head} fill="#160c06" />
      <path d={`M ${D.x0 + 6} ${D.sill} L ${D.x0 + 30} ${D.sill - 40} L ${D.x1 - 20} ${D.sill - 40} L ${D.x1 - 4} ${D.sill} Z`} fill="#5a3c24" />
      {/* plank leaf swung inward */}
      <path d={`M ${D.x0 + 6} ${D.head + 8} L ${D.x0 + 34} ${D.head + 28} L ${D.x0 + 34} ${D.sill - 36} L ${D.x0 + 6} ${D.sill - 2} Z`} fill="#74492a" />
      {[0, 1].map((i) => <line key={i} x1={D.x0 + 7} y1={620 + i * 150} x2={D.x0 + 33} y2={626 + i * 134} stroke="#3e2410" strokeWidth={5} />)}
      <path d={bay} fill={`url(#${u}-mud)`} fillRule="evenodd" />
      <MudMottle x={296} y={480} w={96} h={400} seed={61} />
      <MudMottle x={566} y={480} w={92} h={400} seed={67} />
      {/* turned left corner */}
      <path d={`M 292 ${PLINTH_TOP} L 296 470 L 314 470 L 312 ${PLINTH_TOP} Z`} fill="#6e4828" opacity={0.65} />
      <rect x={D.x0 - 12} y={D.head - 14} width={D.x1 - D.x0 + 24} height={15} rx={2} fill="#6b4528" />
      <rect x={D.x0 - 10} y={D.head} width={11} height={D.sill - D.head} fill="#6b4528" />
      <rect x={D.x1 - 1} y={D.head} width={11} height={D.sill - D.head} fill="#82562f" />
      <rect x={D.x0 - 14} y={D.sill - 3} width={D.x1 - D.x0 + 28} height={11} rx={3} fill="#7a5230" />
      <rect x={D.x0 - 14} y={D.sill - 3} width={D.x1 - D.x0 + 28} height={3} fill="#c89a66" opacity={0.75} />
      {/* small barred window beside the door */}
      <rect x={590} y={628} width={50} height={56} fill="#22140a" />
      {[0, 1, 2].map((i) => <BambooBar key={i} x={595 + i * 15} y={630} h={52} seed={i + 5} />)}
      <rect x={585} y={621} width={60} height={8} fill="#6b4528" />
      <rect x={585} y={682} width={60} height={8} fill="#6b4528" />
      {/* a worn alpona-washed band along the foot, and splashes */}
      <path d={`M 294 856 Q 350 848 ${D.x0 - 10} 856 L ${D.x0 - 10} ${PLINTH_TOP} L 294 ${PLINTH_TOP} Z M ${D.x1 + 10} 858 Q 610 850 ${ROOM.x0} 856 L ${ROOM.x0} ${PLINTH_TOP} L ${D.x1 + 10} ${PLINTH_TOP} Z`} fill="#8a5a36" opacity={0.55} />
      <rect x={292} y={470} width={376} height={92} fill={`url(#${u}-shade)`} />

      {/* the cut edges of the two walls: thick, rounded, hand-laid mud */}
      <path d={`M ${ROOM.x0 - 20} ${PLINTH_TOP} Q ${ROOM.x0 - 25} 690 ${ROOM.x0 - 17} 470 L ${ROOM.x0 + 4} 470 Q ${ROOM.x0 - 3} 700 ${ROOM.x0 + 5} ${PLINTH_TOP} Z`} fill="#cfa674" />
      <path d={`M ${ROOM.x0 + 1} 472 Q ${ROOM.x0 - 6} 700 ${ROOM.x0 + 2} ${PLINTH_TOP}`} fill="none" stroke="#7c5434" strokeWidth={4} opacity={0.7} />
      <path d={`M ${ROOM.x1 - 5} ${PLINTH_TOP} Q ${ROOM.x1 + 3} 690 ${ROOM.x1 - 4} 470 L ${ROOM.x1 + 22} 472 Q ${ROOM.x1 + 28} 700 ${ROOM.x1 + 20} ${PLINTH_TOP} Z`} fill="#d6ae7a" />
      <path d={`M ${ROOM.x1 - 1} 474 Q ${ROOM.x1 + 6} 700 ${ROOM.x1 - 2} ${PLINTH_TOP}`} fill="none" stroke="#7c5434" strokeWidth={4} opacity={0.7} />
      {[[648, 566, 12], [660, 742, 9], [1590, 618, 11], [1598, 806, 8]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r * 0.7} ry={r * 1.6} fill="#8a5c38" opacity={0.4} />
      ))}
    </g>
  );
};

export const KitchenPlinth: React.FC = () => (
  <g>
    <ellipse cx={1000} cy={YARD + 8} rx={790} ry={17} fill="#26340c" opacity={0.34} />
    {/* turned end of the plinth */}
    <path d={`M 1606 ${PLINTH_TOP} L 1708 882 L 1712 910 L 1612 ${YARD + 4} Z`} fill="#b68454" />
    <path d={`M 262 ${PLINTH_TOP - 3} Q 700 ${PLINTH_TOP + 3} 1100 ${PLINTH_TOP - 1} T 1606 ${PLINTH_TOP - 2} L 1612 ${YARD + 4} Q 1000 ${YARD + 12} 256 ${YARD + 4} Z`} fill="#a87848" />
    <path d={`M 262 ${PLINTH_TOP - 3} Q 700 ${PLINTH_TOP + 3} 1100 ${PLINTH_TOP - 1} T 1606 ${PLINTH_TOP - 2}`} fill="none" stroke="#dcb682" strokeWidth={6} strokeLinecap="round" />
    <path d={`M 262 ${PLINTH_TOP + 6} L 1608 ${PLINTH_TOP + 6}`} stroke="#6a4424" strokeWidth={5} opacity={0.35} />
    <MudMottle x={268} y={PLINTH_TOP + 4} w={1330} h={30} seed={43} />
    <path d={`M 258 ${YARD - 5} Q 1000 ${YARD + 3} 1610 ${YARD - 5} L 1612 ${YARD + 5} Q 1000 ${YARD + 12} 256 ${YARD + 5} Z`} fill="#6e4a28" opacity={0.6} />
    {/* the worn mud step up to the door */}
    <path d={`M ${COOK_DOOR.x0 - 22} 912 L ${COOK_DOOR.x1 + 22} 912 L ${COOK_DOOR.x1 + 34} 924 L ${COOK_DOOR.x0 - 34} 924 Z`} fill="#d3ac78" />
    <path d={`M ${COOK_DOOR.x0 - 34} 924 L ${COOK_DOOR.x1 + 34} 924 L ${COOK_DOOR.x1 + 38} ${YARD + 8} L ${COOK_DOOR.x0 - 38} ${YARD + 8} Z`} fill="#946439" />
  </g>
);

/** Two bamboo posts at the front corners and one at the far end: none of them crosses a figure. */
export const KitchenPosts: React.FC = () => (
  <g>
    <BambooPost x={304} top={474} bot={918} lean={-0.5} seed={3} />
    <BambooPost x={ROOM.x0 - 8} top={474} bot={916} lean={0.4} seed={6} />
    <BambooPost x={ROOM.x1 + 10} top={474} bot={916} lean={-0.35} seed={9} />
  </g>
);

const ROOF = "M 232 506 Q 960 458 1668 500 L 1722 516 L 1566 316 Q 960 262 356 330 Z";

/** Do-chala khor roof, its curved ridge, the right gable of woven bamboo, and the ragged eave. */
export const KitchenRoof: React.FC<{ f: number }> = ({ f }) => {
  const u = `krf${useId().replace(/:/g, "")}`;
  return (
    <g>
      <Defs u={u} />
      <defs>
        <clipPath id={`${u}-roof`}>
          <path d="M 232 506 Q 960 458 1668 500 L 1566 316 Q 960 262 356 330 Z" />
        </clipPath>
        <clipPath id={`${u}-gable`}>
          <path d="M 1566 316 L 1736 520 L 1668 500 Z M 1566 316 L 1668 500 L 1594 478 Z" />
        </clipPath>
      </defs>
      <ellipse cx={960} cy={500} rx={700} ry={9} fill="#2a1606" opacity={0.25} />
      {/* gable end with woven mat and a smoke gap */}
      <path d="M 1566 316 L 1740 522 L 1650 506 Z" fill="#9c7438" />
      <path d="M 1580 350 L 1712 508 L 1654 498 Z" fill="#b08c4e" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M ${1584 + i * 10} ${356 + i * 12} L ${1646 + i * 2} ${430 + i * 6}`} stroke="#6a4a1e" strokeWidth={2.4} opacity={0.6} />
      ))}
      <path d="M 1588 386 L 1612 414 L 1600 420 Z" fill="#1c0e04" />
      <path d="M 1566 314 L 1742 524" stroke="#c9a35a" strokeWidth={17} strokeLinecap="round" />
      <path d="M 1568 310 L 1744 520" stroke="#e8cc84" strokeWidth={4} strokeLinecap="round" opacity={0.7} />

      <path d={ROOF} fill="#5c3e18" transform="translate(0, 13)" opacity={0.75} />
      <path d="M 232 506 Q 960 458 1668 500 L 1566 316 Q 960 262 356 330 Z" fill={`url(#${u}-thatch)`} />
      <g clipPath={`url(#${u}-roof)`}>
        {/* straw, stroke by stroke */}
        {Array.from({ length: 900 }, (_, i) => {
          const x = 240 + hash(i * 3 + 1) * 1420;
          const y = 270 + hash(i * 7 + 2) * 234;
          const len = 18 + hash(i * 5) * 34;
          const dx = ((x - 960) / 700) * len * 0.45 + (hash(i * 11) - 0.5) * 8;
          const tone = ["#e4c476", "#a67e38", "#d2ae60", "#7e5a24", "#f0d890"][i % 5];
          return <line key={i} x1={x} y1={y} x2={x + dx} y2={y + len} stroke={tone} strokeWidth={1.2 + hash(i * 13)} opacity={0.62} />;
        })}
        {/* layered courses, each lip uneven with its own shadow */}
        {[0.2, 0.42, 0.63, 0.82].map((t, c) => {
          const yl = lerp(506, 330, 1 - t);
          const pts = Array.from({ length: 49 }, (_, i) => {
            const k = i / 48;
            const x = 232 + k * 1440;
            const curve = Math.sin(k * Math.PI) * lerp(60, 44, 1 - t);
            const y = yl - curve + lerp(-6, 0, k) + (hash(c * 61 + i) - 0.5) * 9 + (i % 2) * 4;
            return `${x.toFixed(0)} ${y.toFixed(1)}`;
          });
          return (
            <g key={c}>
              <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#4e3210" strokeWidth={7} opacity={0.34} transform="translate(0, 5)" />
              <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#e8ca7c" strokeWidth={2.6} opacity={0.55} />
            </g>
          );
        })}
        <rect x={232} y={262} width={1440} height={246} fill={`url(#${u}-roofsun)`} />
        {/* old darker patches: moss, and smoke seeping through above the stove */}
        {[[470, 420, 90, 26, "#5e5a24"], [800, 352, 70, 18, "#6a4a1c"], [1300, 372, 120, 48, "#4a3418"]].map(([x, y, rx, ry, c], i) => (
          <ellipse key={i} cx={x as number} cy={y as number} rx={rx as number} ry={ry as number} fill={c as string} opacity={0.3} filter={`url(#${u}-soft)`} />
        ))}
      </g>
      {/* ridge: a bound roll of straw with cane ties */}
      <path d="M 350 332 Q 960 262 1572 317" fill="none" stroke="#8e6a2e" strokeWidth={24} strokeLinecap="round" />
      <path d="M 352 327 Q 960 257 1570 312" fill="none" stroke="#d6b468" strokeWidth={9} strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => {
        const t = 0.04 + i * 0.083;
        const x = (1 - t) * (1 - t) * 350 + 2 * (1 - t) * t * 960 + t * t * 1572;
        const y = (1 - t) * (1 - t) * 332 + 2 * (1 - t) * t * 262 + t * t * 317;
        return <path key={i} d={`M ${x - 9} ${y - 13} L ${x + 3} ${y + 13} M ${x + 9} ${y - 13} L ${x - 3} ${y + 13}`} stroke="#5a3c16" strokeWidth={3} />;
      })}
      {/* left verge */}
      <path d="M 232 508 L 356 328" stroke="#a27c3a" strokeWidth={16} strokeLinecap="round" />
      <path d="M 229 504 L 352 326" stroke="#dcbc72" strokeWidth={4} strokeLinecap="round" />
      {/* eave pole and ragged straw fringe */}
      <path d="M 238 505 Q 960 458 1668 500" fill="none" stroke="#c6a056" strokeWidth={9} strokeLinecap="round" />
      {Array.from({ length: 190 }, (_, i) => {
        const k = i / 189;
        const x = 236 + k * 1430;
        const y = (1 - k) * (1 - k) * 506 + 2 * (1 - k) * k * 458 + k * k * 500 + 4;
        const len = 8 + hash(i * 9) * 22;
        const sway = Math.sin(f * 0.05 + i * 0.7) * 0.8;
        return <line key={i} x1={x} y1={y} x2={x + (hash(i * 3) - 0.5) * 8 + sway} y2={y + len} stroke={i % 3 === 0 ? "#e4c476" : i % 3 === 1 ? "#a27c38" : "#7c5a26"} strokeWidth={1.8} strokeLinecap="round" />;
      })}
    </g>
  );
};
