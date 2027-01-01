import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  alignSelf: "stretch",
  overflowX: "auto",
  scrollbarWidth: "none",
  marginInline: "-20px",
  paddingInline: "20px",
});
