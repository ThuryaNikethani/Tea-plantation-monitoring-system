export const categorical = {
  blue: { light: "#2a78d6", dark: "#3987e5" },
  aqua: { light: "#1baf7a", dark: "#199e70" },
  yellow: { light: "#eda100", dark: "#c98500" },
  green: { light: "#008300", dark: "#008300" },
  violet: { light: "#4a3aa7", dark: "#9085e9" },
  red: { light: "#e34948", dark: "#e66767" },
  magenta: { light: "#e87ba4", dark: "#d55181" },
  orange: { light: "#eb6834", dark: "#d95926" },
};

export const sequentialBlue = {
  100: "#cde2fb",
  200: "#9ec5f4",
  300: "#6da7ec",
  400: "#3987e5",
  500: "#256abf",
  600: "#184f95",
  700: "#0d366b",
};

export const status = {
  good: { light: "#0ca30c", dark: "#0ca30c" },
  warning: { light: "#fab219", dark: "#fab219" },
  serious: { light: "#ec835a", dark: "#ec835a" },
  critical: { light: "#d03b3b", dark: "#d03b3b" },
};

export const chrome = {
  light: {
    surface: "#fcfcfb",
    ink: "#0b0b0b",
    inkSecondary: "#52514e",
    inkMuted: "#898781",
    grid: "#e1e0d9",
    axis: "#c3c2b7",
  },
  dark: {
    surface: "#15211a",
    ink: "#ffffff",
    inkSecondary: "#c3c2b7",
    inkMuted: "#898781",
    grid: "#2c2c2a",
    axis: "#383835",
  },
};

export const diseaseColorMap: Record<string, keyof typeof categorical> = {
  Healthy: "green",
  "Red Leaf Spot": "red",
  "White Spot": "yellow",
  "Brown Blight": "orange",
  "Algal Leaf": "aqua",
  "Bird Eye Spot": "blue",
  Anthracnose: "magenta",
  "Gray Light": "violet",
};

export function colorFor(hue: keyof typeof categorical, mode: "light" | "dark") {
  return categorical[hue][mode];
}
