import {
  createGlobalTheme,
  createGlobalThemeContract,
} from "@vanilla-extract/css";

const values = {
  color: {
    // Black gray (Figma: Black gray/*)
    black: {
      100: "#000000",
      90: "#1a1a1a",
      80: "#333333",
      70: "#4d4d4d",
      60: "#666666",
      50: "#808080",
      40: "#999999",
      30: "#b2b2b2",
      20: "#cccccc",
      10: "#e5e5e5",
      5: "#f2f2f2",
      3: "#fafafa",
    },
    white: "#ffffff",
    // Black opacity (Figma: Black opacity/Black O*)
    blackOpacity: {
      90: "rgba(0, 0, 0, 0.9)",
      80: "rgba(0, 0, 0, 0.8)",
      70: "rgba(0, 0, 0, 0.7)",
      60: "rgba(0, 0, 0, 0.6)",
      50: "rgba(0, 0, 0, 0.5)",
      40: "rgba(0, 0, 0, 0.4)",
      30: "rgba(0, 0, 0, 0.3)",
      20: "rgba(0, 0, 0, 0.2)",
      10: "rgba(0, 0, 0, 0.1)",
    },
    blue: {
      main: "#4687eb",
      gradient: "linear-gradient(90deg, #61a8f8, #4e7bdc)",
      blue5: "#eef6fa",
    },
    bluegray: {
      5: "#f7f9fb",
      10: "#e2e7ed",
      15: "#c6d0dc",
      20: "#a7b5c3",
      40: "#808c9b",
    },
    other: {
      green: "#5da575",
      red: "#d65853",
    },
  },
  space: {
    small: "8px",
    medium: "16px",
    large: "32px",
  },
};

// 변수 이름을 고정(--color-blue-blue2 등)해서 globals.css에서도 쓸 수 있게 한다.
export const vars = createGlobalThemeContract(values, (_value, path) =>
  path.join("-"),
);

createGlobalTheme(":root", vars, values);

// 짧게 쓰기 위한 별칭: vars.color.black[100] → color.black[100]
export const color = vars.color;
export const space = vars.space;
