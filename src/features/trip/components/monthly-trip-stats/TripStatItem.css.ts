import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "2px",
  flex: "1 0 0",
});

export const label = style({
  color: "#8A8A8A",
  fontSize: "11px",
  fontWeight: 400,
});

export const value = style({
  color: "#1F1F1F",
  fontSize: "14px",
  fontWeight: 700,
});
