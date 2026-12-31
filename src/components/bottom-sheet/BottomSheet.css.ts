import { style } from "@vanilla-extract/css";

import { color } from "@/styles/theme.css";

export const overlay = style({
  position: "fixed",
  top: 0,
  bottom: 0,
  left: "50%",
  transform: "translateX(-50%)",
  width: "100%",
  maxWidth: "var(--app-max-width)",
  backgroundColor: color.blackOpacity[40],
  zIndex: 100,
});

// vaul이 드래그 시 transform을 쓰므로 가운데 정렬은 transform 대신 margin auto로
export const container = style({
  position: "fixed",
  bottom: 0,
  left: 0,
  right: 0,
  zIndex: 101,
  display: "flex",
  flexDirection: "column",
  width: "100%",
  maxWidth: "var(--app-max-width)",
  maxHeight: "90dvh",
  margin: "0 auto",
  outline: "none",
  borderRadius: "16px 16px 0 0",
  backgroundColor: color.white,
});

export const handle = style({
  flexShrink: 0,
  width: 59,
  height: 4,
  margin: "10px auto 0",
  borderRadius: 2,
  backgroundColor: color.black[20],
});

export const content = style({
  flex: 1,
  minHeight: 0,
  overflowY: "auto",
  padding: 20,
});

export const srOnly = style({
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
});
