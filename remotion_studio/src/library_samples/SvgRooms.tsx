/**
 * Character-scale SVG rooms. Door ~400 px so an adult (K=0.85, ~320 px) and Balak (~225 px) fit.
 * Ground line is the component origin y. Interiors are cutaways so a figure can stand in the room.
 */
import React, { useId } from "react";
import { hash, lerp } from "../cinematic/core/anim";
import { ContactShadow } from "../ghibli_pipeline/GhibliStage";

/** World ground used by all five room samples. */
export const ROOM_GROUND = 930;
/** Adult Puppet scale that fits these doors. */
export const ROOM_K = 0.85;
export const DOOR_H = 400;
export const DOOR_W = 150;
/** Family house: height of the door sill and of the veranda standing line above the yard. */
export const THRESHOLD_H = 48;
export const VERANDA_STAND_H = 24;

export function bricks(x: number, y: number, w: number, h: number, seed: number) {
  const rows = Math.max(3, Math.round(h / 16));
  const cols = Math.max(4, Math.round(w / 28));
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      const off = r % 2 ? 10 : 0;
      const k = hash(seed + r * 17 + c);
      return (
        <rect
          key={`${r}-${c}`}
          x={x + 2 + c * (w / cols) + off * 0.4}
          y={y + 2 + r * (h / rows)}
          width={w / cols - 3}
          height={h / rows - 2.4}
          rx={1}
          fill={k > 0.6 ? "#d09068" : k > 0.3 ? "#c47a52" : "#a85d3c"}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      );
    }),
  );
}

/** Round bamboo culm: nodes, grain, hollow top, jute at the eave — never a square steel/lime column. */
export function BambooPost({
  x, top, bot, lean = 0, seed = 1, thin = false,
}: { x: number; top: number; bot: number; lean?: number; seed?: number; thin?: boolean }) {
  const h = bot - top;
  const w = (thin ? 8 : 14) + hash(seed) * (thin ? 4 : 7);
  const nodes: number[] = [];
  let ny = top + 20 + hash(seed) * 26;
  for (let i = 0; i < 9 && ny < bot - 16; i++) {
    nodes.push(ny);
    ny += (thin ? 42 : 60) + hash(seed + i + 1) * (thin ? 24 : 36);
  }
  const L = -w / 2;
  const R = w / 2;
  const gold = hash(seed + 9) > 0.55 ? "#c8a45a" : "#b8944c";
  return (
    <g transform={`translate(${x}, 0) rotate(${lean})`}>
      <path
        d={`M ${L + 0.7} ${top} C ${L - 0.5} ${top + h * 0.4} ${L - 1.1} ${top + h * 0.78} ${L - 0.3} ${bot}
            L ${R + 0.3} ${bot} C ${R + 1.1} ${top + h * 0.78} ${R + 0.5} ${top + h * 0.4} ${R - 0.7} ${top} Z`}
        fill={gold}
      />
      <path
        d={`M ${L + 0.8} ${top} C ${L + 0.6} ${top + h * 0.5} ${L + 0.4} ${bot} ${L + 1} ${bot} L ${L + w * 0.3} ${bot} L ${L + w * 0.26} ${top} Z`}
        fill="#6a4824"
        opacity={0.42}
      />
      <path
        d={`M ${-w * 0.1} ${top + 5} L ${-w * 0.06} ${bot - 3} L ${w * 0.12} ${bot - 3} L ${w * 0.08} ${top + 5} Z`}
        fill="#f2e0a4"
        opacity={0.48}
      />
      {[0.22, 0.48, 0.72].map((t, i) => (
        <path
          key={`g${i}`}
          d={`M ${L + w * t} ${top + 8} L ${L + w * t + (hash(seed + i) - 0.5) * 2.2} ${bot - 8}`}
          stroke="#7a5428"
          strokeWidth={0.65}
          opacity={0.28}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <ellipse cx={0} cy={n} rx={w / 2 + 1.8} ry={3.6} fill="#8a6234" />
          <rect x={L - 1.2} y={n - 2.4} width={w + 2.4} height={5} rx={1.8} fill="#5a3c1c" opacity={0.88} />
          <path d={`M ${L + 1.4} ${n - 2.1} L ${R - 1.2} ${n - 2.4}`} stroke="#ead090" strokeWidth={1.15} opacity={0.75} />
          <path d={`M ${L + 1} ${n + 2.2} L ${R - 1} ${n + 1.8}`} stroke="#3a2410" strokeWidth={0.7} opacity={0.45} />
        </g>
      ))}
      <ellipse cx={0} cy={top + 2.2} rx={w / 2 - 0.2} ry={4.5} fill="#5a3a18" />
      <ellipse cx={0} cy={top + 2.2} rx={Math.max(2.4, w / 2 - 3.4)} ry={2.5} fill="#c8a45a" />
      <ellipse cx={-w * 0.14} cy={top + 1.5} rx={w * 0.14} ry={1.3} fill="#efe4b4" opacity={0.55} />
      {!thin && (
        <g>
          <path d={`M ${L - 3.2} ${top + 13} Q 0 ${top + 7} ${R + 3.2} ${top + 15}`} stroke="#8a6238" strokeWidth={2.3} fill="none" />
          <path d={`M ${L - 3.2} ${top + 19} Q 0 ${top + 26} ${R + 3.2} ${top + 17}`} stroke="#5a3c1c" strokeWidth={2.05} fill="none" />
          <path d={`M ${L - 2} ${top + 16} Q 0 ${top + 21} ${R + 2} ${top + 14.5}`} stroke="#d4b46a" strokeWidth={1} fill="none" opacity={0.55} />
        </g>
      )}
    </g>
  );
}

