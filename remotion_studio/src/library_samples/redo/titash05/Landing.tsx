/**
 * Village gayali landing: no steps. A soft worn earth trail from the yard
 * into the পঙ্করি, with a mooring post and a rope to the ferry.
 */
import React from "react";
import { hash } from "../../../cinematic/core/anim";
import { GrassTuft } from "../../SampleNature";
import { nearLip, TITASH, uAt } from "./geometry";
import { mooringPost } from "./Boat";


/** hut steps (430, 925) -> down and round -> wet mud by the post */
const P0 = { x: 440, y: 930 }, P1 = { x: 520, y: 1040 }, P2 = { x: 940, y: 1080 }, P3 = { x: 1150, y: 934 };
const ROUTE = `M ${P0.x} ${P0.y} C ${P1.x} ${P1.y}, ${P2.x} ${P2.y}, ${P3.x} ${P3.y}`;
const pathW = (y: number) => 22 + Math.max(0, y - 930) * 0.6;
/** closed outline of the path, grown by `grow` px each side */
const outline = (grow: number) => {
  const A: string[] = [];
  const B: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const p = routePoint(t);
    const n = ((p.a + 90) * Math.PI) / 180;
    const taper = Math.min(1, t * 5, (1 - t) * 4);
    const w = (pathW(p.y) * 0.5 + grow) * (0.7 + 0.3 * taper) + (hash(i * 3 + grow + 50) - 0.5) * 5;
    A.push(`${(p.x + Math.cos(n) * w).toFixed(1)} ${(p.y + Math.sin(n) * w * 0.9).toFixed(1)}`);
    B.push(`${(p.x - Math.cos(n) * w).toFixed(1)} ${(p.y - Math.sin(n) * w * 0.9).toFixed(1)}`);
  }
  return `M ${A.join(" L ")} L ${B.reverse().join(" L ")} Z`;
};
const routePoint = (t: number) => {
  const u = 1 - t;
  const x = u * u * u * P0.x + 3 * u * u * t * P1.x + 3 * u * t * t * P2.x + t * t * t * P3.x;
  const y = u * u * u * P0.y + 3 * u * u * t * P1.y + 3 * u * t * t * P2.y + t * t * t * P3.y;
  const dx = 3 * u * u * (P1.x - P0.x) + 6 * u * t * (P2.x - P1.x) + 3 * t * t * (P3.x - P2.x);
  const dy = 3 * u * u * (P1.y - P0.y) + 6 * u * t * (P2.y - P1.y) + 3 * t * t * (P3.y - P2.y);
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
};

export const TitashLanding: React.FC<{ f: number; part: "water" | "bank" }> = ({ f, part }) => {
  if (part === "water") return null;
  const lip = nearLip(uAt(TITASH.landingX));
  const post = mooringPost();
  void lip;

  return (
    <g>
      {/* ONE worn path: from the hut steps, curving down and round to the wet mud and the mooring post */}
      {/* wider toward the camera: polygon from the route with a perspective width, wobbly edges */}
      <path d={outline(16)} fill="#6fa044" />
      <path d={outline(0)} fill="#b08a58" />
      <path d={outline(-20)} fill="#d2b484" opacity={0.5} />
      <path d={outline(0)} fill="none" stroke="#8a6a40" strokeWidth={2} opacity={0.5} />
      {[[0.38, 0], [0.5, 1], [0.62, 0]].map(([t, k], i) => {
        const p = routePoint(t);
        return (
          <g key={`pd${i}`}>
            <ellipse cx={p.x + (k ? 14 : -10)} cy={p.y + 3} rx={30 - i * 3} ry={5.5} fill="#7a9aa0" opacity={0.55} />
            <ellipse cx={p.x + (k ? 6 : -16)} cy={p.y + 1.5} rx={16} ry={2} fill="#e8f6fa" opacity={0.7} />
          </g>
        );
      })}
      {Array.from({ length: 28 }, (_, i) => {
        const t = 0.1 + (i / 27) * 0.82;
        const p = routePoint(t);
        const w = pathW(p.y);
        return <path key={`ev${i}`} d={`M ${(p.x - 6).toFixed(1)} ${(p.y + (hash(i) - 0.5) * w * 0.7).toFixed(1)} h ${10 + hash(i + 3) * 14}`} stroke="#8a6a40" strokeWidth={1.4} opacity={0.4} strokeLinecap="round" />;
      })}
      {/* damp mud where the path meets the edge */}
      <ellipse cx={post.x + 10} cy={post.y + 4} rx={70} ry={11} fill="#6a5234" opacity={0.6} />
      {Array.from({ length: 34 }, (_, i) => {
        const t = hash(i * 7 + 2);
        const cx = 560 + t * 560 + (hash(i * 5) - 0.5) * 30;
        const cy = 1000 + Math.sin(t * 3.0) * 30 + hash(i) * 14;
        return <ellipse key={i} cx={cx} cy={cy} rx={1.5 + hash(i) * 2.4} ry={1 + hash(i + 3) * 1.4} fill={i % 3 ? "#e6cc9c" : "#6a4c30"} opacity={0.6} />;
      })}
      {/* footprints along the route */}
      {Array.from({ length: 12 }, (_, i) => {
        const t = 0.12 + i * 0.072;
        const p = routePoint(t);
        return (
          <g key={`fp${i}`} transform={`translate(${p.x.toFixed(1)} ${(p.y + (i % 2 ? 7 : -7)).toFixed(1)}) rotate(${(p.a + (i % 2 ? 8 : -8)).toFixed(0)})`} opacity={0.5}>
            <ellipse cx={0} cy={0} rx={6} ry={2.8} fill="#5a3e22" />
            {[-4, -2, 0, 2, 4].map((dx, k) => <circle key={k} cx={dx + 5} cy={0} r={0.9} fill="#5a3e22" />)}
          </g>
        );
      })}
      {/* grass tufts fringing the path edge */}
      {Array.from({ length: 22 }, (_, i) => {
        const t = i / 21;
        const p = routePoint(t);
        const side = i % 2 ? 1 : -1;
        return <GrassTuft key={`pt${i}`} x={p.x + side * (34 + hash(i) * 14)} y={p.y + side * 6 + 8} s={0.4 + hash(i + 4) * 0.25} f={f} seed={90 + i} />;
      })}
      <g transform={`translate(${post.x}, ${post.y})`}>
        <ellipse cx={2} cy={8} rx={9} ry={3.4} fill="#1c140c" opacity={0.35} />
        <path d="M -2.4 6 L -1 -58 L 2.6 -58 L 3.6 6 Z" fill="#c2a15a" />
        <path d="M -3.2 -58 h 7.4 v 5 h -7.4 Z" fill="#8d6844" />
      </g>
    </g>
  );
};
