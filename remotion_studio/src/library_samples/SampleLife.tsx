/**
 * Reusable SVG-only life dressing for library sample worlds (STO-25 / GHB-PLATE-02).
 * Ghibli watercolor + sepia ink, East Bengal circa 1900. Plain <g> groups — no GhibliLayer.
 * No people, no jewellery.
 */
import React from "react";
import { hash, noise1 } from "../cinematic/core/anim";
import { BN_FONT } from "../cinematic/fonts";

const INK = "#3A2618";
const IW = 1.1;

const Q = {
  terracotta: "#b25a2e",
  terracottaDark: "#8e4220",
  terracottaHi: "#e08a52",
  mat: "#dcc890",
  matWeave: "#a88650",
  matEdge: "#8a6a38",
  slateFrame: "#6b4a2a",
  slate: "#38413a",
  slateHi: "#4a5550",
  chalk: "#f4efe2",
  wood: "#a88458",
  woodDark: "#6a4a28",
  paper: "#efe2c2",
  brass: "#c99a3e",
  brassHi: "#e8c06a",
  brassLo: "#8a5f22",
  cloth: "#a8342a",
  reed: "#5d7636",
  hyacinth: "#5f9a4e",
  hyacinthHi: "#7fae5a",
  lilyWhite: "#fbf7ec",
  lotusPink: "#f0a9b8",
  boat: "#8a5c3a",
  bamboo: "#7a5a32",
} as const;

/* ------------------------------------------------------------------ helpers */

const KolshiOne: React.FC<{ s: number; seed: number }> = ({ s, seed }) => {
  const wobble = (hash(seed + 11) - 0.5) * 2;
  return (
    <g transform={`scale(${s}) rotate(${wobble.toFixed(1)})`}>
      <ellipse cx={0} cy={0} rx={18} ry={3.5} fill="#2a1a0c" opacity={0.28} />
      <path
        d="M -9 -38 C -9 -32 -20 -30 -20 -16 C -20 -4 -10 0 0 0 C 10 0 20 -4 20 -16 C 20 -30 9 -32 9 -38 Z"
        fill={Q.terracotta}
        stroke={INK}
        strokeWidth={IW * 0.7}
        strokeLinejoin="round"
      />
      <ellipse cx={0} cy={-39} rx={11} ry={3.4} fill={Q.terracottaDark} stroke={INK} strokeWidth={IW * 0.5} />
      <path d="M -14 -24 C -10 -28 -4 -29 2 -28" stroke={Q.terracottaHi} strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d="M -18 -15 C -8 -11 8 -11 18 -15" stroke="#7a3818" strokeWidth={1.2} fill="none" opacity={0.5} />
    </g>
  );
};

/* ------------------------------------------------------------------ exports */

/** Three clay kolshi in a row; (x, y) = the front pot's base centre. */
export const ClayPotRow: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => {
  const scales = [1, 0.88 + hash(seed) * 0.1, 0.92 + hash(seed + 2) * 0.08];
  const gaps = [0, 34 + hash(seed + 5) * 8, 68 + hash(seed + 7) * 10];
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {gaps.map((gx, i) => (
        <g key={i} transform={`translate(${gx}, ${i % 2 ? 1.5 : 0})`}>
          <KolshiOne s={scales[i]} seed={seed + i * 3} />
        </g>
      ))}
    </g>
  );
};

