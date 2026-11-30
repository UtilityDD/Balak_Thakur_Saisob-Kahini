/**
 * Medinimandal lane: the old brick boundary wall of the Vedic house, in true perspective. Hand-laid thin bricks,
 * a stepped brick coping, buttress piers that shrink with distance, worn lime plaster, damp and moss, and the
 * wooden gate with its reveal (the wall's thickness), open into the shaded yard. Ground-locked.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { GATE_FAR, GATE_NEAR, line, poly, sOfZ, wallPt as W, zOfS, type Pt } from "./MediniLaneGeo";

const FAR = 0.31;
const NEAR = 2.45;
/** brick face height under the coping */
const H = 392;

const TONES = ["#b06a46", "#a45e3e", "#ba754e", "#985438", "#c0825a", "#8c5038"];

/** quad on the wall face between two depths and two heights */
const face = (sa: number, sb: number, v0: number, v1: number) => poly([W(sa, v0), W(sb, v0), W(sb, v1), W(sa, v1)]);

/** all bricks of the face, gathered into one path per tone */
function brickPaths() {
  const out = TONES.map(() => "");
  const course = 15.6;
  for (let c = 0; c * course < H; c++) {
    const v0 = c * course + 1.4;
    const v1 = Math.min(H, (c + 1) * course - 0.9);
    let z = zOfS(NEAR) + (c % 2) * 0.14;
    let i = 0;
    while (z < zOfS(FAR)) {
      const len = (z > 17 ? 0.56 : 0.29) * (0.86 + hash(c * 31 + i) * 0.28);
      const za = z;
      const zb = Math.min(zOfS(FAR), z + len - 0.028);
      const k = hash(c * 97 + i * 13);
      const tone = Math.floor(k * TONES.length) % TONES.length;
      out[tone] += face(sOfZ(zb), sOfZ(za), v0, v1);
      z += len;
      i++;
    }
  }
  return out;
}

/** an irregular patch lying flat on the wall face */
function patch(sc: number, vc: number, rs: number, rv: number, seed: number) {
  const n = 22;
  return poly(
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const k = 0.62 + hash(seed + i * 5) * 0.62;
      return W(sc + Math.cos(a) * rs * k, Math.max(4, Math.min(H - 2, vc + Math.sin(a) * rv * k)));
    }),
  );
}

/** a remnant of plaster: it breaks away along the brick courses, so its edge is stepped course by course */
function remnant(sc: number, vc: number, rs: number, rv: number, seed: number) {
  const course = 15.6;
  const rows = Math.max(3, Math.round((2 * rv) / course));
  const side = (dir: number) =>
    Array.from({ length: rows }, (_, i) => {
      const t = (i + 0.5) / rows;
      const half = rs * Math.sqrt(Math.max(0.12, 1 - Math.pow(2 * t - 1, 2))) * (0.62 + hash(seed + i * 7 + dir * 3) * 0.7);
      const s = sc + dir * half + Math.sin(i * 0.9 + seed) * rs * 0.2;
      const v0 = Math.max(4, Math.min(H - 20, vc - rv + i * course));
      return [W(s, v0), W(s - dir * rs * 0.06 * hash(seed + i), v0 + course)];
    }).flat();
  return poly([...side(-1), ...side(1).reverse()]);
}

/** [depth, height, depth radius, height radius] of what is left of the old lime plaster */
const PLASTER: Array<[number, number, number, number]> = [
  [0.46, 262, 0.045, 74], [0.67, 96, 0.05, 52], [0.77, 320, 0.065, 44],
  [1.3, 282, 0.07, 62], [1.78, 140, 0.11, 70], [2.0, 322, 0.12, 40],
];

