import { View, Text, StyleSheet } from "react-native";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { useStoredTheme } from "@/lib/theme";
import { Titles, User, users } from "@/lib/db/schema";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import MenuButton from "@/components/atoms/MenuButton";

const CONTENT_WIDTH = 296;

export default function OnboardingScreen() {
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db);
  const { colors } = useStoredTheme();

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await drizzleDb.select().from(users);

      setUser(result[0]);
    })();
  }, [drizzleDb]);

  const createUser = async () => {
    setIsLoading(true);

    const result = await drizzleDb
      .insert(users)
      .values({ title: Titles.NOVICE, xp: 0 })
      .returning();

    setUser(result[0]);
    setIsLoading(false);
  };

  if (user) return <Redirect href="/" />;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        Welcome to Sudoku!
      </Text>
      <MenuButton
        isLoading={isLoading}
        onPress={createUser}
        text="Get Started"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignSelf: "center",
    width: CONTENT_WIDTH,
    gap: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
});
