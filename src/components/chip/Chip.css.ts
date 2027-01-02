import { style } from "@vanilla-extract/css";

import { color } from "@/styles/theme.css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const chip = style({
  display: "inline-flex",
  padding: "6px 14px",
  alignItems: "center",
  flexShrink: 0,

  borderRadius: "16px",
  border: `1px solid ${color.black[20]}`,
  background: color.white,
  color: color.black[40],
  fontSize: "13px",
  fontWeight: 500,
  whiteSpace: "nowrap",
});

export const selected = style([
  chip,
  {
    borderColor: color.blue.main,
    background: color.blue.main,
    color: color.white,
  },
]);
