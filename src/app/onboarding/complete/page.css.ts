import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const container = style({
  flex: 1,
  padding: "11px 20px 26px",
  display: "flex",
  flexDirection: "column",
});

export const skip = style({
  ...font.label.r14,
  color: color.black[30],
  alignSelf: "flex-end",
});

export const nickname = style({
  ...font.display.b24,
});