const Moss: React.FC<{ n: number; seed: number; v: (h: number) => number; r: number; o: number }> = ({ n, seed, v, r, o }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const z = zOfS(NEAR) + hash(seed + i * 7) * (zOfS(FAR) - zOfS(NEAR));
      const s = sOfZ(z);
      if (s > GATE_FAR - 0.03 && s < GATE_NEAR + 0.03) return null;
      // moss gathers in clumps
      const clump = 0.5 + hash(Math.floor(z * 1.3) + seed) * 1.1;
      const [x, y] = W(s, v(hash(seed + i * 3)) * clump);
      const k = (0.5 + hash(seed + i * 11)) * r * s;
      return <ellipse key={i} cx={x} cy={y} rx={k * 1.25} ry={k * 0.72} fill={["#55703a", "#6d8444", "#465e30", "#7f9250"][i % 4]} transform={`rotate(18 ${x} ${y})`} />;
    })}
  </g>
);

/** stepped brick and lime coping along one run of the wall; it projects, so it throws a shadow below itself */
const Coping: React.FC<{ a: number; b: number }> = ({ a, b }) => (
  <g>
    <path d={face(a, b, H - 30, H)} fill="#2e140a" opacity={0.28} />
    <path d={face(a, b, H - 4, H + 10)} fill="#8a4a30" />
    <path d={face(a, b, H + 9, H + 24)} fill="#b87a54" />
    <path d={face(a, b, H + 23, H + 36)} fill="#cdb894" />
    <path d={face(a, b, H + 36, H + 41)} fill="#e6d6b4" />
    <path d={line([W(a, H + 9), W(b, H + 9)])} stroke="#4a2414" strokeWidth={2.4} fill="none" opacity={0.7} />
    <path d={line([W(a, H + 23), W(b, H + 23)])} stroke="#6a3a22" strokeWidth={2} fill="none" opacity={0.6} />
    {Array.from({ length: 44 }, (_, i) => {
      const z = zOfS(b) + (i / 44) * (zOfS(a) - zOfS(b));
      const s = sOfZ(z);
      return <path key={i} d={line([W(s, H + 10), W(s, H + 22)])} stroke="#6a3a22" strokeWidth={1.4 * s} opacity={0.6} />;
    })}
    {/* black damp streaks and moss sitting on the top */}
    {Array.from({ length: 26 }, (_, i) => {
      const s = a + hash(i * 23 + a * 100) * (b - a);
      const [x, y] = W(s, H + 40);
      return <ellipse key={`m${i}`} cx={x} cy={y} rx={(6 + hash(i) * 20) * s} ry={(2.6 + hash(i * 3) * 4) * s} fill={i % 3 ? "#5d7438" : "#4a4c34"} opacity={0.75} />;
    })}
  </g>
);

