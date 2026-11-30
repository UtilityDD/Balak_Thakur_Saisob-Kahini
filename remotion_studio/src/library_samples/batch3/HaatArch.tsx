/**
 * Gayali haat — the riverbank market (place 18).
 * Three bamboo stalls, cotton awnings, cane baskets on packed market earth.
 * Not steel, not plastic, not a brick wall, not a tin roof. No water in this
 * file: the one canal and the country boats belong to GayaliHaatMid.
 *
 * Origin (x, y) is the market earth. Default y is ROOM_GROUND (930).
 * Up the screen is negative. The stalls sit in the middle of the frame,
 * awnings ending near local y -470, so the sky stays above them. They do
 * not run from edge to edge.
 *
 * Balak stands on the market earth, in front of the main stall:
 *   HAAT_STAND = { x: 900, y: 0 }
 *   Clear under the feet: local x 820–980, local y -24–28.
 *   No basket, brick, rope, sack or lip in that patch.
 * Main mouth: front posts at local x 636 and 1164, counter top at
 * MAIN_COUNTER (about -109), hem of the turmeric awning at MAIN_HEM
 * (about -280, above a child's head). With the arch at world x 40 the
 * stand is world (940, ROOM_GROUND), inside keepClear 700–1200.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, bricks, DOOR_H, MudMottle, ROOM_GROUND, ROOM_K } from "../SvgRooms";

/** Feet on the market earth, in front of the main stall. Local to GayaliHaatArch. */
export const HAAT_STAND = { x: 900, y: 0 } as const;

/** Lowest hem of the main awning. Tall enough that a child standing in front is under open air. */
const MAIN_HEM = -Math.round(DOOR_H * 0.7);
/** Counter top, below a child's face, so the mouth in front of the stall stays his. */
const MAIN_COUNTER = -Math.round(128 * ROOM_K);

const STAND_X0 = 820;
const STAND_X1 = 980;
const STAND_Y0 = -24;
const STAND_Y1 = 28;

const onStand = (px: number, py: number) =>
  px > STAND_X0 && px < STAND_X1 && py > STAND_Y0 && py < STAND_Y1;

function qAt(t: number, a: number, c: number, b: number) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * c + t * t * b;
}

/** Packed haat earth. Wide past the frame, tapered at the ends, dry. */
const EARTH = [
  "M -320 14",
  "C -80 40, 160 58, 420 48",
  "C 640 38, 800 52, 980 46",
  "C 1180 38, 1440 54, 1700 42",
  "C 1920 32, 2100 22, 2220 8",
  "C 2140 -8, 1960 -24, 1760 -32",
  "C 1560 -40, 1360 -28, 1180 -52",
  "C 1020 -68, 840 -76, 660 -60",
  "C 480 -48, 280 -56, 100 -36",
  "C -40 -22, -180 -6, -320 14 Z",
].join(" ");

/** Near thickness of the earth, in front of the boy's toes, not under them. */
const EARTH_LIP = [
  "M 140 52",
  "C 400 44, 680 56, 920 50",
  "C 1160 44, 1460 58, 1720 46",
  "L 1704 62",
  "C 1440 74, 1140 64, 900 68",
  "C 660 74, 380 62, 130 70 Z",
].join(" ");

const MAIN_ROOF = "M 600 -350 Q 900 -330 1200 -342 L 1132 -456 Q 900 -428 668 -470 Z";
const LEFT_ROOF = "M 124 -288 Q 296 -270 472 -282 L 440 -370 Q 296 -352 156 -380 Z";
const RIGHT_ROOF = "M 1404 -306 Q 1584 -286 1768 -300 L 1724 -388 Q 1584 -370 1448 -400 Z";

const LITTER: { x: number; y: number; len: number; rot: number; skin?: boolean }[] = [
  { x: -80, y: 16, len: 15, rot: -0.5 },
  { x: 30, y: 30, len: 11, rot: 0.7 },
  { x: 120, y: 8, len: 13, rot: -0.2 },
  { x: 250, y: 36, len: 9, rot: 1.1, skin: true },
  { x: 390, y: 18, len: 14, rot: 0.3 },
  { x: 530, y: 8, len: 10, rot: -0.8 },
  { x: 610, y: 28, len: 12, rot: 0.4 },
  { x: 720, y: 14, len: 8, rot: -1.0 },
  { x: 1088, y: 20, len: 13, rot: 0.6 },
  { x: 1220, y: 6, len: 11, rot: -0.3, skin: true },
  { x: 1340, y: 24, len: 15, rot: 0.9 },
  { x: 1520, y: 12, len: 9, rot: -0.6 },
  { x: 1640, y: 32, len: 12, rot: 0.2 },
  { x: 1860, y: 14, len: 14, rot: -0.4 },
  { x: 2060, y: 6, len: 10, rot: 0.8 },
];

const SCUFFS = [
  { x: 60, y: 22, len: 18, bend: 4 },
  { x: 210, y: 6, len: 14, bend: -6 },
  { x: 470, y: 26, len: 20, bend: 5 },
  { x: 640, y: -8, len: 16, bend: -3 },
  { x: 760, y: 18, len: 12, bend: 7 },
  { x: 1040, y: 10, len: 18, bend: -5 },
  { x: 1180, y: 24, len: 15, bend: 3 },
  { x: 1420, y: 4, len: 17, bend: -4 },
  { x: 1688, y: 20, len: 13, bend: 6 },
  { x: 1920, y: 8, len: 16, bend: -2 },
].filter((s) => !onStand(s.x, s.y) && !onStand(s.x + s.len, s.y));

