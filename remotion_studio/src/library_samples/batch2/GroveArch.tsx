/**
 * Banana grove by the Krishnanagar kachari — the cow episode.
 * Not a house. Not the kachari. No walls, no roof, no steel, no leaf photograph.
 * A trodden earth path between low mud banks, with the near edge of the grove
 * made of banana plants. Origin (x, y) is the path ground. Default y is ROOM_GROUND.
 *
 * The boy stands on the packed earth, in the mouth of the path:
 *   BANANA_GROVE_STAND  local x = 1176, local y = 0.
 * Clear body: local x 1068–1284, y −240 to 24.
 * Leaves may arch above that line. Stems and bases stay outside it.
 * Place this arch near world x = 0 so his world x ≈ 1176
 * falls inside keepClear 960–1320.
 *
 * Near edge: watercolor clumps on the bank crests. Feet sit on the crest.
 * The inner crests at local x = 900 and x = 1436 are left empty so a wide
 * clump does not cover the path. Two nearer plants are the tall sketch
 * (a bunch and a purple flower). Hoof-scuffs are path wear.
 * A cow, if it is shown, belongs in BananaGroveLife.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { DrawnBanana } from "../SvgGrove";
import { MudMottle, ROOM_GROUND } from "../SvgRooms";

/** Feet on the path. Local to this arch. */
export const BANANA_GROVE_STAND = { x: 1176, y: 0 };

/** Stems and bases stay out of this rectangle. Leaves may arch above `top`. */
const CLEAR = { x0: 1068, x1: 1284, top: -240, bot: 24 };

type Pt = { x: number; y: number };

/** Crest runs from the outer bank toward the path. Endpoints lie on the curve. */
const LEFT_CREST: Pt[] = [
  { x: -700, y: -2 },
  { x: -420, y: -14 },
  { x: -140, y: -30 },
  { x: 240, y: -38 },
  { x: 560, y: -34 },
  { x: 900, y: -16 },
];

/** Toe runs from the path shoulder back to the outer bank. */
const LEFT_TOE: Pt[] = [
  { x: 1048, y: 18 },
  { x: 760, y: 30 },
  { x: 420, y: 16 },
  { x: 80, y: 28 },
  { x: -260, y: 14 },
  { x: -520, y: 26 },
  { x: -760, y: 8 },
];

const RIGHT_CREST: Pt[] = [
  { x: 2280, y: -8 },
  { x: 1980, y: -30 },
  { x: 1720, y: -36 },
  { x: 1436, y: -18 },
];

const RIGHT_TOE: Pt[] = [
  { x: 1296, y: 16 },
  { x: 1520, y: 28 },
  { x: 1780, y: 16 },
  { x: 2060, y: 26 },
  { x: 2360, y: 6 },
];

function curve(pts: Pt[], bow: number) {
  let d = "";
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 + bow;
    d += ` Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x} ${b.y}`;
  }
  return d;
}

/** Top edge outer→path, then the bottom edge path→outer. */
function band(top: Pt[], topBow: number, bot: Pt[], botBow: number) {
  return `M ${top[0].x} ${top[0].y}${curve(top, topBow)} L ${bot[0].x} ${bot[0].y}${curve(bot, botBow)} Z`;
}

function lipOf(crest: Pt[]) {
  const hi = crest.map((p, i) => ({ x: p.x - 5, y: p.y - 12 - (i % 2) }));
  const lo = [...crest].reverse().map((p) => ({ x: p.x, y: p.y + 2 }));
  return band(hi, -3, lo, 2);
}

const LEFT_FACE = band(LEFT_CREST, -6, LEFT_TOE, 5);
const RIGHT_FACE = band(RIGHT_CREST, -6, RIGHT_TOE, 5);
const LEFT_LIP = lipOf(LEFT_CREST);
const RIGHT_LIP = lipOf(RIGHT_CREST);

/** Shaded earth under the deeper plants. Not a lawn, not a pond. */
const FAR_FLOOR =
  "M -780 -28 C -420 -64 40 -118 480 -148 C 860 -176 1240 -170 1620 -142 C 1980 -118 2220 -78 2380 -42 L 2380 -236 L -780 -220 Z";

