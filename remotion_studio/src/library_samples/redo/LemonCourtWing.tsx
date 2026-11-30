/**
 * The partial west wing of the Medinimandal vedic house, seen obliquely at the left of the lemon courtyard.
 * The verandah face recedes toward the back yard wall: brick plinth, deep round arches with shaded verandah
 * behind them, thick brick piers, cream lime bands, a projecting upper cornice with its shadow, small
 * upper windows and a weathered parapet. Same terracotta range as Sample 6; no second house.
 *
 * World coordinates. Every point is (screen x, height above the base line), projected toward one
 * vanishing point, so all level lines of the wing converge and the verticals stay vertical.
 */
import React from "react";
import { hash } from "../../cinematic/core/anim";

const VP = { x: 2100, y: 480 };
const X0 = -300;
const BASE = 505;
const kAt = (x: number) => (VP.x - x) / (VP.x - X0);
const P = (x: number, h: number): [number, number] => [x, VP.y + (BASE - h) * kAt(x)];
const pt = (x: number, h: number) => {
  const [a, b] = P(x, h);
  return `${a.toFixed(1)} ${b.toFixed(1)}`;
};
const quad = (xa: number, xb: number, h0: number, h1: number) => `M ${pt(xa, h0)} L ${pt(xb, h0)} L ${pt(xb, h1)} L ${pt(xa, h1)} Z`;

const NEAR_END = -760;
export const WING_END = 452;
const PLINTH = 66;
const SPRING = 352;
const BAND = 522;
const TOP = 752;

const ARCHES: Array<[number, number]> = [
  [-470, -208], [-130, 96], [166, 366],
];

/** arch opening from the plinth floor to a round crown, shifted by (dx, dh) for the inner reveal */
function archPath(a: number, b: number, rise: number, dx = 0, dh = 0) {
  const cx = (a + b) / 2;
  const rx = (b - a) / 2;
  const crown = Array.from({ length: 19 }, (_, i) => {
    const t = Math.PI * (1 - i / 18);
    return pt(cx + Math.cos(t) * rx + dx, SPRING + Math.sin(t) * rise + dh);
  });
  return `M ${pt(a + dx, PLINTH)} L ${crown.join(" L ")} L ${pt(b + dx, PLINTH)} Z`;
}

/** brick courses and staggered joints, following the perspective */
function courses(h0: number, h1: number, seed: number) {
  const out: React.ReactNode[] = [];
  let row = 0;
  for (let h = h0; h < h1; h += 15, row++) {
    out.push(<path key={`c${row}`} d={`M ${pt(NEAR_END, h)} L ${pt(WING_END, h)}`} stroke="#7a3a24" strokeWidth={1.3} opacity={0.38} />);
    let x = NEAR_END + (row % 2) * 21;
    let i = 0;
    while (x < WING_END) {
      const w = 42 * kAt(x);
      if (hash(seed + row * 37 + i) > 0.8) {
        out.push(<path key={`f${row}-${i}`} d={quad(x, Math.min(WING_END, x + w), h + 1, h + 14)} fill={hash(seed + row + i * 3) > 0.5 ? "#e0a074" : "#8e472c"} opacity={0.5} />);
      }
      out.push(<path key={`j${row}-${i}`} d={`M ${pt(x, h)} L ${pt(x, Math.min(h1, h + 15))}`} stroke="#7a3a24" strokeWidth={1.1} opacity={0.32} />);
      x += w;
      i++;
    }
  }
  return out;
}

