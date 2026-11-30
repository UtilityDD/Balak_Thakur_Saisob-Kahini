/**
 * Sample 5: Titash bank. The picture lives in redo/Place05Titash.tsx.
 * River in perspective, earth lip, mud landing, one country boat. The boy stands on the grass.
 */
import React from "react";
import { Place05Titash } from "./redo/Place05Titash";

export const Sample05_TitashBank: React.FC<{ localF: number }> = (props) => <Place05Titash {...props} />;

export const Sample05World: React.FC<{ f: number }> = ({ f }) => <Place05Titash localF={f} />;
