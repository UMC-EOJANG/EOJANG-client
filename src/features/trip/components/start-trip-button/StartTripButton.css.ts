import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  height: "52px",
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "stretch",

  borderRadius: "10px",
  background: "#2B2B2B",

  color: "#FFF",
  fontSize: "15px",
  fontWeight: 500,
});