/** Woven palm-leaf চাটাই; (x, y) = centre on the floor; w wide, d deep (foreshortened). */
export const PalmMat: React.FC<{ x: number; y: number; w?: number; d?: number }> = ({ x, y, w = 180, d }) => {
  const dd = d ?? w * 0.22;
  const hw = w / 2;
  const back = hw * 0.9;
  const outline = `M ${-back} ${-dd / 2} L ${back} ${-dd / 2} L ${hw} ${dd / 2} L ${-hw} ${dd / 2} Z`;
  const n = Math.max(8, Math.round(w / 9));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={dd / 2 + 1} rx={hw * 1.02} ry={3} fill="#2a1a0c" opacity={0.2} />
      <path d={outline} fill={Q.mat} stroke={INK} strokeWidth={IW * 0.8} strokeLinejoin="round" />
      <g stroke={Q.matWeave} strokeWidth={1} opacity={0.68}>
        {Array.from({ length: n }, (_, i) => {
          const u = -hw + (i + 0.5) * (w / n);
          return (
            <React.Fragment key={i}>
              <line x1={u * 0.9 - 4} y1={-dd / 2 + 1} x2={u + 4} y2={dd / 2 - 1} />
              <line x1={u * 0.9 + 4} y1={-dd / 2 + 1} x2={u - 4} y2={dd / 2 - 1} opacity={0.45} />
            </React.Fragment>
          );
        })}
      </g>
      <path d={outline} fill="none" stroke={Q.matEdge} strokeWidth={2} />
      <path d={`M ${-hw + 4} ${dd / 2 - 2} L ${hw - 4} ${dd / 2 - 2}`} stroke="#f0dca4" strokeWidth={1.2} opacity={0.55} />
    </g>
  );
};

/** School slate in a wooden frame; (x, y) = middle of the bottom edge; ক খ in chalk. */
export const Slate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const W = 64;
  const H = 46;
  const fr = 5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={1} cy={2} rx={W * 0.55} ry={4} fill="#2a1a0c" opacity={0.22} />
      <rect x={-W / 2} y={-H} width={W} height={H} rx={3} fill={Q.slateFrame} stroke={INK} strokeWidth={IW * 0.85} />
      <rect x={-W / 2 + 1} y={-H + 1} width={W - 2} height={2} fill="#b98654" opacity={0.55} />
      <rect x={-W / 2 + fr} y={-H + fr} width={W - 2 * fr} height={H - 2 * fr} fill={Q.slate} stroke={INK} strokeWidth={0.6} />
      <rect x={-W / 2 + fr} y={-H + fr} width={W - 2 * fr} height={(H - 2 * fr) * 0.42} fill={Q.slateHi} opacity={0.28} />
      <ellipse cx={-8} cy={-H * 0.42} rx={14} ry={6} fill={Q.chalk} opacity={0.07} />
      <text x={0} y={-H * 0.36} textAnchor="middle" fontFamily={BN_FONT} fontWeight={600} fontSize={17} fill={Q.chalk} opacity={0.84}>
        ক খ
      </text>
    </g>
  );
};