/** a buttress pier standing proud of the wall, with its near cheek in shade and a stepped cap */
const Pier: React.FC<{ s: number; v?: number; w?: number }> = ({ s, v = H + 52, w = 0.34 }) => {
  const z = zOfS(s);
  const a = sOfZ(z + w / 2);
  const b = sOfZ(z - w / 2);
  const out = 15 * s;
  const front = (sd: number, vv: number): Pt => [W(sd, vv)[0] - out, W(sd, vv)[1] + 3 * s];
  const courses = Math.floor(v / 15.6);
  return (
    <g>
      <ellipse cx={front(b, 0)[0] + 6 * s} cy={front(b, 0)[1] + 4 * s} rx={46 * s} ry={9 * s} fill="#35240f" opacity={0.35} />
      {/* near cheek: the depth of the pier */}
      <path d={poly([front(b, 0), W(b, 0), W(b, v), front(b, v)])} fill="#7a3e28" />
      <path d={poly([front(a, 0), front(b, 0), front(b, v), front(a, v)])} fill="#b46e48" />
      {Array.from({ length: courses }, (_, i) => (
        <g key={i}>
          <path d={line([front(a, i * 15.6), front(b, i * 15.6), W(b, i * 15.6)])} fill="none" stroke="#d3ab86" strokeWidth={1.7 * s} opacity={0.62} />
          <path d={line([front((a + b) / 2 + (i % 2 ? 0.006 : -0.006), i * 15.6), front((a + b) / 2 + (i % 2 ? 0.006 : -0.006), i * 15.6 + 15)])} stroke="#d3ab86" strokeWidth={1.4 * s} opacity={0.55} />
        </g>
      ))}
      {[
        { v0: v - 4, v1: v + 12, g: 5, c: "#8e4c32" },
        { v0: v + 12, v1: v + 28, g: 11, c: "#cdb894" },
      ].map((c) => (
        <path key={c.v0} d={poly([[front(a, c.v0)[0] - c.g * s, front(a, c.v0)[1]], [front(b, c.v0)[0] - c.g * s, front(b, c.v0)[1]], [W(b, c.v0)[0] + 3 * s, W(b, c.v0)[1]], [W(b, c.v1)[0] + 3 * s, W(b, c.v1)[1]], [front(b, c.v1)[0] - c.g * s, front(b, c.v1)[1]], [front(a, c.v1)[0] - c.g * s, front(a, c.v1)[1]]])} fill={c.c} />
      ))}
      <path d={poly([[front(a, v + 28)[0] - 6 * s, front(a, v + 28)[1]], W((a + b) / 2, v + 66), [W(b, v + 28)[0] + 2 * s, W(b, v + 28)[1]]])} fill="#a8684a" />
      <circle cx={W((a + b) / 2, v + 70)[0]} cy={W((a + b) / 2, v + 70)[1]} r={9 * s} fill="#c9b08a" />
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = front(a + hash(i + s * 50) * (b - a), 4 + hash(i * 3) * 46);
        return <ellipse key={`pm${i}`} cx={x} cy={y} rx={(5 + hash(i) * 9) * s} ry={(3 + hash(i * 5) * 5) * s} fill={i % 2 ? "#55703a" : "#6d8444"} opacity={0.72} />;
      })}
    </g>
  );
};

/** the gate opening: a low segmental arch between the two gate piers */
const arch = (inset = 0): Pt[] => {
  const a = GATE_FAR + inset * 0.4;
  const b = GATE_NEAR - inset * 0.4;
  const top = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return W(a + (b - a) * t, 318 - inset * 40 + Math.sin(t * Math.PI) * 46);
  });
  return [W(a, 0), ...top, W(b, 0)];
};

