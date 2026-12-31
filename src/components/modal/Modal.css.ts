import { style } from "@vanilla-extract/css";

import { font } from "@/styles/font";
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

export const container = style({
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  zIndex: 101,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "calc(min(100%, var(--app-max-width)) - 48px)", // 프레임 폭 - 좌우 여백 24씩
  maxHeight: "calc(100dvh - 48px)", // 위아래 여백 24씩, 넘치면 content만 스크롤
  padding: "28px 24px 24px",
  borderRadius: 16,
  backgroundColor: color.white,
});

export const media = style({
  marginBottom: 16,
});

export const title = style({
  ...font.heading.m18,
  color: color.black[100],
  textAlign: "center",
  wordBreak: "keep-all",
  whiteSpace: "pre-line",
});

export const description = style({
  ...font.body.r16,
  marginTop: 12,
  color: color.black[50],
  textAlign: "center",
  wordBreak: "keep-all",
  whiteSpace: "pre-line",
});

export const content = style({
  width: "100%",
  minHeight: 0,
  overflowY: "auto",
  marginTop: 16,
});

export const actions = style({
  display: "grid",
  gridAutoFlow: "column",
  gridAutoColumns: "1fr",
  gap: 8,
  width: "100%",
  marginTop: 12,
});
