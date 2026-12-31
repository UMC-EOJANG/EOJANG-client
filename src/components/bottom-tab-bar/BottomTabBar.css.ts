import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const container = style({
  position: "fixed",
  bottom: 20,
  left: "50%",
  transform: "translateX(-50%)",
  width: "calc(min(100%, var(--app-max-width)) - 40px)", // 프레임 폭 - 좌우 여백 20씩
  display: "flex",
  justifyContent: "space-around",
  alignItems: "center",
  height: 64,
  overflow: "hidden",
  borderRadius: "100px",
  border: `1px solid ${color.bluegray[5]}`,
  backgroundColor: "rgba(255, 255, 255, 0.5)",
  boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
  backdropFilter: "blur(4px)",
  WebkitBackdropFilter: "blur(4px)",
  padding: "0 12px",
});

export const tab = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
    flex: 1,
  },
  variants: {
    active: {
      true: { color: color.blue.main },
      false: { color: color.bluegray[40] },
    },
  },
});

export const label = style({
  ...font.caption.r12,
  WebkitTextStroke: "0.25px currentColor",
});