function Culm({
  x0, y0, x1, y1, w = 8,
}: {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  w?: number;
}) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (w / 2);
  const ny = (dx / len) * (w / 2);
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  return (
    <g>
      <path
        d={`M ${(x0 + nx).toFixed(1)} ${(y0 + ny).toFixed(1)} L ${(x1 + nx).toFixed(1)} ${(y1 + ny).toFixed(1)} L ${(x1 - nx).toFixed(1)} ${(y1 - ny).toFixed(1)} L ${(x0 - nx).toFixed(1)} ${(y0 - ny).toFixed(1)} Z`}
        fill="#c6a056"
      />
      <path
        d={`M ${(x0 + nx * 0.2).toFixed(1)} ${(y0 + ny * 0.2).toFixed(1)} L ${(x1 + nx * 0.12).toFixed(1)} ${(y1 + ny * 0.12).toFixed(1)}`}
        stroke="#f0dc9a"
        strokeWidth={1.45}
        opacity={0.55}
      />
      <ellipse cx={mx} cy={my} rx={w / 2 + 1.2} ry={2.4} fill="#5a3c1c" />
      <path
        d={`M ${(mx - w / 2).toFixed(1)} ${(my - 1).toFixed(1)} L ${(mx + w / 2).toFixed(1)} ${(my - 1.3).toFixed(1)}`}
        stroke="#ead090"
        strokeWidth={0.8}
        opacity={0.75}
      />
    </g>
  );
}