export function BambooBar({ x, y, h, seed = 1 }: { x: number; y: number; h: number; seed?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={6} height={h} rx={2.6} fill="#c6a056" />
      <rect x={x + 1.5} y={y + 1} width={1.7} height={h - 2} rx={0.8} fill="#f0dc9a" opacity={0.5} />
      <rect x={x - 0.7} y={y + h * (0.38 + hash(seed) * 0.2)} width={7.4} height={3.2} rx={1.1} fill="#5a3c1c" />
    </g>
  );
}

export function MudMottle({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  return (
    <g>
      {Array.from({ length: 24 }, (_, i) => {
        const hx = hash(seed + i * 3.1);
        const hy = hash(seed + i * 7.7);
        return (
          <ellipse
            key={i}
            cx={x + 12 + hx * (w - 24)}
            cy={y + 10 + hy * (h - 20)}
            rx={12 + hx * 26}
            ry={5 + hy * 14}
            fill={hx > 0.55 ? "#c9a06c" : "#8a5a38"}
            opacity={0.11 + hy * 0.16}
          />
        );
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const hx = hash(seed + 40 + i);
        const x0 = x + 24 + hx * (w - 48);
        const y0 = y + 36 + hash(seed + 50 + i) * (h - 80);
        return (
          <path
            key={`c${i}`}
            d={`M ${x0} ${y0} q ${6 + hx * 12} ${10} ${3} ${20 + hx * 18}`}
            fill="none"
            stroke="#6a4428"
            strokeWidth={1.05}
            opacity={0.3}
          />
        );
      })}
    </g>
  );
}

/** Humble Ujanchar family hut (STO-10): mud walls, do-chala thatch, bamboo posts, low mud plinth. */
export const FamilyHouseRoom: React.FC<{ x?: number; y?: number; f?: number }> = ({ x = 0, y = ROOM_GROUND, f = 0 }) => {
  const uid = `fh${useId().replace(/:/g, "")}`;
  const posts = [
    { x: 1008, lean: -0.6, seed: 2 },
    { x: 1188, lean: 0.4, seed: 5 },
    { x: 1376, lean: -0.3, seed: 8 },
    { x: 1554, lean: 0.7, seed: 11 },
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
          <stop offset="0%" stopColor="#3a1e08" stopOpacity={0.2} />
          <stop offset="55%" stopColor="#ffd890" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffd890" stopOpacity={0.24} />
        </linearGradient>
        <linearGradient id={`${uid}-eaveshade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e0e02" stopOpacity={0.58} />
          <stop offset="55%" stopColor="#1e0e02" stopOpacity={0.24} />
          <stop offset="100%" stopColor="#1e0e02" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-roofsun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2204" stopOpacity={0.34} />
          <stop offset="52%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0b4" stopOpacity={0.3} />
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
        <pattern id={`${uid}-khor`} width="34" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
          <rect width="34" height="48" fill="#c9a35a" />
          <line x1="1" y1="-4" x2="5" y2="52" stroke="#e8c878" strokeWidth="1.3" />
          <line x1="7" y1="0" x2="8.5" y2="48" stroke="#a8823e" strokeWidth="1.05" />
          <line x1="12" y1="-6" x2="17" y2="54" stroke="#d4b46a" strokeWidth="1.4" />
          <line x1="19" y1="2" x2="20" y2="46" stroke="#8e6a32" strokeWidth="0.85" />
          <line x1="23" y1="-3" x2="28" y2="51" stroke="#b89048" strokeWidth="1.1" />
          <line x1="30" y1="1" x2="32" y2="47" stroke="#e8c878" strokeWidth="0.9" opacity="0.75" />
        </pattern>
        <pattern id={`${uid}-khor-far`} width="18" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(10)">
          <rect width="18" height="28" fill="#8e6a32" />
          <line x1="2" y1="0" x2="4" y2="28" stroke="#a8823e" strokeWidth="1.1" />
          <line x1="8" y1="0" x2="7" y2="28" stroke="#6a4a20" strokeWidth="0.9" />
          <line x1="13" y1="0" x2="15" y2="28" stroke="#c4a060" strokeWidth="0.8" opacity="0.7" />
        </pattern>
        <clipPath id={`${uid}-chala`}>
          <path d="M -40 -396 Q 860 -438 1708 -380 L 1576 -528 Q 860 -618 36 -538 Z" />
        </clipPath>
      </defs>
      <ContactShadow x={820} y={10} rx={720} ry={24} opacity={0.38} />

      {/* solid mud core behind the join of the two halves, so the sky never shows through the house */}
      <path d="M 760 -442 L 996 -428 L 996 -48 L 760 -48 Z" fill="#8f6842" />
      <MudMottle x={760} y={-430} w={236} h={378} seed={47} />

      {/* packed-earth interior floor */}
      <path d="M 48 -132 L 776 -132 L 838 -52 L 10 -52 Z" fill="#b88a58" />
      <path d="M 48 -132 L 776 -132 L 768 -122 L 56 -122 Z" fill="#6a4428" opacity={0.28} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${90 + i * 180} -70 q ${40 + i * 8} -8 ${90} 4`}
          fill="none"
          stroke="#a57a4a"
          strokeWidth={6}
          opacity={0.22}
          strokeLinecap="round"
        />
      ))}

      {/* back wall of the cutaway room */}
      <path d="M 48 -132 L 42 -438 L 776 -442 L 776 -132 Z" fill={`url(#${uid}-room)`} />
      <MudMottle x={48} y={-438} w={728} h={306} seed={21} />
      <rect x={48} y={-438} width={728} height={16} fill="#3a2414" opacity={0.32} />
      {/* soot under the thatch */}
      <path d="M 48 -438 L 776 -442 L 776 -400 L 48 -396 Z" fill="#2a1608" opacity={0.22} />
      {/* interior bamboo rafters */}
      <line x1={52} y1={-280} x2={772} y2={-284} stroke="#9c7c42" strokeWidth={6} opacity={0.55} />
      {[0, 2, 5, 7].map((i) => {
        const xx = 90 + i * 92;
        return (
          <g key={i} opacity={0.5}>
            <line
              x1={xx}
              y1={-430}
              x2={xx + (i - 3.5) * 6}
              y2={-138}
              stroke="#c6a056"
              strokeWidth={8}
              strokeLinecap="round"
            />
            <line
              x1={xx - 1.6}
              y1={-428}
              x2={xx + (i - 3.5) * 6 - 1.6}
              y2={-140}
              stroke="#f0dc9a"
              strokeWidth={2.2}
              opacity={0.45}
            />
            <circle cx={xx + (i - 3.5) * 2.2} cy={-280} r={5} fill="#5a3c1c" />
          </g>
        );
      })}
      {/* small high window: dark hole, bamboo bars, no glass */}
      <rect x={218} y={-368} width={92} height={70} fill="#1a1008" />
      <rect x={214} y={-372} width={100} height={8} fill="#6b4528" />
      <rect x={214} y={-298} width={100} height={8} fill="#6b4528" />
      {[0, 1, 2, 3].map((i) => (
        <BambooBar key={i} x={228 + i * 20} y={-364} h={62} seed={i + 2} />
      ))}
      <rect x={218} y={-368} width={8} height={70} fill="#0a0604" opacity={0.45} />
      {/* shelf and pots */}
      <rect x={470} y={-292} width={168} height={9} rx={1} fill="#6b4528" />
      <ellipse cx={510} cy={-312} rx={16} ry={20} fill="#b25a2e" />
      <ellipse cx={552} cy={-308} rx={13} ry={16} fill="#8e4220" />
      <ellipse cx={590} cy={-304} rx={11} ry={14} fill="#c46a38" />
      {/* hanging gamcha */}
      <line x1={640} y1={-400} x2={720} y2={-398} stroke="#7a5a32" strokeWidth={3} />
      <path d="M 652 -398 Q 660 -340 648 -292 Q 680 -330 710 -296 Q 700 -350 708 -398 Z" fill="#a8342a" opacity={0.85} />

      <path d="M 48 -438 L 170 -438 L 150 -132 L 48 -132 Z" fill="#1c0e04" opacity={0.2} />
      <path d="M 700 -440 L 776 -442 L 776 -132 L 720 -132 Z" fill="#1c0e04" opacity={0.2} />
      {/* low wooden chowki with a rolled mat and folded kantha */}
      <ellipse cx={262} cy={-78} rx={150} ry={9} fill="#2a1608" opacity={0.3} />
      {[142, 168, 358, 384].map((lx, i) => (
        <rect key={lx} x={lx} y={i === 1 || i === 2 ? -128 : -118} width={11} height={i === 1 || i === 2 ? 42 : 44} fill="#4e3018" />
      ))}
      <path d="M 148 -138 L 378 -138 L 398 -118 L 132 -118 Z" fill="#9a6c40" />
      <rect x={132} y={-118} width={266} height={11} fill="#6e4624" />
      <rect x={150} y={-160} width={82} height={24} rx={12} fill="#c9a85e" />
      <ellipse cx={156} cy={-148} rx={7} ry={11} fill="#8e7038" />
      <path d="M 282 -140 L 366 -140 L 372 -126 L 276 -126 Z" fill="#d8c8a4" />
      <path d="M 284 -136 L 364 -136 M 280 -131 L 368 -131" stroke="#a8503a" strokeWidth={1.4} opacity={0.7} />

      {/* cutaway side walls (mud, not a clean section) */}
      <path d="M 48 -438 L 8 -52 L 48 -132 Z" fill="#8a6240" />
      <path d="M 776 -442 L 838 -52 L 776 -132 Z" fill="#7a5638" opacity={0.92} />

      {/* low MUD plinth (humble house — not a machine brick wall) */}
      <path d="M -28 -56 L 1710 -52 L 1724 6 L -36 8 Z" fill="#a8794a" />
      <path d="M -28 -56 L 1710 -52 L 1704 -44 L -22 -48 Z" fill="#c9a06c" />
      <path d="M -30 0 L 1720 2 L 1724 8 L -36 8 Z" fill="#7e5632" opacity={0.55} />
      <MudMottle x={-20} y={-52} w={1720} h={56} seed={3} />
      {/* a few worn bricks showing through, not a grid */}
      {[40, 180, 420, 860, 1100, 1380, 1580].map((bx, i) => (
        <rect
          key={bx}
          x={bx}
          y={-28 + (i % 2) * 6}
          width={28 + hash(i) * 10}
          height={12}
          rx={1}
          fill={hash(i) > 0.5 ? "#c47a52" : "#a85d3c"}
          opacity={0.55}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      ))}

      {/* packed-earth veranda */}
      <path d="M 970 -48 L 1688 -46 L 1716 4 L 956 6 Z" fill="#c9a06c" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M ${1020 + i * 130} -28 q 40 -6 80 2`}
          fill="none"
          stroke="#a8794a"
          strokeWidth={5}
          opacity={0.25}
          strokeLinecap="round"
        />
      ))}

      {/* front mud wall behind the whole veranda — posts stand in front of the wall, not in open air */}
      <path d="M 968 -48 L 972 -408 Q 990 -422 1012 -414 L 1548 -406 Q 1570 -396 1568 -48 Z" fill={`url(#${uid}-mud)`} />
      <MudMottle x={972} y={-414} w={596} h={366} seed={31} />
      <rect x={972} y={-414} width={596} height={22} fill="#2a1608" opacity={0.28} />
      <rect x={972} y={-408} width={596} height={360} fill={`url(#${uid}-sunwall)`} />
      {/* soft shadows the posts throw onto the wall, sun from the right */}
      {posts.map((p) => (
        <path key={`ps${p.x}`} d={`M ${p.x - 12} -396 L ${p.x + 4} -396 L ${p.x - 34} -48 L ${p.x - 52} -48 Z`} fill="#4a2a10" opacity={0.16} />
      ))}
      {/* two small barred windows, bamboo, no glass sash */}
      {[1056, 1328].map((wx) => (
        <g key={wx}>
          <rect x={wx} y={-292} width={64} height={50} fill="#2c1c10" />
          <rect x={wx - 4} y={-296} width={72} height={7} fill="#6b4528" />
          <rect x={wx - 4} y={-246} width={72} height={7} fill="#6b4528" />
          {[0, 1, 2, 3].map((i) => (
            <BambooBar key={i} x={wx + 6 + i * 14} y={-290} h={42} seed={wx + i} />
          ))}
        </g>
      ))}

      {/* doorway: dark room, one plank leaf open inward, timber frame */}
      <rect x={820} y={-DOOR_H} width={DOOR_W} height={DOOR_H - THRESHOLD_H} fill="#120c08" />
      <path d="M 826 -388 L 804 -372 L 792 -70 L 826 -52 Z" fill="#7a5232" />
      <path d="M 804 -372 L 798 -368 L 788 -72 L 792 -70 Z" fill="#5a3820" />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={798} y1={-350 + i * 90} x2={812} y2={-358 + i * 90} stroke="#5a3820" strokeWidth={2} opacity={0.5} />
      ))}
      <rect x={812} y={-DOOR_H - 12} width={166} height={14} fill="#6b4528" />
      <rect x={812} y={-DOOR_H} width={10} height={DOOR_H - THRESHOLD_H} fill="#6b4528" />
      <rect x={958} y={-DOOR_H} width={10} height={DOOR_H - THRESHOLD_H} fill="#6b4528" />
      <rect x={820} y={-DOOR_H} width={8} height={DOOR_H - THRESHOLD_H} fill="#0a0604" opacity={0.5} />
      {/* wooden sill and a worn mud step down to the yard */}
      <rect x={808} y={-THRESHOLD_H - 4} width={164} height={11} rx={3} fill="#7a5230" />
      <rect x={808} y={-THRESHOLD_H - 4} width={164} height={3} fill="#c09060" opacity={0.7} />
      <path d="M 812 -24 L 968 -24 L 980 -14 L 800 -14 Z" fill="#c9a06c" />
      <path d="M 800 -14 L 980 -14 L 984 6 L 796 6 Z" fill="#97693f" />

      {/* wall-plate and eave beam — round bamboo, not a steel lintel */}
      <path d="M 956 -416 Q 1320 -428 1696 -404" stroke="#c6a056" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M 956 -418 Q 1320 -430 1696 -406" stroke="#f0dc9a" strokeWidth={3.4} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={1040 + i * 180} cy={-418 - (i % 2) * 4} rx={8} ry={4.5} fill="#5a3c1c" />
      ))}
      <path d="M 980 -392 Q 1340 -404 1718 -380" stroke="#c6a056" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M 980 -394 Q 1340 -406 1718 -382" stroke="#f0dc9a" strokeWidth={3} fill="none" opacity={0.38} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={1100 + i * 200} cy={-396} rx={7.5} ry={4.2} fill="#5a3c1c" />
      ))}
      {/* rafters under the eave */}
      {Array.from({ length: 10 }, (_, i) => {
        const xx = 996 + i * 72;
        return (
          <g key={i}>
            <line x1={xx} y1={-414} x2={xx + 22} y2={-386} stroke="#c6a056" strokeWidth={7} strokeLinecap="round" />
            <line x1={xx + 1.5} y1={-412} x2={xx + 22} y2={-388} stroke="#f0dc9a" strokeWidth={2} opacity={0.4} />
          </g>
        );
      })}

      {/* the deep shade the thatch throws on the walls */}
      <path d="M 40 -400 Q 860 -446 1600 -386 L 1596 -306 Q 860 -362 34 -318 Z" fill={`url(#${uid}-eaveshade)`} />

      {/* do-chala খড়ের ছাদ: two slopes, layered straw courses, not a smooth slab. */}
      <path d="M 36 -538 Q 860 -618 1576 -528 L 1558 -558 Q 860 -648 54 -566 Z" fill={`url(#${uid}-khor-far)`} />
      <path d="M 36 -538 Q 860 -618 1576 -528 L 1558 -558 Q 860 -648 54 -566 Z" fill="#5a3c18" opacity={0.28} />
      <path d="M -48 -392 Q 860 -432 1716 -376 L 1708 -352 Q 860 -408 -40 -368 Z" fill="#4a3018" opacity={0.55} />
      <path d="M -40 -396 Q 860 -438 1708 -380 L 1576 -528 Q 860 -618 36 -538 Z" fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-chala)`}>
        <path d="M -40 -396 Q 860 -438 1708 -380 L 1576 -528 Q 860 -618 36 -538 Z" fill={`url(#${uid}-khor)`} opacity={0.72} />
        <path d="M 40 -520 Q 860 -600 1540 -512 Q 860 -568 60 -500 Z" fill="#f0dc9a" opacity={0.18} />
        {Array.from({ length: 9 }, (_, c) => {
          const t = (c + 0.4) / 9.6;
          const yL = lerp(-396, -538, t) - Math.sin(t * Math.PI) * 16;
          const yR = lerp(-380, -528, t) - Math.sin(t * Math.PI) * 16;
          const yM = lerp(-438, -618, t) - Math.sin(t * Math.PI) * 22;
          const lip = 7 + hash(c) * 5;
          return (
            <g key={`c${c}`}>
              <path
                d={`M ${lerp(-36, 40, t)} ${yL} Q 860 ${yM} ${lerp(1700, 1568, t)} ${yR}
                    Q 860 ${yM + lip} ${lerp(-36, 40, t)} ${yL + lip} Z`}
                fill="#6a4a20"
                opacity={0.14 + (c % 2) * 0.05}
              />
              <path
                d={`M ${lerp(-36, 40, t)} ${yL} Q 860 ${yM} ${lerp(1700, 1568, t)} ${yR}`}
                fill="none"
                stroke="#5a3c18"
                strokeWidth={2.4}
                opacity={0.28}
              />
            </g>
          );
        })}
        {Array.from({ length: 90 }, (_, i) => {
          const t = (i + hash(i) * 0.4) / 90;
          const x0 = lerp(-18, 1690, t) + (hash(i) - 0.5) * 18;
          const y0 = lerp(-392, -378, t) - Math.sin(t * Math.PI) * 16;
          const x1 = lerp(70, 1490, t) + (hash(i + 9) - 0.5) * 22;
          const y1 = lerp(-528, -514, t) - Math.sin(t * Math.PI) * 40;
          const col = hash(i) > 0.66 ? "#8e6a32" : hash(i) > 0.33 ? "#e8c878" : "#b89048";
          return (
            <path
              key={`s${i}`}
              d={`M ${x0} ${y0} Q ${x0 + (hash(i + 3) - 0.5) * 16} ${(y0 + y1) / 2} ${x1} ${y1}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.55 : 0.95}
              fill="none"
              opacity={0.38 + hash(i + 4) * 0.4}
            />
          );
        })}
        {[220, 640, 1180, 1480].map((mx, i) => (
          <ellipse
            key={`m${i}`}
            cx={mx}
            cy={-430 - (i % 2) * 28}
            rx={70 + i * 8}
            ry={18}
            fill="#7a8a48"
            opacity={0.08}
          />
        ))}
        <rect x={-60} y={-660} width={1800} height={300} fill={`url(#${uid}-roofsun)`} />
      </g>
      {/* thick cut edge of the straw at the eave: a dark underside with a sunlit lip */}
      <path d="M -40 -398 Q 860 -440 1708 -382 L 1710 -362 Q 860 -418 -40 -376 Z" fill="#8a662c" />
      <path d="M -40 -383 Q 860 -425 1709 -368 L 1710 -362 Q 860 -418 -40 -376 Z" fill="#4e3414" />
      <path d="M -40 -398 Q 860 -440 1708 -382" fill="none" stroke="#f2d890" strokeWidth={3} opacity={0.75} />
      {Array.from({ length: 150 }, (_, i) => {
        const t = (i + hash(i * 3) * 0.6) / 150;
        const px = lerp(-38, 1704, t);
        const py = lerp(-397, -381, t) - Math.sin(t * Math.PI) * 22;
        return <line key={`e${i}`} x1={px} y1={py} x2={px + (hash(i) - 0.5) * 5} y2={py + 11 + hash(i + 5) * 9} stroke={i % 3 ? "#5a3c16" : "#d9b86c"} strokeWidth={1.3} opacity={0.7} />;
      })}
      {Array.from({ length: 86 }, (_, i) => {
        const t = i / 85;
        const clump = hash(i * 2) > 0.78;
        const px = lerp(-30, 1704, t) + (hash(i) - 0.5) * (clump ? 6 : 10);
        const py = lerp(-392, -376, t) - Math.sin(t * Math.PI) * 16;
        const len = 9 + hash(i + 2) * 22 + (clump ? 8 : 0);
        const col = hash(i) > 0.6 ? "#8e6a32" : hash(i) > 0.3 ? "#c9a35a" : "#d4b46a";
        return (
          <path
            key={`f${i}`}
            d={`M ${px} ${py} Q ${px + (hash(i) - 0.5) * 7} ${py + len * 0.45} ${px + (hash(i + 1) - 0.5) * 6} ${py + len}`}
            stroke={col}
            strokeWidth={1.15 + hash(i) * 1.1}
            fill="none"
            strokeLinecap="round"
            opacity={0.78}
          />
        );
      })}
      {/* ridge: extra খড় cap, bamboo pole, jute ties */}
      <path d="M 44 -546 Q 860 -632 1568 -536 Q 860 -612 52 -552 Z" fill="#c9a35a" />
      <path d="M 44 -546 Q 860 -632 1568 -536 Q 860 -612 52 -552 Z" fill={`url(#${uid}-khor)`} opacity={0.7} />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.5) / 9;
        const px = lerp(80, 1520, t);
        const py = lerp(-548, -538, t) - Math.sin(t * Math.PI) * 44;
        return (
          <g key={`tuft${i}`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <path
                key={k}
                d={`M ${px} ${py} L ${px + (k - 2) * 5 + (hash(i + k) - 0.5) * 4} ${py - 10 - hash(i + k) * 8}`}
                stroke={k % 2 ? "#e8c878" : "#8e6a32"}
                strokeWidth={1.4}
                strokeLinecap="round"
              />
            ))}
            <path d={`M ${px - 7} ${py + 2} Q ${px} ${py + 8} ${px + 7} ${py + 1}`} stroke="#6a4a24" strokeWidth={1.8} fill="none" />
          </g>
        );
      })}
      <path d="M 40 -540 Q 860 -622 1572 -530" stroke="#c6a056" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M 48 -546 Q 860 -628 1564 -536" stroke="#f0dc9a" strokeWidth={2.2} fill="none" opacity={0.45} strokeLinecap="round" />
      <path d="M 36 -538 L -40 -396 L 8 -368 L 54 -520 Z" fill="#a8823e" />
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1={lerp(36, -28, i / 5)}
            y1={lerp(-538, -390, i / 5)}
            x2={lerp(50, 4, i / 5)}
            y2={lerp(-522, -372, i / 5)}
            stroke="#6a4a20"
            strokeWidth={1.2}
            opacity={0.55}
          />
        ))}
      </g>
      <path d="M 36 -538 L 54 -520 L 48 -548 Z" fill="#7a5428" />
      <ellipse cx={40} cy={-542} rx={9} ry={7} fill="#5a3a18" />
      <ellipse cx={40} cy={-542} rx={5} ry={3.6} fill="#c6a056" />

      {/* bamboo posts hold the eave */}
      <BambooPost x={30} top={-392} bot={-4} lean={-0.5} seed={13} />
      {posts.map((p) => (
        <BambooPost key={p.x} x={p.x} top={-398} bot={-4} lean={p.lean} seed={p.seed} />
      ))}
      <BambooPost x={836} top={-404} bot={-4} lean={-0.4} seed={1} />

      {/* broom by the door */}
      <line x1={790} y1={-168} x2={768} y2={-48} stroke="#7a5a32" strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => (
        <line
          key={i}
          x1={768}
          y1={-50}
          x2={752 + i * 4}
          y2={-8}
          stroke={i % 2 ? "#c9a85e" : "#a8874a"}
          strokeWidth={1.7}
        />
      ))}

      {/* cooking smoke */}
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 28) % 96) / 96;
        return (
          <ellipse
            key={k}
            cx={220 + Math.sin(t * 5 + k) * 16 + t * 28}
            cy={-560 - t * 150}
            rx={10 + t * 22}
            ry={8 + t * 16}
            fill="#f4efe8"
            opacity={0.32 * (1 - t)}
          />
        );
      })}
    </g>
  );
};

