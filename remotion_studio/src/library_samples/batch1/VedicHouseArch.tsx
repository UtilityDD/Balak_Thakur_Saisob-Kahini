/**
 * Medinimandal ancestral house (বৈদিক বাড়ি): the twelve brothers' vast joint house.
 * Two storeys on the front, a longer west range (the baithakkhana), and a set-back
 * inner quarter where the Kali puja sits. Terracotta, cream bands, round brick arches.
 * The front door stays DOOR_H so a person still fits. Not the Ujanchar mud hut,
 * not a palace, not a steel frame, not a wing roof.
 *
 * Origin is the yard ground at (x, y).
 * Veranda floor (standing line) is VERANDA_FLOOR px above that origin: local y = -VERANDA_FLOOR.
 * Place feet at world y = ROOM_GROUND - VERANDA_FLOOR. The timber sill is flush with the floor.
 * Main arch centre is local x = MAIN_X (clear opening MAIN_X ± R). With the arch at world x = 60,
 * that centre is world x = 1000.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { bricks, DOOR_H, DOOR_W, ROOM_GROUND } from "../SvgRooms";

/** Standing line of the veranda, px above the ground origin. */
const VERANDA_FLOOR = 96;
/** Centre of the main round arch, local x. */
const MAIN_X = 940;
/** Inner radius of each round arch. Clear width is 2R. */
const R = 170;
/** Jamb height from the veranda floor up to the springing line. */
const STILT = 268;
/** Voussoir ring thickness. */
const RING = 34;
const ARCHES = [522, 940, 1358] as const;
const SPRING_Y = -(VERANDA_FLOOR + STILT);
const FLOOR_Y = -VERANDA_FLOOR;
const CROWN_Y = SPRING_Y - R;
const SLAB_TOP = -612;
const EAVE_Y = -586;
const PARAPET_TOP = -700;
const WALL_TOP = SLAB_TOP + 16;
const WALL_H = FLOOR_Y - WALL_TOP;

const PIERS: Array<[number, number, number]> = [
  [274, 78, 3],
  [692, 78, 9],
  [1110, 78, 15],
  [1528, 78, 21],
];

function arcPoints(cx: number, springY: number, r: number, segments: number): Array<[number, number]> {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const a = Math.PI * (1 - i / segments);
    return [cx + Math.cos(a) * r, springY - Math.sin(a) * r];
  });
}

/** Floor-to-floor opening. Counterclockwise, so it punches out of a clockwise wall. */
function archHole(cx: number): string {
  const pts = arcPoints(cx, SPRING_Y, R, 16);
  const [lx, ly] = pts[0];
  const [rx, ry] = pts[pts.length - 1];
  const mid = pts
    .slice(1, -1)
    .map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  return `M ${lx.toFixed(1)} ${FLOOR_Y} L ${lx.toFixed(1)} ${ly.toFixed(1)} ${mid} L ${rx.toFixed(1)} ${ry.toFixed(1)} L ${rx.toFixed(1)} ${FLOOR_Y} Z`;
}

function ringStone(cx: number, t0: number, t1: number, rIn: number, rOut: number): string {
  const at = (t: number, r: number): [number, number] => {
    const a = Math.PI * (1 - t);
    return [cx + Math.cos(a) * r, SPRING_Y - Math.sin(a) * r];
  };
  const i0 = at(t0, rIn);
  const im = at((t0 + t1) / 2, rIn);
  const i1 = at(t1, rIn);
  const o1 = at(t1, rOut);
  const om = at((t0 + t1) / 2, rOut);
  const o0 = at(t0, rOut);
  return `M ${i0[0].toFixed(1)} ${i0[1].toFixed(1)} Q ${im[0].toFixed(1)} ${im[1].toFixed(1)} ${i1[0].toFixed(1)} ${i1[1].toFixed(1)} L ${o1[0].toFixed(1)} ${o1[1].toFixed(1)} Q ${om[0].toFixed(1)} ${om[1].toFixed(1)} ${o0[0].toFixed(1)} ${o0[1].toFixed(1)} Z`;
}

