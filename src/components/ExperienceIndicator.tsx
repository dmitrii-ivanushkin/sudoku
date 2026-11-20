import { themeColors } from "@/lib/theme";
import { useTheme } from "expo-router";
import { StyleSheet, View } from "react-native";

interface ExperienceIndicatorProps {
  width: number;
  userXp: number;
  maxXp: number;
}

export default function ExperienceIndicator({
  width,
  userXp,
  maxXp,
}: ExperienceIndicatorProps) {
  const { colors } = useTheme();

  const leftWidth = Math.floor((userXp / maxXp) * width);
  const rightWidth = width - leftWidth;

  return (
    <View style={[styles.container, { width }]}>
      <View
        style={[
          styles.indicator,
          { width: leftWidth, backgroundColor: themeColors.common.primary },
        ]}
      />
      <View
        style={[
          styles.indicator,
          { width: rightWidth, backgroundColor: colors.border },
        ]}
      />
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
  indicator: {
    height: 6,
    borderRadius: 50,
  },
});