/** Short bamboo lattice, courtyard edge. */
export const SvgBambooFence: React.FC<{ x: number; y: number; w?: number; h?: number; seed?: number }> = ({
  x, y, w = 280, h = 150, seed = 3,
}) => {
  const n = Math.max(4, Math.round(w / 56));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g stroke="#c6a056" strokeWidth={2.6} opacity={0.88}>
        {Array.from({ length: Math.ceil(w / 20) + 2 }, (_, i) => {
          const xx = -20 + i * 20;
          return (
            <g key={i}>
              <line x1={xx} y1={0} x2={xx + 70} y2={-h + 18} />
              <line x1={xx + 70} y1={0} x2={xx} y2={-h + 18} stroke="#8a6234" />
            </g>
          );
        })}
      </g>
      {[0.18, 0.55].map((k, ri) => (
        <g key={ri}>
          <path
            d={`M 0 ${-h * k} Q ${w * 0.5} ${-h * k - 4} ${w} ${-h * k + 2}`}
            fill="none"
            stroke="#c6a056"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d={`M 0 ${-h * k - 1.6} Q ${w * 0.5} ${-h * k - 5.4} ${w} ${-h * k + 0.4}`}
            fill="none"
            stroke="#f0dc9a"
            strokeWidth={2}
            opacity={0.4}
          />
          {[0.22, 0.5, 0.78].map((t, i) => (
            <ellipse key={i} cx={w * t} cy={-h * k} rx={5} ry={3.4} fill="#5a3c1c" />
          ))}
        </g>
      ))}
      {Array.from({ length: n }, (_, i) => {
        const px = 8 + i * (w / Math.max(1, n - 1));
        const hh = h - 6 + hash(seed + i) * 16;
        return <BambooPost key={i} x={px} top={-hh} bot={0} lean={(hash(seed + i) - 0.5) * 1.4} seed={seed + i} thin />;
      })}
    </g>
  );
};

