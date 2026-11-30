/**
 * Ujanchar lane — an আঁকাবাঁকা গলি that goes away and meets in the distance.
 * Wide at the feet, a thread where it vanishes. Houses sit on the verges:
 * খড় and bamboo, and some tin. Some small, some comparatively bigger.
 * Far houses are smaller because they are further, not because they are a copy.
 *
 * Origin (x, y) is the near path. Default y is ROOM_GROUND (930).
 * Up the screen is further down the lane.
 *
 * Balak stands on the near centre of the road:
 *   UJAN_LANE_STAND  local x = 1040, local y = 0.
 *   Arch at world x = 0 puts his feet at world (1040, ROOM_GROUND).
 */
import React, { useId } from "react";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooPost, MudMottle, ROOM_GROUND } from "../SvgRooms";

/** Feet on the near centre of the lane. */
export const UJAN_LANE_STAND = { x: 1040, y: 0 } as const;

type Pt = { x: number; y: number };

/**
 * Centre of the lane, near edge first. y falls the whole way, so the road
 * goes away. It bends, and it does not fold back over itself.
 * The stand (1040, 0) is the second point.
 */
const SPINE: Pt[] = [
  { x: 960, y: 240 },
  { x: 1000, y: 120 },
  { x: 1040, y: 0 },
  { x: 1090, y: -80 },
  { x: 990, y: -165 },
  { x: 1070, y: -250 },
  { x: 1020, y: -335 },
  { x: 1048, y: -430 },
];

const NEAR_Y = SPINE[0].y;
const FAR_Y = SPINE[SPINE.length - 1].y;

/** Half-width. Wide under the feet, a few pixels where the lane meets the sky. */
function halfW(y: number) {
  const t = Math.max(0, Math.min(1, (NEAR_Y - y) / (NEAR_Y - FAR_Y)));
  return 10 + 320 * Math.pow(1 - t, 1.35);
}

function depthScale(y: number) {
  const t = Math.max(0, Math.min(1, (NEAR_Y - y) / (NEAR_Y - FAR_Y)));
  return 0.14 + 0.86 * Math.pow(1 - t, 1.15);
}

type Sample = Pt & { lx: number; ly: number; rx: number; ry: number; scale: number; w: number };

/** Width is across the lane, at one depth. Up the screen is further away. */
function buildSamples(): Sample[] {
  return SPINE.map((p) => {
    const w = halfW(p.y);
    return {
      x: p.x,
      y: p.y,
      lx: p.x - w,
      ly: p.y,
      rx: p.x + w,
      ry: p.y,
      scale: depthScale(p.y),
      w,
    };
  });
}

const SAMPLES = buildSamples();

function sidePoint(s: Sample, side: "L" | "R"): Pt {
  const a = { x: s.lx, y: s.ly };
  const b = { x: s.rx, y: s.ry };
  const left = a.x <= b.x ? a : b;
  const right = a.x <= b.x ? b : a;
  return side === "L" ? left : right;
}