const Gate: React.FC<{ f: number; uid: string }> = ({ f, uid }) => {
  const sway = Math.sin(f * 0.075) * 1.6;
  const revealS = GATE_FAR + 0.026;
  /** the far leaf, swung inward on the far jamb: it stands just behind the reveal */
  const leaf: Pt[] = [W(revealS - 0.004, 8), [W(revealS, 8)[0] + 44, W(revealS, 8)[1] - 14], [W(revealS, 300)[0] + 44, W(revealS, 300)[1] + 4], W(revealS - 0.004, 322)];
  const at = (u: number, t: number): Pt => {
    const bx = leaf[0][0] + (leaf[1][0] - leaf[0][0]) * u;
    const by = leaf[0][1] + (leaf[1][1] - leaf[0][1]) * u;
    const tx = leaf[3][0] + (leaf[2][0] - leaf[3][0]) * u;
    const ty = leaf[3][1] + (leaf[2][1] - leaf[3][1]) * u;
    return [bx + (tx - bx) * t, by + (ty - by) * t];
  };
  return (
    <g>
      <g clipPath={`url(#${uid}-hole)`}>
        {/* the shaded yard inside: wall of the house, its floor, a little green in the light */}
        <rect x={1280} y={480} width={320} height={500} fill={`url(#${uid}-inside)`} />
        <path d="M 1450 872 L 1450 700 Q 1500 646 1550 700 L 1550 872 Z" fill="#4a2c1a" />
        <path d="M 1465 872 L 1465 708 Q 1500 670 1535 708 L 1535 872 Z" fill="#160b05" />
        <path d={poly([W(GATE_FAR, 8), [W(GATE_FAR, 8)[0] + 80, 868], [1620, 872], W(GATE_NEAR, -4)])} fill="#5c4128" />
        <path d={`M 1384 868 L 1590 872 L 1590 884 L 1370 880 Z`} fill="#8a6a42" opacity={0.55} />
        <ellipse cx={1500} cy={884} rx={74} ry={10} fill="#c49a60" opacity={0.28} />
        {/* the reveal on the far jamb: the thickness of the wall */}
        <path d={poly([W(GATE_FAR, 0), W(revealS, 8), W(revealS, 330), W(GATE_FAR, 360)])} fill="#9a5a3c" />
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={line([W(GATE_FAR, i * 16), W(revealS, i * 16 + 7)])} stroke="#d3ab86" strokeWidth={1.5} opacity={0.5} />
        ))}
        <path d={poly(leaf)} fill="#7c5434" />
        {[0.25, 0.5, 0.75].map((u) => <path key={u} d={line([at(u, 0.01), at(u, 0.99)])} stroke="#432a16" strokeWidth={2.2} />)}
        {[0.16, 0.5, 0.82].map((t) => (
          <g key={t}>
            <path d={poly([at(0, t - 0.028), at(1, t - 0.028), at(1, t + 0.028), at(0, t + 0.028)])} fill="#5c3c22" />
            {[0.14, 0.42, 0.7, 0.92].map((u) => <circle key={u} cx={at(u, t)[0]} cy={at(u, t)[1]} r={2.6} fill="#2a201a" />)}
          </g>
        ))}
        <path d={line([at(1, 0), at(1, 1)])} stroke="#c49a68" strokeWidth={2.6} opacity={0.7} />
        <circle cx={at(0.82, 0.46)[0]} cy={at(0.82, 0.46)[1]} r={6.5} fill="none" stroke="#2a201a" strokeWidth={2.6} />
        <g transform={`translate(${at(0.82, 0.43)[0]} ${at(0.82, 0.43)[1]}) rotate(${sway})`}>
          <path d="M 0 0 Q 3 14 -1 30" fill="none" stroke="#b09058" strokeWidth={2} strokeLinecap="round" />
        </g>
        {/* the near leaf, only its edge showing past the near jamb */}
        <path d={poly([W(GATE_NEAR, 0), [W(GATE_NEAR, 0)[0] - 17, W(GATE_NEAR, 0)[1] - 18], [W(GATE_NEAR, 300)[0] - 17, W(GATE_NEAR, 300)[1] + 2], W(GATE_NEAR, 330)])} fill="#5a3a20" />
        <path d={`M ${W(GATE_NEAR, 0)[0] - 17} ${W(GATE_NEAR, 0)[1] - 18} L ${W(GATE_NEAR, 300)[0] - 17} ${W(GATE_NEAR, 300)[1] + 2}`} stroke="#a87c4c" strokeWidth={2.4} fill="none" />
        {/* shade under the arch */}
        <path d={poly([W(GATE_FAR, 380), W(GATE_NEAR, 380), W(GATE_NEAR, 292), W(GATE_FAR, 296)])} fill="#0e0602" opacity={0.4} />
      </g>
      {/* timber door frame following the arch */}
      <path d={line(arch(0))} fill="none" stroke="#4a2e18" strokeWidth={13} strokeLinejoin="round" />
      <path d={line(arch(0))} fill="none" stroke="#8e643e" strokeWidth={7} strokeLinejoin="round" />
      {/* ring of upright bricks over the arch */}
      {Array.from({ length: 17 }, (_, i) => {
        const t = i / 16;
        const s = GATE_FAR - 0.004 + (GATE_NEAR - GATE_FAR + 0.008) * t;
        const v = 322 + Math.sin(t * Math.PI) * 48;
        const lean = (t - 0.5) * 0.026;
        return <path key={i} d={poly([W(s - 0.0052, v + 7), W(s + 0.0052, v + 7), W(s + lean + 0.0064, v + 40), W(s + lean - 0.0064, v + 40)])} fill={i % 2 ? "#c0825a" : "#a25c3c"} stroke="#e0bc96" strokeWidth={1.2} />;
      })}
    </g>
  );
};

