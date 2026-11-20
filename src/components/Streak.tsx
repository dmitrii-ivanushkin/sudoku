import { useTheme } from "expo-router";
import { View, StyleSheet, Text } from "react-native";
import { Flame } from "lucide-react-native";
import { themeColors } from "@/lib/theme";

export default function Streak() {
  const { colors } = useTheme();

  const streakCount = 0; // TODO

  return (
    <View style={styles.container}>
      <Flame color={themeColors.common.red} fill={themeColors.common.orange} />
      <Text style={[styles.count, { color: colors.text }]}>{streakCount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  count: {
    paddingTop: 1,
    fontSize: 18,
  },
});
