import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  flex: 1,
  gap: "12px",
  alignSelf: "stretch",

  textAlign: "center",
  lineHeight: 1.4,
});

export const mascot = style({
  width: "120px",
  height: "120px",
  flexShrink: 0,

  borderRadius: "50%",
  background: "#EDEDED",
});

export const title = style({
  alignSelf: "stretch",

  color: "#1F1F1F",
  fontSize: "17px",
  fontWeight: 700,
});

export const description = style({
  alignSelf: "stretch",

  color: "#6E6E6E",
  fontSize: "13px",
  fontWeight: 400,
});
