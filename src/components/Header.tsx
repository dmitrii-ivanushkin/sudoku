import { useRouter, useTheme } from "expo-router";
import { View, StyleSheet, Pressable, Text } from "react-native";
import Streak from "./Streak";
import { ArrowLeft, Settings } from "lucide-react-native";
import { themeColors } from "@/lib/theme";

interface BackHeaderProps {
  title: string;
}

export default function Header() {
  const router = useRouter();
  const { colors, dark } = useTheme();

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
        <Streak />
      </View>
      <Pressable hitSlop={12} onPress={() => router.push("/settings")}>
        <Settings
          color={
            dark
              ? themeColors.dark.secondaryText
              : themeColors.light.secondaryText
          }
        />
      </Pressable>
    </View>
  );
}

export function BackHeader({ title }: BackHeaderProps) {
  const router = useRouter();
  const { colors, dark } = useTheme();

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
        <ArrowLeft
          color={
            dark
              ? themeColors.dark.secondaryText
              : themeColors.light.secondaryText
          }
        />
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
