import { Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { IndexHeader, Header } from "@/components/organisms/header";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import useThemeStore from "@/lib/store/useThemeStore";
import { DarkTheme, DefaultTheme } from "@/lib/theme";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import migrations from "../../drizzle/migrations";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";

const DB_NAME = "sudoku.db";
const queryClient = new QueryClient();
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const expoDb = openDatabaseSync(DB_NAME);
  useDrizzleStudio(expoDb);
  const db = drizzle(expoDb);
  const { success, error } = useMigrations(db, {
    journal: { entries: [] },
    migrations: migrations.migrations,
  });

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

  useEffect(() => {
    if (success) {
      SplashScreen.hide();
    }
  }, [success]);

  if (error || !success) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <SQLiteProvider
          databaseName={DB_NAME}
          options={{ enableChangeListener: true }}
          useSuspense
        >
          <QueryClientProvider client={queryClient}>
            <ThemeProvider value={theme}>
              <RootRouter />
            </ThemeProvider>
          </QueryClientProvider>
        </SQLiteProvider>
        <StatusBar />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function RootRouter() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ header: () => <IndexHeader /> }} />
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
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
