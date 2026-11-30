import React from "react";
import { staticFile } from "remotion";
import { clamp, lerp } from "../../../cinematic/core/anim";
import type { Pose } from "../../../cinematic/rig/Puppet";
import { GESTURES } from "../../../cinematic/rig/Puppet";
import { Ep07Pandit } from "../Ep07Cast";
import { Ep05SeatedBalak, EP05R_LIGHT, EP05R_SCALE } from "../../episode05_rewrite/Ep05RewriteCast";
import { FigureDefs } from "../../episode05_rewrite/scenes/RewriteKit";

/**
 * The soft boxless Episode 8 glimpse (TTL-10a) for the Episode 7 outro: the UJANCHAR VERANDA at dawn, the master (Ananda
 * Master) seated beside a quietly absorbed Biru (Balak). Episode 8 has the master teaching him at home, so this is the
 * Ujanchar house, not a pathshala. STAND-IN / NO NEW PLATE (director brief): `ghibli_ep06/ujanchar_veranda_back.png` lightly lit as
 * a dream (cool peach dawn wash, a low haze, a few slow motes); the master is the `Ep07Pandit` (variant a) Puppet (an elder with a
 * moustache: stand-in until the real Ananda Master is cast). Plants and the house stand still; breathing, blinks and a
 * drifting mote layer are the life. `EP08_GLIMPSE_PLATE` is the one constant to change when a real glimpse plate exists.
 *
 * Drawn in 1920 x 1080 user space inside an SVG; the parent crops it with the soft radial mask (no box).
 */

export const EP08_GLIMPSE_PLATE = "images/ghibli_ep06/ujanchar_veranda_back.png";
const W = 1920;
const H = 1080;

/** the focus of the veranda in the plate (px) and the zoom into it */
const FOCUS = { x: 930, y: 650, z: 2.0 };
const MASTER = { x: 840, y: 786, s: 0.5 };
const BIRU = { x: 1000, y: 790, s: EP05R_SCALE.seatedBalak.s * 0.5 };

const masterActing = (fr: number): Partial<Pose> => {
  /* teaching: one open hand lifts slowly now and then toward the child, then settles; head tilts a little */
  const u = 0.5 - 0.5 * Math.cos((fr / 70) * Math.PI * 2);
  return {
    ...GESTURES.coaxHand,
    lean: 5 + 2 * u,
    headTilt: 3,
    bodyTurn: 0.35,
    smile: 0.28,
    brow: 0.1,
    eyeY: 0.3,
    eyeX: 0.4,
    rS: lerp(34, 46, u),
  };
};

/** `f` = frames since the glimpse started; `life` = 0..1 over the glimpse (a slow drift) */
export const Ep08Glimpse: React.FC<{ f: number; life: number }> = ({ f, life }) => {
  const z = FOCUS.z * (1 + 0.04 * life);
  const tx = W / 2 - FOCUS.x * z + (6 - 12 * life);
  const ty = H / 2 - FOCUS.y * z + (2 - 5 * life);
  const light = EP05R_LIGHT.lateMorning;
  const mote = (i: number) => {
    const t = ((f * 0.0042 + i * 0.173) % 1 + 1) % 1;
    return { x: 520 + ((i * 211) % 900) + 26 * Math.sin(f * 0.02 + i * 2.1), y: 880 - t * 520, o: Math.sin(Math.PI * t) * 0.55 };
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="g8-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9c4" stopOpacity="0.0" />
          <stop offset="0.55" stopColor="#ffd9c4" stopOpacity="0.0" />
          <stop offset="1" stopColor="#ffe6d2" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <g transform={`translate(${tx} ${ty}) scale(${z})`}>
        <image href={staticFile(EP08_GLIMPSE_PLATE)} x={0} y={0} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
        <FigureDefs f={f} zoom={z} rim={0.6} />
        {/* the master seated cross-legged on the veranda, Biru facing him (near the doorway, in the cool light) */}
        <Ep07Pandit variant="a" f={f} lifeF={f} x={MASTER.x} y={MASTER.y} scale={MASTER.s} seated sitStyle="crossLegged" light={light} acting={masterActing} />
        <Ep05SeatedBalak
          x={BIRU.x}
          y={BIRU.y}
          s={BIRU.s}
          f={f}
          lifeF={f}
          flip
          pose="sitCross"
          face={{ lookX: -0.5, smile: 0.12, eyesDown: 0.25 }}
          zoom={z}
          inkDefs={false}
          glowK={0.35}
          lapDetails={false}
        />
        {/* a few slow motes in the dawn light */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const m = mote(i);
          return <circle key={i} cx={m.x} cy={m.y} r={3} fill="#fff1d0" opacity={m.o * 0.7} />;
        })}
        <rect x={0} y={0} width={W} height={H} fill="url(#g8-haze)" />
      </g>
      {/* dream light: cool peach dawn wash from the upper left, soft */}
      <rect x={0} y={0} width={W} height={H} fill="#ffc9b0" opacity={0.18 + 0.06 * clamp(life * 2)} style={{ mixBlendMode: "soft-light" }} />
      <rect x={0} y={0} width={W} height={H} fill="#c9d8f0" opacity={0.1} style={{ mixBlendMode: "soft-light" }} />
    </svg>
  );
};