/** Kochuripana raft: rosette of rounded leaves and lilac spikes; slight bob on f. */
export const WaterHyacinth: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const bob = Math.sin(f * 0.05) * 0.9 * s + noise1(f * 0.03, 2) * 0.4 * s;
  const leaves = 10;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${s})`}>
      <ellipse cx={0} cy={1} rx={34} ry={5} fill="#2c4a3a" opacity={0.28} />
      {Array.from({ length: leaves }, (_, i) => {
        const h = hash(i * 1.7 + 3);
        const back = i % 2 === 0;
        const lx = (i - (leaves - 1) / 2) * 4.4 + (h - 0.5) * 4;
        const lh = (back ? 9 : 4) + h * 5;
        const sway = Math.sin(f * 0.05 + i) * 0.75;
        const lean = (lx / 24) * 6 + sway;
        const fill = [Q.hyacinth, "#6ea85a", "#4f8a45", "#5f9a4e"][i % 4];
        return (
          <g key={i}>
            <ellipse cx={lx + lean * 0.35} cy={-lh * 0.4} rx={2.6} ry={lh * 0.45 + 1.5} fill={Q.hyacinthHi} stroke={INK} strokeWidth={0.35} strokeOpacity={0.35} />
            <ellipse
              cx={lx + lean}
              cy={-lh - 3}
              rx={8}
              ry={5.2}
              fill={fill}
              stroke={INK}
              strokeWidth={0.5}
              strokeOpacity={0.42}
              transform={`rotate(${lean * 2.2} ${lx + lean} ${-lh - 3})`}
            />
            <ellipse cx={lx + lean - 2} cy={-lh - 4.5} rx={3.2} ry={1.5} fill="#c3dc98" opacity={0.45} />
          </g>
        );
      })}
      <g transform={`translate(${(hash(5) - 0.5) * 12} 0)`}>
        <path
          d={`M 0 -12 Q ${Math.sin(f * 0.04) * 2} -26 ${Math.sin(f * 0.04) * 3} -38`}
          stroke="#5d8a45"
          strokeWidth={1.5}
          fill="none"
        />
        {Array.from({ length: 5 }, (_, k) => {
          const fy = -30 - k * 3.4;
          const fx = Math.sin(f * 0.04 + k) * 2.5 + (k % 2 ? 3 : -3);
          return (
            <ellipse
              key={k}
              cx={fx}
              cy={fy}
              rx={3.4}
              ry={2.2}
              fill={k % 2 ? "#b79ad6" : "#c7aee2"}
              stroke="#5a3f7a"
              strokeWidth={0.35}
              strokeOpacity={0.55}
            />
          );
        })}
      </g>
    </g>
  );
};

/** শাপলা (white) or padma-style pink lotus cluster on pads; (x, y) = cluster centre on water. */
export const LilyCluster: React.FC<{ x: number; y: number; s?: number; kind: "white" | "pink" }> = ({ x, y, s = 1, kind }) => {
  const count = kind === "white" ? 4 : 3;
  const seed = kind === "white" ? 11 : 29;
  const pads = Array.from({ length: count }, (_, i) => {
    const h1 = hash(i * 3.1 + seed);
    const h2 = hash(i * 7.3 + seed);
    return { px: (h1 - 0.5) * 52, py: (h2 - 0.5) * 14, r: 11 + h2 * 6, rot: (h1 - 0.5) * 36, i };
  });
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {pads.map(({ px, py, r, rot, i }) => {
        const ry = r * 0.32;
        const fill = ["#4f7a43", "#5f8a4c", "#6f9853"][i % 3];
        const padD = `M 0 0 Q ${r} ${ry * 0.3} ${r * 0.95} 0 Q 0 ${-ry * 0.2} ${-r * 0.95} 0 Q ${-r} ${ry * 0.3} 0 0 Z`;
        return (
          <g key={i} transform={`translate(${px}, ${py}) rotate(${rot})`}>
            <ellipse cx={0} cy={ry * 0.35} rx={r * 1.04} ry={ry * 1.05} fill="#2f4f3f" opacity={0.22} />
            <path d={padD} fill={fill} opacity={0.94} stroke={INK} strokeWidth={0.55} strokeOpacity={0.42} strokeDasharray="12 4 18 5" />
            <ellipse cx={-r * 0.22} cy={-ry * 0.2} rx={r * 0.42} ry={ry * 0.32} fill="#a9c27e" opacity={0.32} />
            {kind === "white" ? (
              <g transform={`translate(${r * 0.08} ${-ry * 0.45})`}>
                {Array.from({ length: 8 }, (_, k) => {
                  const a = (k / 8) * Math.PI * 2;
                  const fx = Math.cos(a) * r * 0.3;
                  const fy = Math.sin(a) * r * 0.1 - r * 0.07;
                  return (
                    <ellipse
                      key={k}
                      cx={fx}
                      cy={fy}
                      rx={r * 0.28}
                      ry={r * 0.09}
                      fill={Math.sin(a) > 0 ? Q.lilyWhite : "#ece6d6"}
                      stroke={INK}
                      strokeWidth={0.4}
                      strokeOpacity={0.38}
                      transform={`rotate(${(a * 180) / Math.PI} ${fx} ${fy})`}
                    />
                  );
                })}
                <ellipse cx={0} cy={-r * 0.12} rx={r * 0.15} ry={r * 0.09} fill="#f1cf5a" />
              </g>
            ) : (
              <g transform={`translate(0 ${-ry * 0.3})`}>
                {[-2, 2, -1, 1, 0].map((k) => {
                  const len = r * (k === 0 ? 0.82 : Math.abs(k) === 1 ? 0.75 : 0.62);
                  return (
                    <path
                      key={k}
                      d={`M 0 0 C ${-r * 0.24} ${-len * 0.28} ${-r * 0.16} ${-len * 0.82} 0 ${-len} C ${r * 0.16} ${-len * 0.82} ${r * 0.24} ${-len * 0.28} 0 0 Z`}
                      fill={Math.abs(k) === 2 ? "#e98ea2" : k === 0 ? "#f7c6d0" : Q.lotusPink}
                      stroke="#8a3a4a"
                      strokeWidth={0.45}
                      strokeOpacity={0.5}
                      transform={`rotate(${k * 22})`}
                    />
                  );
                })}
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Tiny empty village dinghy with a bamboo pole; (x, y) = waterline centre; gentle rock on f. */
export const VillageDinghy: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const rock = Math.sin(f * 0.06) * 2.2;
  const bob = Math.sin(f * 0.08) * 0.6;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${s})`}>
      <ellipse cx={0} cy={3} rx={46} ry={4} fill="#2f4a3c" opacity={0.25} />
      <g transform={`rotate(${rock})`}>
        <path d="M -46 -4 Q 0 8 48 -2 L 42 -8 Q 0 0 -40 -9 Z" fill={Q.boat} stroke={INK} strokeWidth={IW * 0.75} strokeLinejoin="round" />
        <path d="M -40 -6 Q -10 2 36 -4" fill="#9a6844" opacity={0.35} />
        <path d="M -38 -7 L 40 -7" stroke="#6a4024" strokeWidth={1.2} opacity={0.5} />
        {/* inner gunwale */}
        <path d="M -40 -2 Q 0 4 38 -1" fill="none" stroke={INK} strokeWidth={0.7} opacity={0.45} />
        {/* bamboo pole (nao-danda) */}
        <g transform="translate(-30 -6)">
          <path d="M 0 0 L 0 -58" stroke={Q.bamboo} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M 0 -12 L -8 -22" stroke={Q.bamboo} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M 0 -28 L 6 -38" stroke="#8a6838" strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
          <circle cx={0} cy={-60} r={2.2} fill="#5a4220" stroke={INK} strokeWidth={0.5} />
        </g>
      </g>
      <path d="M -52 2 Q 0 5 54 1" stroke="#8ab0a0" strokeWidth={0.9} opacity={0.45} fill="none" />
    </g>
  );
};

