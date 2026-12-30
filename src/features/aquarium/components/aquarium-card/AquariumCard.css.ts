import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "14px",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  flex: "1 0 0",
  alignSelf: "stretch",

  borderRadius: "12px",
  border: "1px solid #D6D6D6",
  background: "#FFF",
});

export const header = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
});

export const title = style({
  color: "#1F1F1F",
  fontSize: "15px",
  fontWeight: 700,
  lineHeight: "140%",
});

export const collectionLink = style({
  display: "flex",
  alignItems: "center",

  color: "#6E6E6E",
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "140%",
});

export const arrowIcon = style({
  width: "12px",
  height: "12px",
});