function Lash({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M ${x - 9} ${y - 2} Q ${x} ${y + 6} ${x + 9} ${y - 1}`} stroke="#8a6238" strokeWidth={1.9} fill="none" />
      <path d={`M ${x - 8} ${y + 4} Q ${x} ${y - 3} ${x + 8} ${y + 3}`} stroke="#5a3c1c" strokeWidth={1.55} fill="none" />
      <path d={`M ${x - 6} ${y + 1} Q ${x} ${y + 5} ${x + 6} ${y}`} stroke="#d4b46a" strokeWidth={0.7} fill="none" opacity={0.6} />
    </g>
  );
}

function CaneBasket({
  cx, cy, rx = 34, ry = 12, h = 24, seed,
}: {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  h?: number;
  seed: number;
}) {
  const bot = cy + h;
  const stakes = 8;
  return (
    <g>
      <ellipse cx={cx} cy={bot - 1} rx={rx * 0.9} ry={ry * 0.62} fill="#2a1608" opacity={0.28} />
      <path
        d={`M ${cx - rx} ${cy + 3} C ${cx - rx * 1.02} ${cy + h * 0.55}, ${cx - rx * 0.62} ${bot}, ${cx} ${bot} C ${cx + rx * 0.62} ${bot}, ${cx + rx * 1.02} ${cy + h * 0.55}, ${cx + rx} ${cy + 3} Z`}
        fill={hash(seed) > 0.5 ? "#c4a05c" : "#b88944"}
      />
      <path
        d={`M ${cx - rx + 4} ${cy + 8} C ${cx - rx * 0.55} ${cy + h * 0.7}, ${cx - rx * 0.2} ${bot - 3}, ${cx - 2} ${bot - 2}`}
        fill="none"
        stroke="#6a4424"
        strokeWidth={2.4}
        opacity={0.28}
      />
      {Array.from({ length: stakes }, (_, i) => {
        const t = i / (stakes - 1);
        const x = cx - rx + 5 + t * (rx * 2 - 10);
        const lean = (t - 0.5) * rx * 0.22;
        return (
          <path
            key={i}
            d={`M ${x.toFixed(1)} ${cy + 4} Q ${(x + lean).toFixed(1)} ${(cy + h * 0.55).toFixed(1)} ${(cx + (t - 0.5) * rx * 1.28).toFixed(1)} ${(bot - 2).toFixed(1)}`}
            stroke={i % 2 ? "#7a5428" : "#e0c48a"}
            strokeWidth={1.15}
            fill="none"
            opacity={0.72}
          />
        );
      })}
      {Array.from({ length: 4 }, (_, i) => {
        const y = cy + 6 + ((i + hash(seed + i)) * (h - 8)) / 4;
        const inset = 3 + i * 2.4;
        return (
          <path
            key={`w${i}`}
            d={`M ${cx - rx + inset} ${y.toFixed(1)} Q ${cx} ${(y + 3.2).toFixed(1)} ${cx + rx - inset} ${(y + 0.8).toFixed(1)}`}
            stroke="#5a3c1c"
            strokeWidth={1.25}
            fill="none"
            opacity={0.4}
          />
        );
      })}
      <ellipse cx={cx} cy={cy + 1} rx={rx} ry={ry} fill="#d4b06a" />
      <ellipse cx={cx} cy={cy + 2} rx={rx - 4.5} ry={Math.max(3, ry - 3.4)} fill="#5c3a1c" />
      <ellipse cx={cx - rx * 0.28} cy={cy} rx={rx * 0.42} ry={ry * 0.38} fill="#f2e2aa" opacity={0.35} />
      <path
        d={`M ${cx - rx} ${cy + 1} Q ${cx} ${cy + ry + 1} ${cx + rx} ${cy + 1}`}
        fill="none"
        stroke="#4a3018"
        strokeWidth={2.3}
      />
      <path
        d={`M ${cx - rx + 2} ${cy} Q ${cx} ${cy - ry * 0.2} ${cx + rx - 2} ${cy}`}
        fill="none"
        stroke="#f0dc9a"
        strokeWidth={1.15}
        opacity={0.7}
      />
    </g>
  );
}

function Greens({ cx, cy, seed }: { cx: number; cy: number; seed: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const x = cx + (hash(seed + i) - 0.5) * 30;
        const y = cy + (hash(seed + i + 4) - 0.5) * 9;
        const col = hash(seed + i + 2) > 0.55 ? "#3e6a32" : hash(seed + i + 6) > 0.4 ? "#6e9a44" : "#2f5428";
        return (
          <path
            key={i}
            d={`M ${x.toFixed(1)} ${y.toFixed(1)} c 4 ${-8 - (i % 3)} 13 -5 16 -1 c -7 2 -12 5 -16 1`}
            fill={col}
            transform={`rotate(${((hash(seed + i + 9) - 0.5) * 40).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`}
          />
        );
      })}
    </g>
  );
}

function BottleGourd({ cx, cy, rot = -24 }: { cx: number; cy: number; rot?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
      <path d="M 0 0 C -1 -8 2 -14 0 -20" stroke="#5a7a38" strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={8} rx={8} ry={12} fill="#d5e09a" />
      <ellipse cx={0} cy={-1} rx={4.6} ry={6.5} fill="#e7f0bc" />
      <ellipse cx={-2.2} cy={6} rx={2} ry={5} fill="#f6f8d8" opacity={0.55} />
      <path d="M -6 4 Q 0 2 6 6" fill="none" stroke="#8aaa58" strokeWidth={0.7} opacity={0.7} />
    </g>
  );
}

function BananaHand({ cx, cy }: { cx: number; cy: number }) {
  const cols = ["#e2cc58", "#f2e088", "#c6a43c", "#efe07a"];
  return (
    <g>
      {cols.map((c, i) => (
        <path
          key={i}
          d={`M ${cx - 7 + i * 5} ${cy + 3} q ${2 + i * 0.4} -12 ${0.5} -20 q 5 2 3.2 15 q -3.2 4 -3.7 5`}
          fill={c}
        />
      ))}
      <path
        d={`M ${cx - 8} ${cy + 2} q 14 -5 26 1`}
        stroke="#5e8438"
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

function Chili({ cx, cy, red }: { cx: number; cy: number; red?: boolean }) {
  return (
    <g>
      <path
        d={`M ${cx} ${cy} q 3 -8 1 -12`}
        stroke="#3e6a32"
        strokeWidth={1}
        fill="none"
      />
      <path
        d={`M ${cx - 2} ${cy + 1} q 2 8 7 9 q 4 -6 1 -12 q -4 -2 -8 3`}
        fill={red ? "#b43a2e" : "#6a9a3c"}
      />
    </g>
  );
}

function Eggplant({ cx, cy, rot = 18 }: { cx: number; cy: number; rot?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
      <path d="M 0 -9 Q 1 -14 -1 -16" stroke="#3e6a32" strokeWidth={1.3} fill="none" />
      <ellipse cx={0} cy={1} rx={5} ry={9} fill="#6a3a78" />
      <ellipse cx={-1.5} cy={-1} rx={1.5} ry={4} fill="#c9a0d4" opacity={0.35} />
    </g>
  );
}

function ClayPot({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
      <ellipse cx={0} cy={18} rx={13} ry={4} fill="#2a1608" opacity={0.3} />
      <path d="M -11 1 C -16 12 -9 18 0 18 C 9 18 16 12 11 1 Z" fill="#c4623c" />
      <path d="M -11 1 C -14 8 -6 12 0 12 C 7 12 14 8 11 1" fill="#a34a2e" opacity={0.45} />
      <path d="M -12 1 C -7 -7 7 -7 12 1 C 6 -2 -6 -2 -12 1 Z" fill="#a34e32" />
      <ellipse cx={0} cy={1} rx={7} ry={2.6} fill="#5c301c" />
      <ellipse cx={0} cy={0.2} rx={4.2} ry={1.4} fill="#e8b090" opacity={0.45} />
      <path d="M -7 8 Q -1 6 1 10" stroke="#f0c2a4" strokeWidth={1} fill="none" opacity={0.5} />
    </g>
  );
}

function JuteSack({ x, y, lean = -8 }: { x: number; y: number; lean?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${lean})`}>
      <ellipse cx={2} cy={8} rx={30} ry={7} fill="#2a1608" opacity={0.28} />
      <path d="M -22 -34 Q -30 -6 -16 6 L 22 8 Q 32 -4 20 -32 Q 6 -48 -6 -42 Q -18 -44 -22 -34 Z" fill="#c2a36a" />
      <path d="M -22 -34 Q -30 -6 -16 6 L 22 8 Q 32 -4 20 -32 Q 8 -28 -4 -30 Q -16 -24 -22 -34 Z" fill="#a88648" opacity={0.35} />
      <path d="M -14 -30 Q -2 -22 16 -28" stroke="#8a6238" strokeWidth={1.2} fill="none" />
      <path d="M -12 -16 Q 4 -6 14 -14" stroke="#ead8ae" strokeWidth={1.15} fill="none" opacity={0.65} />
      <path d="M -8 -18 Q 2 -14 10 -20" stroke="#6a4a28" strokeWidth={0.8} fill="none" opacity={0.55} />
      <path d="M -4 -40 Q 2 -50 10 -38" stroke="#5a3c1c" strokeWidth={1.5} fill="none" />
      <path d="M -6 -38 Q 2 -44 8 -36" stroke="#e6d2a4" strokeWidth={0.8} fill="none" opacity={0.7} />
    </g>
  );
}

function hemThreads(
  a: [number, number],
  c: [number, number],
  b: [number, number],
  n: number,
  seed: number,
) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.35) / n;
    const px = qAt(t, a[0], c[0], b[0]);
    const py = qAt(t, a[1], c[1], b[1]);
    return {
      px,
      py,
      len: 5 + hash(seed + i) * 8,
      dx: (hash(seed + i + 3) - 0.5) * 3,
      col: hash(seed + i + 1) > 0.62 ? "#f3e6c8" : "#6a4428",
      i,
    };
  });
}

