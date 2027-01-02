import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  flex: 1,
  gap: "12px",
  alignSelf: "stretch",

  textAlign: "center",
});

export const title = style({
  alignSelf: "stretch",

  ...font.display.r24,
});

export const description = style({
  alignSelf: "stretch",

  ...font.body.r14,
  color: color.black[50],
});
