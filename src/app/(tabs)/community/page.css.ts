import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  padding: "12px 20px 16px",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  flex: "1 0 0",
  position: "relative",
});

export const writeButtonArea = style({
  position: "absolute",
  right: "32px",
  bottom: "35px",
});
