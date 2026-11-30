import React from "react";
import { AbsoluteFill } from "remotion";
import { BN_FONT, ensureBanglaFont } from "../cinematic/fonts";
import { Sample01World } from "./Sample01_UjancharHouse";
import { Sample02World } from "./Sample02_Kachari";
import { Sample03World } from "./Sample03_Pathshala";
import { Sample04World } from "./Sample04_VedicPond";
import { Sample05World } from "./Sample05_TitashBank";

ensureBanglaFont();

const Cell: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ position: "relative", overflow: "hidden", border: "2px solid #d9cbb8", borderRadius: 8, background: "#efe4d4" }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.3334)", transformOrigin: "0 0", width: 1920, height: 1080 }}>
      {children}
    </div>
    <div
      style={{
        position: "absolute",
        left: 8,
        bottom: 8,
        fontFamily: BN_FONT,
        fontSize: 15,
        color: "#f6f1e6",
        background: "rgba(42,31,20,0.72)",
        padding: "3px 8px",
        borderRadius: 6,
        zIndex: 5,
      }}
    >
      {title}
    </div>
  </div>
);

/** 1920×1080 contact: five samples at frame 40, plus a legend cell. */
export const LibrarySampleSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a1f14", padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 12 }}>
    <Cell title="1 · Ujanchar house">
      <Sample01World f={40} />
    </Cell>
    <Cell title="2 · Kachari">
      <Sample02World f={40} />
    </Cell>
    <Cell title="3 · Pathshala">
      <Sample03World f={40} />
    </Cell>
    <Cell title="4 · Vedic pond">
      <Sample04World f={40} />
    </Cell>
    <Cell title="5 · Titash bank">
      <Sample05World f={40} />
    </Cell>
    <div style={{ color: "#f6f1e6", fontFamily: BN_FONT, padding: 18, lineHeight: 1.45 }}>
      <div style={{ fontSize: 22, fontWeight: 700 }}>Library samples</div>
      <div style={{ opacity: 0.85, marginTop: 8 }}>
        SVG architecture · image props · textures. No complete painted background. Slow zoom in each 96-frame sample to prove sharpness.
      </div>
    </div>
  </AbsoluteFill>
);
