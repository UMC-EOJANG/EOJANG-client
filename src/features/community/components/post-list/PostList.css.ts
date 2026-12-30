import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  alignSelf: "stretch",
  paddingBottom: "80px",
});