/** the raised gate head: it stands higher than the wall run, with its own cornice and a small lime panel */
const GateHead: React.FC = () => {
  const a = GATE_FAR - 0.02;
  const b = GATE_NEAR + 0.02;
  const m = (a + b) / 2;
  return (
    <g>
      <path d={poly([W(a, H + 40), W(a, H + 66), W(m - 0.05, H + 92), W(m, H + 104), W(m + 0.05, H + 92), W(b, H + 66), W(b, H + 40)])} fill="#b46e48" />
      <path d={line([W(a, H + 66), W(m - 0.05, H + 92), W(m, H + 104), W(m + 0.05, H + 92), W(b, H + 66)])} fill="none" stroke="#d6c29c" strokeWidth={10} strokeLinejoin="round" />
      <path d={line([W(a, H + 60), W(m - 0.05, H + 86), W(m, H + 97), W(m + 0.05, H + 86), W(b, H + 60)])} fill="none" stroke="#6a3220" strokeWidth={3} opacity={0.7} />
      <circle cx={W(m, H + 66)[0]} cy={W(m, H + 66)[1]} r={14} fill="#d6c29c" />
      <circle cx={W(m, H + 66)[0]} cy={W(m, H + 66)[1]} r={7} fill="#9a5438" />
    </g>
  );
};