/** Kash/reed clump; base at (x, y); stalks sway on f. */
export const ReedClump: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 3 }) => {
  const stalks = 11;
  return (
    <g>
      <ellipse cx={x} cy={y + 1} rx={22 * s} ry={2.6 * s} fill="#2f4c40" opacity={0.24} />
      {Array.from({ length: stalks }, (_, i) => {
        const r1 = hash(seed + i * 3.3);
        const r2 = hash(seed * 1.9 + i * 7.1);
        const h = (38 + r1 * 58) * s;
        const bx = x + (i - (stalks - 1) / 2) * 3.1 * s;
        const sway = Math.sin(f * 0.045 + i * 0.8 + seed) * 2.6 * s + (r2 - 0.5) * 22 * s;
        const w = (1.3 + r2 * 1.2) * s;
        const tipX = bx + sway;
        const fill = [Q.reed, "#7a8f45", "#97a457", "#6c6f3a"][i % 4];
        return (
          <g key={i}>
            <path
              d={`M ${bx - w} ${y} Q ${bx + sway * 0.32} ${y - h * 0.55} ${tipX} ${y - h} Q ${bx + sway * 0.32 + w * 0.45} ${y - h * 0.48} ${bx + w} ${y} Z`}
              fill={fill}
              opacity={0.9}
              stroke={INK}
              strokeWidth={0.45}
              strokeOpacity={0.32}
            />
            {i % 4 === 1 && (
              <ellipse
                cx={tipX - sway * 0.08}
                cy={y - h * 0.84}
                rx={2.2 * s}
                ry={7 * s}
                fill="#7a5532"
                stroke={INK}
                strokeWidth={0.5}
                strokeOpacity={0.45}
                transform={`rotate(${sway * 0.85} ${tipX - sway * 0.08} ${y - h * 0.84})`}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Low sloping kachari clerk's desk with open ledger and brass inkpot; (x, y) = front foot centre. */
export const ClerkDesk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const deskW = 118;
  const deskD = 44;
  const skew = 14;
  const topY = -52;
  const ledgerX = 8;
  const ledgerY = topY - 6;
  const inkX = 42;
  const inkY = topY + 4;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={deskW * 0.62} ry={8} fill="#2a1a0c" opacity={0.22} />
      {/* legs */}
      <path d="M -46 0 L -50 -38 L -38 -38 L -34 0 Z" fill={Q.woodDark} stroke={INK} strokeWidth={IW * 0.65} />
      <path d="M 46 0 L 50 -38 L 38 -38 L 34 0 Z" fill={Q.wood} stroke={INK} strokeWidth={IW * 0.65} />
      {/* sloping top (seen from front-above) */}
      <path
        d={`M ${-deskW / 2} ${topY + deskD} L ${deskW / 2} ${topY + deskD} L ${deskW / 2 + skew} ${topY} L ${-deskW / 2 + skew * 0.4} ${topY} Z`}
        fill={Q.wood}
        stroke={INK}
        strokeWidth={IW * 0.85}
        strokeLinejoin="round"
      />
      <path d={`M ${-deskW / 2 + 6} ${topY + deskD - 4} L ${deskW / 2 - 4} ${topY + deskD - 4}`} stroke="#c9a06a" strokeWidth={1.2} opacity={0.45} />
      {/* apron */}
      <path d={`M ${-deskW / 2} ${topY + deskD - 2} L ${-deskW / 2} ${-4} L ${deskW / 2} ${-4} L ${deskW / 2} ${topY + deskD - 2} Z`} fill="#8a6038" opacity={0.22} />

      {/* open ledger (local) */}
      <g transform={`translate(${ledgerX}, ${ledgerY}) rotate(-6)`}>
        <path d="M -32 -4 L 28 -4 L 32 2 L -28 2 Z" fill={Q.cloth} stroke={INK} strokeWidth={IW * 0.75} strokeLinejoin="round" />
        <path d="M -28 2 L 28 2 L 28 26 L -28 26 Z" fill={Q.paper} stroke={INK} strokeWidth={IW * 0.6} />
        <path d="M 0 2 L 0 26" stroke={INK} strokeWidth={0.8} opacity={0.5} />
        {[0, 1, 2, 3, 4].map((line) => (
          <path
            key={line}
            d={`M -24 ${6 + line * 4.2} Q ${-8 + line} ${6.8 + line * 4.2} 22 ${6.2 + line * 4.2}`}
            stroke="#4a3426"
            strokeWidth={0.7}
            fill="none"
            opacity={0.55}
          />
        ))}
        <path d="M -20 4 L -20 24 M 6 4 L 6 24" stroke="#b4473a" strokeWidth={0.65} opacity={0.55} />
      </g>

      {/* brass inkpot */}
      <g transform={`translate(${inkX}, ${inkY})`}>
        <ellipse cx={2} cy={2} rx={16} ry={3} fill="#3e2920" opacity={0.22} />
        <path
          d="M -13 2 Q -15 -8 -7 -12 L 7 -12 Q 15 -8 13 2 Q 0 4.5 -13 2 Z"
          fill={Q.brass}
          stroke={INK}
          strokeWidth={IW * 0.75}
          strokeLinejoin="round"
        />
        <path d="M -11 -3 Q 0 -1 11 -3" stroke={Q.brassHi} strokeWidth={1.1} fill="none" opacity={0.55} />
        <ellipse cx={0} cy={-12.5} rx={8.5} ry={2.3} fill={Q.brassLo} stroke={INK} strokeWidth={0.9} />
        <ellipse cx={0} cy={-13.4} rx={5.5} ry={1.5} fill="#1c1410" />
      </g>
    </g>
  );
};