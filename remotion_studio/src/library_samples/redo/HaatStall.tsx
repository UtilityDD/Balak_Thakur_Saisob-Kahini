/**
 * Gayali haat stalls: crooked bamboo posts, a split-bamboo machan counter, and a roof of straw, patched cotton
 * or woven mat. Each stall has its own width, turn (the front line tilts), depth direction, height and roof.
 * Origin is the foot of the front-left post. Sun from the right.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";

type P = [number, number];

export type StallSpec = {
  /** front-right foot, from the front-left foot (the tilt turns the stall) */
  fr: P;
  /** offset from a front foot to its back foot; dy is negative */
  back: P;
  /** post heights: front left, front right, back (both) */
  hl: number;
  hr: number;
  hb: number;
  roof: "khar" | "cloth" | "mat";
  /** cloth colours: base, stripe */
  tone?: [string, string];
  /** counter height; 0 means no counter (goods on the ground) */
  counter?: number;
  /** a hanging back screen of mat */
  screen?: boolean;
};

const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const mix = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const s = (p: P) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const quad = (a: P, c: P, b: P, t: number): P => mix(mix(a, c, t), mix(c, b, t), t);

/** A round bamboo culm from a to b with nodes and a lit right side. */
export const Cane: React.FC<{ a: P; b: P; w: number; seed: number; bend?: number }> = ({ a, b, w, seed, bend }) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const n: P = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
  const k = bend ?? (hash(seed) - 0.5) * 9;
  const c: P = [(a[0] + b[0]) / 2 + n[0] * k, (a[1] + b[1]) / 2 + n[1] * k];
  const d = `M ${s(a)} Q ${s(c)} ${s(b)}`;
  const nodes = Math.max(1, Math.floor(len / 58));
  return (
    <g>
      <path d={d} fill="none" stroke="#5c3e1a" strokeWidth={w + 1.8} strokeLinecap="round" />
      <path d={d} fill="none" stroke={hash(seed + 2) > 0.5 ? "#bd9a52" : "#a98a46"} strokeWidth={w} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#ecd592" strokeWidth={w * 0.28} strokeLinecap="round" transform={`translate(${w * 0.22}, ${-w * 0.08})`} />
      {Array.from({ length: nodes }, (_, i) => {
        const t = (i + 0.5 + (hash(seed + i * 5) - 0.5) * 0.5) / nodes;
        const p = quad(a, c, b, t);
        const hw = w * 0.68;
        return (
          <g key={i}>
            <path d={`M ${p[0] - n[0] * hw} ${p[1] - n[1] * hw} L ${p[0] + n[0] * hw} ${p[1] + n[1] * hw}`} stroke="#5a3a14" strokeWidth={Math.max(1.4, w * 0.24)} strokeLinecap="round" />
            <path d={`M ${p[0] - n[0] * hw} ${p[1] - n[1] * hw - w * 0.2} L ${p[0] + n[0] * hw} ${p[1] + n[1] * hw - w * 0.2}`} stroke="#ecd490" strokeWidth={Math.max(0.8, w * 0.1)} />
          </g>
        );
      })}
    </g>
  );
};

const Jute: React.FC<{ p: P; w: number }> = ({ p, w }) => (
  <g transform={`translate(${s(p)})`}>
    {[-4, 0, 4].map((k) => <path key={k} d={`M ${-w * 0.8} ${k - 2} L ${w * 0.8} ${k + 2}`} stroke={k ? "#6e4a22" : "#caa468"} strokeWidth={2.4} strokeLinecap="round" />)}
    <path d={`M ${w * 0.7} 4 q 6 8 2 16`} fill="none" stroke="#8a6232" strokeWidth={1.6} />
  </g>
);