export const MediniLaneWall: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const uid = `mlw${useId().replace(/:/g, "")}`;
  const bricks = React.useMemo(brickPaths, []);
  const body = poly([W(FAR, -3), W(NEAR, -3), W(NEAR, H + 2), W(FAR, H + 2)]);
  const hole = poly(arch(0));
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-light`} gradientUnits="userSpaceOnUse" x1={760} y1={0} x2={2300} y2={0}>
          <stop offset="0%" stopColor="#dfe6cc" stopOpacity={0.5} />
          <stop offset="24%" stopColor="#e8dcc0" stopOpacity={0.2} />
          <stop offset="52%" stopColor="#ffe6b8" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#3a1a0c" stopOpacity={0.26} />
        </linearGradient>
        <linearGradient id={`${uid}-damp`} gradientUnits="userSpaceOnUse" x1={0} y1={1} x2={0} y2={0} gradientTransform="translate(0, 0)">
          <stop offset="0%" stopColor="#2c2a14" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#2c2a14" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-inside`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0f08" />
          <stop offset="60%" stopColor="#26170c" />
          <stop offset="100%" stopColor="#4a331e" />
        </linearGradient>
        <clipPath id={`${uid}-hole`}>
          <path d={hole} />
        </clipPath>
        <clipPath id={`${uid}-body`}>
          <path d={body} />
        </clipPath>
      </defs>
      {/* ground shadow along the foot */}
      <path d={poly([W(FAR, 4), W(NEAR, 4), [W(NEAR)[0] - 70, W(NEAR)[1] + 22], [W(FAR)[0] - 8, W(FAR)[1] + 4]])} fill="#33260f" opacity={0.3} />
      <path d={body} fill="#c3a079" />
      {bricks.map((d, i) => <path key={i} d={d} fill={TONES[i]} />)}
      <g clipPath={`url(#${uid}-body)`}>
        {/* broad stains so the face is never even */}
        {Array.from({ length: 26 }, (_, i) => {
          const s = sOfZ(4 + hash(i * 7 + 1) * 25);
          const [x, y] = W(s, 40 + hash(i * 3) * 330);
          return <ellipse key={i} cx={x} cy={y} rx={(40 + hash(i) * 90) * s} ry={(22 + hash(i * 5) * 50) * s} fill={["#5a2c18", "#e0bc90", "#4c4a2c"][i % 3]} opacity={0.17} />;
        })}
        {/* what is left of the lime plaster: a broken edge, the brick showing through */}
        {PLASTER.map(([sc, v, rs, rv], i) => (
          <g key={i}>
            <path d={remnant(sc, v - 6, rs * 1.04, rv, i * 41)} fill="#4a2010" opacity={0.3} />
            <path d={remnant(sc, v, rs, rv, i * 41)} fill={i % 2 ? "#cdb28a" : "#c2a57e"} opacity={0.72} />
            <path d={remnant(sc + rs * 0.1, v + rv * 0.1, rs * 0.55, rv * 0.55, i * 59)} fill="#dcc6a0" opacity={0.45} />
            {/* courses ghosting through the thin lime */}
            {[-0.55, -0.15, 0.25, 0.6].map((t) => (
              <path key={t} d={line([W(sc - rs * (0.25 + hash(i + t) * 0.3), v + rv * t), W(sc + rs * (0.1 + hash(i * 3 + t) * 0.3), v + rv * t)])} stroke="#9a6a48" strokeWidth={1.5 * sc} opacity={0.4} fill="none" />
            ))}
          </g>
        ))}
        {/* chips and pocks, lighter and darker bricks */}
        {Array.from({ length: 90 }, (_, i) => {
          const sc = sOfZ(4 + hash(i * 17 + 5) * 25);
          return <path key={`ch${i}`} d={patch(sc, 20 + hash(i * 29) * 340, 0.012 * sc * (0.5 + hash(i)), 7, i * 3)} fill={i % 3 === 0 ? "#d9bb94" : "#5c2e1c"} opacity={0.5} />;
        })}
        {/* rain streaks from under the coping */}
        {Array.from({ length: 46 }, (_, i) => {
          const s = sOfZ(4 + hash(i * 11 + 2) * 25);
          const len = 40 + hash(i * 5) * 170;
          return <path key={`st${i}`} d={poly([W(s, H), W(s + 0.012 * s * (0.5 + hash(i)), H), W(s + 0.003, H - len)])} fill="#3a2414" opacity={0.2} />;
        })}
        {/* damp rising from the ground */}
        <path d={face(FAR, NEAR, -3, 34)} fill="#3a3418" opacity={0.28} />
        <path d={face(FAR, NEAR, -3, 70)} fill="#3a3418" opacity={0.15} />
        {/* cracks */}
        {[0.56, 0.74, 1.34, 1.86].map((s, i) => (
          <path key={s} d={line(Array.from({ length: 9 }, (_, k) => W(s + (hash(i * 9 + k) - 0.5) * 0.03, H - 20 - k * 26)))} fill="none" stroke="#4a2010" strokeWidth={1.8 * s} opacity={0.55} />
        ))}
        <Moss n={540} seed={3} v={(h) => h * h * 66} r={8.5} o={0.85} />
        <Moss n={110} seed={77} v={(h) => H - 6 - h * h * 66} r={6.5} o={0.6} />
        <path d={body} fill={`url(#${uid}-light)`} />
      </g>
      {/* far end of the wall: the end face shows how thick it is */}
      <path d={poly([W(FAR, -2), [W(FAR)[0] + 20, W(FAR)[1] + 1], [W(FAR, H)[0] + 20, W(FAR, H)[1]], W(FAR, H)])} fill="#a8785a" />
      <Coping a={FAR} b={GATE_FAR - 0.02} />
      <Coping a={GATE_NEAR + 0.02} b={NEAR} />
      <GateHead />
      {[0.335, 0.405, 0.505, 0.655].map((s) => <Pier key={s} s={s} />)}
      <Gate f={f} uid={uid} />
      <Pier s={GATE_FAR - 0.036} v={H + 46} w={0.36} />
      <Pier s={GATE_NEAR + 0.05} v={H + 46} w={0.36} />
      <Pier s={1.62} />
      {/* doorstep: one worn stone slab projecting into the lane */}
      <path d={poly([W(GATE_FAR, -2), W(GATE_NEAR, -2), [W(GATE_NEAR)[0] - 62, W(GATE_NEAR)[1] + 6], [W(GATE_FAR)[0] - 46, W(GATE_FAR)[1] + 6]])} fill="#c4a984" />
      <path d={poly([[W(GATE_NEAR)[0] - 62, W(GATE_NEAR)[1] + 6], [W(GATE_FAR)[0] - 46, W(GATE_FAR)[1] + 6], [W(GATE_FAR)[0] - 45, W(GATE_FAR)[1] + 18], [W(GATE_NEAR)[0] - 61, W(GATE_NEAR)[1] + 21]])} fill="#8e7254" />
      <path d={poly([[W(GATE_NEAR)[0] - 61, W(GATE_NEAR)[1] + 21], [W(GATE_NEAR)[0] - 62, W(GATE_NEAR)[1] + 6], W(GATE_NEAR, -2), [W(GATE_NEAR)[0], W(GATE_NEAR)[1] + 10]])} fill="#7a5e44" />
      <path d={line([[W(GATE_FAR)[0] - 46, W(GATE_FAR)[1] + 6], [W(GATE_NEAR)[0] - 62, W(GATE_NEAR)[1] + 6]])} stroke="#e8d6b4" strokeWidth={2.4} fill="none" />
    </g>
  );
};

