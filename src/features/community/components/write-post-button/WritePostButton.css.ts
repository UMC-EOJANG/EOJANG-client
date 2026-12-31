import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "12px 18px",
  justifyContent: "center",
  alignItems: "center",
  width: "fit-content",

  borderRadius: "24px",
  background: "#2B2B2B",
  color: "#FFF",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: "140%",
});
