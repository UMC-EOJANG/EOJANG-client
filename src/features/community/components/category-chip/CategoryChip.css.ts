import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const chip = style({
  display: "flex",
  padding: "6px 14px",
  alignItems: "center",
  flexShrink: 0,

  borderRadius: "16px",
  border: "1px solid #D6D6D6",
  background: "#FFF",
  color: "#6E6E6E",
  fontSize: "13px",
  fontWeight: 500,
  whiteSpace: "nowrap",
});

export const selected = style([
  chip,
  {
    border: "none",
    background: "#2B2B2B",
    color: "#FFF",
  },
]);
