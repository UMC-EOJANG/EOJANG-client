import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "12px 14px",
  alignItems: "center",
  gap: "8px",
  alignSelf: "stretch",

  borderRadius: "12px",
  background: "#1F1F1F",
  lineHeight: 1.4,
});

export const content = style({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  flex: "1 0 0",
});

export const title = style({
  color: "#FFF",
  fontSize: "13px",
  fontWeight: 700,
});

export const description = style({
  color: "#D6D6D6",
  fontSize: "11px",
  fontWeight: 400,
});

export const resumeButton = style({
  padding: "6px 12px",

  borderRadius: "14px",
  background: "#FFF",
  color: "#1F1F1F",
  fontSize: "12px",
  fontWeight: 700,
});