export const GayaliHaatArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `gh${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.06) * 3.2;
  const swayL = Math.sin(f * 0.055 + 1.1) * 2.6;
  const swayR = Math.sin(f * 0.058 + 2.1) * 2.8;
  const hemY = MAIN_HEM + sway;
  const mainHem: [[number, number], [number, number], [number, number]] = [
    [606, -314],
    [900 + sway * 0.45, hemY],
    [1194, -302 + sway * 0.25],
  ];
  const leftHem: [[number, number], [number, number], [number, number]] = [
    [130, -276],
    [300 + swayL * 0.4, -246 + swayL],
    [466, -262],
  ];
  const rightHem: [[number, number], [number, number], [number, number]] = [
    [1410, -292],
    [1586 + swayR * 0.35, -256 + swayR],
    [1762, -278],
  ];
  const mainFringe = hemThreads(mainHem[0], mainHem[1], mainHem[2], 36, 80);
  const leftFringe = hemThreads(leftHem[0], leftHem[1], leftHem[2], 18, 120);
  const rightFringe = hemThreads(rightHem[0], rightHem[1], rightHem[2], 18, 160);

  const mainValance = `M 600 -350 Q 900 -330 1200 -342 L ${1194} ${-302 + sway * 0.25} Q ${900 + sway * 0.45} ${hemY} 606 -314 Z`;
  const leftValance = `M 124 -288 Q 296 -270 472 -282 L 466 -262 Q ${300 + swayL * 0.4} ${-246 + swayL} 130 -276 Z`;
  const rightValance = `M 1404 -306 Q 1584 -286 1768 -300 L 1762 -278 Q ${1586 + swayR * 0.35} ${-256 + swayR} 1410 -292 Z`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-earth`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8d6844" />
          <stop offset="42%" stopColor="#c4a06e" />
          <stop offset="100%" stopColor="#d4b88c" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2208" stopOpacity={0.22} />
          <stop offset="48%" stopColor="#3a2208" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0c4" stopOpacity={0.24} />
        </linearGradient>
        <linearGradient id={`${uid}-lip`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06e" />
          <stop offset="50%" stopColor="#7a5434" />
          <stop offset="100%" stopColor="#4e3018" />
        </linearGradient>
        <linearGradient id={`${uid}-tur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0d48a" />
          <stop offset="46%" stopColor="#e2b14c" />
          <stop offset="100%" stopColor="#a87428" />
        </linearGradient>
        <linearGradient id={`${uid}-mad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d48478" />
          <stop offset="50%" stopColor="#a33b34" />
          <stop offset="100%" stopColor="#6e2824" />
        </linearGradient>
        <linearGradient id={`${uid}-cream`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f1e4" />
          <stop offset="55%" stopColor="#e6d8c0" />
          <stop offset="100%" stopColor="#b7a588" />
        </linearGradient>
        <linearGradient id={`${uid}-under`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2208" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#3a2208" stopOpacity={0} />
        </linearGradient>
        <pattern id={`${uid}-turp`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#e2b14c" />
          <rect width="6" height="18" fill="#c48a2c" opacity={0.45} />
          <line x1="0" y1="4" x2="18" y2="4" stroke="#f3d78a" strokeWidth="0.6" opacity="0.45" />
          <line x1="0" y1="12" x2="18" y2="12" stroke="#8a5a16" strokeWidth="0.5" opacity="0.35" />
        </pattern>
        <pattern id={`${uid}-madp`} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#a33b34" />
          <line x1="0" y1="3" x2="16" y2="3" stroke="#e0a098" strokeWidth="0.7" opacity="0.4" />
          <line x1="0" y1="11" x2="16" y2="11" stroke="#6e2824" strokeWidth="0.6" opacity="0.4" />
        </pattern>
        <pattern id={`${uid}-creamp`} width="20" height="14" patternUnits="userSpaceOnUse">
          <rect width="20" height="14" fill="#efe6d4" />
          <line x1="0" y1="4" x2="20" y2="4" stroke="#d9cbb0" strokeWidth="0.7" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="#a89878" strokeWidth="0.5" opacity="0.55" />
        </pattern>
        <clipPath id={`${uid}-earth`}>
          <path d={EARTH} />
        </clipPath>
        <clipPath id={`${uid}-main`}>
          <path d={MAIN_ROOF} />
        </clipPath>
        <clipPath id={`${uid}-left`}>
          <path d={LEFT_ROOF} />
        </clipPath>
        <clipPath id={`${uid}-right`}>
          <path d={RIGHT_ROOF} />
        </clipPath>
        <clipPath id={`${uid}-wt`}>
          <rect x={98} y={-16} width={30} height={14} />
        </clipPath>
      </defs>

      <ContactShadow x={300} y={6} rx={200} ry={16} opacity={0.26} sunDir={1} castStretch={1.35} />
      <ContactShadow x={900} y={-4} rx={300} ry={18} opacity={0.3} sunDir={1} castStretch={1.4} />
      <ContactShadow x={1580} y={2} rx={210} ry={16} opacity={0.26} sunDir={1} castStretch={1.35} />

      <path d={EARTH} fill={`url(#${uid}-earth)`} />
      <g clipPath={`url(#${uid}-earth)`}>
        <MudMottle x={-320} y={-80} w={2560} h={150} seed={201} />
        <rect x={-340} y={-90} width={2600} height={170} fill={`url(#${uid}-sun)`} />
        <ellipse cx={900} cy={4} rx={92} ry={20} fill="#f0e2c4" opacity={0.16} />
        <ellipse cx={300} cy={8} rx={70} ry={16} fill="#6a4428" opacity={0.08} />
        <ellipse cx={1580} cy={6} rx={80} ry={16} fill="#6a4428" opacity={0.08} />
        {SCUFFS.map((s) => (
          <path
            key={`sc${s.x}`}
            d={`M ${s.x} ${s.y} Q ${s.x + s.len * 0.5 + s.bend} ${s.y - 3} ${s.x + s.len} ${s.y + 2}`}
            fill="none"
            stroke="#6a4428"
            strokeWidth={1.35}
            strokeLinecap="round"
            opacity={0.32}
          />
        ))}
        {LITTER.map((p, i) =>
          p.skin ? (
            <ellipse
              key={`sk${i}`}
              cx={p.x}
              cy={p.y}
              rx={4.5}
              ry={2.4}
              fill={i % 2 ? "#e6d2b4" : "#c4a070"}
              opacity={0.75}
              transform={`rotate(${p.rot * 40} ${p.x} ${p.y})`}
            />
          ) : (
            <line
              key={`st${i}`}
              x1={p.x}
              y1={p.y}
              x2={p.x + Math.cos(p.rot) * p.len}
              y2={p.y + Math.sin(p.rot) * p.len * 0.45 + Math.sin(f * 0.05 + i) * 0.8}
              stroke={i % 3 ? "#c2a45a" : "#8a7040"}
              strokeWidth={1.15}
              strokeLinecap="round"
              opacity={0.8}
            />
          ),
        )}
      </g>
      <path d="M -300 12 C 200 4, 700 -6, 980 -8 C 1300 2, 1800 -4, 2160 6" fill="none" stroke="#7a5434" strokeWidth={1.4} opacity={0.35} />

      {/* left stall — lower, madder cotton, greens. Outer guy-rope only. */}
      <g>
        <path d="M 168 -70 L 440 -64 L 424 -236 L 184 -246 Z" fill="#4a241c" opacity={0.45} />
        <path d="M 176 -78 L 432 -72 L 428 -96 L 180 -100 Z" fill="#2a120e" opacity={0.28} />
        <BambooPost x={176} top={-300} bot={-18} lean={-0.9} seed={11} />
        <BambooPost x={448} top={-294} bot={-14} lean={0.7} seed={14} />
        <BambooPost x={206} top={-384} bot={-48} lean={-0.3} seed={17} thin />
        <BambooPost x={420} top={-376} bot={-44} lean={0.25} seed={19} thin />
        {[214, 300, 390].map((bx, i) => (
          <BambooBar key={`lb${i}`} x={bx} y={-228} h={140} seed={21 + i} />
        ))}
        <Culm x0={160} y0={-292} x1={460} y1={-284} w={8} />
        <Culm x0={168} y0={-372} x1={432} y1={-360} w={7} />
        <BambooBar x={196} y={-102} h={78} seed={31} />
        <BambooBar x={400} y={-98} h={76} seed={32} />
        <path d="M 188 -104 L 424 -98 L 418 -90 L 194 -96 Z" fill="#c6a056" />
        <path d="M 194 -96 L 418 -90 L 422 -58 L 190 -64 Z" fill="#8a6234" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={`ls${i}`}
            x1={206 + i * 42}
            y1={-94}
            x2={210 + i * 42}
            y2={-62}
            stroke="#5a3c1c"
            strokeWidth={1.3}
            opacity={0.45}
          />
        ))}
        <CaneBasket cx={236} cy={-126} h={22} rx={32} ry={11} seed={41} />
        <Greens cx={236} cy={-134} seed={41} />
        <CaneBasket cx={360} cy={-122} h={20} rx={30} ry={10} seed={44} />
        <Eggplant cx={346} cy={-132} rot={-12} />
        <Eggplant cx={368} cy={-128} rot={16} />
        <BottleGourd cx={384} cy={-138} rot={-8} />
        <path d={LEFT_ROOF} fill={`url(#${uid}-mad)`} />
        <g clipPath={`url(#${uid}-left)`}>
          <path d={LEFT_ROOF} fill={`url(#${uid}-madp)`} opacity={0.55} />
          <rect x={120} y={-390} width={380} height={130} fill={`url(#${uid}-sun)`} />
          <ellipse cx={250} cy={-330} rx={28} ry={10} fill="#4a1814" opacity={0.16} />
        </g>
        <path d="M 124 -288 L 156 -380 L 142 -388 L 108 -294 Z" fill="#7a302c" />
        <path d="M 472 -282 L 440 -370 L 454 -378 L 488 -288 Z" fill="#6e2824" />
        <path d={leftValance} fill="#8e342e" />
        <path d={leftValance} fill={`url(#${uid}-madp)`} opacity={0.4} />
        <path d={`M 130 -276 Q ${300 + swayL * 0.4} ${-246 + swayL} 466 -262`} fill="none" stroke="#e8b4ac" strokeWidth={1.3} opacity={0.55} />
        {leftFringe.map((t) => (
          <line
            key={`lf${t.i}`}
            x1={t.px}
            y1={t.py}
            x2={t.px + t.dx}
            y2={t.py + t.len}
            stroke={t.col}
            strokeWidth={1}
            opacity={0.75}
          />
        ))}
        <Lash x={176} y={-292} />
        <Lash x={448} y={-286} />
        <path
          d={`M 148 -186 Q 118 -90 108 -12`}
          fill="none"
          stroke="#8a6238"
          strokeWidth={1.7}
          strokeLinecap="round"
        />
        <path
          d="M 146 -184 Q 120 -92 110 -14"
          fill="none"
          stroke="#d4b46a"
          strokeWidth={0.6}
          opacity={0.6}
        />
        <CaneBasket cx={150} cy={-30} h={16} rx={28} ry={9} seed={48} />
        <Greens cx={150} cy={-36} seed={48} />
        <JuteSack x={292} y={2} lean={-6} />
      </g>

      {/* right stall — unbleached cotton, red hem, clay pots. Set a little further back. */}
      <g>
        <path d="M 1456 -78 L 1736 -72 L 1712 -248 L 1476 -258 Z" fill="#3a342c" opacity={0.4} />
        <BambooPost x={1448} top={-314} bot={-20} lean={-0.6} seed={51} />
        <BambooPost x={1748} top={-308} bot={-16} lean={1.1} seed={54} />
        <BambooPost x={1476} top={-404} bot={-52} lean={-0.2} seed={57} thin />
        <BambooPost x={1716} top={-396} bot={-48} lean={0.35} seed={59} thin />
        {[1504, 1604, 1690].map((bx, i) => (
          <BambooBar key={`rb${i}`} x={bx} y={-240} h={148} seed={61 + i} />
        ))}
        <Culm x0={1436} y0={-308} x1={1760} y1={-298} w={8} />
        <Culm x0={1464} y0={-392} x1={1724} y1={-378} w={7} />
        <BambooBar x={1488} y={-108} h={80} seed={71} />
        <BambooBar x={1704} y={-104} h={78} seed={72} />
        <path d="M 1476 -110 L 1724 -104 L 1718 -96 L 1482 -102 Z" fill="#c6a056" />
        <path d="M 1482 -102 L 1718 -96 L 1722 -62 L 1478 -68 Z" fill="#8a6234" />
        {[0, 1, 2, 3].map((i) => (
          <line
            key={`rs${i}`}
            x1={1500 + i * 52}
            y1={-100}
            x2={1504 + i * 52}
            y2={-66}
            stroke="#5a3c1c"
            strokeWidth={1.3}
            opacity={0.45}
          />
        ))}
        <CaneBasket cx={1524} cy={-132} h={22} rx={32} ry={11} seed={74} />
        <ClayPot cx={1510} cy={-150} s={0.95} />
        <ClayPot cx={1536} cy={-146} s={0.8} />
        <CaneBasket cx={1664} cy={-128} h={20} rx={30} ry={10} seed={77} />
        <BananaHand cx={1652} cy={-134} />
        <path d={RIGHT_ROOF} fill={`url(#${uid}-cream)`} />
        <g clipPath={`url(#${uid}-right)`}>
          <path d={RIGHT_ROOF} fill={`url(#${uid}-creamp)`} opacity={0.72} />
          <rect x={1400} y={-410} width={400} height={130} fill={`url(#${uid}-sun)`} />
          <ellipse cx={1688} cy={-340} rx={18} ry={8} fill="#8a7a60" opacity={0.18} />
        </g>
        <path d="M 1404 -306 L 1448 -400 L 1434 -408 L 1388 -312 Z" fill="#d9cbb0" />
        <path d="M 1768 -300 L 1724 -388 L 1740 -396 L 1784 -306 Z" fill="#c4b49a" />
        <path d={rightValance} fill="#e4d6be" />
        <path d={rightValance} fill={`url(#${uid}-creamp)`} opacity={0.5} />
        <path
          d={`M 1410 -292 Q ${1586 + swayR * 0.35} ${-256 + swayR + 6} 1762 -278 L 1762 ${-268 + swayR * 0.2} Q ${1586 + swayR * 0.35} ${-248 + swayR} 1410 -282 Z`}
          fill="#9a3a32"
        />
        <path
          d={`M 1410 -292 Q ${1586 + swayR * 0.35} ${-256 + swayR} 1762 -278`}
          fill="none"
          stroke="#f7f1e4"
          strokeWidth={1.2}
          opacity={0.55}
        />
        {rightFringe.map((t) => (
          <line
            key={`rf${t.i}`}
            x1={t.px}
            y1={t.py}
            x2={t.px + t.dx}
            y2={t.py + t.len * 0.7}
            stroke={t.i % 4 === 0 ? "#9a3a32" : t.col}
            strokeWidth={1}
            opacity={0.75}
          />
        ))}
        <Lash x={1448} y={-306} />
        <Lash x={1748} y={-300} />
        <CaneBasket cx={1788} cy={-28} h={16} rx={26} ry={8} seed={79} />
        <ClayPot cx={1788} cy={-40} s={0.7} />
      </g>

      {/* main stall — turmeric cotton, the mouth Balak stands in front of */}
      <g>
        <path d="M 676 -86 L 1136 -78 L 1108 -268 L 704 -278 Z" fill="#3a2814" opacity={0.48} />
        <path d="M 690 -96 L 1124 -88 L 1116 -120 L 698 -126 Z" fill="#2a1c0c" opacity={0.3} />
        <ellipse cx={900} cy={-36} rx={250} ry={22} fill="#5a3c22" opacity={0.14} />
        <BambooPost x={688} top={-478} bot={-42} lean={-0.25} seed={81} />
        <BambooPost x={1112} top={-468} bot={-38} lean={0.3} seed={84} />
        {[724, 804, 1004, 1084].map((bx, i) => (
          <BambooBar key={`mb${i}`} x={bx} y={-250} h={150} seed={86 + i} />
        ))}
        <Culm x0={676} y0={-466} x1={1124} y1={-452} w={8} />
        <Culm x0={636} y0={-352} x1={688} y1={-466} w={7} />
        <Culm x0={1164} y0={-344} x1={1112} y1={-456} w={7} />
        <BambooBar x={708} y={MAIN_COUNTER} h={-18 - MAIN_COUNTER} seed={91} />
        <BambooBar x={792} y={MAIN_COUNTER} h={-16 - MAIN_COUNTER} seed={92} />
        <BambooBar x={1016} y={MAIN_COUNTER + 2} h={-18 - MAIN_COUNTER} seed={93} />
        <BambooBar x={1104} y={MAIN_COUNTER} h={-14 - MAIN_COUNTER} seed={94} />
        <path
          d={`M 692 ${MAIN_COUNTER - 2} L 1132 ${MAIN_COUNTER + 4} L 1124 ${MAIN_COUNTER + 12} L 700 ${MAIN_COUNTER + 6} Z`}
          fill="#c6a056"
        />
        <path
          d={`M 700 ${MAIN_COUNTER + 6} L 1124 ${MAIN_COUNTER + 12} L 1128 ${MAIN_COUNTER + 46} L 696 ${MAIN_COUNTER + 40} Z`}
          fill="#8a6234"
        />
        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`ms${i}`}
            x1={724 + i * 48}
            y1={MAIN_COUNTER + 8}
            x2={728 + i * 48}
            y2={MAIN_COUNTER + 42}
            stroke="#5a3c1c"
            strokeWidth={1.4}
            opacity={0.4}
          />
        ))}
        <path
          d={`M 700 ${MAIN_COUNTER + 4} Q ${820 + sway * 0.2} ${MAIN_COUNTER + 28} 980 ${MAIN_COUNTER + 8} Q ${1060} ${MAIN_COUNTER + 26} 1124 ${MAIN_COUNTER + 10} L 1120 ${MAIN_COUNTER + 18} Q 1040 ${MAIN_COUNTER + 36} 900 ${MAIN_COUNTER + 22} Q 800 ${MAIN_COUNTER + 38} 704 ${MAIN_COUNTER + 14} Z`}
          fill="#c45a4a"
          opacity={0.9}
        />
        <ellipse cx={900} cy={MAIN_COUNTER + 10} rx={200} ry={14} fill="#3a2208" opacity={0.12} />

        <CaneBasket cx={674} cy={MAIN_COUNTER - 18} h={18} rx={22} ry={8} seed={96} />
        <Chili cx={662} cy={MAIN_COUNTER - 24} />
        <Chili cx={674} cy={MAIN_COUNTER - 28} red />
        <Chili cx={686} cy={MAIN_COUNTER - 22} />
        <CaneBasket cx={762} cy={MAIN_COUNTER - 24} h={24} rx={34} ry={12} seed={98} />
        <Greens cx={754} cy={MAIN_COUNTER - 34} seed={98} />
        <BottleGourd cx={784} cy={MAIN_COUNTER - 40} rot={18} />
        <CaneBasket cx={1052} cy={MAIN_COUNTER - 24} h={24} rx={34} ry={12} seed={102} />
        <BananaHand cx={1040} cy={MAIN_COUNTER - 30} />
        <CaneBasket cx={1136} cy={MAIN_COUNTER - 16} h={16} rx={20} ry={7} seed={104} />
        <ellipse cx={1136} cy={MAIN_COUNTER - 22} rx={8} ry={6} fill="#6a8a48" />
        <ellipse cx={1128} cy={MAIN_COUNTER - 20} rx={6} ry={5} fill="#7ea056" />

        <path d={MAIN_ROOF} fill={`url(#${uid}-tur)`} />
        <g clipPath={`url(#${uid}-main)`}>
          <path d={MAIN_ROOF} fill={`url(#${uid}-turp)`} opacity={0.62} />
          <rect x={560} y={-490} width={700} height={180} fill={`url(#${uid}-sun)`} />
          <path d="M 640 -400 Q 900 -360 1160 -392" fill="none" stroke="#8a5a16" strokeWidth={10} opacity={0.12} />
          <ellipse cx={780} cy={-390} rx={36} ry={14} fill="#8a5a16" opacity={0.14} />
          <ellipse cx={990} cy={-400} rx={24} ry={12} fill="#f3d78a" />
          <ellipse cx={990} cy={-400} rx={24} ry={12} fill="none" stroke="#8a5a16" strokeWidth={1} />
          {Array.from({ length: 7 }, (_, i) => {
            const a = (i / 7) * Math.PI * 2;
            return (
              <line
                key={`pt${i}`}
                x1={990 + Math.cos(a) * 16}
                y1={-400 + Math.sin(a) * 8}
                x2={990 + Math.cos(a) * 23}
                y2={-400 + Math.sin(a) * 12}
                stroke="#f7efd0"
                strokeWidth={0.8}
              />
            );
          })}
        </g>
        <path d="M 600 -350 L 668 -470 L 650 -480 L 578 -356 Z" fill="#c48a2c" />
        <path d="M 1200 -342 L 1132 -456 L 1150 -466 L 1220 -348 Z" fill="#a87428" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={`gl${i}`}
            x1={lerp(600, 668, i / 4)}
            y1={lerp(-350, -470, i / 4)}
            x2={lerp(584, 652, i / 4)}
            y2={lerp(-356, -478, i / 4)}
            stroke="#6a4a18"
            strokeWidth={1}
            opacity={0.45}
          />
        ))}
        <path d="M 600 -350 Q 900 -330 1200 -342 L 1200 -328 Q 900 -314 600 -336 Z" fill="#6a4814" opacity={0.45} />
        <Culm x0={592} y0={-352} x1={1208} y1={-340} w={10} />
        <path d={mainValance} fill="#c4892e" />
        <path d={mainValance} fill={`url(#${uid}-turp)`} opacity={0.45} />
        <path d={mainValance} fill={`url(#${uid}-under)`} />
        <path
          d={`M 606 -314 Q ${900 + sway * 0.45} ${hemY} 1194 ${-302 + sway * 0.25}`}
          fill="none"
          stroke="#f3d78a"
          strokeWidth={1.6}
          opacity={0.7}
        />
        {mainFringe.map((t) => (
          <line
            key={`mf${t.i}`}
            x1={t.px}
            y1={t.py}
            x2={t.px + t.dx}
            y2={t.py + t.len}
            stroke={t.col}
            strokeWidth={1.05}
            opacity={0.78}
          />
        ))}
        {Array.from({ length: 14 }, (_, i) => {
          const t = (i + 0.5) / 14;
          const px = qAt(t, 620, 900, 1180);
          const py = qAt(t, -346, -328, -338);
          return (
            <line
              key={`stc${i}`}
              x1={px - 3}
              y1={py}
              x2={px + 3}
              y2={py + 4}
              stroke="#f7efd0"
              strokeWidth={0.7}
              opacity={0.45}
            />
          );
        })}

        <BambooPost x={636} top={-364} bot={-8} lean={-0.8} seed={110} />
        <BambooPost x={1164} top={-356} bot={-6} lean={0.85} seed={113} />
        <Lash x={636} y={-348} />
        <Lash x={900} y={-332} />
        <Lash x={1164} y={-342} />

        {/* garlic on the left post, gamcha on the right — both clear of x = 900 */}
        <g transform={`translate(656, -246)`}>
          <path d={`M 0 0 Q ${sway * 0.4} 16 ${sway * 0.25} 34`} stroke="#d8c898" strokeWidth={1.2} fill="none" />
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse
              key={i}
              cx={(i - 2.5) * 5 + sway * 0.15}
              cy={38 + (i % 2) * 5}
              rx={4}
              ry={5.6}
              fill={i % 2 ? "#f7f3e6" : "#e7e0cc"}
              stroke="#d4ccb4"
              strokeWidth={0.4}
            />
          ))}
        </g>
        <g transform={`translate(1144, -230)`}>
          <path
            d={`M 0 -4 Q ${10 + sway * 0.5} 22 ${4 + sway} 58 Q ${20 + sway * 0.6} 40 ${22 + sway * 0.2} 2 Z`}
            fill="#9a3a32"
          />
          <path
            d={`M 4 4 Q ${12 + sway * 0.4} 24 ${10 + sway * 0.7} 46`}
            fill="none"
            stroke="#f2e2c8"
            strokeWidth={1.5}
            opacity={0.55}
          />
          <path d={`M 2 8 Q ${14 + sway * 0.3} 16 ${18} 6`} fill="none" stroke="#6a2420" strokeWidth={0.8} opacity={0.5} />
        </g>
      </g>

      {/* two kiln bricks weighting the left guy-rope — a small stack, not a wall */}
      <g clipPath={`url(#${uid}-wt)`}>
        {bricks(90, -46, 78, 50, 18)}
      </g>
      <ellipse cx={112} cy={-2} rx={16} ry={4} fill="#2a1608" opacity={0.28} />

      <path d={EARTH_LIP} fill={`url(#${uid}-lip)`} />
      <path d="M 150 54 C 500 46, 900 54, 1680 48" fill="none" stroke="#4a2c16" strokeWidth={1.2} opacity={0.35} />
    </g>
  );
};