/** Kept kachari: deep veranda, pillars, office interior through the door. */
export const KachariOffice: React.FC<{ x?: number; y?: number }> = ({ x = 0, y = ROOM_GROUND }) => {
  const uid = `kc${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-lime`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f3ea" />
          <stop offset="100%" stopColor="#d8d0c0" />
        </linearGradient>
      </defs>
      <ContactShadow x={700} y={8} rx={700} ry={20} opacity={0.38} />
      {/* office interior */}
      <path d="M 80 -160 L 700 -160 L 760 0 L 40 0 Z" fill="#c8b48a" />
      <rect x={80} y={-470} width={620} height={310} fill="#d4c8b0" />
      <rect x={80} y={-470} width={620} height={16} fill="#4a4030" opacity={0.2} />
      {/* clerk desk inside */}
      <rect x={280} y={-70} width={220} height={14} fill="#6a4a28" />
      <rect x={300} y={-70} width={16} height={70} fill="#5a3a20" />
      <rect x={464} y={-70} width={16} height={70} fill="#5a3a20" />
      <rect x={320} y={-92} width={90} height={12} fill="#efe2c2" />
      <rect x={430} y={-86} width={28} height={8} fill="#3a2418" />
      <rect x={200} y={-300} width={70} height={50} fill="#cfe6f2" stroke="#6a7a6a" strokeWidth={3} />

      <g>{bricks(40, -64, 1400, 64, 41)}</g>
      <rect x={36} y={-72} width={1408} height={10} fill="#e2b894" />

      {/* veranda floor */}
      <path d="M 760 -6 L 1480 -6 L 1520 6 L 740 6 Z" fill="#e8e0d0" />
      {[-280, -80, 140, 360, 560].map((px) => (
        <g key={px} transform={`translate(${900 + px}, 0)`}>
          <rect x={-16} y={-DOOR_H - 30} width={32} height={DOOR_H + 30} fill="#efeae0" />
          <rect x={-16} y={-DOOR_H - 30} width={10} height={DOOR_H + 30} fill="#6a6458" opacity={0.28} />
          <rect x={8} y={-DOOR_H - 30} width={8} height={DOOR_H + 30} fill="#ffffff" opacity={0.22} />
          <rect x={-20} y={-DOOR_H - 42} width={40} height={14} fill="#f7f3ea" />
          <ellipse cx={0} cy={4} rx={22} ry={6} fill="#2a1c10" opacity={0.2} />
        </g>
      ))}

      <rect x={760} y={-DOOR_H} width={DOOR_W} height={DOOR_H} fill="#120c08" />
      <rect x={768} y={-DOOR_H + 8} width={58} height={DOOR_H - 16} fill="#6a442c" />
      <rect x={832} y={-DOOR_H + 8} width={58} height={DOOR_H - 16} fill="#5a3822" />
      <rect x={910} y={-DOOR_H} width={560} height={DOOR_H - 8} fill={`url(#${uid}-lime)`} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={980 + i * 150} y={-280} width={56} height={48} fill="#1a2830" />
          <rect x={986 + i * 150} y={-272} width={44} height={32} fill="#d7eef6" />
        </g>
      ))}

      <path d="M 20 -470 L 780 -580 L 1540 -250 L 1480 -210 L 780 -520 L 80 -430 Z" fill="#a84a32" />
      <path d="M 80 -450 L 780 -550 L 1480 -230 L 780 -500 Z" fill="#c45a3c" />
      {Array.from({ length: 16 }, (_, i) => {
        const t = i / 15;
        return <line key={i} x1={lerp(80, 1480, t)} y1={lerp(-450, -230, t)} x2={780} y2={-550} stroke="#8a3828" strokeWidth={1.3} opacity={0.4} />;
      })}
    </g>
  );
};

