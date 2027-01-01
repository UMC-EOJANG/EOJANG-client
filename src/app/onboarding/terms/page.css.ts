import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";

export const container = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: "0px 20px 26px 20px",
});

export const title = style({
  ...font.display.b24,
  margin: "31px 0 39px 0",
});
