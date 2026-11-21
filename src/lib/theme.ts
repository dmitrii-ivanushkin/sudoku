import {
  DefaultTheme as ExpoDefaultTheme,
  DarkTheme as ExpoDarkTheme,
} from "expo-router";
import { useColorScheme } from "react-native";
import useThemeStore from "./store/useThemeStore";

export const DefaultTheme = {
  ...ExpoDefaultTheme,
  colors: {
    ...ExpoDefaultTheme.colors,
    textSecondary: "#6a6a6a",
    primary: "#65a30d",
    secondary: "#daf9ae",
    info: "#8c8cd6",
    success: "#65cc69",
    warning: "#cccc6b",
    error: "#cc6667",
    flameOuter: "#f1473a",
    flameInner: "#f69125",
  },
};

export const DarkTheme = {
  ...ExpoDarkTheme,
  colors: {
    ...ExpoDarkTheme.colors,
    textSecondary: "#b3b3b3",
    primary: "#84cc16",
    secondary: "#294205",
    info: "#8c8cd6",
    success: "#65cc69",
    warning: "#cccc6b",
    error: "#cc6667",
    flameOuter: "#f1473a",
    flameInner: "#f69125",
  },
};

export const useStoredTheme = () => {
  const colorScheme = useColorScheme();
  const storeColorScheme = useThemeStore((state) => state.theme);
  const theme =
    storeColorScheme === "system"
      ? colorScheme === "dark"
        ? DarkTheme
        : DefaultTheme
      : storeColorScheme === "dark"
        ? DarkTheme
        : DefaultTheme;

  return theme;
};
