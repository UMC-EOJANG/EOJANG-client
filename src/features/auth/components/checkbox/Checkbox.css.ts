import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const label = style({
  position: "relative",
  display: "flex",
  alignItems: "center",
  gap: 10,
  cursor: "pointer",
  height: 40,
});

export const input = style({
  position: "absolute",
  opacity: 0,
  width: 0,
  height: 0,
});

export const box = style({
  display: "inline-block",
  width: 18,
  height: 18,
  borderRadius: 4,
  border: `1px solid ${color.black[10]}`,
  background: color.white,
  flexShrink: 0,
  selectors: {
    [`${input}:checked + &`]: {
      background: color.blue.main,
      borderColor: color.blue.main,
    },
    [`${input}:focus-visible + &`]: {
      outline: `2px solid ${color.blue.main}`,
      outlineOffset: 2,
    },
  },
});

export const text = style({
  ...font.body.r16,
  color: color.black[90], // TODO: Figma #1F1F1F, 디자인 시스템 확인 후 확정
  transform: "translateY(-1px)",
});
