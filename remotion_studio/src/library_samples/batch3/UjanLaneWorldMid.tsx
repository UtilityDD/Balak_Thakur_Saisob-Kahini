/**
 * Ujanchar lane — shade trees beside the gali. Drawn SVG, no image props.
 * One mango tree on each bank and a palm at the far left.
 * Nothing stands in world x 860–1220.
 */
import React from "react";
import { DrawnShadeTree } from "../SvgGrove";
import { SvgPalm } from "../SvgNature";

export const UjanLaneMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    <SvgPalm x={-60} y={y - 30} h={520} f={f} flip />
    <DrawnShadeTree x={240} y={y - 8} h={620} f={f} seed={3} />
    <DrawnShadeTree x={1860} y={y - 16} h={540} f={f} seed={8} flip />
  </g>
);
