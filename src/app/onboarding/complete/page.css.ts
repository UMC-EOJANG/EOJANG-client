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

export const content = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  gap: 5,
});

export const title = style({
  ...font.display.r24,
  marginTop: 9,
});

export const nickname = style({
  ...font.display.b24,
});

export const description = style({
  ...font.body.r14,
  color: color.black[50],
});
