import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const form = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
});

export const fieldset = style({
  border: "none",
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
});

export const legend = style({
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
});

export const divider = style({
  border: "none",
  borderTop: `1px solid ${color.black[10]}`,
  margin: "6px 0",
});

export const item = style({
  display: "flex",
  alignItems: "center",
  textAlign: "center",
  justifyContent: "space-between",
  gap: 12,
  minHeight: 40,
});

export const view = style({
  ...font.body.m12,
  color: "#a3a3a3",
  flexShrink: 0,
});

export const notice = style({
  ...font.caption.r12,
  color: color.black[40],
  marginTop: 20,
});

export const submit = style({
  marginTop: "auto",
});
