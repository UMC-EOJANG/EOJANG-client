import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  alignSelf: "stretch",
});

export const greetingText = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "2px",
  flex: "1 0 0",
});

export const nickname = style({
  color: "#6E6E6E",
  fontSize: "13px",
  fontWeight: 400,
  lineHeight: "140%",
});

export const message = style({
  color: "#1F1F1F",
  fontSize: "18px",
  fontWeight: 700,
  lineHeight: "140%",
});

export const mascot = style({
  display: "flex",
  width: "56px",
  height: "56px",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",

  borderRadius: "28px",
  background: "#EDEDED",
});
