import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import Header, { BackHeader } from "@/components/Header";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import useThemeStore from "@/lib/store/useThemeStore";

export default function RootLayout() {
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

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ThemeProvider value={theme}>
          <RootRouter />
        </ThemeProvider>
        <StatusBar />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function RootRouter() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ header: () => <Header /> }} />
      <Stack.Screen
        name="settings"
        options={{ header: () => <BackHeader title="Settings" /> }}
      />
      <Stack.Screen name="challenge/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
