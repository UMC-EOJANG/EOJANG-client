import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "10px 12px",
  alignItems: "flex-start",
  gap: "8px",
  alignSelf: "stretch",

  borderRadius: "10px",
  background: "#F5F5F5",
});
