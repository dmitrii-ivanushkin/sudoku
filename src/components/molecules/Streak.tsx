import { View, StyleSheet, Text } from "react-native";
import { Flame } from "lucide-react-native";
import { useStoredTheme } from "@/lib/theme";

interface StreakProps {
  count: number;
}

export default function Streak({ count }: StreakProps) {
  const { colors } = useStoredTheme();

  return (
    <View style={styles.container}>
      <Flame color={colors.flameOuter} fill={colors.flameInner} />
      <Text style={[styles.count, { color: colors.text }]}>{count}</Text>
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
