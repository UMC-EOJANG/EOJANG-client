import { style, styleVariants } from "@vanilla-extract/css";

import { color } from "@/styles/theme.css";

const base = style({
  display: "flex",
  alignItems: "center",
  height: 53,
  borderRadius: 7,
  padding: "14.5px 16.5px",
});

export const button = styleVariants({
  kakao: [base, { background: "#FEE500" }],
  google: [base, { background: color.black[3] }],
});

export const label = style({
  flex: 1,
  textAlign: "center",
  fontSize: 16,
  lineHeight: "24px",
  fontWeight: 400,
  color: "rgba(0, 0, 0, 0.85)",
});
