import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const container = style({
  position: "relative",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  height: 24,
  padding: "0 20px",
  margin: "6px 0",
});

export const backButton = style({
  display: "flex",
  alignItems: "center",
});

export const title = style({
  ...font.heading.m16,
  color: color.black[100],
  position: "absolute",
  transform: "translateX(-50%)",
  left: "50%",
});

export const rightAction = style({
  marginLeft: "auto",
});
