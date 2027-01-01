import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  height: "6px",
  alignItems: "flex-start",
  alignSelf: "stretch",

  borderRadius: "3px",
  background: "#EDEDED",
});

export const progress = style({
  height: "100%",

  borderRadius: "3px",
  background: "#1F1F1F",
});
