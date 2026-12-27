import {
  createGlobalTheme,
  createGlobalThemeContract,
} from "@vanilla-extract/css";

const values = {
  color: {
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
      0: "#ffffff",
    },
    blue: {
      blue: "#7cd0f4",
      blue2: "#f7f9fb",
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
