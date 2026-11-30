import React from "react";
import { AbsoluteFill } from "remotion";
import { BN_FONT, ensureBanglaFont } from "../cinematic/fonts";
import { SAMPLES } from "./DepthKit";
import { Sample01World } from "./Sample01_UjancharHouse";
import { Sample02World } from "./Sample02_Kachari";
import { Sample03World } from "./Sample03_Pathshala";
import { Sample04World } from "./Sample04_VedicPond";
import { Sample05World } from "./Sample05_TitashBank";

ensureBanglaFont();

const SETTLED_F = 40;
const SCALE = 0.33;
const CELL_W = `calc((100% - 24px) / 3)`;

const SampleCell: React.FC<{ index: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  index,
  children,
  style,
}) => (
  <div
    style={{
      position: "relative",
      overflow: "hidden",
      borderRadius: 6,
      border: "1px solid rgba(217, 203, 184, 0.32)",
      background: "#1a1410",
      minHeight: 0,
      minWidth: 0,
      height: "100%",
      ...style,
    }}
  >
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          width: 1920,
          height: 1080,
          transform: `scale(${SCALE})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
    <div
      style={{
        position: "absolute",
        left: 10,
        bottom: 10,
        zIndex: 4,
        fontFamily: BN_FONT,
        fontSize: 16,
        fontWeight: 600,
        lineHeight: 1.25,
        color: "#f6f1e6",
        background: "rgba(42, 31, 20, 0.78)",
        padding: "4px 10px",
        borderRadius: 6,
        maxWidth: "92%",
        pointerEvents: "none",
      }}
    >
      SAMPLE {index + 1} · {SAMPLES[index].en}
    </div>
  </div>
);

/** Five library depth samples at settled mid-push (frame 40) — director contact sheet. */
export const LibrarySampleSheet: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "#2a1f14",
      padding: 14,
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gridTemplateRows: "1fr 1fr",
      gap: 12,
      boxSizing: "border-box",
    }}
  >
    <SampleCell index={0}>
      <Sample01World f={SETTLED_F} />
    </SampleCell>
    <SampleCell index={1}>
      <Sample02World f={SETTLED_F} />
    </SampleCell>
    <SampleCell index={2}>
      <Sample03World f={SETTLED_F} />
    </SampleCell>
    <div
      style={{
        gridColumn: "1 / -1",
        display: "flex",
        justifyContent: "center",
        alignItems: "stretch",
        gap: 12,
        minHeight: 0,
        height: "100%",
      }}
    >
      <div style={{ flex: `0 0 ${CELL_W}`, minWidth: 0, height: "100%" }}>
        <SampleCell index={3}>
          <Sample04World f={SETTLED_F} />
        </SampleCell>
      </div>
      <div style={{ flex: `0 0 ${CELL_W}`, minWidth: 0, height: "100%" }}>
        <SampleCell index={4}>
          <Sample05World f={SETTLED_F} />
        </SampleCell>
      </div>
    </div>
  </AbsoluteFill>
);