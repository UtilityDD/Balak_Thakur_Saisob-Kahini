/**
 * KachariLife — yard dressing and the veranda cast for the Krishnanagar kachari.
 * SVG props, one sparrow, and the three people. Architecture and photo cut-outs stay out.
 *
 * `y` is the yard line (the same line KachariArch uses). Prop bases sit on it.
 * Balak and Surendra stand on the veranda, 64px above that line (the arch sill).
 * The arch origin is world x = 80. The chair in the arch occupies world x 666–762;
 * its seat is 92px above the veranda, and the clerk sits on that board.
 * The door opening is world x 840–990. Veranda columns are at
 * world x 600, 1124, 1348 and 1572.
 *
 *   jaba          world x 118 and 1872, crown sways ≤ 1.8°
 *   marigold      world x 300, plant sways ≤ 1.8° (the clay rim stays still)
 *   palm mat      world x 500, on the ground (centre 8px in front of the line)
 *   ledger bundle world x 534, lying on the mat
 *   clay pots     world x 640
 *   brass loti    world x 724, in the yard in front of the plinth
 *   standing boy  world x 1048, just right of the door, clear of the chair
 *   seated man    world x 714, cross-legged on the chair seat, not on the floor
 *   standing man  world x 1484, between the columns at 1348 and 1572
 *   sparrow       world x 400, hops on the open yard
 *   jui           world x 1784
 *   shiuli        world x 1624
 *
 * There is no door and no masonry step here. Those belong to KachariArch.
 * Seed 41 is the kachari yard seed (ridge / pale / dense use 41 / 42 / 43).
 */
