import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "10px 12px",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "2px",
  flex: "1 0 0",

  borderRadius: "10px",
  background: "#F5F5F5",
});

export const label = style({
  color: "#6E6E6E",
  fontSize: "11px",
  fontWeight: 400,
  lineHeight: "140%",
});

export const value = style({
  color: "#1F1F1F",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: "140%",
});
