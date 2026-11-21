import { Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { IndexHeader, Header } from "@/components/organisms/header";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import useThemeStore from "@/lib/store/useThemeStore";
import { DarkTheme, DefaultTheme } from "@/lib/theme";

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
      <Stack.Screen name="index" options={{ header: () => <IndexHeader /> }} />
      <Stack.Screen
        name="settings"
        options={{ header: () => <Header title="Settings" /> }}
      />
      <Stack.Screen
        name="challenge/[id]"
        options={{ header: () => <Header title="Game" /> }}
      />
    </Stack>
  );
}