import { useId, type FC } from "react";
import { hash, lerp, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import {
  EP05R_CAST,
  EP05R_GESTURES,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05StandingBalak,
} from "../../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";
import { ROOM_K } from "../SvgRooms";
import { JuiShrub, ShiuliShrub } from "../VillageYardLife";

const INK = "#3A2618";

/** World x of each prop. Bases are on the ground line. */
const AT = {
  jabaL: 118,
  mariL: 300,
  mat: 500,
  ledger: 534,
  pots: 640,
  loti: 724,
  boy: 1048,
  seated: 714,
  standing: 1484,
  sparrow: 400,
  juiR: 1784,
  shiuliR: 1624,
  jabaR: 1872,
} as const;

/** Veranda floor. Matches KachariArch: 64px above the yard origin. */
const VERANDA_Y = -64;
/** Top of the office-chair seat. The board in KachariArch is 92px above the sill. */
const CHAIR_SEAT_Y = VERANDA_Y - 92 + 24;

/**
 * Plant breath in degrees. sin is ±1 and noise1 is ±1, so the raw sum stays
 * inside ±1.5; the clamp is the guarantee that foliage never passes 1.8°.
 */
function breathDeg(f: number, seed: number): number {
  const raw = 1.05 * Math.sin(f * 0.027 + seed * 0.61) + 0.45 * noise1(f * 0.02, seed + 4);
  if (raw > 1.8) return 1.8;
  if (raw < -1.8) return -1.8;
  return raw;
}

/** Extra lean on a single flower head. Nested under breathDeg, the sum stays under 2°. */
function headDeg(f: number, seed: number): number {
  return 0.32 * Math.sin(f * 0.041 + seed * 1.7);
}

const ClayVessel: FC<{
  kind: "kolshi" | "handi";
  uid: string;
  water?: boolean;
  slip?: boolean;
}> = ({ kind, uid, water, slip }) => {
  const tall = kind === "kolshi";
  const body = tall
    ? "M -8 -48 C -8 -40 -18 -36 -18 -20 C -18 -6 -10 0 0 0 C 10 0 18 -6 18 -20 C 18 -36 8 -40 8 -48 Z"
    : "M -7 -28 C -9 -22 -24 -20 -24 -11 C -24 -2 -13 0 0 0 C 13 0 24 -2 24 -11 C 24 -20 9 -22 7 -28 Z";
  const rimY = tall ? -49 : -29;
  const rimRx = tall ? 10 : 13;
  const mouthRx = tall ? 6.2 : 8.4;
  return (
    <g>
      <ellipse cx={1} cy={3} rx={tall ? 16 : 22} ry={3.2} fill="#2a1a0c" opacity={0.22} />
      <path d={body} fill={`url(#${uid}-clay)`} stroke={INK} strokeWidth={0.9} strokeLinejoin="round" />
      <path
        d={tall
          ? "M 1 -44 C 8 -38 14 -28 14 -18 C 14 -8 8 -2 1 0 C 10 -4 13 -12 13 -20 C 13 -32 7 -40 1 -44 Z"
          : "M 2 -24 C 10 -20 18 -16 18 -10 C 18 -4 10 -1 2 0 C 12 -3 16 -8 16 -12 C 16 -18 8 -22 2 -24 Z"}
        fill="#8d3e1c"
        opacity={0.32}
      />
      <path
        d={tall ? "M -13 -30 C -8 -36 -2 -38 3 -36" : "M -16 -16 C -8 -20 -2 -20 4 -18"}
        stroke="#f0b07a"
        strokeWidth={tall ? 2.4 : 2}
        fill="none"
        strokeLinecap="round"
        opacity={0.7}
      />
      {slip && (
        <path
          d={tall ? "M -16 -24 C -6 -20 6 -20 16 -24" : "M -20 -14 C -8 -11 8 -11 20 -14"}
          stroke="#f6f1e6"
          strokeWidth={2.3}
          fill="none"
          strokeLinecap="round"
          opacity={0.72}
        />
      )}
      <path
        d={tall ? "M -16 -16 C -6 -12 6 -12 16 -16" : "M -20 -8 C -8 -5 8 -5 20 -8"}
        stroke="#7a3818"
        strokeWidth={1}
        fill="none"
        opacity={0.4}
      />
      <ellipse cx={0} cy={rimY} rx={rimRx} ry={tall ? 3 : 3.4} fill="#8d3e1c" stroke={INK} strokeWidth={0.7} />
      <ellipse cx={0} cy={rimY - 1.1} rx={mouthRx} ry={tall ? 1.7 : 2} fill={water ? "#1a3344" : "#3a2214"} />
      {water && (
        <ellipse cx={-2} cy={rimY - 1.5} rx={2.4} ry={0.55} fill="#d5e8f2" opacity={0.45} />
      )}
    </g>
  );
};

/** Three kept clay pots: a full kolshi, a lime-banded kolshi, a wide handi. */
const ClayPotCluster: FC<{ seed: number; uid: string }> = ({ seed, uid }) => {
  const lean = (hash(seed + 2) - 0.5) * 2.2;
  return (
    <g>
      <ellipse cx={4} cy={4} rx={58} ry={7} fill="#2a1a0c" opacity={0.16} />
      <g transform={`translate(-4, -3) scale(0.84) rotate(${lean.toFixed(2)})`}>
        <ClayVessel kind="kolshi" uid={uid} slip />
      </g>
      <g transform="translate(-30, 0) scale(0.96)">
        <ClayVessel kind="handi" uid={uid} />
      </g>
      <g transform={`translate(28, 0) rotate(${(-lean).toFixed(2)})`}>
        <ClayVessel kind="kolshi" uid={uid} water />
      </g>
    </g>
  );
};

/** Woven tal-leaf chattai. (0, 0) is the ground under the middle of the mat. */
const PalmLeafMat: FC<{ seed: number }> = ({ seed }) => {
  const w = 226;
  const d = 58;
  const hw = w / 2;
  const back = hw * 0.86;
  const y0 = -d * 0.42;
  const y1 = d * 0.58;
  const ribs = 18;
  return (
    <g>
      <ellipse cx={2} cy={y1 + 1} rx={hw * 0.9} ry={5} fill="#2a1a0c" opacity={0.18} />
      <path d={`M ${-back} ${y0} L ${back} ${y0} L ${hw} ${y1} L ${-hw} ${y1} Z`} fill="#e4cc8e" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
      {Array.from({ length: ribs }, (_, i) => {
        const u0 = i / ribs;
        const u1 = (i + 1) / ribs;
        const x0b = lerp(-back, back, u0);
        const x1b = lerp(-back, back, u1);
        const x0f = lerp(-hw, hw, u0);
        const x1f = lerp(-hw, hw, u1);
        const tone = ["#d7bc78", "#edd9a4", "#c9a45e", "#e7d3a0"][i % 4];
        return (
          <path
            key={i}
            d={`M ${x0b} ${y0 + 1.5} L ${x1b} ${y0 + 1.5} L ${x1f} ${y1 - 1.5} L ${x0f} ${y1 - 1.5} Z`}
            fill={tone}
            opacity={0.92}
          />
        );
      })}
      {Array.from({ length: 7 }, (_, row) => {
        const t = 0.16 + row * 0.11;
        const y = lerp(y0, y1, t);
        const xL = lerp(-back, -hw, t);
        const xR = lerp(back, hw, t);
        const span = xR - xL;
        return (
          <g key={row}>
            {Array.from({ length: 8 }, (_, k) => {
              const a = 0.06 + k * 0.11;
              const b = a + 0.045;
              return (
                <line
                  key={k}
                  x1={xL + span * a}
                  y1={y}
                  x2={xL + span * b}
                  y2={y + 1.2}
                  stroke="#f4e6c0"
                  strokeWidth={0.8}
                  opacity={0.55}
                />
              );
            })}
          </g>
        );
      })}
      <path d={`M ${-back} ${y0} L ${back} ${y0} L ${hw} ${y1} L ${-hw} ${y1} Z`} fill="none" stroke="#7a5a30" strokeWidth={2.4} strokeLinejoin="round" />
      <path d={`M ${-hw + 10} ${y1 - 3.5} L ${hw - 12} ${y1 - 4.5}`} stroke="#f7ebc4" strokeWidth={1.4} opacity={0.75} />
      {Array.from({ length: 11 }, (_, i) => {
        const t = (i + 0.5) / 11;
        const x = lerp(-hw + 14, hw - 14, t);
        const y = lerp(y1 - 2, y1 - 3, t);
        return <line key={i} x1={x} y1={y - 5} x2={x + 0.6} y2={y} stroke="#5c4124" strokeWidth={0.7} opacity={0.6} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const t = (i + 0.35) / 10;
        const x = lerp(-hw + 18, hw - 16, t);
        const len = 5 + hash(seed + i * 1.7) * 7;
        const lean = (hash(seed * 2 + i * 3.3) - 0.5) * 7;
        return (
          <path
            key={i}
            d={`M ${x} ${y1} Q ${x + lean} ${y1 + len * 0.55} ${x + lean * 0.45} ${y1 + len}`}
            stroke={i % 2 ? "#c6a45c" : "#a88440"}
            strokeWidth={1.15}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      <path
        d={`M ${-hw + 1} ${y1 - 1} L ${-hw + 28} ${y1 - 2} L ${-hw + 12} ${y1 - 16} Z`}
        fill="#b48a46"
        stroke={INK}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />
      <path d={`M ${-hw + 10} ${y1 - 11} L ${-hw + 22} ${y1 - 4}`} stroke="#e4cc8e" strokeWidth={0.7} opacity={0.7} />
    </g>
  );
};

/** Tied daftar: two cloth-bound quires, page edges, jute cross and a knot. */
const LedgerBundle: FC<{ seed: number }> = ({ seed }) => {
  const lean = (hash(seed + 5) - 0.5) * 3;
  return (
    <g transform={`rotate(${lean.toFixed(2)})`}>
      <ellipse cx={4} cy={16} rx={44} ry={6} fill="#2a1a0c" opacity={0.2} />
      <path d="M -28 8 L 36 6 L 42 16 L -22 18 Z" fill="#8f3028" stroke={INK} strokeWidth={0.7} strokeLinejoin="round" />
      <path d="M -34 2 L 32 0 L 40 10 L -26 12 Z" fill="#e7dcc4" stroke={INK} strokeWidth={0.65} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={-30 + i * 0.3} y1={4.2 + i * 1.35} x2={36} y2={2.6 + i * 1.35} stroke="#c4b496" strokeWidth={0.55} />
      ))}
      <path d="M -40 -8 L 28 -11 L 36 3 L -32 6 Z" fill="#9d342c" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
      <path d="M -36 -6 L 16 -8.2" stroke="#d47068" strokeWidth={1.5} opacity={0.5} strokeLinecap="round" />
      <path d="M 20 -11 L 40 -6 L 38 2 L 16 -1 Z" fill="#f4ead2" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
      <path d="M 24 -7.2 L 36 -5.2" stroke="#4a3428" strokeWidth={0.5} opacity={0.65} />
      <path d="M 23 -4.2 L 35 -2.4" stroke="#4a3428" strokeWidth={0.5} opacity={0.5} />
      <path d="M 22 -1.4 L 33 0.2" stroke="#4a3428" strokeWidth={0.45} opacity={0.4} />
      <path d="M -6 -10 L 2 8" stroke="#c2a36a" strokeWidth={1.7} strokeLinecap="round" />
      <path d="M -30 -1 L 24 -3.5" stroke="#c2a36a" strokeWidth={1.7} strokeLinecap="round" />
      <circle cx={-2} cy={-1.5} r={2.3} fill="#a88858" stroke={INK} strokeWidth={0.45} />
      <path d="M -2 0.4 L -12 8" stroke="#b89860" strokeWidth={1.15} fill="none" strokeLinecap="round" />
      <path d="M -1 0.2 L 6 9" stroke="#b89860" strokeWidth={1.05} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Bengal brass loti: round belly, short neck, everted lip, loop handle. */
const BrassLoti: FC<{ uid: string }> = ({ uid }) => (
  <g>
    <ellipse cx={0} cy={8} rx={18} ry={4} fill="#1a3340" opacity={0.1} />
    <ellipse cx={1} cy={3} rx={15} ry={3.2} fill="#2a1a0c" opacity={0.22} />
    <path
      d="M -14 0 C -17 -4 -18 -14 -15 -24 C -13 -32 -8 -36 -6 -40 L -5 -44 C -13 -46 -12 -52 -2 -53 L 8 -53 C 16 -52 15 -46 8 -44 L 7 -40 C 12 -36 18 -30 17 -20 C 16 -10 15 -4 13 0 C 7 4 -7 4 -14 0 Z"
      fill={`url(#${uid}-brass)`}
      stroke={INK}
      strokeWidth={0.85}
      strokeLinejoin="round"
    />
    <path
      d="M 2 -48 C 8 -44 13 -34 13 -22 C 13 -12 8 -4 2 0 C 10 -6 12 -16 12 -26 C 12 -38 6 -46 2 -48 Z"
      fill="#6e5428"
      opacity={0.28}
    />
    <path d="M -11 -34 C -7 -42 -1 -46 3 -44" stroke="#f6e2a8" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M -13 -18 C -4 -14 6 -14 14 -18" stroke="#6e5428" strokeWidth={1.1} fill="none" opacity={0.55} />
    <path d="M -12 -10 C -4 -7 6 -7 13 -10" stroke="#f0d48a" strokeWidth={0.7} fill="none" opacity={0.4} />
    <ellipse cx={3} cy={-53.2} rx={9} ry={2.5} fill="#8a6424" stroke={INK} strokeWidth={0.7} />
    <ellipse cx={3} cy={-54.2} rx={5.6} ry={1.45} fill="#241c10" />
    <ellipse cx={1.2} cy={-54.6} rx={2.2} ry={0.45} fill="#f6e2a8" opacity={0.55} />
    <path d="M 12 -26 C 26 -28 28 -44 14 -46" stroke="#c4923c" strokeWidth={3.1} fill="none" strokeLinecap="round" />
    <path d="M 13 -30 C 22 -32 23 -42 15 -43" stroke="#f3d78a" strokeWidth={0.9} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

const MarigoldPom: FC<{ r: number }> = ({ r }) => (
  <g>
    {Array.from({ length: 12 }, (_, k) => (
      <ellipse
        key={k}
        cx={0}
        cy={-r * 0.62}
        rx={r * 0.36}
        ry={r * 0.78}
        fill={k % 2 ? "#f0c24a" : "#f6d56a"}
        stroke="#a86a14"
        strokeWidth={0.35}
        strokeOpacity={0.45}
        transform={`rotate(${k * 30})`}
      />
    ))}
    {Array.from({ length: 8 }, (_, k) => (
      <ellipse
        key={`in-${k}`}
        cx={0}
        cy={-r * 0.4}
        rx={r * 0.26}
        ry={r * 0.52}
        fill={k % 2 ? "#e09420" : "#f0a828"}
        transform={`rotate(${k * 45 + 18})`}
      />
    ))}
    <circle r={r * 0.28} fill="#c45a14" />
    <circle cx={-r * 0.08} cy={-r * 0.08} r={r * 0.1} fill="#e8a040" opacity={0.8} />
  </g>
);

/** Marigold in a clay rim. The rim stays planted; only the stems sway. */
const MarigoldClump: FC<{ f: number; seed: number; s?: number; uid: string }> = ({ f, seed, s = 1, uid }) => {
  const deg = breathDeg(f, seed);
  const stems = [
    { x: -8, h: 34, bloom: 7.2 },
    { x: 1, h: 46, bloom: 8.4 },
    { x: 9, h: 30, bloom: 6.2 },
  ];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={3} rx={20} ry={4} fill="#2a1a0c" opacity={0.2} />
      <path d="M -15 0 C -16 -6 -12 -16 0 -17 C 12 -16 16 -6 15 0 Z" fill={`url(#${uid}-clay)`} stroke={INK} strokeWidth={0.75} />
      <ellipse cx={0} cy={-17} rx={13} ry={3} fill="#6e381c" stroke={INK} strokeWidth={0.55} />
      <ellipse cx={0} cy={-18} rx={9} ry={1.8} fill="#3a2414" />
      <path d="M -10 -8 C -4 -12 4 -12 10 -8" stroke="#f0b07a" strokeWidth={1.4} fill="none" opacity={0.6} strokeLinecap="round" />
      <g transform={`rotate(${deg.toFixed(2)} 0 -17)`}>
        {stems.map((st, i) => (
          <g key={i}>
            <path
              d={`M ${st.x * 0.3} -17 Q ${st.x * 0.7} ${-17 - st.h * 0.55} ${st.x} ${-17 - st.h}`}
              stroke="#3d7a32"
              strokeWidth={1.5}
              fill="none"
              strokeLinecap="round"
            />
            <ellipse
              cx={st.x - 6}
              cy={-17 - st.h * 0.45}
              rx={6}
              ry={3.2}
              fill={i % 2 ? "#2f6a32" : "#4a8a3c"}
              transform={`rotate(${-28 + i * 12} ${st.x - 6} ${-17 - st.h * 0.45})`}
            />
            <g transform={`translate(${st.x} ${-19 - st.h}) rotate(${headDeg(f, seed + i).toFixed(2)})`}>
              <MarigoldPom r={st.bloom} />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
};

/** Trimmed jaba shrub. Lower stems stay planted; the crown sways from their tops. */
const JabaShrub: FC<{ f: number; seed: number; s?: number }> = ({ f, seed, s = 1 }) => {
  const deg = breathDeg(f, seed + 1);
  const blooms = [0, 1, 2, 3, 4].map((i) => {
    const h1 = hash(seed * 3.1 + i * 5.7);
    const h2 = hash(seed * 1.9 + i * 8.3);
    const ang = i * 1.15 + h1 * 0.8;
    const rr = 22 + h2 * 40;
    return {
      x: Math.cos(ang) * rr,
      y: -150 + Math.sin(ang) * rr * 0.55,
      r: 9 + h2 * 4,
      rot: h1 * 70,
    };
  });
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={5} rx={62} ry={9} fill="#1e2a12" opacity={0.2} />
      <ellipse cx={0} cy={1} rx={28} ry={5} fill="#4a3424" opacity={0.28} />
      {[-24, -10, 2, 14, 28].map((x, i) => (
        <path
          key={i}
          d={`M ${(x * 0.2).toFixed(1)} 0 Q ${(x * 0.35).toFixed(1)} -22 ${(x * 0.45).toFixed(1)} -40`}
          stroke={i % 2 ? "#5a4030" : "#6a4c38"}
          strokeWidth={3.6 - Math.abs(i - 2) * 0.3}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <g transform={`rotate(${deg.toFixed(2)} 0 -40)`}>
        {[-24, -10, 2, 14, 28].map((x, i) => (
          <path
            key={`up-${i}`}
            d={`M ${(x * 0.45).toFixed(1)} -40 Q ${(x * 0.75).toFixed(1)} -78 ${(x * 0.92).toFixed(1)} -118`}
            stroke={i % 2 ? "#5a4030" : "#6a4c38"}
            strokeWidth={2.6 - Math.abs(i - 2) * 0.2}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <ellipse cx={-8} cy={-138} rx={74} ry={50} fill="#245628" />
        <ellipse cx={-40} cy={-112} rx={36} ry={28} fill="#1e4a22" />
        <ellipse cx={38} cy={-116} rx={34} ry={26} fill="#2a5c2c" />
        <ellipse cx={6} cy={-168} rx={32} ry={24} fill="#2f6834" />
        {Array.from({ length: 18 }, (_, i) => {
          const h = hash(seed * 1.7 + i * 4.3);
          const ang = i * 0.72 + h * 1.4;
          const rr = 26 + h * 48;
          const lx = Math.cos(ang) * rr * 0.95;
          const ly = -142 + Math.sin(ang) * rr * 0.58;
          const rot = (ang * 180) / Math.PI + (h - 0.5) * 30;
          const len = 15 + h * 12;
          return (
            <g key={i} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
              <path
                d={`M 0 0 C ${len * 0.42} ${-len * 0.2} ${len * 0.82} ${-len * 0.06} ${len} 0 C ${len * 0.82} ${len * 0.1} ${len * 0.4} ${len * 0.2} 0 0 Z`}
                fill={i % 2 ? "#2c6a30" : "#3e823c"}
                stroke="#1c3c18"
                strokeWidth={0.4}
                strokeOpacity={0.4}
              />
              <path d={`M 1 0 L ${(len * 0.8).toFixed(1)} 0`} stroke="#1e4a20" strokeWidth={0.4} opacity={0.4} />
            </g>
          );
        })}
        {blooms.map((b, i) => (
          <g key={i} transform={`rotate(${headDeg(f, seed + i + 3).toFixed(2)} ${b.x.toFixed(1)} ${b.y.toFixed(1)})`}>
            <GhibliJabaBlossom x={b.x} y={b.y} r={b.r} rot={b.rot} />
          </g>
        ))}
        {[
          { x: -52, y: -108 },
          { x: 48, y: -124 },
        ].map((bud, i) => (
          <g key={i} transform={`translate(${bud.x} ${bud.y}) rotate(${i === 0 ? -18 : 14})`}>
            <path d="M 0 2 C -3.2 0 -3.4 -8 0 -12 C 3.4 -8 3.2 0 0 2 Z" fill="#b42838" stroke="#6b1218" strokeWidth={0.4} />
            <path d="M -3 1 C -1 -2 1 -2 3 1 C 1 3 -1 3 -3 1 Z" fill="#2f6a32" />
          </g>
        ))}
      </g>
    </g>
  );
};

export const KachariLife: FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 41 }) => {
  const uid = `kcl${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e8945a" />
          <stop offset="42%" stopColor="#c4622e" />
          <stop offset="100%" stopColor="#8d3e1c" />
        </linearGradient>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6e2a8" />
          <stop offset="38%" stopColor="#d4a44a" />
          <stop offset="100%" stopColor="#8a6424" />
        </linearGradient>
      </defs>

      <g transform={`translate(0 ${y})`}>
        <g transform={`translate(${AT.jabaL} 0)`}>
          <JabaShrub f={f} seed={seed} s={0.96} />
        </g>
        <g transform={`translate(${AT.jabaR} 0)`}>
          <JabaShrub f={f} seed={seed + 8} s={0.84} />
        </g>

        <g transform={`translate(${AT.mariL} 0)`}>
          <MarigoldClump f={f} seed={seed + 2} s={1.08} uid={uid} />
        </g>
        <JuiShrub x={AT.juiR} y={0} s={0.9} f={f} seed={seed + 4} />
        <ShiuliShrub x={AT.shiuliR} y={0} s={0.86} f={f} seed={seed + 6} />

        <g transform={`translate(${AT.mat} 8)`}>
          <PalmLeafMat seed={seed + 3} />
        </g>
        <g transform={`translate(${AT.ledger} 6)`}>
          <LedgerBundle seed={seed + 1} />
        </g>
        <g transform={`translate(${AT.pots} 0)`}>
          <ClayPotCluster seed={seed} uid={uid} />
        </g>
        <g transform={`translate(${AT.loti} 0)`}>
          <BrassLoti uid={uid} />
        </g>

        <ellipse cx={AT.mariL + 22} cy={7} rx={4.2} ry={1.6} fill="#e2a030" transform={`rotate(-18 ${AT.mariL + 22} 7)`} />
        <ellipse cx={AT.mariL - 26} cy={9} rx={3.4} ry={1.3} fill="#f0c24a" transform={`rotate(20 ${AT.mariL - 26} 9)`} />
        <ellipse cx={AT.jabaL + 46} cy={6} rx={5.2} ry={2.1} fill="#c43838" transform={`rotate(-26 ${AT.jabaL + 46} 6)`} />
        <ellipse cx={AT.jabaR - 40} cy={7} rx={4.4} ry={1.8} fill="#d24a42" transform={`rotate(18 ${AT.jabaR - 40} 7)`} />

        {/* Clerk on the chair (world x 666–762). Balak and Surendra stay on the veranda. */}
        <Ep05StandingBalak
          x={AT.boy}
          y={VERANDA_Y}
          s={EP05R_SCALE.standingBalak.s * ROOM_K}
          f={f}
          lifeF={f}
          zoom={1}
        />
        <ellipse cx={AT.seated} cy={CHAIR_SEAT_Y + 2} rx={56} ry={6} fill="#1a1008" opacity={0.34} />
        <Ep05Person
          cast={EP05R_CAST.seniorClerk}
          seated
          sitStyle="crossLegged"
          x={AT.seated}
          y={CHAIR_SEAT_Y}
          scale={ROOM_K}
          f={f}
          lifeF={f}
          light={EP05R_LIGHT.afternoon}
          acting={() => ({ ...EP05R_GESTURES.seniorClerkWrite, bodyTurn: -0.2 })}
        />
        {/* front edge of the chair's seat board, drawn over his folded legs: he sits on it */}
        <rect x={668} y={CHAIR_SEAT_Y - 3} width={94} height={12} rx={1.5} fill="#7a5434" />
        <rect x={668} y={CHAIR_SEAT_Y - 3} width={94} height={2.4} fill="#e6c898" opacity={0.6} />
        <rect x={668} y={CHAIR_SEAT_Y + 8} width={94} height={2} fill="#3a2414" opacity={0.5} />
        <rect x={672} y={CHAIR_SEAT_Y + 10} width={86} height={5} fill="#2a1c10" opacity={0.22} />
        <Ep05Person
          cast={EP05R_CAST.surendra}
          x={AT.standing}
          y={VERANDA_Y}
          scale={ROOM_K}
          f={f}
          lifeF={f}
          light={EP05R_LIGHT.afternoon}
          acting={() => ({ bodyTurn: -0.16, smile: 0.12 })}
        />
      </g>

      <Sparrow x={AT.sparrow} y={y} s={1.15} lifeF={f} seed={seed + 7} flip auto grain />
    </g>
  );
};