const Roof: React.FC<{ spec: StallSpec; A: P; B: P; C: P; D: P; f: number; seed: number }> = ({ spec, A, B, C, D, f, seed }) => {
  const uid = `hs${useId().replace(/:/g, "")}`;
  const w = Math.abs(B[0] - A[0]);
  const sc = Math.max(0.35, Math.min(1.15, w / 360));
  const breeze = noise2D(`awn-${seed}`, f * 0.035, 0.3) * 3 * sc;
  // front eave ctrl point: cloth sags, straw and mat only bow a little
  const sag = spec.roof === "cloth" ? 30 * sc + breeze : 9 * sc;
  const fc: P = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag];
  const bc: P = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2 + (spec.roof === "cloth" ? 20 * sc : -7 * sc)];
  const shape = `M ${s(A)} Q ${s(fc)} ${s(B)} L ${s(C)} Q ${s(bc)} ${s(D)} Z`;
  const down = (t: number, u: number): P => mix(quad(D, bc, C, t), quad(A, fc, B, t), u);
  const base = spec.roof === "khar" ? "#c19a50" : spec.roof === "mat" ? "#b0935a" : spec.tone?.[0] ?? "#e8dcc0";
  const stripe = spec.tone?.[1] ?? "#a83c30";
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-c`}><path d={shape} /></clipPath>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2e1800" stopOpacity={0.28} />
          <stop offset="55%" stopColor="#fff0b8" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff2bc" stopOpacity={0.38} />
        </linearGradient>
      </defs>
      <path d={shape} fill={base} stroke={spec.roof === "cloth" ? "#5c3a22" : "#6a4a1c"} strokeWidth={1.4} />
      <g clipPath={`url(#${uid}-c)`}>
        {spec.roof === "khar" && (
          <g>
            {Array.from({ length: Math.round(150 * sc) }, (_, i) => {
              const t = hash(seed + i * 3.7);
              const u = hash(seed + i * 5.3) * 0.82;
              const p = down(t, u);
              const q = down(Math.min(1, Math.max(0, t + (hash(seed + i) - 0.5) * 0.03)), u + 0.18 + hash(i) * 0.18);
              return <path key={i} d={`M ${s(p)} L ${s(q)}`} stroke={["#ebcd80", "#8e6a2c", "#d8b462", "#a8823a"][i % 4]} strokeWidth={2.6 * sc} strokeLinecap="round" />;
            })}
            {[0.3, 0.58, 0.82].map((u, r) => (
              <g key={u}>
                <path d={`M ${s(down(-0.04, u))} ${Array.from({ length: 13 }, (_, i) => `L ${s(down(i / 12, u + (hash(seed + r * 31 + i) - 0.5) * 0.07))}`).join(" ")} L ${s(down(1.04, u))}`} fill="none" stroke="#6e4c18" strokeWidth={4.5 * sc} opacity={0.6} strokeLinejoin="round" />
                {Array.from({ length: Math.round(34 * sc) }, (_, i) => {
                  const p = down(hash(seed + r * 17 + i), u);
                  return <path key={i} d={`M ${s(p)} l ${(hash(i) - 0.5) * 7} ${(7 + hash(i + 2) * 11) * sc}`} stroke={i % 2 ? "#e2c070" : "#9a762e"} strokeWidth={2.2 * sc} strokeLinecap="round" />;
                })}
              </g>
            ))}
          </g>
        )}
        {spec.roof === "mat" && (
          <g>
            {Array.from({ length: 17 }, (_, i) => <path key={`v${i}`} d={`M ${s(down(i / 16, -0.1))} L ${s(down(i / 16, 1.1))}`} stroke={i % 2 ? "#7c602c" : "#dcc084"} strokeWidth={5 * sc} strokeDasharray={`${12 * sc} ${9 * sc}`} />)}
            {Array.from({ length: 9 }, (_, j) => <path key={`h${j}`} d={`M ${s(down(-0.05, j / 8))} Q ${s(down(0.5, j / 8 + 0.02))} ${s(down(1.05, j / 8))}`} fill="none" stroke={j % 2 ? "#8a6c34" : "#d0b274"} strokeWidth={3.4 * sc} />)}
            {[0.3, 0.72].map((t) => <Cane key={t} a={down(t, -0.04)} b={down(t, 1.02)} w={7 * sc} seed={seed + t * 100} bend={3} />)}
          </g>
        )}
        {spec.roof === "cloth" && (
          <g>
            {[0.1, 0.17, 0.78, 0.85].map((t, i) => (
              <path key={t} d={`M ${s(down(t, -0.05))} Q ${s(add(down(t, 0.5), [0, 8 * sc]))} ${s(down(t, 1.05))}`} fill="none" stroke={stripe} strokeWidth={(i % 2 ? 7 : 13) * sc} opacity={0.85} />
            ))}
            {[0.3, 0.52, 0.68, 0.93].map((t, i) => (
              <g key={t}>
                <path d={`M ${s(down(t, 0))} Q ${s(add(down(t + 0.05, 0.5), [0, 10 * sc]))} ${s(down(t - 0.02, 1))}`} fill="none" stroke="#4a2a14" strokeWidth={(8 + i * 2) * sc} opacity={0.13} />
                <path d={`M ${s(down(t + 0.05, 0))} Q ${s(add(down(t + 0.1, 0.5), [0, 10 * sc]))} ${s(down(t + 0.03, 1))}`} fill="none" stroke="#fffbe8" strokeWidth={7 * sc} opacity={0.2} />
              </g>
            ))}
            {/* a stitched patch */}
            <path d={`M ${s(down(0.4, 0.3))} L ${s(down(0.52, 0.34))} L ${s(down(0.5, 0.66))} L ${s(down(0.39, 0.6))} Z`} fill={stripe} opacity={0.4} stroke="#fff4d8" strokeWidth={1.6} strokeDasharray="5 5" />
            <path d={`M ${s(down(-0.05, 0.9))} Q ${s(add(fc, [0, -18 * sc]))} ${s(down(1.05, 0.9))}`} fill="none" stroke={stripe} strokeWidth={5 * sc} />
          </g>
        )}
        <path d={shape} fill={`url(#${uid}-sun)`} />
      </g>
      {/* the front edge: thickness and what hangs from it */}
      {spec.roof === "khar" && (
        <g>
          <path d={`M ${s(A)} Q ${s(fc)} ${s(B)}`} fill="none" stroke="#7a5620" strokeWidth={13 * sc} strokeLinecap="round" />
          {Array.from({ length: Math.round(86 * sc) }, (_, i) => {
            const p = quad(A, fc, B, (i + hash(seed + i)) / Math.round(86 * sc));
            return <path key={i} d={`M ${s(add(p, [0, -3]))} q ${(hash(i) - 0.5) * 5} ${6 * sc} ${(hash(i + 7) - 0.5) * 11 * sc} ${(8 + hash(seed + i * 3) * 18) * sc}`} fill="none" stroke={["#d8b45e", "#a07c34", "#ecd084", "#8a6628"][i % 4]} strokeWidth={2.4 * sc} strokeLinecap="round" />;
          })}
          <Cane a={add(D, [-6, -3])} b={add(C, [6, -3])} w={9 * sc} seed={seed + 7} bend={-5 * sc} />
          {[0.12, 0.37, 0.63, 0.88].map((t) => <Jute key={t} p={add(quad(D, bc, C, t), [0, -2])} w={9 * sc} />)}
          <path d={`M ${s(B)} L ${s(C)}`} stroke="#e2c474" strokeWidth={8 * sc} strokeLinecap="round" />
          <path d={`M ${s(A)} L ${s(D)}`} stroke="#80601e" strokeWidth={8 * sc} strokeLinecap="round" />
        </g>
      )}
      {spec.roof === "mat" && (
        <g>
          <Cane a={add(A, [-8, 0])} b={add(B, [8, 0])} w={9 * sc} seed={seed + 9} bend={-sag * 0.5} />
          <Cane a={add(D, [-6, 0])} b={add(C, [6, 0])} w={7 * sc} seed={seed + 11} bend={4} />
          {[0.15, 0.5, 0.85].map((t) => <Jute key={t} p={quad(A, fc, B, t)} w={8 * sc} />)}
        </g>
      )}
      {spec.roof === "cloth" && (
        <g>
          <path
            d={`M ${s(A)} Q ${s(fc)} ${s(B)} ${Array.from({ length: 12 }, (_, i) => {
              const t = 1 - i / 12;
              const p = quad(A, fc, B, t);
              const q = quad(A, fc, B, t - 1 / 24);
              const n = quad(A, fc, B, t - 1 / 12);
              const dd = (14 + hash(seed + i) * 9) * sc + noise2D(`hem-${seed}`, f * 0.05, i * 0.4) * 2.4 * sc;
              return `${i === 0 ? `L ${s(add(p, [0, 8 * sc]))}` : ""} Q ${s(add(q, [0, dd + 8 * sc]))} ${s(add(n, [0, 8 * sc]))}`;
            }).join(" ")} Z`}
            fill={stripe}
            stroke="#5c2a1c"
            strokeWidth={1.1}
          />
          <path d={`M ${s(add(A, [0, 4]))} Q ${s(add(fc, [0, 4]))} ${s(add(B, [0, 4]))}`} fill="none" stroke="#f4e2b8" strokeWidth={2.6 * sc} strokeDasharray={`${7 * sc} ${6 * sc}`} />
          {([A, B] as P[]).map((p, i) => <Jute key={i} p={p} w={9 * sc} />)}
        </g>
      )}
    </g>
  );
};

