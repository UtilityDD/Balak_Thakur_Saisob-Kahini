/**
 * Near bank. A wet পঙ্করি (mud apron) sits on the river lip; grass begins
 * behind it. A worn path runs from the boy to the ghat.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { nearLip, TITASH } from "./geometry";

const X0 = -700;
const X1 = 3000;
const BOTTOM = 1180;



const TUFTS = [
  { x: 160, y: 1000 }, { x: 340, y: 1048 }, { x: 480, y: 990 },
  { x: 620, y: 1072 }, { x: 250, y: 1110 }, { x: 1400, y: 1004 },
  { x: 1560, y: 1056 }, { x: 1720, y: 992 }, { x: 1980, y: 1040 },
  { x: 2200, y: 1008 }, { x: 1340, y: 1116 }, { x: 1680, y: 1124 },
];

const fmt = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** Grass edge, pulled back from the water so the pankori shows. */
const grassLip = () => {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= 28; i++) {
    const u = i / 28;
    const p = nearLip(u);
    const bite = noise2D("titash-grass", u * 4.2, 0.6) * 7 + (hash(i * 5 + 2) - 0.5) * 5;
    pts.push({ x: p.x, y: p.y + 42 + bite });
  }
  return pts;
};

/** Wet mud apron: from a little into the river to the grass edge. */
const pankoriBand = () => {
  const water: { x: number; y: number }[] = [];
  const grass: { x: number; y: number }[] = [];
  for (let i = 0; i <= 36; i++) {
    const u = i / 36;
    const p = nearLip(u);
    const dig = noise2D("titash-pank", u * 5.1, 1.2) * 10 + (hash(i * 9) - 0.5) * 8;
    water.push({ x: p.x, y: p.y - 18 + dig });
    const gBite = noise2D("titash-grass", u * 4.2, 0.6) * 7 + (hash(i * 5 + 2) - 0.5) * 5;
    grass.push({ x: p.x, y: p.y + 42 + gBite });
  }
  const fwd = water.map((p) => fmt(p.x, p.y)).join(" L ");
  const back = [...grass].reverse().map((p) => fmt(p.x, p.y)).join(" L ");
  return `M ${fwd} L ${back} Z`;
};

/** Soft wet pools on the pankori. */
const puddles = () => {
  const out: { x: number; y: number; rx: number; ry: number }[] = [];
  for (let i = 0; i < 14; i++) {
    const u = 0.06 + i * 0.065 + hash(i * 11) * 0.02;
    const p = nearLip(u);
    out.push({
      x: p.x + (hash(i * 3) - 0.5) * 30,
      y: p.y + 4 + hash(i * 7) * 14,
      rx: 18 + hash(i) * 28,
      ry: 5 + hash(i + 4) * 6,
    });
  }
  return out;
};


/** Receding short blades: rows get denser, taller and darker toward the camera; no ellipses, no hedge. */
const Blades: React.FC = () => (
  <g>
    {Array.from({ length: 900 }, (_, i) => {
      const k = hash(i * 3 + 1);
      const y = 944 + Math.pow(k, 0.8) * 240;
      const near = (y - 944) / 240;
      const x = -300 + hash(i * 7 + 2) * 2700;
      const h = 6 + near * 20 + hash(i + 9) * 6;
      const lean = (hash(i * 5 + 4) - 0.5) * (6 + near * 8);
      const tone = hash(i * 11 + 6);
      const col = tone < 0.33 ? "#3f7a2a" : tone < 0.66 ? "#5e9a38" : "#a4cf68";
      return <path key={i} d={`M ${x.toFixed(1)} ${y.toFixed(1)} q ${(lean * 0.3).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}`} fill="none" stroke={col} strokeWidth={0.9 + near * 1.3} strokeLinecap="round" opacity={0.55 + near * 0.3} />;
    })}
  </g>
);

export const TitashNearGround: React.FC = () => {
  const top = grassLip();
  const grass = `M ${fmt(X0, top[0].y)} L ${top.map((p) => fmt(p.x, p.y)).join(" L ")} L ${fmt(X1, top[top.length - 1].y)} L ${X1} ${BOTTOM} L ${X0} ${BOTTOM} Z`;
  const boy = TITASH.boy;
  return (
    <g>
      {/* পঙ্করি: wet clay between the river and the grass */}
      <path d={pankoriBand()} fill="#7a5a38" />
      <path d={pankoriBand()} fill="#5a3c24" opacity={0.45} transform="translate(0 10)" />
      {puddles().map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={i % 3 ? "#3a4a38" : "#2a3830"} opacity={0.35 + hash(i) * 0.2} />
      ))}
      {/* wet dark line where mud meets water */}
      {Array.from({ length: 20 }, (_, i) => {
        const u0 = i / 20;
        const u1 = (i + 1) / 20;
        const a = nearLip(u0);
        const b = nearLip(u1);
        const dig = noise2D("titash-pank", u0 * 5.1, 1.2) * 8;
        return (
          <path
            key={i}
            d={`M ${a.x.toFixed(1)} ${(a.y - 18 + dig).toFixed(1)} L ${b.x.toFixed(1)} ${(b.y - 18 + dig * 0.6).toFixed(1)}`}
            fill="none"
            stroke="#1c1810"
            strokeWidth={3.2}
            opacity={0.45}
            strokeLinecap="round"
          />
        );
      })}
      {/* grass behind the pankori */}
      <path d={grass} fill="#6fa044" />
      <path d={grass} fill="#8fbf5c" opacity={0.55} transform="translate(0 70)" />
      {top.filter((_, i) => i % 2 === 0).map((p, i) => (
        <path
          key={i}
          d={`M ${p.x.toFixed(1)} ${p.y.toFixed(1)} q ${(hash(i * 3) - 0.5) * 8} -10 ${(hash(i * 7) - 0.4) * 6} ${(-14 - hash(i) * 12).toFixed(1)}`}
          fill="none"
          stroke={i % 3 ? "#3f6a28" : "#6a9a40"}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      ))}
      <Blades />
      <ellipse cx={boy.x + 8} cy={boy.y + 10} rx={48} ry={12} fill="#8d6a40" opacity={0.22} />
      {TUFTS.map((t, i) => (
        <path
          key={`b${i}`}
          d={`M ${t.x} ${t.y} q ${(hash(i * 3) - 0.5) * 10} ${-12 - hash(i) * 16} ${(hash(i * 7) - 0.4) * 8} ${(-22 - hash(i + 1) * 18).toFixed(1)}`}
          fill="none"
          stroke={i % 3 ? "#3f6a28" : "#7aaa48"}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};