/**
 * Path mouth. At local y = 0 the edges are x ≈ 1074 and x ≈ 1279,
 * so (1176, 0) sits on the packed centre.
 */
const PATH_D =
  "M 1004 66 C 1048 34 1072 10 1076 -6 L 1104 -138 C 1146 -160 1208 -158 1248 -134 L 1276 -4 C 1292 16 1328 40 1352 68 Q 1184 80 1004 66 Z";

const TREAD_D =
  "M 1048 52 C 1080 30 1096 8 1100 -4 L 1124 -112 C 1156 -128 1204 -126 1232 -108 L 1252 2 C 1264 16 1292 34 1312 54 Q 1184 64 1048 52 Z";

type Clump = Pt & {
  h: number;
  seed: number;
  flip?: boolean;
  /** Tall ep05 sketch, so a bunch and a purple flower show. */
  tall?: boolean;
};

/**
 * Six nearer clumps. Feet stay on crest points outside the clear body.
 * The inner crests (local x 900 and 1436) are omitted: an ep04 clump
 * there is wide enough to cover the path. Heights vary. Prop sways.
 */
const NEAR: Clump[] = [
  { ...LEFT_CREST[0], h: 500, seed: 131, flip: true, tall: true },
  { ...LEFT_CREST[1], h: 580, seed: 137, tall: true },
  { ...LEFT_CREST[2], h: 520, seed: 143, flip: true, tall: true },
  { ...LEFT_CREST[3], h: 620, seed: 149, tall: true },
  { ...LEFT_CREST[4], h: 540, seed: 155, tall: true, flip: true },
  { ...RIGHT_CREST[3], h: 420, seed: 167, tall: true },
  { ...RIGHT_CREST[2], h: 600, seed: 173, tall: true },
  { ...RIGHT_CREST[1], h: 540, seed: 179, flip: true, tall: true },
  { ...RIGHT_CREST[0], h: 480, seed: 185, flip: true, tall: true },
];

/** Deeper row. Same x/y as before. Smaller clumps, a little transparent. */
const DEEP: { x: number; y: number; h: number; seed: number; flip?: boolean; opacity: number }[] = [
  { x: -260, y: -148, h: 235, seed: 201, opacity: 0.9 },
  { x: 80, y: -172, h: 205, seed: 207, flip: true, opacity: 0.86 },
  { x: 400, y: -180, h: 178, seed: 213, opacity: 0.8 },
  { x: 720, y: -190, h: 220, seed: 219, flip: true, opacity: 0.78 },
  { x: 990, y: -198, h: 172, seed: 225, flip: true, opacity: 0.84 },
  { x: 1388, y: -194, h: 186, seed: 231, opacity: 0.82 },
  { x: 1620, y: -176, h: 215, seed: 237, flip: true, opacity: 0.88 },
  { x: 2080, y: -150, h: 240, seed: 243, opacity: 0.92 },
];

const CRACKS = [
  "M -500 2 q 6 8 2 18",
  "M -80 -6 q 8 10 3 20",
  "M 300 -12 q -4 12 2 22",
  "M 640 -4 q 7 9 2 16",
  "M 1600 -8 q 6 10 2 18",
  "M 2050 -2 q -7 9 -2 16",
];

const STONES = [
  { x: 1036, y: 22, rx: 6, ry: 3.4 },
  { x: 1310, y: 20, rx: 5, ry: 3 },
  { x: 700, y: 22, rx: 4.5, ry: 2.8 },
  { x: 1860, y: 18, rx: 5.5, ry: 3.2 },
  { x: -200, y: 16, rx: 4, ry: 2.6 },
];

const DUST = [
  { x: 1030, y: 50, rx: 28, ry: 8 },
  { x: 1088, y: 8, rx: 22, ry: 7 },
  { x: 1264, y: 6, rx: 24, ry: 7 },
  { x: 1324, y: 48, rx: 30, ry: 8 },
];

const DAPPLES = [
  { x: 1112, y: 16, rx: 30, ry: 8 },
  { x: 1244, y: -12, rx: 34, ry: 9 },
  { x: 1148, y: -78, rx: 38, ry: 10 },
  { x: 1220, y: 44, rx: 24, ry: 7 },
  { x: 1176, y: -118, rx: 64, ry: 14 },
];