/** the upper storey of the old brick house, seen over the wall, receding with the lane */
export const MediniLaneHouse: React.FC = () => {
  const uid = `mlh${useId().replace(/:/g, "")}`;
  /** u along the long face (0 far, 1 near), h from the hidden foot (0) to the roof line (1) */
  const P = (u: number, h: number): Pt => {
    const t = 0.36 + u * 0.36;
    return [470 + 1480 * t, 640 - (60 + 540 * t) * h];
  };
  const q = (u0: number, u1: number, h0: number, h1: number) => poly([P(u0, h0), P(u1, h0), P(u1, h1), P(u0, h1)]);
  const nx = P(1, 0)[0];
  const top = P(1, 1)[1];
  const win = (u: number, w: number, h0: number, h1: number) => (
    <g key={`${u}-${h0}`}>
      <path d={`M ${P(u - w, h0)} L ${P(u - w, h1)} Q ${P(u, h1 + 0.15)} ${P(u + w, h1)} L ${P(u + w, h0)} Z`} fill="#d3bd97" />
      <path d={`M ${P(u - w * 0.72, h0)} L ${P(u - w * 0.72, h1 - 0.01)} Q ${P(u, h1 + 0.1)} ${P(u + w * 0.72, h1 - 0.01)} L ${P(u + w * 0.72, h0)} Z`} fill="#3c2416" />
      <path d={q(u - w * 0.66, u - 0.004, h0 + 0.006, h1 - 0.01)} fill="#4f6048" />
      <path d={q(u + 0.004, u + w * 0.66, h0 + 0.006, h1 - 0.01)} fill="#43543e" />
      {[0.3, 0.55, 0.8].map((t) => <path key={t} d={line([P(u - w * 0.66, h0 + (h1 - h0) * t), P(u + w * 0.66, h0 + (h1 - h0) * t)])} stroke="#2c3a28" strokeWidth={2} />)}
      <path d={q(u - w * 1.15, u + w * 1.15, h0 - 0.022, h0)} fill="#e0ceaa" />
    </g>
  );
  return (
    <g>
      <defs>
        <pattern id={`${uid}-bond`} width="30" height="14" patternUnits="userSpaceOnUse" patternTransform="skewY(-9)">
          <rect width="30" height="14" fill="#b4724e" />
          <path d="M 0 0.5 H 30 M 0 7.5 H 30 M 7 0 V 7 M 22 7 V 14" stroke="#d3ab86" strokeWidth="1" opacity="0.65" />
        </pattern>
      </defs>
      {/* near end of the house, facing us */}
      <path d={`M ${nx} ${top} L ${nx + 300} ${top + 6} L ${nx + 300} 660 L ${nx} 660 Z`} fill="#c08058" />
      <path d={`M ${nx} ${top} L ${nx + 300} ${top + 6} L ${nx + 300} ${top + 30} L ${nx} ${top + 24} Z`} fill="#e0ceaa" />
      {[70, 190].map((dx) => (
        <g key={dx}>
          <path d={`M ${nx + dx - 34} 470 L ${nx + dx - 34} 330 Q ${nx + dx} 272 ${nx + dx + 34} 330 L ${nx + dx + 34} 470 Z`} fill="#d3bd97" />
          <path d={`M ${nx + dx - 24} 470 L ${nx + dx - 24} 334 Q ${nx + dx} 290 ${nx + dx + 24} 334 L ${nx + dx + 24} 470 Z`} fill="#43543e" />
        </g>
      ))}
      {/* long face */}
      <path d={q(0, 1, -0.2, 1)} fill={`url(#${uid}-bond)`} />
      <path d={q(0, 1, -0.2, 1)} fill="#5a2c18" opacity={0.08} />
      {[0.12, 0.34, 0.58, 0.83].map((u) => win(u, 0.058, 0.4, 0.65))}
      {/* lime cornices and the dentils under the roof */}
      <path d={q(-0.01, 1.02, 0.72, 0.755)} fill="#dcc9a4" />
      <path d={q(-0.01, 1.02, 0.7, 0.72)} fill="#7a3e28" opacity={0.65} />
      <path d={q(-0.01, 1.025, 0.89, 0.925)} fill="#e6d6b4" />
      <path d={q(-0.01, 1.025, 0.865, 0.89)} fill="#6a3220" opacity={0.65} />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={q(i / 24 + 0.008, i / 24 + 0.025, 0.84, 0.866)} fill="#dcc9a4" />)}
      {/* parapet */}
      <path d={q(0, 1, 0.925, 1.0)} fill="#a86444" />
      {Array.from({ length: 30 }, (_, i) => <path key={`b${i}`} d={q(i / 30 + 0.009, i / 30 + 0.023, 0.935, 0.988)} fill="#dcc9a4" />)}
      <path d={q(-0.012, 1.025, 0.992, 1.018)} fill="#e6d6b4" />
      {[0, 0.46, 1].map((u) => (
        <g key={u}>
          <path d={q(u - 0.016, u + 0.016, -0.1, 1.045)} fill="#bd7a52" />
          <path d={q(u - 0.024, u + 0.024, 1.04, 1.07)} fill="#e6d6b4" />
        </g>
      ))}
      {/* weather: worn plaster and damp */}
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = P(hash(i * 7), 0.36 + hash(i * 3 + 1) * 0.58);
        return <ellipse key={`w${i}`} cx={x} cy={y} rx={14 + hash(i) * 34} ry={8 + hash(i * 5) * 18} fill={i % 3 === 0 ? "#e0ceaa" : "#4a3a24"} opacity={0.17} />;
      })}
      {/* aerial veil: the house sits behind the wall */}
      <path d={q(-0.03, 1.03, -0.2, 1.08)} fill="#cfe0c8" opacity={0.2} />
      <path d={`M ${nx} ${top} L ${nx + 300} ${top + 6} L ${nx + 300} 660 L ${nx} 660 Z`} fill="#cfe0c8" opacity={0.14} />
    </g>
  );
};
