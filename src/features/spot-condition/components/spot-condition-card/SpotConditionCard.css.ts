import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "12px 14px",
  alignItems: "center",
  gap: "12px",
  alignSelf: "stretch",

  borderRadius: "12px",
  border: "1px solid #D6D6D6",
  background: "#FFF",
});

export const mapIcon = style({
  display: "flex",
  width: "40px",
  height: "40px",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",

  borderRadius: "20px",
  background: "#EDEDED",
});

export const content = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "2px",
  flex: "1 0 0",
});

export const title = style({
  alignSelf: "stretch",

  color: "#1F1F1F",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: "140%",
});

export const description = style({
  alignSelf: "stretch",

  color: "#6E6E6E",
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "140%",
});

export const arrowIcon = style({
  width: "8px",
  height: "20px",

  background: "#6E6E6E",
});