export const VedicHouseArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `vh${useId().replace(/:/g, "")}`;
  const cloth = Math.sin(f * 0.08) * 1.5;
  const doorX = MAIN_X - DOOR_W / 2;
  const doorTop = FLOOR_Y - DOOR_H;
  const facade = `M 250 ${SLAB_TOP + 16} L 1788 ${SLAB_TOP + 16} L 1788 ${FLOOR_Y} L 250 ${FLOOR_Y} Z ${ARCHES.map(archHole).join(" ")}`;

  const fanT0 = Math.acos((MAIN_X - doorX) / R) / Math.PI;
  const fanT1 = Math.acos((MAIN_X - (doorX + DOOR_W)) / R) / Math.PI;
  const fanPts = Array.from({ length: 9 }, (_, i) => {
    const t = lerp(fanT0, fanT1, i / 8);
    const a = Math.PI * (1 - t);
    return [MAIN_X + Math.cos(a) * R, SPRING_Y - Math.sin(a) * R] as [number, number];
  });
  const fanD = `M ${doorX} ${doorTop} ${fanPts.map(([px, py]) => `L ${px.toFixed(1)} ${py.toFixed(1)}`).join(" ")} L ${doorX + DOOR_W} ${doorTop} Z`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-terra`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d09068" />
          <stop offset="45%" stopColor="#c47a52" />
          <stop offset="100%" stopColor="#9a5438" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1c0c" stopOpacity={0.28} />
          <stop offset="48%" stopColor="#ffd8a8" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0d0" stopOpacity={0.28} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0c06" stopOpacity={0.55} />
          <stop offset="55%" stopColor="#1a0c06" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#1a0c06" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-lime`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f1e4" />
          <stop offset="55%" stopColor="#e7dcc8" />
          <stop offset="100%" stopColor="#cfc1a6" />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4d5bc" />
          <stop offset="70%" stopColor="#d2c2a6" />
          <stop offset="100%" stopColor="#b7a48a" />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c48a6a" />
          <stop offset="100%" stopColor="#a86a4c" />
        </linearGradient>
        <pattern id={`${uid}-bond`} width="28" height="16" patternUnits="userSpaceOnUse">
          <rect width="28" height="16" fill="#b56a44" />
          <rect x="0.8" y="0.7" width="26.2" height="6.6" fill="#c47a52" />
          <rect x="0.8" y="8.6" width="12.2" height="6.4" fill="#a85d3c" />
          <rect x="14.8" y="8.6" width="12.4" height="6.4" fill="#9a5438" />
          <path d="M 0 8 H 28 M 14 0 V 8 M 0 8 V 16 M 28 8 V 16" stroke="#6a3220" strokeWidth="0.7" />
        </pattern>
        <clipPath id={`${uid}-facade`} clipPathUnits="userSpaceOnUse">
          <path clipRule="evenodd" d={facade} />
        </clipPath>
        <clipPath id={`${uid}-room`} clipPathUnits="userSpaceOnUse">
          <path d={`M 150 ${CROWN_Y - 20} L 1140 ${CROWN_Y - 30} L 1140 ${FLOOR_Y} L 150 ${FLOOR_Y} Z`} />
        </clipPath>
      </defs>

      <ContactShadow x={700} y={14} rx={1280} ry={30} opacity={0.38} sunDir={1} />

      {/* Inner quarter, set back: the andarmahal. Kali puja lives here, not on the front veranda. */}
      <g transform="translate(40, -36)">
        <path d="M 1560 -860 L 2480 -860 L 2520 -40 L 1520 -40 Z" fill="#a86848" />
        <path d="M 1560 -860 L 2480 -860 L 2468 -820 L 1572 -820 Z" fill="#f3ead4" />
        <path d="M 1588 -800 L 2448 -800 L 2460 -120 L 1600 -120 Z" fill="#c48460" />
        <path d="M 1700 -760 L 2340 -760 L 2360 -160 L 1680 -160 Z" fill="#2a160e" />
        <path d="M 1760 -700 L 2280 -700 L 2292 -200 L 1748 -200 Z" fill="#6a2418" />
        <path d="M 1888 -640 L 2148 -640 L 2156 -250 L 1880 -250 Z" fill="#1a0c0c" />
        <path d="M 1968 -560 L 2068 -470 L 1968 -390 Z" fill="#f2d2a8" opacity={0.85} />
        <path d="M 1984 -530 L 2052 -470 L 1984 -418 Z" fill="#1a0c0c" />
        <circle cx={2018} cy={-500} r={16} fill="#c4a070" opacity={0.7} />
        <rect x={1996} y={-430} width={44} height={70} rx={4} fill="#140808" />
        <path d="M 2004 -400 L 2032 -400 L 2018 -372 Z" fill="#8a1c14" />
        {[1788, 2228].map((lx) => (
          <g key={lx}>
            <ellipse cx={lx} cy={-268} rx={16} ry={6} fill="#c47a3a" />
            <path d={`M ${lx} -268 q ${4 + (f % 7)} -18 0 -28`} stroke="#f2c56a" strokeWidth={2} fill="none" />
          </g>
        ))}
        <path d="M 1540 -80 L 2500 -80 L 2520 -20 L 1520 -20 Z" fill="#7a4030" />
        <path d="M 1540 -80 L 2500 -80 L 2490 -68 L 1550 -68 Z" fill="#f3ead4" />
      </g>

      {/* West range: more of the joint house, same floor, the outer sitting hall. */}
      <g>
        <path d="M -720 -700 L 160 -688 L 180 -96 L -740 -96 Z" fill="#b56a44" />
        <path d="M -720 -700 L 160 -688 L 150 -660 L -710 -672 Z" fill="#f3ead4" />
        {[-560, -300, -40].map((cx) => (
          <path key={cx} d={`M ${cx - 70} -96 L ${cx - 70} -430 Q ${cx} -560 ${cx + 70} -430 L ${cx + 70} -96 Z`} fill="#3a2014" />
        ))}
        <path d="M -760 -96 L 200 -96 L 210 -16 L -770 -12 Z" fill="#8a4a32" />
        <path d="M -760 -96 L 200 -96 L 196 -84 L -756 -84 Z" fill="#f3ead4" />
      </g>

      {/* deep room, seen through the left arch and around the open door */}
      <g clipPath={`url(#${uid}-room)`}>
        <path d={`M 210 ${FLOOR_Y} L 1124 ${FLOOR_Y} L 1044 -220 L 286 -220 Z`} fill={`url(#${uid}-floor)`} />
        <path d={`M 210 ${FLOOR_Y} L 1124 ${FLOOR_Y} L 1108 ${FLOOR_Y - 10} L 228 ${FLOOR_Y - 10} Z`} fill="#6a3220" opacity={0.28} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={`scuff${i}`}
            d={`M ${340 + i * 140} ${-120 - (i % 2) * 16} q ${28 + hash(i) * 20} ${-6} ${70} 4`}
            fill="none"
            stroke="#8a4e34"
            strokeWidth={5}
            opacity={0.22}
            strokeLinecap="round"
          />
        ))}
        <ellipse cx={MAIN_X - 20} cy={-150} rx={150} ry={26} fill="#ffd8a8" opacity={0.16} />
        <path d={`M 250 -220 L 1088 -220 L 1116 -548 L 214 -534 Z`} fill={`url(#${uid}-room)`} />
        {/* lime skim worn back to brick */}
        {[
          [340, -400, 54, 22],
          [620, -310, 70, 28],
          [860, -460, 40, 18],
          [480, -250, 36, 16],
        ].map(([fx, fy, fw, fh], i) => (
          <ellipse key={`flake${i}`} cx={fx} cy={fy} rx={fw} ry={fh} fill={i % 2 ? "#b56840" : "#a85d3c"} opacity={0.55} />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <ellipse
            key={`lime${i}`}
            cx={280 + hash(i + 2) * 760}
            cy={-500 + hash(i + 5) * 250}
            rx={16 + hash(i) * 28}
            ry={6 + hash(i + 1) * 12}
            fill={hash(i) > 0.5 ? "#f4ead8" : "#cbb89a"}
            opacity={0.16}
          />
        ))}
        <path d="M 214 -534 L 1116 -548 L 1104 -490 L 236 -478 Z" fill="#2a160c" opacity={0.34} />
        <path d="M 230 -470 L 360 -478 L 340 -220 L 214 -220 Z" fill="#1c0e08" opacity={0.18} />
        <path d="M 980 -500 L 1116 -512 L 1088 -220 L 1004 -220 Z" fill="#1c0e08" opacity={0.16} />
        {/* timber ceiling beams — sal, not steel */}
        {[0, 1, 2, 3].map((i) => {
          const by = lerp(-528, -470, i / 3);
          return (
            <g key={`bm${i}`}>
              <path d={`M 250 ${by} L 1040 ${by - 10}`} stroke="#5a3820" strokeWidth={11} strokeLinecap="round" />
              <path d={`M 250 ${by - 3} L 1040 ${by - 13}`} stroke="#c4a070" strokeWidth={2.4} opacity={0.5} strokeLinecap="round" />
              <ellipse cx={640 + i * 18} cy={by - 4} rx={8} ry={5} fill="#3a2414" />
            </g>
          );
        })}
        {/* barred arched window in the far wall, no glass */}
        <path d="M 812 -430 L 812 -360 Q 860 -408 908 -360 L 908 -430 Z" fill="#1a1008" />
        <path d="M 804 -360 Q 860 -416 916 -360" fill="none" stroke="#e7dcc8" strokeWidth={7} />
        <path d="M 808 -432 L 912 -432 L 908 -422 L 812 -422 Z" fill="#6b4528" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={`bar${i}`} x={824 + i * 20} y={-424} width={5} height={62} rx={2} fill="#6b4528" />
        ))}
        <rect x={820} y={-428} width={6} height={66} fill="#0a0604" opacity={0.45} />
        {/* empty lime niche */}
        <path d="M 548 -300 L 548 -346 Q 590 -392 632 -346 L 632 -300 Z" fill="#1a0e08" />
        <path d="M 540 -300 L 540 -348 Q 590 -400 640 -348 L 640 -300" fill="none" stroke="#f3ead4" strokeWidth={7} />
        <path d="M 546 -300 L 634 -300 L 638 -290 L 542 -290 Z" fill="#e7dcc8" />
        <path d="M 552 -346 Q 590 -378 628 -346" fill="none" stroke="#2a160c" strokeWidth={8} opacity={0.35} />
        {/* fixed takht against the back wall */}
        <ellipse cx={460} cy={-228} rx={120} ry={8} fill="#2a1608" opacity={0.28} />
        {[368, 392, 520, 544].map((lx) => (
          <rect key={lx} x={lx} y={-268} width={10} height={42} fill="#4e3018" />
        ))}
        <path d="M 360 -276 L 560 -282 L 574 -258 L 348 -252 Z" fill="#8a5a36" />
        <path d="M 360 -276 L 560 -282 L 552 -272 L 368 -266 Z" fill="#c4a070" opacity={0.55} />
        <path d="M 348 -252 L 574 -258 L 570 -246 L 352 -240 Z" fill="#5a3820" />
        {/* cotton at the side arch, a breath of movement */}
        <g transform={`rotate(${cloth}, 400, -500)`}>
          <line x1={360} y1={-500} x2={450} y2={-506} stroke="#6b4528" strokeWidth={4} strokeLinecap="round" />
          <path d="M 372 -502 Q 384 -440 368 -392 Q 400 -430 418 -386 Q 412 -450 436 -502 Z" fill="#f4efe4" opacity={0.82} />
          <path d="M 390 -500 Q 396 -450 388 -400" stroke="#e6d3b8" strokeWidth={2} fill="none" opacity={0.7} />
        </g>
      </g>

      {/* shallow veranda bay behind the right arch — Surendra's standing wall */}
      <path d={`M 1188 ${FLOOR_Y} L 1528 ${FLOOR_Y} L 1506 -176 L 1210 -176 Z`} fill="#e4d6c0" />
      <path d={`M 1188 ${FLOOR_Y} L 1528 ${FLOOR_Y} L 1516 ${FLOOR_Y - 8} L 1200 ${FLOOR_Y - 8} Z`} fill="#8a7050" opacity={0.28} />
      {[0, 1, 2].map((i) => (
        <ellipse key={`wear${i}`} cx={1280 + i * 80} cy={-130} rx={26} ry={8} fill="#b56840" opacity={0.35} />
      ))}
      <path d="M 1204 -176 L 1512 -176 L 1536 -560 L 1180 -548 Z" fill="#c47a52" />
      <path d="M 1204 -176 L 1512 -176 L 1536 -560 L 1180 -548 Z" fill={`url(#${uid}-bond)`} opacity={0.45} />
      <path d="M 1204 -176 L 1288 -176 L 1272 -548 L 1180 -540 Z" fill="#4a2818" opacity={0.18} />
      <rect x={1210} y={-520} width={310} height={18} fill="#f3ead4" />
      <rect x={1210} y={-520} width={310} height={4} fill="#fff6e6" opacity={0.55} />
      <path d="M 1180 -548 L 1536 -560 L 1532 -500 L 1188 -492 Z" fill={`url(#${uid}-eave)`} />
      {/* timber-barred recess, clear of the standing place on the left of this bay */}
      <path d="M 1436 -340 L 1436 -292 Q 1468 -328 1500 -292 L 1500 -340 Z" fill="#1a1008" />
      <path d="M 1428 -292 Q 1468 -336 1508 -292" fill="none" stroke="#f3ead4" strokeWidth={6} />
      {[0, 1, 2].map((i) => (
        <rect key={`vb${i}`} x={1444 + i * 16} y={-334} width={4.5} height={42} rx={2} fill="#6b4528" />
      ))}
      <path d="M 1428 -342 L 1508 -342 L 1504 -334 L 1432 -334 Z" fill="#6b4528" />
      {/* two pegs */}
      {[1264, 1310].map((px) => (
        <g key={px}>
          <rect x={px} y={-250} width={16} height={7} rx={2} fill="#5a3820" />
          <ellipse cx={px + 16} cy={-246} rx={4} ry={4} fill="#8a6244" />
        </g>
      ))}

      {/* left cut: wall thickness, floor slab, beam ends */}
      <path d={`M 128 ${PARAPET_TOP + 20} L 214 ${PARAPET_TOP + 4} L 248 ${FLOOR_Y} L 196 ${FLOOR_Y} L 176 ${FLOOR_Y - 22} L 158 ${FLOOR_Y} L 128 ${FLOOR_Y - 16} Z`} fill="#a85d3c" />
      <path d={`M 128 ${PARAPET_TOP + 20} L 214 ${PARAPET_TOP + 4} L 248 ${FLOOR_Y} L 196 ${FLOOR_Y} L 176 ${FLOOR_Y - 22} L 158 ${FLOOR_Y} L 128 ${FLOOR_Y - 16} Z`} fill={`url(#${uid}-bond)`} opacity={0.55} />
      <path d={`M 172 ${SLAB_TOP + 10} L 220 ${SLAB_TOP - 2} L 236 ${FLOOR_Y - 20} L 188 ${FLOOR_Y - 12} Z`} fill="#e7dcc8" />
      <path d={`M 176 ${SLAB_TOP + 6} L 200 ${SLAB_TOP} L 208 ${FLOOR_Y - 36} L 184 ${FLOOR_Y - 28} Z`} fill="#2a160c" opacity={0.12} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={`hdr${i}`} x={138 + (i % 2) * 8} y={-150 - i * 62} width={22} height={12} rx={1} fill={i % 2 ? "#d09068" : "#8a4a32"} stroke="#6a3220" strokeWidth={0.5} />
      ))}
      <path d={`M 128 ${FLOOR_Y} L 260 ${FLOOR_Y} L 260 ${FLOOR_Y + 18} L 146 ${FLOOR_Y + 16} L 128 ${FLOOR_Y + 8} Z`} fill="#8a4a32" />
      <path d={`M 128 ${FLOOR_Y} L 260 ${FLOOR_Y} L 254 ${FLOOR_Y + 5} L 140 ${FLOOR_Y + 4} Z`} fill="#f3ead4" />
      <path d={`M 124 ${SLAB_TOP} L 260 ${SLAB_TOP} L 260 ${EAVE_Y + 8} L 146 ${EAVE_Y + 4} Z`} fill="#4a2818" />
      <path d={`M 124 ${SLAB_TOP} L 260 ${SLAB_TOP} L 254 ${SLAB_TOP + 8} L 140 ${SLAB_TOP + 6} Z`} fill="#e7dcc8" />
      {[0, 1, 2].map((i) => (
        <g key={`end${i}`}>
          <ellipse cx={156 + i * 22} cy={SLAB_TOP + 16} rx={7} ry={5} fill="#3a2414" />
          <ellipse cx={156 + i * 22} cy={SLAB_TOP + 16} rx={3.2} ry={2.2} fill="#c4a070" />
        </g>
      ))}

      {/* terracotta front, holes at the three arches */}
      <g clipPath={`url(#${uid}-facade)`}>
        <rect x={250} y={WALL_TOP} width={1540} height={WALL_H} fill={`url(#${uid}-terra)`} />
        <rect x={250} y={WALL_TOP} width={1540} height={WALL_H} fill={`url(#${uid}-bond)`} opacity={0.72} />
        <rect x={250} y={WALL_TOP} width={1540} height={WALL_H} fill={`url(#${uid}-sun)`} />
        <rect x={250} y={EAVE_Y} width={1540} height={150} fill={`url(#${uid}-eave)`} />
        {/* cream string course at the springing, broken by the arches */}
        <rect x={250} y={SPRING_Y - 16} width={1540} height={16} fill={`url(#${uid}-lime)`} />
        <rect x={250} y={SPRING_Y - 16} width={1540} height={3} fill="#fff6e6" opacity={0.7} />
        <rect x={250} y={SPRING_Y - 2} width={1540} height={3} fill="#8a7058" opacity={0.45} />
        {[420, 980, 1288, 1660].map((cx, i) => (
          <path key={`chip${i}`} d={`M ${cx} ${SPRING_Y - 16} l ${18 + i * 2} 0 l ${-6} 11 l ${-16} 2 Z`} fill="#b56840" />
        ))}
        <path d="M 640 -470 q 10 24 4 48" fill="none" stroke="#5a2c18" strokeWidth={1} opacity={0.4} />
        <path d="M 1504 -440 q 6 18 -2 36" fill="none" stroke="#5a2c18" strokeWidth={0.9} opacity={0.35} />
        {/* a few replaced bricks so the bond is not wallpaper */}
        {[
          [310, -180],
          [600, -250],
          [1040, -200],
          [1470, -300],
          [1688, -220],
          [380, -420],
          [1240, -460],
        ].map(([bx, by], i) => (
          <rect key={`rep${i}`} x={bx} y={by} width={24} height={11} rx={1} fill={hash(i + 4) > 0.5 ? "#8a4a32" : "#d09068"} stroke="#6a3220" strokeWidth={0.4} />
        ))}
      </g>

      {/* piers with thickness: shade face, brick face, lit arris, cream impost */}
      {PIERS.map(([px, pw, seed]) => (
        <g key={`pier${px}`}>
          <path
            d={`M ${px - 12} ${SPRING_Y + 8} L ${px + 4} ${SPRING_Y} L ${px + 4} ${FLOOR_Y} L ${px - 16} ${FLOOR_Y + 6} Z`}
            fill="#6a3220"
          />
          <path
            d={`M ${px + pw - 6} ${SPRING_Y} L ${px + pw + 10} ${SPRING_Y + 6} L ${px + pw + 8} ${FLOOR_Y + 4} L ${px + pw - 6} ${FLOOR_Y} Z`}
            fill="#e2b898"
            opacity={0.85}
          />
          <g>{bricks(px, SPRING_Y, pw, STILT, seed)}</g>
          <rect x={px} y={SPRING_Y} width={8} height={STILT} fill="#3a1c0c" opacity={0.22} />
          <rect x={px + pw - 7} y={SPRING_Y} width={7} height={STILT} fill="#fff6e6" opacity={0.2} />
          <rect x={px - 8} y={SPRING_Y - 18} width={pw + 16} height={20} fill={`url(#${uid}-lime)`} />
          <rect x={px - 8} y={SPRING_Y - 18} width={pw + 16} height={4} fill="#fff6e6" opacity={0.75} />
          <rect x={px - 8} y={SPRING_Y - 2} width={pw + 16} height={4} fill="#8a7058" opacity={0.4} />
          <path d={`M ${px + 6} ${SPRING_Y - 8} l 14 2 l -3 8 Z`} fill="#c47a52" opacity={0.85} />
          <ellipse cx={px + pw * 0.4} cy={FLOOR_Y + 28} rx={18} ry={8} fill="#f4f0e8" opacity={0.13} />
        </g>
      ))}

      {/* round brick rings: voussoirs, dark soffit, lit extrados */}
      {ARCHES.map((cx, ai) => (
        <g key={`arch${cx}`}>
          {Array.from({ length: 11 }, (_, i) => {
            const slot = 1 / 11;
            const gap = 0.012;
            const t0 = i * slot + gap;
            const t1 = (i + 1) * slot - gap;
            const key = i === 5;
            const tone = key ? "#e6c2a4" : hash(ai * 20 + i) > 0.66 ? "#d09068" : hash(ai * 20 + i) > 0.33 ? "#c47a52" : "#a85d3c";
            return (
              <path
                key={i}
                d={ringStone(cx, t0, t1, R - 1, R + RING + (key ? 7 : 0))}
                fill={tone}
                stroke="#5a2c18"
                strokeWidth={0.8}
              />
            );
          })}
          <path
            d={`M ${arcPoints(cx, SPRING_Y, R - 2, 14)
              .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
              .join(" ")}`}
            fill="none"
            stroke="#3a1a10"
            strokeWidth={9}
            opacity={0.55}
          />
          <path
            d={`M ${arcPoints(cx, SPRING_Y, R + RING, 14)
              .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
              .join(" ")}`}
            fill="none"
            stroke="#f0d2b4"
            strokeWidth={2.2}
            opacity={0.55}
          />
          {/* jamb shadow inside the opening, sun from the right */}
          <path
            d={`M ${cx - R} ${SPRING_Y} L ${cx - R + 16} ${SPRING_Y + 6} L ${cx - R + 10} ${FLOOR_Y} L ${cx - R} ${FLOOR_Y} Z`}
            fill="#2a140c"
            opacity={0.28}
          />
        </g>
      ))}

      {/* level cornice and parapet — thickness at the cut, no wing, no steel lintel */}
      <path d={`M 112 ${EAVE_Y + 6} L 1810 ${EAVE_Y + 4} L 1824 ${SLAB_TOP + 4} L 104 ${SLAB_TOP + 2} Z`} fill="#6a3824" />
      <path d={`M 116 ${SLAB_TOP + 8} L 1804 ${SLAB_TOP + 6} L 1812 ${SLAB_TOP - 2} L 108 ${SLAB_TOP} Z`} fill="#a85d3c" />
      <path d={`M 108 ${SLAB_TOP} L 1812 ${SLAB_TOP - 2} L 1804 ${SLAB_TOP - 16} L 116 ${SLAB_TOP - 14} Z`} fill={`url(#${uid}-lime)`} />
      <path d={`M 108 ${SLAB_TOP} L 1812 ${SLAB_TOP - 2} L 1808 ${SLAB_TOP - 5} L 116 ${SLAB_TOP - 4} Z`} fill="#fff6e6" opacity={0.65} />
      {Array.from({ length: 72 }, (_, i) => {
        const dx = 130 + i * 23;
        const dh = 8 + hash(i) * 5;
        return (
          <rect key={`dent${i}`} x={dx} y={EAVE_Y + 2} width={12} height={dh} fill={hash(i + 3) > 0.5 ? "#8a4a32" : "#c47a52"} />
        );
      })}
      <path d={`M 140 ${PARAPET_TOP + 14} L 1768 ${PARAPET_TOP + 12} L 1756 ${SLAB_TOP - 16} L 152 ${SLAB_TOP - 16} Z`} fill="#b56840" />
      <path d={`M 140 ${PARAPET_TOP + 14} L 1768 ${PARAPET_TOP + 12} L 1756 ${SLAB_TOP - 16} L 152 ${SLAB_TOP - 16} Z`} fill={`url(#${uid}-bond)`} opacity={0.4} />
      <path d={`M 124 ${PARAPET_TOP} L 1776 ${PARAPET_TOP - 2} L 1768 ${PARAPET_TOP + 14} L 132 ${PARAPET_TOP + 14} Z`} fill={`url(#${uid}-lime)`} />
      <path d={`M 124 ${PARAPET_TOP} L 1776 ${PARAPET_TOP - 2} L 1770 ${PARAPET_TOP + 4} L 132 ${PARAPET_TOP + 4} Z`} fill="#fff6e6" opacity={0.7} />
      {[260, 740, 1210, 1580].map((sx, i) => (
        <path key={`stain${i}`} d={`M ${sx} ${PARAPET_TOP + 16} q ${3 + i} 16 ${-1} ${28 + hash(i) * 16}`} fill="none" stroke="#6a4228" strokeWidth={1.3} opacity={0.28} />
      ))}
      <path d={`M 1580 ${PARAPET_TOP + 8} l 22 0 l -4 9 Z`} fill="#b56840" />

      {/* right return: the wall has thickness */}
      <path d={`M 1788 ${PARAPET_TOP + 8} L 1862 ${PARAPET_TOP + 36} L 1862 ${FLOOR_Y + 28} L 1788 ${FLOOR_Y} Z`} fill="#8a4a32" />
      <path d={`M 1788 ${PARAPET_TOP + 8} L 1862 ${PARAPET_TOP + 36} L 1862 ${PARAPET_TOP + 48} L 1788 ${PARAPET_TOP + 16} Z`} fill="#f3ead4" />
      <path d={`M 1788 ${SLAB_TOP} L 1854 ${SLAB_TOP + 22} L 1854 ${SLAB_TOP + 36} L 1788 ${EAVE_Y + 10} Z`} fill="#4a2818" />

      {/* Upper storey. The ground door stays 400 px; this floor is why the house reads as vast. */}
      <g>
        <path d="M 160 -1040 L 1760 -1040 L 1788 -700 L 140 -700 Z" fill="#c47a52" />
        <path d="M 160 -1040 L 1760 -1040 L 1752 -1004 L 172 -1004 Z" fill="#f3ead4" />
        <path d="M 188 -990 L 1732 -990 L 1756 -760 L 168 -760 Z" fill="#b56a44" />
        {Array.from({ length: 8 }, (_, i) => {
          const cx = 280 + i * 180;
          return (
            <g key={`up${i}`}>
              <path d={`M ${cx - 36} -760 L ${cx - 36} -900 Q ${cx} -980 ${cx + 36} -900 L ${cx + 36} -760 Z`} fill="#2a1810" />
              <path d={`M ${cx - 28} -760 L ${cx - 28} -888 Q ${cx} -956 ${cx + 28} -888 L ${cx + 28} -760 Z`} fill="#1a100c" />
              <path d={`M ${cx - 42} -900 Q ${cx} -990 ${cx + 42} -900`} fill="none" stroke="#f3ead4" strokeWidth={6} />
            </g>
          );
        })}
        <path d="M 120 -1088 L 1800 -1088 L 1784 -1040 L 136 -1040 Z" fill="#f3ead4" />
        <path d="M 140 -1120 L 1760 -1120 L 1788 -1080 L 120 -1080 Z" fill="#a85d3c" />
        {Array.from({ length: 28 }, (_, i) => (
          <rect key={`rail${i}`} x={168 + i * 56} y={-1164} width={10} height={36} rx={4} fill="#f3ead4" />
        ))}
        <path d="M 150 -1172 L 1768 -1172 L 1760 -1156 L 158 -1156 Z" fill="#f7f1e4" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={`ret${i}`} d={`M 1800 ${-140 - i * 80} L 1848 ${-122 - i * 78}`} stroke="#6a3220" strokeWidth={1} opacity={0.35} />
      ))}

      {/* timber door, 400px, one leaf open inward so the arch stays usable */}
      <path d={fanD} fill="#140c08" />
      {[0.2, 0.4, 0.6, 0.8].map((t, i) => {
        const a = Math.PI * (1 - lerp(fanT0, fanT1, t));
        const ex = MAIN_X + Math.cos(a) * (R - 4);
        const ey = SPRING_Y - Math.sin(a) * (R - 4);
        return (
          <line key={`fan${i}`} x1={MAIN_X} y1={doorTop} x2={ex} y2={ey} stroke="#6b4528" strokeWidth={3.2} strokeLinecap="round" />
        );
      })}
      <rect x={doorX} y={doorTop} width={DOOR_W} height={DOOR_H} fill="#120c08" />
      <path
        d={`M ${doorX + 6} ${doorTop + 8} L ${doorX - 34} ${doorTop + 28} L ${doorX - 50} ${FLOOR_Y - 22} L ${doorX + 6} ${FLOOR_Y - 4} Z`}
        fill="#7a5232"
      />
      <path
        d={`M ${doorX - 34} ${doorTop + 28} L ${doorX - 42} ${doorTop + 34} L ${doorX - 58} ${FLOOR_Y - 26} L ${doorX - 50} ${FLOOR_Y - 22} Z`}
        fill="#4a2c18"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`plank${i}`}
          x1={doorX - 8}
          y1={doorTop + 48 + i * 72}
          x2={doorX - 40}
          y2={doorTop + 64 + i * 70}
          stroke="#5a3820"
          strokeWidth={1.6}
          opacity={0.55}
        />
      ))}
      <path
        d={`M ${doorX + 2} ${doorTop + 16} L ${doorX - 28} ${doorTop + 32}`}
        stroke="#c4a070"
        strokeWidth={2}
        opacity={0.45}
      />
      <rect x={doorX - 8} y={doorTop - 8} width={DOOR_W + 16} height={14} rx={1} fill="#6b4528" />
      <rect x={doorX - 8} y={doorTop - 8} width={DOOR_W + 16} height={4} fill="#c4a070" opacity={0.55} />
      <rect x={doorX - 8} y={doorTop} width={12} height={DOOR_H} fill="#6b4528" />
      <rect x={doorX + DOOR_W - 4} y={doorTop} width={12} height={DOOR_H} fill="#5a3820" />
      <rect x={doorX - 8} y={doorTop} width={5} height={DOOR_H} fill="#2a140c" opacity={0.45} />
      <rect x={doorX + DOOR_W + 2} y={doorTop} width={4} height={DOOR_H} fill="#c4a070" opacity={0.35} />
      {[0.28, 0.68].map((k, i) => (
        <g key={`hinge${i}`}>
          <rect x={doorX - 14} y={doorTop + DOOR_H * k} width={22} height={7} rx={1} fill="#2c241c" />
          <circle cx={doorX - 2} cy={doorTop + DOOR_H * k + 3.5} r={1.6} fill="#5a5148" />
        </g>
      ))}
      <rect x={doorX + DOOR_W - 10} y={doorTop + DOOR_H * 0.55} width={8} height={16} rx={1} fill="#2c241c" />
      {/* flush timber sill — top edge is the veranda floor, not an extra step */}
      <rect x={doorX - 6} y={FLOOR_Y - 14} width={DOOR_W + 12} height={14} fill="#6b4528" />
      <rect x={doorX - 6} y={FLOOR_Y - 14} width={DOOR_W + 12} height={3} fill="#c4a070" opacity={0.7} />
      <path d={`M ${doorX + 20} ${FLOOR_Y - 4} l 18 4 l -8 6 Z`} fill="#4a2c18" opacity={0.55} />

      {/* high brick plinth */}
      <path d={`M 96 ${FLOOR_Y + 8} L 1868 ${FLOOR_Y + 6} L 1880 10 L 84 12 Z`} fill="#7a4030" opacity={0.45} />
      <g>{bricks(104, FLOOR_Y + 16, 1748, VERANDA_FLOOR - 22, 61)}</g>
      <rect x={96} y={FLOOR_Y} width={1780} height={16} fill={`url(#${uid}-lime)`} />
      <rect x={96} y={FLOOR_Y} width={1780} height={4} fill="#fff6e6" opacity={0.75} />
      <rect x={96} y={FLOOR_Y + 13} width={1780} height={4} fill="#6a4030" opacity={0.4} />
      {[180, 540, 990, 1400, 1700].map((cx, i) => (
        <path key={`pc${i}`} d={`M ${cx} ${FLOOR_Y} l ${22 + i} 0 l -5 12 Z`} fill="#b56840" opacity={0.9} />
      ))}
      <rect x={100} y={-18} width={1760} height={16} fill="#4a2818" opacity={0.22} />
      {[240, 680, 1120, 1560].map((cx, i) => (
        <ellipse key={`salt${i}`} cx={cx} cy={-28} rx={30 + i * 4} ry={8} fill="#f7f4ee" opacity={0.14} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={`crack${i}`}
          d={`M ${200 + i * 340} ${FLOOR_Y + 20} q ${6 + hash(i) * 8} 14 ${2} ${28 + hash(i + 2) * 16}`}
          fill="none"
          stroke="#4a2414"
          strokeWidth={1}
          opacity={0.4}
        />
      ))}
      {/* entry steps up to the veranda, centred on the main arch. Tops at 32, 64, then the floor at 96. */}
      {[
        { sx: 778, sw: 324, top: -32, rise: 32, seed: 4 },
        { sx: 820, sw: 240, top: -64, rise: 32, seed: 8 },
        { sx: 854, sw: 172, top: FLOOR_Y, rise: 32, seed: 12 },
      ].map((s) => (
        <g key={s.top}>
          <path d={`M ${s.sx} ${s.top} L ${s.sx + 12} ${s.top + 5} L ${s.sx + 12} ${s.top + s.rise} L ${s.sx - 2} ${s.top + s.rise - 3} Z`} fill="#5a2c18" />
          <rect x={s.sx} y={s.top} width={s.sw} height={s.rise} fill="#a85d3c" />
          <g>{bricks(s.sx + 3, s.top + 8, s.sw - 6, s.rise - 10, s.seed)}</g>
          <rect x={s.sx - 3} y={s.top} width={s.sw + 6} height={6} fill="#f3ead4" />
          <rect x={s.sx - 3} y={s.top + 5} width={s.sw + 6} height={3} fill="#6a4030" opacity={0.4} />
          <rect x={s.sx + s.sw - 8} y={s.top} width={8} height={s.rise} fill="#fff6e6" opacity={0.14} />
          <path d={`M ${s.sx + s.sw * 0.35} ${s.top} l 16 0 l -4 7 Z`} fill="#8a4a32" />
        </g>
      ))}

      {/* earth lip and a few pebbles where the plinth meets the yard */}
      <path d="M 70 4 Q 960 16 1880 4 L 1872 18 L 80 18 Z" fill="#5c4030" opacity={0.32} />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={`peb${i}`}
          cx={120 + i * 140 + hash(i) * 24}
          cy={6 + hash(i + 3) * 6}
          rx={3 + hash(i + 1) * 3}
          ry={2 + hash(i + 2) * 1.4}
          fill={hash(i) > 0.5 ? "#8a7a68" : "#d8d0c4"}
          opacity={0.7}
        />
      ))}
    </g>
  );
};