export const Stall: React.FC<{
  x: number;
  y: number;
  spec: StallSpec;
  f?: number;
  seed: number;
  /** goods standing on the ground behind the counter */
  behind?: React.ReactNode;
  /** goods on the counter: coordinates are stall-local */
  goods?: React.ReactNode;
  /** goods on the ground in front of the stall, and things hanging from the front beam */
  front?: React.ReactNode;
  haze?: number;
}> = ({ x, y, spec, f = 0, seed, behind, goods, front, haze = 0 }) => {
  const FL: P = [0, 0];
  const FR: P = spec.fr;
  const BL = add(FL, spec.back);
  const BR = add(FR, spec.back);
  const tl: P = [FL[0], FL[1] - spec.hl];
  const tr: P = [FR[0], FR[1] - spec.hr];
  const tbl: P = [BL[0], BL[1] - spec.hb];
  const tbr: P = [BR[0], BR[1] - spec.hb];
  const w = FR[0];
  const sc = Math.max(0.35, Math.min(1.15, w / 360));
  const pw = 13 * sc;
  // roof corners overhang the posts
  const A: P = [tl[0] - 34 * sc, tl[1] + 10 * sc];
  const B: P = [tr[0] + 34 * sc, tr[1] + 10 * sc];
  const C: P = [tbr[0] + 20 * sc, tbr[1] - 6 * sc];
  const D: P = [tbl[0] - 20 * sc, tbl[1] - 6 * sc];
  const ch = spec.counter ?? 96;
  const c1: P = [FL[0] + 14 * sc, FL[1] - ch];
  const c2: P = [FR[0] - 14 * sc, FR[1] - ch];
  const c3: P = add(c2, [spec.back[0] * 0.6, spec.back[1] * 0.78]);
  const c4: P = add(c1, [spec.back[0] * 0.6, spec.back[1] * 0.78]);
  const th = 17 * sc;
  return (
    <g
      transform={`translate(${x}, ${y})`}
      style={haze > 0 ? { filter: `saturate(${1 - haze * 0.6}) brightness(${1 + haze * 0.35}) contrast(${1 - haze * 0.45})` } : undefined}
    >
      {/* shade under the roof, thrown to the left */}
      <path d={`M ${s(add(FL, [-46 * sc, 8]))} L ${s(add(FR, [-8, 12 * sc]))} L ${s(add(BR, [6, 0]))} L ${s(add(BL, [-52 * sc, -2]))} Z`} fill="#2a1a04" opacity={0.2} />
      <ellipse cx={(FL[0] + BR[0]) / 2 - 16 * sc} cy={(FL[1] + BR[1]) / 2 + 4} rx={w * 0.58} ry={26 * sc} fill="#2a1a04" opacity={0.16} />
      <Cane a={add(BL, [0, 3])} b={add(tbl, [0, -8])} w={pw * 0.84} seed={seed + 1} />
      <Cane a={add(BR, [0, 3])} b={add(tbr, [0, -8])} w={pw * 0.84} seed={seed + 2} />
      {spec.screen && (
        <g>
          {(() => {
            const a: P = [tbl[0] + 6, tbl[1] + 14 * sc];
            const b: P = [tbr[0] - 6, tbr[1] + 14 * sc];
            const d = `M ${s(a)} L ${s(b)} L ${s([BR[0] - 8, BR[1] - 34 * sc])} L ${s([BL[0] + 8, BL[1] - 26 * sc])} Z`;
            return (
              <g>
                <path d={d} fill="#93733c" stroke="#5c421a" strokeWidth={1.2} />
                {Array.from({ length: 22 }, (_, i) => {
                  const t = (i + 0.5) / 22;
                  return <path key={i} d={`M ${s(mix(a, b, t))} L ${s(mix([BL[0] + 8, BL[1] - 26 * sc], [BR[0] - 8, BR[1] - 34 * sc], t))}`} stroke={i % 2 ? "#ccac68" : "#6c5022"} strokeWidth={5 * sc} strokeDasharray={`${13 * sc} ${7 * sc}`} />;
                })}
                {[0.22, 0.55, 0.86].map((t) => <path key={t} d={`M ${s(mix(a, [BL[0] + 8, BL[1] - 26 * sc], t))} L ${s(mix(b, [BR[0] - 8, BR[1] - 34 * sc], t))}`} stroke="#5c421a" strokeWidth={3.4 * sc} />)}
                <path d={`M ${s(a)} L ${s(b)} L ${s(add(b, [0, 54 * sc]))} L ${s(add(a, [0, 54 * sc]))} Z`} fill="#241404" opacity={0.3} />
              </g>
            );
          })()}
        </g>
      )}
      {/* side rails tie the front posts to the back posts */}
      <Cane a={[FL[0], FL[1] - spec.hl * 0.94]} b={[BL[0], BL[1] - spec.hb * 0.93]} w={pw * 0.6} seed={seed + 3} />
      <Cane a={[FR[0], FR[1] - spec.hr * 0.94]} b={[BR[0], BR[1] - spec.hb * 0.93]} w={pw * 0.6} seed={seed + 4} />
      {behind}
      {ch > 0 && (
        <g>
          {([c1, c2, c3, c4] as P[]).map((p, i) => (
            <Cane key={i} a={[p[0] + (i % 2 ? -8 : 8) * sc, p[1] + ch + 2]} b={[p[0] + (i % 2 ? -8 : 8) * sc, p[1] + 4]} w={pw * 0.64} seed={seed + 20 + i} />
          ))}
          <Cane a={[c1[0] + 8 * sc, c1[1] + ch * 0.62]} b={[c2[0] - 8 * sc, c2[1] + ch * 0.62]} w={pw * 0.42} seed={seed + 25} />
          <path d={`M ${s(c1)} L ${s(c2)} L ${s(c3)} L ${s(c4)} Z`} fill="#c8a45e" stroke="#5c3e18" strokeWidth={1.4} />
          {Array.from({ length: 8 }, (_, i) => {
            const t = (i + 0.5) / 8;
            return <path key={i} d={`M ${s(mix(c1, c4, t))} L ${s(mix(c2, c3, t))}`} stroke={i % 2 ? "#8e6c30" : "#e4c680"} strokeWidth={2.6 * sc} />;
          })}
          <path d={`M ${s(c1)} L ${s(c2)} L ${s(add(c2, [0, th]))} L ${s(add(c1, [0, th]))} Z`} fill="#9c7636" stroke="#4e3412" strokeWidth={1.4} />
          {Array.from({ length: Math.round(w / (24 * sc)) }, (_, i) => {
            const p = mix(c1, c2, (i + 0.5) / Math.round(w / (24 * sc)));
            return <path key={i} d={`M ${s(add(p, [0, 1]))} L ${s(add(p, [hash(seed + i) * 3 - 1.5, th]))}`} stroke="#5c3e16" strokeWidth={1.8} />;
          })}
          <path d={`M ${s(add(c1, [0, 2]))} L ${s(add(c2, [0, 2]))}`} stroke="#f0d690" strokeWidth={2.2} />
        </g>
      )}
      {goods}
      <Cane a={add(FL, [0, 4])} b={add(tl, [0, -12 * sc])} w={pw} seed={seed + 5} />
      <Cane a={add(FR, [0, 4])} b={add(tr, [0, -12 * sc])} w={pw} seed={seed + 6} />
      <Cane a={[tl[0] - 18 * sc, tl[1] + 16 * sc]} b={[tr[0] + 18 * sc, tr[1] + 16 * sc]} w={pw * 0.72} seed={seed + 8} />
      {([tl, tr] as P[]).map((p, i) => <Jute key={i} p={add(p, [0, 17 * sc])} w={pw} />)}
      <Roof spec={spec} A={A} B={B} C={C} D={D} f={f} seed={seed} />
      {/* grass and a clod at each front foot */}
      {([FL, FR] as P[]).map((p, i) => (
        <g key={i}>
          <ellipse cx={p[0]} cy={p[1] + 5} rx={15 * sc} ry={5 * sc} fill="#8a6434" />
          {[-3, -2, 2, 3].map((k) => <path key={k} d={`M ${p[0] + k * 4 * sc} ${p[1] + 8} q ${k * 2 * sc} ${-10 * sc} ${k * 4 * sc} ${-16 * sc}`} fill="none" stroke={k % 2 ? "#6c9438" : "#547a2c"} strokeWidth={2.2 * sc} strokeLinecap="round" />)}
        </g>
      ))}
      {front}
    </g>
  );
};
