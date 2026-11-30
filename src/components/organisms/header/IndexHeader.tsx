import { useRouter } from "expo-router";
import { View, StyleSheet, Pressable } from "react-native";
import Streak from "@/components/molecules/Streak";
import { Settings } from "lucide-react-native";
import { useStoredTheme } from "@/lib/theme";
import { User } from "@/lib/db/schema";

interface IndexHederProps {
  user: User;
}

export default function IndexHeader({ user }: IndexHederProps) {
  const router = useRouter();
  const { colors, dark } = useStoredTheme();

  return (
    <View
      style={[
        styles.container,
        {
          justifyContent: "space-between",
          backgroundColor: colors.card,
          borderColor: colors.border,
          boxShadow: `0px 2px 20px ${
            dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)"
          }`,
        },
      ]}
    >
      <View>
        <Streak count={user.streakCount} />
      </View>
      <Pressable hitSlop={12} onPress={() => router.push("/settings")}>
        <Settings color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