export const LemonCourtWing: React.FC<{ uid?: string }> = ({ uid = "lcwing" }) => {
  const openings = ARCHES.map(([a, b]) => archPath(a, b, 108)).join(" ");
  const face = `${quad(NEAR_END, WING_END, 0, TOP)} ${openings}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-terra`} gradientUnits="userSpaceOnUse" x1={-400} y1={0} x2={452} y2={0}>
          <stop offset="0%" stopColor="#a95e3e" />
          <stop offset="60%" stopColor="#c27650" />
          <stop offset="100%" stopColor="#d99468" />
        </linearGradient>
        <linearGradient id={`${uid}-dark`} gradientUnits="userSpaceOnUse" x1={0} y1={440} x2={0} y2={940}>
          <stop offset="0%" stopColor="#2c170e" />
          <stop offset="55%" stopColor="#553120" />
          <stop offset="100%" stopColor="#84583a" />
        </linearGradient>
        <clipPath id={`${uid}-face`}>
          <path d={face} clipRule="evenodd" />
        </clipPath>
        {ARCHES.map(([a, b], i) => (
          <clipPath key={i} id={`${uid}-a${i}`}>
            <path d={archPath(a, b, 108)} />
          </clipPath>
        ))}
      </defs>

      {/* the end of the wing has thickness: a narrow turned corner where it meets the yard wall */}
      <path d={`M ${pt(WING_END, 0)} L ${WING_END + 26} ${P(WING_END, 0)[1] - 8} L ${WING_END + 26} ${P(WING_END, TOP)[1] + 12} L ${pt(WING_END, TOP)} Z`} fill="#8e4c32" />

      {/* verandah behind every arch: shade, back wall, an inner door, floor boards of light */}
      {ARCHES.map(([a, b], i) => {
        const w = b - a;
        return (
          <g key={i} clipPath={`url(#${uid}-a${i})`}>
            <path d={archPath(a, b, 108)} fill={`url(#${uid}-dark)`} />
            {/* back wall set deeper, lighter low down */}
            <path d={quad(a - 30, a + w * 0.72, PLINTH + 18, SPRING + 30)} fill="#6e442c" opacity={0.75} />
            <path d={quad(a - 30, a + w * 0.72, SPRING - 8, SPRING + 4)} fill="#b9a588" opacity={0.4} />
            {/* inner timber door, half open */}
            <path d={quad(a + w * 0.12, a + w * 0.5, PLINTH + 18, SPRING - 40)} fill="#4a2a16" />
            <path d={quad(a + w * 0.16, a + w * 0.3, PLINTH + 22, SPRING - 48)} fill="#1c0e07" />
            <path d={quad(a + w * 0.32, a + w * 0.47, PLINTH + 28, SPRING - 52)} fill="#6c4224" />
            <path d={`M ${pt(a + w * 0.395, PLINTH + 28)} L ${pt(a + w * 0.395, SPRING - 52)}`} stroke="#35190a" strokeWidth={2.4} />
            {/* verandah floor running back, catching the light */}
            <path d={`M ${pt(a - 10, PLINTH)} L ${pt(b + 10, PLINTH)} L ${pt(b - 24, PLINTH + 24)} L ${pt(a - 40, PLINTH + 24)} Z`} fill="#b98a62" />
            {/* the shade the arch throws inside */}
            <path d={archPath(a, b, 108)} fill="none" stroke="#1a0b05" strokeWidth={26} opacity={0.35} />
          </g>
        );
      })}

      {/* the face of the wing */}
      <path d={face} fill={`url(#${uid}-terra)`} fillRule="evenodd" />
      <g clipPath={`url(#${uid}-face)`}>
        {courses(0, TOP, 8)}
        {/* old lime patches and damp */}
        {[[-250, 470, 46, 20], [-168, 168, 34, 38], [128, 480, 22, 22], [410, 250, 24, 52], [30, 646, 66, 24], [-420, 610, 60, 30]].map(([x, h, rx, ry], i) => {
          const [px, py] = P(x, h);
          return <ellipse key={i} cx={px} cy={py} rx={rx * 0.8} ry={ry * 0.7} fill={i % 2 ? "#e9d5bb" : "#7c4028"} opacity={0.2} />;
        })}
        {[-300, -90, 150, 300, 420].map((x, i) => (
          <path key={i} d={`M ${pt(x, TOP - 34)} q ${3 + i} 28 -2 ${48 + hash(i + 4) * 40}`} fill="none" stroke="#5e2e1a" strokeWidth={4} opacity={0.28} strokeLinecap="round" />
        ))}
        {/* rising damp and moss along the foot */}
        <path d={quad(NEAR_END, WING_END, 0, 26)} fill="#4e4a24" opacity={0.28} />
      </g>

      {/* each arch: moulded ring, thickness on the far jamb, shaded near jamb */}
      {ARCHES.map(([a, b], i) => {
        const cx = (a + b) / 2;
        const rx = (b - a) / 2;
        const ring = Array.from({ length: 19 }, (_, j) => {
          const t = Math.PI * (1 - j / 18);
          return pt(cx + Math.cos(t) * (rx + 13), SPRING + Math.sin(t) * 126);
        });
        return (
          <g key={i}>
            <g clipPath={`url(#${uid}-a${i})`}>
              {/* reveal: the far jamb shows its inner face, lit by the sun */}
              <path d={`${archPath(a, b, 108)} ${archPath(a, b, 108, -26 * kAt(a), -4)}`} fillRule="evenodd" fill="#d8996e" />
            </g>
            <path d={`M ${ring.join(" L ")}`} fill="none" stroke="#e9d9bd" strokeWidth={13 * kAt(cx)} />
            <path d={`M ${ring.join(" L ")}`} fill="none" stroke="#8c4a30" strokeWidth={13 * kAt(cx)} strokeDasharray={`2 ${17 * kAt(cx)}`} opacity={0.55} />
            {[a, b].map((x) => (
              <g key={x}>
                <path d={quad(x - 24, x + 24, SPRING - 16, SPRING + 6)} fill="#ecdfc6" />
                <path d={quad(x - 24, x + 24, SPRING - 24, SPRING - 16)} fill="#5e2e1a" opacity={0.45} />
              </g>
            ))}
          </g>
        );
      })}

      {/* middle cornice: projecting lime band and the shade it throws */}
      <path d={quad(NEAR_END, WING_END + 8, BAND - 26, BAND)} fill="#2a1208" opacity={0.34} />
      <path d={quad(NEAR_END, WING_END + 16, BAND, BAND + 18)} fill="#d9c8a8" />
      <path d={quad(NEAR_END, WING_END + 22, BAND + 18, BAND + 30)} fill="#f4ead4" />
      {Array.from({ length: 34 }, (_, i) => {
        const x = -480 + i * 28;
        return x < WING_END ? <path key={i} d={quad(x, x + 11 * kAt(x), BAND - 11, BAND)} fill="#c69472" /> : null;
      })}

      {/* small upper windows with timber bars and a lime hood */}
      {([[-400, -326], [-214, -146], [-46, 16], [108, 164], [248, 298], [366, 410]] as Array<[number, number]>).map(([a, b], i) => (
        <g key={i}>
          <path d={quad(a - 9, b + 9, 572, 676)} fill="#e5d3b3" />
          <path d={quad(a, b, 580, 668)} fill="#2a160c" />
          <path d={quad(a, a + (b - a) * 0.2, 580, 668)} fill="#d8996e" opacity={0.55} />
          {[0.42, 0.62, 0.82].map((t) => <path key={t} d={`M ${pt(a + (b - a) * t, 580)} L ${pt(a + (b - a) * t, 668)}`} stroke="#8a5c34" strokeWidth={4} />)}
          <path d={quad(a - 16, b + 16, 678, 692)} fill="#f4ead4" />
          <path d={quad(a - 12, b + 12, 664, 678)} fill="#2a1208" opacity={0.3} />
          <path d={quad(a - 14, b + 14, 562, 572)} fill="#f4ead4" />
        </g>
      ))}

      {/* parapet cornice */}
      <path d={quad(NEAR_END, WING_END + 8, TOP - 44, TOP - 26)} fill="#2a1208" opacity={0.3} />
      <path d={quad(NEAR_END, WING_END + 20, TOP - 28, TOP - 8)} fill="#efe2c8" />
      <path d={quad(NEAR_END, WING_END + 8, TOP - 8, TOP + 20)} fill="#b36a46" />
      <path d={quad(NEAR_END, WING_END + 14, TOP + 20, TOP + 32)} fill="#d9c8a8" />
      <path d={`M ${pt(NEAR_END, TOP + 32)} L ${pt(WING_END + 14, TOP + 32)}`} stroke="#5e2e1a" strokeWidth={2.5} opacity={0.55} />
      {/* a young fig sprouting from the old parapet */}
      <g transform={`translate(${P(284, TOP + 28)[0]}, ${P(284, TOP + 28)[1]})`}>
        <path d="M 0 0 q 2 -16 -6 -26 M 0 -6 q 10 -8 16 -18" fill="none" stroke="#5c6a2c" strokeWidth={2.4} />
        {[[-9, -28, -30], [-1, -22, 20], [17, -25, 40], [8, -14, 70], [-12, -16, -70]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={8} ry={4.6} fill={i % 2 ? "#6c9440" : "#52782e"} transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>

      {/* plinth: its own brick face, lime coping, and two broad steps into the middle arch */}
      <path d={quad(NEAR_END, WING_END + 10, -4, PLINTH - 12)} fill="#97503a" />
      {courses(0, PLINTH - 16, 61)}
      <path d={quad(NEAR_END, WING_END + 16, PLINTH - 14, PLINTH + 1)} fill="#e6d6b8" />
      <path d={quad(NEAR_END, WING_END + 16, PLINTH - 22, PLINTH - 14)} fill="#3a1a0c" opacity={0.34} />
      {[0, 1, 2].map((i) => {
        const top = PLINTH - 2 - i * 22;
        const out = 20 + i * 22;
        const [a, b] = [-142, 108];
        const front = (x: number, h: number) => {
          const [px, py] = P(x, h);
          return `${(px + out * 0.55).toFixed(1)} ${(py + out * 0.62).toFixed(1)}`;
        };
        return (
          <g key={i}>
            <path d={`M ${pt(a, top)} L ${pt(b, top)} L ${front(b, top)} L ${front(a, top)} Z`} fill="#dcc6a2" />
            <path d={`M ${front(a, top)} L ${front(b, top)} L ${front(b, top - 20)} L ${front(a, top - 20)} Z`} fill="#a65a3e" />
            <path d={`M ${pt(b, top)} L ${front(b, top)} L ${front(b, top - 20)} L ${pt(b, top - 20)} Z`} fill="#c97e58" />
            <path d={`M ${front(a, top)} L ${front(b, top)}`} stroke="#f6ecd6" strokeWidth={3} />
          </g>
        );
      })}

      {/* life of the house: a brass pot on the step side and a folded mat on the verandah */}
      <g transform={`translate(${P(228, PLINTH + 6)[0]}, ${P(228, PLINTH + 6)[1]})`}>
        <ellipse cx={0} cy={1} rx={22} ry={5} fill="#2a1208" opacity={0.4} />
        <path d="M -9 -34 C -26 -28 -26 -4 -10 0 L 10 0 C 26 -4 26 -28 9 -34 L 8 -42 L 13 -47 L -13 -47 L -8 -42 Z" fill="#b8862e" />
        <path d="M 6 -32 C 18 -25 19 -9 9 -3" fill="none" stroke="#f4d27a" strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={0} cy={-47} rx={13} ry={3} fill="#e8c060" />
      </g>
    </g>
  );
};

/** base line of the wing, for grass and plants at its foot */
export const wingFoot = (x: number) => P(x, 0)[1];
