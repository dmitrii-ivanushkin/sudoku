import { useStoredTheme } from "@/lib/theme";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const router = useRouter();
  const { colors, dark } = useStoredTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          boxShadow: `0px 2px 20px ${
            dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)"
          }`,
        },
      ]}
    >
      <Pressable hitSlop={12} onPress={() => router.back()}>
        <ArrowLeft color={colors.textSecondary} />
      </Pressable>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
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
    gap: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
