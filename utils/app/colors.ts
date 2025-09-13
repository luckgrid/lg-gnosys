import type { Env } from "@utils/app/types";

// App theme color type
export type ThemeColor = {
  media: string;
  color: string;
};

// Generate a theme color using provided color and color scheme params
export function generateThemeColor(
  color: string,
  colorScheme: "light" | "dark"
): ThemeColor {
  return {
    media: `(prefers-color-scheme: ${colorScheme})`,
    color,
  };
}

// Get all colors from env
export function getColors(env: Env) {
  return {
    background: env.APP_COLOR_BACKGROUND,
    theme: env.APP_COLOR_THEME,
    dark: env.APP_COLOR_DARK,
    light: env.APP_COLOR_LIGHT,
  };
}

// Get theme color from env
export function getThemeColor(env: Env): ThemeColor[] {
  return [
    ...(env.APP_COLOR_LIGHT
      ? [generateThemeColor(env.APP_COLOR_LIGHT, "light")]
      : []),
    ...(env.APP_COLOR_DARK
      ? [generateThemeColor(env.APP_COLOR_DARK, "dark")]
      : []),
  ];
}
