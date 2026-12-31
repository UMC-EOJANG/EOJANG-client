import { style } from "@vanilla-extract/css";

import { color } from "@/styles/theme.css";

export const container = style({
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

export const buttonRow = style({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 8,
  margin: "0 65px",
});

export const badgeImage = style({
  width: 96,
  height: 96,
  borderRadius: "50%",
  backgroundColor: color.black[5],
});

export const buttonGroup = style({
  display: "flex",
  flexDirection: "column",
  gap: 5,
  padding: "0 10px",
});
