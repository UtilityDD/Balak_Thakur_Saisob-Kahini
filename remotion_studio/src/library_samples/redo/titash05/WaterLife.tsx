/**
 * Life on the Titash surface: sky sheen, sun glitter, current-borne flecks and leaves, kochuripana
 * (water hyacinth), shapla lilies, and foam that laps the mud edge. All clipped to the water.
 * Plants only bob a pixel; the current carries things downstream (left to right).
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { nearLip, waterPath, waterPoint } from "./geometry";

const wrap = (u: number) => ((u % 1) + 1) % 1;

/** Rounded-heart lily pad with a notch; stays flat on the water. */
const Pad: React.FC<{ x: number; y: number; rx: number; rot: number; c: string; hi: string }> = ({ x, y, rx, rot, c, hi }) => {
  const ry = rx * 0.36;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})`}>
      <path d={`M 0 0 L ${rx * 0.96} ${-ry * 0.26} A ${rx} ${ry} 0 1 0 ${rx * 0.96} ${ry * 0.26} Z`} fill={c} />
      <path d={`M ${-rx * 0.7} ${-ry * 0.3} A ${rx * 0.8} ${ry * 0.7} 0 0 1 ${rx * 0.3} ${-ry * 0.8}`} fill="none" stroke={hi} strokeWidth={1.6} opacity={0.7} />
      {[-150, -100, -40, 40, 100, 150].map((a) => (
        <path key={a} d={`M 0 0 L ${Math.cos((a * Math.PI) / 180) * rx * 0.8} ${Math.sin((a * Math.PI) / 180) * ry * 0.8}`} stroke="#1c5a24" strokeWidth={0.8} opacity={0.55} />
      ))}
    </g>
  );
};

/** Kochuripana: overlapping glossy leaves of different sizes, 3 violet spikes with buds. */
const Hyacinth: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => {
  const bob = Math.sin(f * 0.1 + seed) * 1.2;
  return (
    <g transform={`translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${s})`}>
      <ellipse cx={0} cy={5} rx={58} ry={9} fill="#0a2a2a" opacity={0.32} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={`r${i}`} d={`M ${(hash(seed + i) - 0.5) * 40} 4 q ${(hash(seed + i * 2) - 0.5) * 10} 14 ${(hash(seed + i * 3) - 0.5) * 12} 22`} stroke="#3a4a2a" strokeWidth={1} opacity={0.5} fill="none" />
      ))}
      {Array.from({ length: 13 }, (_, i) => {
        const a = hash(seed * 3 + i) * 6.283;
        const d = hash(seed * 5 + i) * 34;
        const rx = 9 + hash(seed + i * 7) * 22;
        const cx = Math.cos(a) * d;
        const cy = Math.sin(a) * d * 0.16 - 6 - hash(i + seed) * 4;
        return (
          <g key={i} transform={`rotate(${((hash(seed + i * 11) - 0.5) * 36).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})`}>
            <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.5} fill={["#2f7a2a", "#46962f", "#5eb23c", "#3a8a30"][i % 4]} />
            <ellipse cx={cx - rx * 0.15} cy={cy - rx * 0.2} rx={rx * 0.55} ry={rx * 0.16} fill="#c8ee86" opacity={0.7} />
            <path d={`M ${cx - rx * 0.8} ${cy} H ${cx + rx * 0.8}`} stroke="#1c5a24" strokeWidth={0.8} opacity={0.5} />
          </g>
        );
      })}
      {[-20, 6, 26].map((dx, i) => (
        <g key={i} transform={`translate(${dx} -10) rotate(${(i - 1) * 6})`}>
          <path d="M0 0 V-24" stroke="#4a8a34" strokeWidth={2.4} />
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k} transform={`translate(${k % 2 ? 3.6 : -3.6} ${-18 - k * 4.8}) rotate(${k % 2 ? 24 : -24})`}>
              <ellipse cx={0} cy={0} rx={4.6 - k * 0.3} ry={3} fill={k % 2 ? "#c9a6ff" : "#8a5fe0"} />
              {k === 1 ? <circle cx={0} cy={0} r={1.2} fill="#f2e07a" /> : null}
            </g>
          ))}
          <ellipse cx={0} cy={-44} rx={2} ry={3.4} fill="#a07ae8" />
        </g>
      ))}
    </g>
  );
};

/** Shapla: heart pads of several sizes, stems, a white open flower, a bud and a small flower beside. */
const Shapla: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => (
  <g transform={`translate(${x} ${(y + Math.sin(f * 0.08 + seed) * 0.8).toFixed(1)}) scale(${s})`}>
    <ellipse cx={6} cy={6} rx={56} ry={8} fill="#0a2a2a" opacity={0.28} />
    {[[-36, 4, 22, 20], [-4, 8, 28, 160], [34, 2, 20, -30], [12, -2, 17, 200], [-20, -3, 15, 90], [52, 8, 12, 150]].map(([dx, dy, r, rot], i) => (
      <Pad key={i} x={dx} y={dy} rx={r} rot={rot} c={i % 2 ? "#2a7a30" : "#46a844"} hi="#8fd070" />
    ))}
    <g transform="translate(6 -4)">
      <path d="M0 4 Q 2 -4 0 -10" stroke="#3a8a3a" strokeWidth={2} fill="none" />
      {[-52, -28, 0, 28, 52, -76, 76].map((a, i) => (
        <ellipse key={a} cx={Math.sin((a * Math.PI) / 180) * 9} cy={-14 + Math.abs(a) * 0.04} rx={3.6} ry={i < 5 ? 10 : 7} fill="#ffffff" stroke="#f08aa8" strokeWidth={1.2} transform={`rotate(${a} ${Math.sin((a * Math.PI) / 180) * 9} -6)`} />
      ))}
      <circle cx={0} cy={-8} r={3} fill="#f4c430" />
    </g>
    <g transform="translate(-40 -2)">
      <path d="M0 4 V-8" stroke="#3a8a3a" strokeWidth={1.6} />
      <path d="M0 -8 q -5 -8 0 -16 q 5 8 0 16 Z" fill="#fbe4ee" stroke="#e48aa4" strokeWidth={1} />
    </g>
  </g>
);

export const TitashWaterLife: React.FC<{ f: number }> = ({ f }) => {
  const gid = `wl${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <clipPath id={gid}>
          <path d={waterPath()} />
        </clipPath>
        <linearGradient id={`${gid}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4fbff" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#bfe6ee" stopOpacity="0.14" />
          <stop offset="1" stopColor="#bfe6ee" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${gid}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe6" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fffbe6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${gid}-deep`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06303a" stopOpacity="0" />
          <stop offset="0.45" stopColor="#06306a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#06303a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${gid}-olive`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a9a50" stopOpacity="0.38" />
          <stop offset="1" stopColor="#8a9a50" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${gid}-shal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8e0d0" stopOpacity="0" />
          <stop offset="0.6" stopColor="#c4dca0" stopOpacity="0.32" />
          <stop offset="1" stopColor="#b4cf88" stopOpacity="0.55" />
        </linearGradient>
        <filter id={`${gid}-bl`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3 1.2" />
        </filter>
      </defs>
      <g clipPath={`url(#${gid})`}>
        {/* depth: dark mid-channel, pale shallows with sand and mud near the bank */}
        <rect x={-300} y={520} width={3000} height={300} fill={`url(#${gid}-deep)`} />
        <rect x={-300} y={780} width={3000} height={140} fill={`url(#${gid}-shal)`} />
        <g filter={`url(#${gid}-bl)`}>
          {Array.from({ length: 16 }, (_, i) => {
            const p = nearLip(0.04 + i * 0.058 + hash(i) * 0.02);
            return <ellipse key={`sd${i}`} cx={p.x} cy={p.y - 30 - hash(i + 5) * 14} rx={50 + hash(i + 2) * 70} ry={6 + hash(i + 9) * 6} fill={i % 3 ? "#c9b27c" : "#8a7452"} opacity={0.42} />;
          })}
        </g>
        {/* tone: olive under the far bank, warm sky and cloud patches, soft light bands */}
        <rect x={-300} y={476} width={3000} height={70} fill={`url(#${gid}-olive)`} />
        <g filter={`url(#${gid}-bl)`}>
          {[[420, 560, 260, 20, "#f6d6a8", 0.16], [1150, 600, 340, 26, "#fbe2c0", 0.15], [1750, 560, 240, 18, "#f2c8a0", 0.14], [820, 700, 200, 16, "#ffe6c4", 0.1], [1500, 690, 260, 18, "#f6d6a8", 0.1]].map(([x, y, rx, ry, c, o], i) => (
            <ellipse key={`wp${i}`} cx={(x as number) + Math.sin(f * 0.03 + i) * 8} cy={y as number} rx={rx as number} ry={ry as number} fill={c as string} opacity={o as number} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`lb${i}`} x={-300} y={520 + i * 62} width={3000} height={7 + i * 2} fill="#e6fbf6" opacity={0.07 + (i % 2) * 0.04} />
          ))}
        </g>
        {/* long gentle current streaks that follow the perspective and drift downstream */}
        {Array.from({ length: 16 }, (_, i) => {
          const t = 0.1 + hash(i * 3 + 7) * 0.78;
          const len = 0.1 + hash(i * 5) * 0.14;
          const u0 = wrap(hash(i * 9 + 3) + f * (0.0024 + (1 - t) * 0.0036));
          const a = waterPoint(t, u0);
          const m = waterPoint(t + 0.012, u0 + len / 2);
          const b = waterPoint(t, u0 + len);
          const near = 1 - t;
          return (
            <path key={`st${i}`} d={`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${m.x.toFixed(1)} ${m.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`} fill="none" stroke={i % 2 ? "#e6fbf6" : "#08323c"} strokeWidth={1 + near * 3} opacity={i % 2 ? 0.34 : 0.22} strokeLinecap="round" />
          );
        })}
        {/* sky sheen pale at the far shore, a glitter lane under the sun */}
        <rect x={-300} y={470} width={3000} height={120} fill={`url(#${gid}-sheen)`} />
        <ellipse cx={420} cy={690} rx={240} ry={210} fill={`url(#${gid}-sun)`} />
        {/* broad slow current bands, light then dark, drifting downstream and widening toward the camera */}
        {Array.from({ length: 9 }, (_, i) => {
          const t = 0.12 + i * 0.09;
          const a = waterPoint(t, 0);
          const wide = 1400 + (1 - t) * 1600;
          const x0 = -300 + ((hash(i * 4 + 1) * 900 + f * (1.2 + (1 - t) * 1.6)) % 1600) - 300;
          return (
            <ellipse key={`b${i}`} cx={x0 + wide * 0.3} cy={a.y + 10} rx={wide * 0.38} ry={5 + (1 - t) * 13} fill={i % 2 ? "#0b3a44" : "#d8f6f0"} opacity={i % 2 ? 0.16 : 0.11} />
          );
        })}
        {/* sun-lane glints: soft lens shapes and tiny dots, clustered under the sun, gently twinkling */}
        {Array.from({ length: 64 }, (_, i) => {
          const lane = hash(i * 13 + 5) < 0.7;
          const t = 0.1 + hash(i * 3 + 1) * 0.8;
          const u = lane ? 0.1 + hash(i * 7 + 2) * 0.2 : 0.06 + hash(i * 7 + 2) * 0.5;
          const p = waterPoint(t, u + (t > 0.5 ? 0.02 : 0));
          const tw = Math.pow(Math.max(0, Math.sin(f * (0.1 + hash(i) * 0.12) + i * 2.3)), 2);
          const near = 1 - t;
          if (i % 3 === 0) return <circle key={i} cx={p.x} cy={p.y} r={(0.9 + near * 1.6) * (0.5 + tw)} fill="#fffdf0" opacity={0.3 + 0.6 * tw} />;
          const a = (6 + near * 12) * (0.55 + 0.6 * tw);
          const bw = a * 0.2;
          return (
            <path key={i} d={`M ${(p.x - a).toFixed(1)} ${p.y.toFixed(1)} Q ${p.x.toFixed(1)} ${(p.y - bw).toFixed(1)} ${(p.x + a).toFixed(1)} ${p.y.toFixed(1)} Q ${p.x.toFixed(1)} ${(p.y + bw).toFixed(1)} ${(p.x - a).toFixed(1)} ${p.y.toFixed(1)} Z`} fill="#fffdf0" opacity={0.25 + 0.65 * tw} />
          );
        })}
        {/* leaves, foam flecks and twigs carried downstream */}
        {Array.from({ length: 22 }, (_, i) => {
          const t = 0.1 + hash(i * 5 + 3) * 0.7;
          const u = wrap(hash(i * 11 + 1) + f * (0.0035 + (1 - t) * 0.004));
          const p = waterPoint(t, u);
          const sc = 0.5 + (1 - t) * 1.1;
          const kind = i % 4;
          return (
            <g key={i} transform={`translate(${p.x.toFixed(1)} ${(p.y + Math.sin(f * 0.15 + i) * 0.7).toFixed(1)}) scale(${sc.toFixed(2)})`}>
              {kind === 0 ? <ellipse cx={0} cy={0} rx={7} ry={2.3} fill="#7a8a3a" transform={`rotate(${hash(i) * 40 - 20})`} /> : null}
              {kind === 1 ? <path d="M-9 0 L 8 -1.5" stroke="#5a4028" strokeWidth={2} strokeLinecap="round" /> : null}
              {kind >= 2 ? <ellipse cx={0} cy={0} rx={6} ry={1.6} fill="#f6fffc" opacity={0.7} /> : null}
            </g>
          );
        })}
        {/* hyacinth in the shallows, a raft drifting mid-river, shapla lilies */}
        <Hyacinth x={690} y={852} s={1.25} f={f} seed={3} />
        <Hyacinth x={800} y={862} s={0.9} f={f} seed={9} />
        <Hyacinth x={1060} y={860} s={1.15} f={f} seed={14} />
        <Hyacinth x={1240} y={566} s={0.7} f={f} seed={21} />
        <Hyacinth x={820} y={548} s={0.6} f={f} seed={25} />
        <Hyacinth x={1560 + f * 0.2} y={596} s={0.62} f={f} seed={27} />
        <Shapla x={950} y={790} s={1.25} f={f} seed={4} />
        <Shapla x={1260} y={700} s={0.95} f={f} seed={8} />
        <Shapla x={560} y={650} s={0.85} f={f} seed={16} />
        <Shapla x={1700} y={606} s={0.75} f={f} seed={18} />
        <Shapla x={1100} y={600} s={0.6} f={f} seed={19} />
        {/* soft rings around hyacinth and reeds at the bank */}
        {[[690, 856], [800, 866], [1060, 864], [950, 796]].map(([x, y], i) => {
          const t = (f * 0.014 + i * 0.27) % 1;
          return <ellipse key={i} cx={x} cy={y + 4} rx={40 + t * 40} ry={5 + t * 5} fill="none" stroke="#e8fbf6" strokeWidth={1.4} opacity={0.5 * (1 - t)} />;
        })}
        {/* foam lapping the mud edge */}
        <g filter={`url(#${gid}-bl)`}>
          {Array.from({ length: 30 }, (_, i) => {
            const u = i / 29;
            const p = nearLip(u);
            const lap = noise2D("lap", f * 0.04 + u * 6, i) * 3;
            return <ellipse key={i} cx={p.x} cy={p.y - 22 + lap} rx={34 + hash(i) * 40} ry={2.4 + hash(i + 2) * 1.6} fill="#effffa" opacity={0.5} />;
          })}
        </g>
      </g>
    </g>
  );
};
