import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const field = style({
  display: "flex",
  flexDirection: "column",
  gap: 6,
});

export const input = style({
  borderRadius: 12,
  border: `1px solid ${color.black[10]}`,
  padding: "11px 14px",
  ...font.body.m16,
  color: color.black[40],

  "::placeholder": {
    ...font.body.m12,
    color: color.black[20],
    transform: "translateY(-2px)",
  },

  ":focus": {
    border: `1.5px solid ${color.blue.main}`, // TODO: 디자이너 확인 필요
    outline: "none",
  },
});

export const error = style({
  ...font.body.r14,
  color: color.other.red,
});