/** Pathshala: looking in through the open doors at three seating tiers. */
export const PathshalaRoom: React.FC<{ x?: number; y?: number }> = ({ x = 0, y = ROOM_GROUND }) => {
  const uid = `ps${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-bera`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#edc57a" />
          <stop offset="100%" stopColor="#c89650" />
        </linearGradient>
      </defs>
      <ContactShadow x={960} y={8} rx={520} ry={18} opacity={0.36} />

      {/* interior back wall */}
      <rect x={420} y={-520} width={1080} height={360} fill={`url(#${uid}-bera)`} />
      <rect x={420} y={-520} width={1080} height={20} fill="#4a3018" opacity={0.2} />
      {/* windows in the back */}
      {[-200, 80, 360].map((dx) => (
        <g key={dx} transform={`translate(${960 + dx}, 0)`}>
          <rect x={-36} y={-460} width={72} height={48} fill="#2f6b6a" />
          <rect x={-28} y={-452} width={56} height={32} fill="#cfe8f2" />
        </g>
      ))}

      {/* three seating tiers receding */}
      <path d="M 480 -280 L 1440 -280 L 1500 -160 L 420 -160 Z" fill="#8a6238" />
      <path d="M 420 -160 L 1500 -160 L 1540 -70 L 380 -70 Z" fill="#a07848" />
      <path d="M 380 -70 L 1540 -70 L 1580 0 L 340 0 Z" fill="#c4a06a" />
      <path d="M 480 -280 L 1440 -280 L 1430 -268 L 490 -268 Z" fill="#5a3a20" opacity={0.35} />
      <path d="M 420 -160 L 1500 -160 L 1490 -148 L 430 -148 Z" fill="#6a4428" opacity={0.3} />

      {/* plinth */}
      <g>{bricks(300, -52, 1320, 52, 51)}</g>
      <rect x={296} y={-60} width={1328} height={10} fill="#e2b894" />

      {/* open door leaves as frames */}
      <rect x={300} y={-DOOR_H - 20} width={80} height={DOOR_H + 20} fill="#2f6b6a" />
      <rect x={308} y={-DOOR_H - 8} width={64} height={DOOR_H} fill="#3d8a84" />
      <rect x={1540} y={-DOOR_H - 20} width={80} height={DOOR_H + 20} fill="#2f6b6a" />
      <rect x={1548} y={-DOOR_H - 8} width={64} height={DOOR_H} fill="#347870" />
      <rect x={380} y={-DOOR_H - 28} width={1160} height={16} fill="#2f6b6a" />

      {/* tin roof underside */}
      <path d="M 260 -520 L 960 -640 L 1660 -520 L 1580 -490 L 960 -600 L 340 -490 Z" fill="#6a7a80" />
      <path d="M 340 -500 L 960 -610 L 1580 -500" fill="none" stroke="#c0d0d4" strokeWidth={2} opacity={0.4} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={lerp(340, 1580, i / 11)} y1={-500} x2={960} y2={-610} stroke="#5a6a70" strokeWidth={1.2} opacity={0.4} />
      ))}
    </g>
  );
};