const PRINTS: { x: number; y: number; hoof: boolean; rot: number }[] = [
  { x: BANANA_GROVE_STAND.x - 32, y: 42, hoof: true, rot: -10 },
  { x: BANANA_GROVE_STAND.x + 30, y: 24, hoof: false, rot: 8 },
  { x: BANANA_GROVE_STAND.x - 22, y: -40, hoof: true, rot: 6 },
  { x: BANANA_GROVE_STAND.x + 34, y: -84, hoof: false, rot: -8 },
  { x: BANANA_GROVE_STAND.x + 8, y: 60, hoof: true, rot: 14 },
];

function crestPoint(a: Pt, b: Pt, t: number, bow: number): Pt {
  const cx = (a.x + b.x) / 2;
  const cy = (a.y + b.y) / 2 + bow;
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * cx + t * t * b.x,
    y: u * u * a.y + 2 * u * t * cy + t * t * b.y,
  };
}

function CrestGrass({ crest, f, seed }: { crest: Pt[]; f: number; seed: number }) {
  const sway = Math.max(-1.15, Math.min(1.15, noise2D(`grove-grass-${seed}`, f * 0.05, 0.25)));
  const wind = sway * 0.45;
  const blades: { x: number; y: number; h: number; lean: number; k: string }[] = [];
  for (let i = 0; i < crest.length - 1; i++) {
    for (let k = 0; k < 3; k++) {
      const p = crestPoint(crest[i], crest[i + 1], (k + 0.35) / 3, -6);
      blades.push({
        x: p.x,
        y: p.y - 8,
        h: 10 + hash(seed + i * 4 + k) * 12,
        lean: (hash(seed + i + k * 8) - 0.5) * 5,
        k: `${i}-${k}`,
      });
    }
  }
  return (
    <g>
      {blades.map((bl) => (
        <path
          key={bl.k}
          d={`M ${bl.x.toFixed(1)} ${bl.y.toFixed(1)} q ${(bl.lean * 0.2 + wind).toFixed(2)} ${(-bl.h * 0.5).toFixed(1)} ${(bl.lean * 0.45 + wind).toFixed(2)} ${(-bl.h).toFixed(1)}`}
          stroke={hash(seed + bl.x) > 0.55 ? "#6d8f3e" : "#4e7230"}
          strokeWidth={1.25}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function Root({ x, y, dir }: { x: number; y: number; dir: number }) {
  return (
    <g>
      <path
        d={`M ${x} ${y} C ${x + dir * 26} ${y + 10} ${x + dir * 48} ${y + 8} ${x + dir * 68} ${y + 16}`}
        stroke="#5a4030"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + dir * 6} ${y + 2} C ${x + dir * 28} ${y + 8} ${x + dir * 46} ${y + 6} ${x + dir * 60} ${y + 12}`}
        stroke="#a07850"
        strokeWidth={1}
        fill="none"
        opacity={0.5}
      />
    </g>
  );
}

function Print({ x, y, hoof, rot }: { x: number; y: number; hoof: boolean; rot: number }) {
  if (hoof) {
    return (
      <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={0.26}>
        <ellipse cx={-3.1} cy={0} rx={2.3} ry={4} fill="#3a2818" />
        <ellipse cx={3.1} cy={0.3} rx={2.2} ry={3.8} fill="#3a2818" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={0.2}>
      <ellipse cx={0} cy={0} rx={5.2} ry={3} fill="#3a2818" />
    </g>
  );
}

export const BananaGroveArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `bg${useId().replace(/:/g, "")}`;
  const near = [...NEAR].sort((a, b) => a.y - b.y);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-bank`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06a" />
          <stop offset="48%" stopColor="#a67d4e" />
          <stop offset="100%" stopColor="#6a482e" />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#5a4632" />
          <stop offset="100%" stopColor="#2a241c" />
        </linearGradient>
        <linearGradient id={`${uid}-path`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7b56a" />
          <stop offset="55%" stopColor="#c9a56c" />
          <stop offset="100%" stopColor="#e2c48a" />
        </linearGradient>
        <clipPath id={`${uid}-floor`}>
          <path d={FAR_FLOOR} />
        </clipPath>
        <clipPath id={`${uid}-bankL`}>
          <path d={LEFT_FACE} />
        </clipPath>
        <clipPath id={`${uid}-bankR`}>
          <path d={RIGHT_FACE} />
        </clipPath>
        <clipPath id={`${uid}-path`}>
          <path d={PATH_D} />
        </clipPath>
      </defs>

      {/* Afternoon sun from the left. Flat shadows along each bank toe, not across the path. */}
      <ContactShadow x={80} y={16} rx={340} ry={14} opacity={0.26} sunDir={-1} castStretch={1.25} />
      <ContactShadow x={1920} y={14} rx={300} ry={13} opacity={0.24} sunDir={-1} castStretch={1.25} />

      {DEEP.map((d) => (
        <DrawnBanana
          key={`dp${d.x}`}
          x={d.x}
          y={d.y}
          h={d.h + 160}
          f={f}
          seed={d.seed}
          flip={d.flip}
          opacity={d.opacity}
        />
      ))}

      <g clipPath={`url(#${uid}-bankL)`}>
        <path d={LEFT_FACE} fill={`url(#${uid}-bank)`} />
        <MudMottle x={-780} y={-60} w={1900} h={110} seed={131} />
      </g>
      <g clipPath={`url(#${uid}-bankR)`}>
        <path d={RIGHT_FACE} fill={`url(#${uid}-bank)`} />
        <MudMottle x={1260} y={-60} w={1160} h={110} seed={132} />
      </g>
      <path d={LEFT_LIP} fill="#e0c088" />
      <path d={RIGHT_LIP} fill="#e4c48a" />

      {CRACKS.map((d) => (
        <path key={d} d={d} fill="none" stroke="#5a3a24" strokeWidth={1.1} opacity={0.38} strokeLinecap="round" />
      ))}
      <Root x={LEFT_CREST[2].x} y={LEFT_CREST[2].y + 14} dir={-1} />
      <Root x={RIGHT_CREST[1].x} y={RIGHT_CREST[1].y + 14} dir={1} />
      {STONES.map((s) => (
        <g key={`stn${s.x}`}>
          <ellipse cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill="#6e6256" />
          <ellipse cx={s.x - 1.2} cy={s.y - 0.6} rx={s.rx * 0.4} ry={s.ry * 0.45} fill="#c4b49a" opacity={0.7} />
        </g>
      ))}

      {/* Trodden path. The boy stands at BANANA_GROVE_STAND (1176, 0). */}
      <path d={PATH_D} fill={`url(#${uid}-path)`} />
      <g clipPath={`url(#${uid}-path)`}>
        <MudMottle x={980} y={-170} w={420} h={260} seed={134} />
      </g>
      <path d={TREAD_D} fill="#4a3424" opacity={0.4} />
      {DUST.map((d) => (
        <ellipse key={`du${d.x}`} cx={d.x} cy={d.y} rx={d.rx} ry={d.ry} fill="#cbb892" opacity={0.42} />
      ))}
      {DAPPLES.map((d) => (
        <ellipse key={`da${d.y}`} cx={d.x} cy={d.y} rx={d.rx} ry={d.ry} fill="#243018" opacity={0.16} />
      ))}
      {[18, -16, -58, -96].map((yy, i) => (
        <path
          key={`sc${yy}`}
          d={`M ${1110 + i * 6} ${yy} q ${26 + i * 2} -1.5 ${48 + i * 3} 1.5`}
          stroke="#5a3c24"
          strokeWidth={1.8}
          fill="none"
          opacity={0.16}
          strokeLinecap="round"
        />
      ))}
      {PRINTS.map((p) => (
        <Print key={`${p.x}-${p.y}`} x={p.x} y={p.y} hoof={p.hoof} rot={p.rot} />
      ))}

      <CrestGrass crest={LEFT_CREST} f={f} seed={11} />
      <CrestGrass crest={RIGHT_CREST} f={f} seed={19} />

      {near.map((p) => (
        <DrawnBanana key={`nr${p.seed}`} x={p.x} y={p.y} h={p.h} f={f} seed={p.seed} flip={p.flip} />
      ))}
    </g>
  );
};
