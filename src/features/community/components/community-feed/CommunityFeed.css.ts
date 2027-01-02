import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const writeButtonArea = style({
  position: "absolute",
  right: "32px",
  bottom: "35px",
});

export const mascot = style({
  width: "120px",
  height: "120px",
  flexShrink: 0,

  borderRadius: "50%",
  background: "#EDEDED",
});
