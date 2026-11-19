import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useEffect, useState } from "react";
import { Platform, useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import Header from "@/components/Header";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isHydrated, setIsHydrated] = useState(Platform.OS !== "web");

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const theme = isHydrated && colorScheme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider value={theme}>
      <Stack screenOptions={{ header: () => <Header /> }} />
      <StatusBar />
    </ThemeProvider>
  );
}