function ribbon(extra: number) {
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (const s of SAMPLES) {
    const a = { x: s.lx, y: s.ly };
    const b = { x: s.rx, y: s.ry };
    const L = a.x <= b.x ? a : b;
    const R = a.x <= b.x ? b : a;
    const dx = R.x - L.x;
    const dy = R.y - L.y;
    const len = Math.hypot(dx, dy) || 1;
    left.push({ x: L.x - (dx / len) * extra, y: L.y - (dy / len) * extra });
    right.push({ x: R.x + (dx / len) * extra, y: R.y + (dy / len) * extra });
  }
  const poly = [...left, ...[...right].reverse()];
  return `M ${poly.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
}

const GRASS_D = ribbon(26);
const EARTH_D = ribbon(0);

function rutPath(side: -1 | 1) {
  let d = "";
  SAMPLES.forEach((s, i) => {
    const a = { x: s.lx, y: s.ly };
    const b = { x: s.rx, y: s.ry };
    const L = a.x <= b.x ? a : b;
    const R = a.x <= b.x ? b : a;
    const x = L.x + (R.x - L.x) * (side < 0 ? 0.34 : 0.66);
    const y = L.y + (R.y - L.y) * (side < 0 ? 0.34 : 0.66);
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return d;
}

/** The side of the cottage, so the house is a box and not a flat front. `face` points away from the road. */
function SideWall({ w, body, face }: { w: number; body: number; face: 1 | -1 }) {
  const x0 = face > 0 ? w - 12 : 12;
  const x1 = face > 0 ? w + 64 : -64;
  const x2 = face > 0 ? w + 50 : -50;
  const x3 = face > 0 ? w - 18 : 18;
  return (
    <g>
      <path d={`M ${x0} 4 L ${x1} 18 L ${x2} ${-body * 0.76} L ${x3} ${-body} Z`} fill="#9a7048" />
      <path d={`M ${x0} 4 L ${x1} 18 L ${x1 - face * 6} ${-body * 0.16} L ${x0} ${-body * 0.12} Z`} fill="#6e4c30" opacity={0.35} />
      <path d={`M ${x3} ${-body * 0.42} L ${x2 - face * 8} ${-body * 0.36} L ${x2 - face * 8} ${-body * 0.58} L ${x3} ${-body * 0.64} Z`} fill="#2a1c10" />
    </g>
  );
}

/** Mud, bamboo and a do-chala of খড়. Origin is the left foot of the front. */
const KharHouse: React.FC<{ w: number; body: number; seed: number; verandah?: boolean; face?: 1 | -1 }> = ({
  w,
  body,
  seed,
  verandah,
  face = 1,
}) => {
  const eave = body - 2;
  const ridge = body + Math.round(w * 0.32);
  const doorX = w * 0.58;
  const doorW = Math.max(28, w * 0.16);
  return (
    <g>
      <ContactShadow x={w / 2} y={8} rx={w * 0.48} ry={11} opacity={0.22} />
      <path d={`M -8 10 L ${w + 8} 8 L ${w - 2} -8 L 2 -10 Z`} fill="#8d6844" />
      <path d={`M -4 4 L ${w + 4} 3 L ${w - 2} -6 L 2 -7 Z`} fill="#c4a574" />
      <path d={`M 8 0 L ${w - 8} 0 L ${w - 18} ${-body} L 18 ${-body} Z`} fill="#c9a56c" />
      <SideWall w={w} body={body} face={face} />
      <MudMottle x={12} y={-body + 4} w={w - 24} h={body - 8} seed={seed} />
      <path d={`M 14 -2 L ${w - 14} -2 L ${w - 20} ${-body * 0.2} L 16 ${-body * 0.16} Z`} fill="#7a5434" opacity={0.28} />
      <path d={`M ${w * 0.3} ${-body * 0.15} q 4 ${body * 0.2} -2 ${body * 0.34}`} stroke="#6a4830" strokeWidth={1.1} fill="none" opacity={0.45} />
      <BambooPost x={18} top={-eave} bot={6} lean={-0.6} seed={seed} thin />
      <BambooPost x={w / 2} top={-eave - 4} bot={6} lean={0.2} seed={seed + 1} thin />
      <BambooPost x={w - 18} top={-eave} bot={6} lean={0.5} seed={seed + 2} thin />
      <g opacity={0.8}>
        {Array.from({ length: 7 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={w * 0.1}
            y1={-body * 0.22 - i * (body * 0.07)}
            x2={w * 0.34}
            y2={-body * 0.22 - i * (body * 0.07)}
            stroke="#c4a06a"
            strokeWidth={1.3}
          />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line
            key={`h${i}`}
            x1={w * 0.12 + i * (w * 0.05)}
            y1={-body * 0.2}
            x2={w * 0.12 + i * (w * 0.05)}
            y2={-body * 0.68}
            stroke="#a88458"
            strokeWidth={1.1}
          />
        ))}
      </g>
      <path
        d={`M ${doorX} -2 L ${doorX + doorW} -2 L ${doorX + doorW - 2} ${-body * 0.62} L ${doorX + 2} ${-body * 0.62} Z`}
        fill="#3a2414"
      />
      <path
        d={`M ${doorX - 3} 2 L ${doorX + doorW + 3} 2 L ${doorX + doorW + 1} ${-body * 0.66} L ${doorX - 1} ${-body * 0.66} Z`}
        fill="none"
        stroke="#6a4a28"
        strokeWidth={3}
      />
      {Array.from({ length: 4 }, (_, i) => (
        <line
          key={`d${i}`}
          x1={doorX + 4 + i * (doorW / 4.4)}
          y1={-body * 0.08}
          x2={doorX + 3 + i * (doorW / 4.4)}
          y2={-body * 0.56}
          stroke="#c4a06a"
          strokeWidth={1.2}
          opacity={0.45}
        />
      ))}
      <path
        d={`M ${w * 0.22} ${-body * 0.42} L ${w * 0.4} ${-body * 0.42} L ${w * 0.4} ${-body * 0.68} L ${w * 0.22} ${-body * 0.68} Z`}
        fill="#2a1c10"
      />
      {Array.from({ length: 3 }, (_, i) => (
        <line
          key={`win${i}`}
          x1={w * 0.25 + i * (w * 0.045)}
          y1={-body * 0.44}
          x2={w * 0.25 + i * (w * 0.045)}
          y2={-body * 0.66}
          stroke="#e2c47a"
          strokeWidth={1.3}
        />
      ))}
      {verandah && (
        <g>
          <BambooPost x={w * 0.22} top={-body * 0.48} bot={8} lean={-0.3} seed={seed + 5} thin />
          <BambooPost x={w * 0.78} top={-body * 0.46} bot={8} lean={0.3} seed={seed + 6} thin />
          <path d={`M 4 ${-body * 0.46} L ${w - 4} ${-body * 0.44} L ${w - 8} ${-body * 0.34} L 8 ${-body * 0.36} Z`} fill="#d7b56a" />
        </g>
      )}
      <path d={`M -14 ${-eave + 8} L ${w / 2} ${-ridge} L ${w + 14} ${-eave + 4} L ${w / 2} ${-eave + 26} Z`} fill="#e2c47a" />
      <path d={`M -14 ${-eave + 8} L ${w / 2} ${-ridge} L ${w / 2} ${-eave + 26} Z`} fill="#c9a35a" />
      <path d={`M ${w * 0.08} ${-ridge + 10} L ${w * 0.92} ${-ridge + 16} L ${w * 0.9} ${-ridge + 22} L ${w * 0.1} ${-ridge + 16} Z`} fill="#8a6238" />
      {Array.from({ length: 16 }, (_, i) => {
        const t = (i + 0.5) / 16;
        const x1 = -12 + t * (w / 2 + 12);
        const y1 = -eave + 10 + t * (-ridge + eave - 6);
        return (
          <line
            key={`sl${i}`}
            x1={x1}
            y1={y1 + 8}
            x2={x1 + 2}
            y2={-eave + 18}
            stroke="#a88448"
            strokeWidth={1.15}
            opacity={0.55}
          />
        );
      })}
      {Array.from({ length: 14 }, (_, i) => {
        const t = (i + 0.5) / 14;
        const x1 = w / 2 + t * (w / 2 + 12);
        return (
          <line
            key={`sr${i}`}
            x1={x1}
            y1={-ridge + t * (eave - 8 + ridge)}
            x2={x1 - 1}
            y2={-eave + 16}
            stroke="#8a6234"
            strokeWidth={1.1}
            opacity={0.5}
          />
        );
      })}
      {Array.from({ length: 10 }, (_, i) => (
        <line
          key={`fr${i}`}
          x1={8 + i * (w / 10)}
          y1={-eave + 18}
          x2={6 + i * (w / 10)}
          y2={-eave + 30}
          stroke="#c9a35a"
          strokeWidth={1.2}
          opacity={0.7}
        />
      ))}
    </g>
  );
};

/** Mud and bamboo under a weathered tin roof. Not a modern wing. */
const TinHouse: React.FC<{ w: number; body: number; seed: number; verandah?: boolean; face?: 1 | -1 }> = ({
  w,
  body,
  seed,
  verandah,
  face = 1,
}) => {
  const doorX = w * 0.62;
  const doorW = Math.max(26, w * 0.15);
  return (
    <g>
      <ContactShadow x={w / 2} y={8} rx={w * 0.46} ry={10} opacity={0.2} />
      <path d={`M -4 8 L ${w + 6} 6 L ${w} -6 L 4 -8 Z`} fill="#8a6848" />
      <path d={`M 10 0 L ${w - 10} 0 L ${w - 20} ${-body} L 20 ${-body} Z`} fill="#b89068" />
      <SideWall w={w} body={body} face={face} />
      <MudMottle x={14} y={-body + 2} w={w - 28} h={body - 6} seed={seed} />
      <BambooPost x={16} top={-body + 2} bot={6} lean={-0.4} seed={seed + 3} thin />
      <BambooPost x={w - 16} top={-body + 2} bot={6} lean={0.45} seed={seed + 4} thin />
      <path
        d={`M ${doorX} -2 L ${doorX + doorW} -2 L ${doorX + doorW} ${-body * 0.58} L ${doorX} ${-body * 0.58} Z`}
        fill="#2c1c10"
      />
      <path
        d={`M ${w * 0.18} ${-body * 0.4} L ${w * 0.36} ${-body * 0.4} L ${w * 0.36} ${-body * 0.66} L ${w * 0.18} ${-body * 0.66} Z`}
        fill="#24180e"
      />
      {verandah && (
        <g>
          <BambooPost x={w * 0.28} top={-body * 0.42} bot={8} lean={-0.2} seed={seed + 7} thin />
          <BambooPost x={w * 0.72} top={-body * 0.4} bot={8} lean={0.25} seed={seed + 8} thin />
        </g>
      )}
      <path d={`M -10 ${-body + 18} L ${w / 2} ${-body - w * 0.16} L ${w + 12} ${-body + 10} L ${w / 2} ${-body + 28} Z`} fill="#8d9694" />
      <path d={`M -10 ${-body + 18} L ${w / 2} ${-body - w * 0.16} L ${w / 2} ${-body + 28} Z`} fill="#a8b0ac" />
      {Array.from({ length: 11 }, (_, i) => {
        const t = i / 10;
        return (
          <line
            key={`tin${i}`}
            x1={-6 + t * (w + 16)}
            y1={-body + 16 - t * 4}
            x2={w / 2}
            y2={-body - w * 0.14}
            stroke="#6a7370"
            strokeWidth={1.15}
            opacity={0.45}
          />
        );
      })}
      <path
        d={`M ${w * 0.62} ${-body + 4} L ${w * 0.84} ${-body - 2} L ${w * 0.86} ${-body * 0.2} L ${w * 0.66} ${-body * 0.16} Z`}
        fill="#7a4a28"
        opacity={0.55}
      />
      <circle cx={w * 0.3} cy={-body - 4} r={1.6} fill="#5c6462" />
      <circle cx={w * 0.7} cy={-body + 2} r={1.5} fill="#5c6462" />
    </g>
  );
};

type HouseSpec = {
  side: "L" | "R";
  i: number;
  kind: "khar" | "tin";
  w: number;
  body: number;
  seed: number;
  verandah?: boolean;
};

/** Near small houses, then a bigger one a little further, then small ones where the lane thins. */
const HOUSES: HouseSpec[] = [
  { side: "L", i: 2, kind: "khar", w: 220, body: 150, seed: 11 },
  { side: "L", i: 4, kind: "khar", w: 520, body: 270, seed: 21, verandah: true },
  { side: "L", i: 6, kind: "tin", w: 200, body: 130, seed: 51 },
  { side: "R", i: 2, kind: "tin", w: 200, body: 142, seed: 31 },
  { side: "R", i: 3, kind: "tin", w: 480, body: 240, seed: 41, verandah: true },
  { side: "R", i: 5, kind: "khar", w: 250, body: 160, seed: 61 },
];

export const UjanLaneArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `ug${useId().replace(/:/g, "")}`;
  void f;
  const farFirst = [...HOUSES].sort((a, b) => b.i - a.i);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-earth`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e8c56e" />
          <stop offset="48%" stopColor="#d4a24e" />
          <stop offset="100%" stopColor="#b8893c" />
        </linearGradient>
      </defs>

      <path d={GRASS_D} fill="#6f9a44" opacity={0.55} />
      <path d={EARTH_D} fill={`url(#${uid}-earth)`} />
      <path d={rutPath(-1)} fill="none" stroke="#a67a3a" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d={rutPath(1)} fill="none" stroke="#8d642e" strokeWidth={4} strokeLinecap="round" opacity={0.4} />
      <path d={rutPath(-1)} fill="none" stroke="#f2d48a" strokeWidth={1.6} strokeLinecap="round" opacity={0.35} />
      {SAMPLES.map((s, i) =>
        i % 2 === 0 ? (
          <ellipse key={`peb${i}`} cx={s.x + s.w * 0.15} cy={s.y + 2} rx={2.2 + s.scale * 3} ry={1.2 + s.scale} fill="#6a5038" opacity={0.4} />
        ) : null,
      )}
      <ellipse cx={UJAN_LANE_STAND.x} cy={6} rx={54} ry={12} fill="#8a6844" opacity={0.22} />

      {farFirst.map((h) => {
        const s = SAMPLES[h.i];
        const edge = sidePoint(s, h.side);
        const sc = s.scale;
        const out = h.i <= 2 ? 90 : 16;
        const px = h.side === "L" ? edge.x - h.w * sc - out : edge.x + out;
        const House = h.kind === "khar" ? KharHouse : TinHouse;
        return (
          <g key={`${h.side}${h.i}${h.kind}`} transform={`translate(${px.toFixed(1)} ${edge.y.toFixed(1)}) scale(${sc.toFixed(3)})`}>
            <House w={h.w} body={h.body} seed={h.seed} verandah={h.verandah} face={h.side === "L" ? -1 : 1} />
          </g>
        );
      })}
    </g>
  );
};
