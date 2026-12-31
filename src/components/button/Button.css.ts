import { recipe } from "@vanilla-extract/recipes";

import { font } from "@/styles/font";
import { color } from "@/styles/theme.css";

export const button = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    selectors: {
      "&:disabled": {
        backgroundColor: color.bluegray[10],
        color: color.black[3],
        cursor: "not-allowed",
      },
    },
  },
  variants: {
    variant: {
      primary: { backgroundColor: color.blue.main, color: color.black[3] },
      secondary: {
        backgroundColor: color.black[5],
        color: color.black[50],
      },
      red: { backgroundColor: color.other.red, color: color.black[3] },
    },
    size: {
      large: {
        height: 54,
        padding: "0 10px",
        borderRadius: 100,
        ...font.heading.m18,
      },
      medium: {
        height: 50,
        padding: "0 10px",
        borderRadius: 100,
        ...font.body.m16,
      },
    },
  },
  defaultVariants: { variant: "primary", size: "large" },
});