/** Brick ghat: steps a child can sit on. */
export const SvgGhat: React.FC<{ x?: number; y?: number }> = ({ x = 1180, y = ROOM_GROUND }) => {
  const steps = 7;
  const rise = 28;
  const tread = 54;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ContactShadow x={80} y={6} rx={160} ry={16} opacity={0.32} />
      {Array.from({ length: steps }, (_, i) => {
        const yy = -(i + 1) * rise;
        const xx = i * tread * 0.35;
        const w = 280 - i * 8;
        return (
          <g key={i}>
            <rect x={xx} y={yy} width={w} height={rise} fill={i % 2 ? "#c47a52" : "#b56a44"} stroke="#6a3220" strokeWidth={0.6} />
            <rect x={xx} y={yy} width={w} height={6} fill="#e2b894" opacity={0.7} />
            {bricks(xx + 4, yy + 8, w - 8, rise - 10, 20 + i)}
          </g>
        );
      })}
    </g>
  );
};

/** Far ancestral wing, small, for the far pond bank. */
export const SvgVedicFar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 0.42 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <rect x={-160} y={-210} width={320} height={210} fill="#d47848" />
    <rect x={-160} y={-118} width={320} height={8} fill="#f0e4cc" />
    <rect x={-160} y={-214} width={320} height={10} fill="#f0e4cc" />
    {[-110, -20, 70].map((ax) => (
      <rect key={ax} x={ax} y={-200} width={42} height={70} fill="#3a2418" />
    ))}
    {[-100, -10, 80].map((ax) => (
      <rect key={`d${ax}`} x={ax} y={-96} width={36} height={86} fill="#1a1008" opacity={0.65} />
    ))}
    <path d="M -176 -214 L 0 -268 L 176 -214 Z" fill="#c45a38" />
  </g>
);
