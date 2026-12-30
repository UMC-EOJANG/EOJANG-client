import { style } from "@vanilla-extract/css";

// TODO: 디자인 확정 후 디자인 토큰 및 세부 스타일 적용

export const container = style({
  display: "flex",
  padding: "4px 0 12px",
  flexDirection: "column",
  gap: "6px",
  alignSelf: "stretch",
});

export const postContent = style({
  display: "flex",
  alignItems: "flex-start",
  gap: "12px",
  alignSelf: "stretch",
});

export const textContent = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "4px",
  flex: "1 0 0",
  minWidth: 0,
});

export const title = style({
  alignSelf: "stretch",

  fontSize: "16px",
  fontWeight: 700,
  color: "#2B2B2B",
});

export const content = style({
  alignSelf: "stretch",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 2,
  overflow: "hidden",

  color: "#6E6E6E",
  fontSize: "13px",
  fontWeight: 400,
  lineHeight: "140%",
});

export const thumbnail = style({
  width: "64px",
  height: "64px",
  flexShrink: 0,

  borderRadius: "8px",
  background: "#EDEDED",
});

export const postInfo = style({
  display: "flex",
  justifyContent: "space-between",
  gap: "8px",
  alignSelf: "stretch",

  color: "#A3A3A3",
  fontSize: "11px",
  fontWeight: 400,
  lineHeight: "140%",
});

export const divider = style({
  height: "1px",
  alignSelf: "stretch",

  background: "#D6D6D6",
});
