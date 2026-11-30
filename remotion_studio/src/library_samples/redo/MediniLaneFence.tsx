/**
 * Medinimandal lane: the left side. A split-bamboo fence on a low mud bank, shrinking with distance, with a
 * creeper over it. Ground-locked.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { fencePt as P, line, poly, sOfZ, zOfS, type Pt } from "./MediniLaneGeo";

const FAR = 0.31;
const NEAR = 2.6;

/** posts at equal real distances, near to far */
const POSTS = (() => {
  const out: number[] = [];
  for (let z = zOfS(NEAR); z <= zOfS(FAR); z += 1.15) out.push(sOfZ(z));
  return out;
})();

const bank = (v: number, seed: number): Pt[] =>
  Array.from({ length: 40 }, (_, i) => {
    const z = zOfS(NEAR) + (i / 39) * (zOfS(FAR) - zOfS(NEAR));
    return P(sOfZ(z), v * (0.8 + hash(seed + i) * 0.4));
  });

export const MediniLaneFence: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <path d={poly([...bank(2, 1), [P(FAR)[0] + 12, P(FAR)[1] + 4], [P(NEAR)[0] + 120, P(NEAR)[1] + 20]])} fill="#33260f" opacity={0.3} />
    {/* woven slats between the posts: two crossing sets */}
    {POSTS.slice(0, -1).map((a, i) => {
      const b = POSTS[i + 1];
      return (
        <g key={i}>
          {[0, 1, 2, 3].map((k) => {
            const t0 = k / 4;
            const t1 = (k + 1.7) / 4;
            const at = (t: number) => a + (b - a) * t;
            return (
              <g key={k}>
                <path d={line([P(at(t0), 22), P(at(t1), 196)])} stroke={k % 2 ? "#9a7c40" : "#b4944e"} strokeWidth={Math.max(1, 6.5 * (a + b) / 2)} strokeLinecap="round" fill="none" />
                <path d={line([P(at(t1), 22), P(at(t0), 196)])} stroke={k % 2 ? "#c8a85e" : "#a88a48"} strokeWidth={Math.max(1, 6 * (a + b) / 2)} strokeLinecap="round" fill="none" />
              </g>
            );
          })}
        </g>
      );
    })}
    {/* two long rails */}
    {[64, 168].map((v) => (
      <g key={v}>
        {POSTS.slice(0, -1).map((a, i) => {
          const b = POSTS[i + 1];
          const w = 13 * (a + b) / 2;
          return (
            <g key={i}>
              <path d={line([P(a, v + (hash(i + v) - 0.5) * 8), P(b, v + (hash(i + v + 1) - 0.5) * 8)])} stroke="#7a5a2c" strokeWidth={w} strokeLinecap="round" />
              <path d={line([P(a, v + 4 + (hash(i + v) - 0.5) * 8), P(b, v + 4 + (hash(i + v + 1) - 0.5) * 8)])} stroke="#dcbc74" strokeWidth={w * 0.34} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
    ))}
    {/* round bamboo posts with nodes and jute ties */}
    {[...POSTS].reverse().map((s, i) => {
      const [x, y] = P(s);
      const h = (222 + hash(i * 7) * 30) * s;
      const w = Math.max(2.4, 19 * s);
      return (
        <g key={i} transform={`translate(${x}, ${y}) rotate(${(hash(i * 3) - 0.5) * 4})`}>
          <rect x={-w / 2} y={-h} width={w} height={h + 4 * s} rx={w * 0.3} fill="#a8863f" />
          <rect x={-w / 2} y={-h} width={w * 0.34} height={h} rx={w * 0.15} fill="#6a4a20" opacity={0.65} />
          <rect x={w * 0.04} y={-h + 3} width={w * 0.2} height={h - 6} fill="#eed696" opacity={0.7} />
          {[0.24, 0.52, 0.8].map((t) => <rect key={t} x={-w * 0.6} y={-h * t} width={w * 1.2} height={Math.max(1.4, 5 * s)} rx={2} fill="#5a3c1c" />)}
          <ellipse cx={0} cy={-h + 1} rx={w / 2} ry={w * 0.22} fill="#5a3a18" />
          {[64, 168].map((v) => <path key={v} d={`M ${-w * 0.7} ${-v * s - 6 * s} L ${w * 0.7} ${-v * s + 6 * s} M ${w * 0.7} ${-v * s - 6 * s} L ${-w * 0.7} ${-v * s + 6 * s}`} stroke="#6a4a28" strokeWidth={Math.max(1, 2.6 * s)} />)}
        </g>
      );
    })}
    {/* the low mud bank the fence stands on */}
    <path d={poly([...bank(34, 9), [P(FAR)[0] + 6, P(FAR)[1] + 3], [P(NEAR)[0] + 74, P(NEAR)[1] + 12]])} fill="#9c744a" />
    <path d={line(bank(32, 9))} fill="none" stroke="#c8a270" strokeWidth={4} opacity={0.7} />
    {Array.from({ length: 80 }, (_, i) => {
      const s = sOfZ(zOfS(NEAR) + hash(i * 5) * (zOfS(FAR) - zOfS(NEAR)));
      const [x, y] = P(s, 2 + hash(i * 3) * 26);
      return <ellipse key={i} cx={x + 8 * s} cy={y} rx={(5 + hash(i) * 16) * s} ry={(3 + hash(i * 7) * 7) * s} fill={["#6e8a3e", "#7a5636", "#b89264", "#55703a"][i % 4]} opacity={0.75} />;
    })}
    {/* bean creeper clinging to the near stretch and to a patch farther down */}
    {[
      { a: 1.0, b: 1.55, n: 120 },
      { a: 0.56, b: 0.74, n: 70 },
    ].map((run, r) => (
      <g key={r}>
        <path d={line(Array.from({ length: 14 }, (_, i) => P(run.a + ((run.b - run.a) * i) / 13, 186 + Math.sin(i * 1.7) * 22)))} fill="none" stroke="#4c6a2c" strokeWidth={5 * run.a} />
        {Array.from({ length: run.n }, (_, i) => {
          const s = run.a + hash(r * 91 + i * 3) * (run.b - run.a);
          const [x, y] = P(s, 200 - Math.pow(hash(r * 7 + i * 5), 1.7) * 120);
          const rot = 40 + (hash(i * 11 + r) - 0.5) * 150 + noise2D("fence-vine", f * 0.03, i) * 3;
          return <path key={i} d="M 0 0 C 6 -11 22 -10 26 0 C 20 11 7 10 0 0 Z" fill={["#47702e", "#5c8a38", "#76a246", "#3a5e28"][i % 4]} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s * (0.75 + hash(i) * 0.5)).toFixed(2)})`} />;
        })}
        {Array.from({ length: 9 }, (_, i) => {
          const s = run.a + hash(r * 13 + i * 17) * (run.b - run.a);
          const [x, y] = P(s, 196 - hash(i * 19 + r) * 80);
          return (
            <g key={`b${i}`} transform={`translate(${x}, ${y}) scale(${s})`}>
              {[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-5} rx={3.4} ry={5.4} fill="#b490d4" transform={`rotate(${d})`} />)}
              <circle r={2.4} fill="#f4e6a0" />
            </g>
          );
        })}
      </g>
    ))}
  </g>
);
