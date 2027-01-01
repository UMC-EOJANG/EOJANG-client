import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const container = style({
  background: color.blue.gradient,
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "216px 17px 41px",
});

export const logo = style({
  marginBottom: 14,
  display: "flex",
});

export const tagline = style({
  ...font.body.m12,
  color: color.black[3],
});

export const buttons = style({
  display: "flex",
  flexDirection: "column",
  gap: 10,
  width: "100%",
  marginTop: "auto",
});
