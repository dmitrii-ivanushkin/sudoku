import { useTheme } from "expo-router";
import { View, StyleSheet } from "react-native";
import { Levels } from "@/lib/types";
import { themeColors } from "@/lib/theme";

interface LevelIconProps {
  level: Levels;
}

export default function LevelIcon({ level }: LevelIconProps) {
  const { colors } = useTheme();

  let block1 = colors.border;
  let block2 = colors.border;
  let block3 = colors.border;
  let block4 = colors.border;

  switch (level) {
    case Levels.EASY:
      block1 = themeColors.common.blue;
      break;
    case Levels.MEDIUM:
      block1 = themeColors.common.green;
      block2 = themeColors.common.green;
      break;
    case Levels.HARD:
      block1 = themeColors.common.yellow;
      block2 = themeColors.common.yellow;
      block3 = themeColors.common.yellow;
      break;
    case Levels.EXPERT:
      block1 = themeColors.common.orange;
      block2 = themeColors.common.orange;
      block3 = themeColors.common.orange;
      block4 = themeColors.common.orange;
      break;
    default:
      break;
  }

  return (
    <View style={styles.container}>
      <View style={[styles.block, { backgroundColor: block4 }]} />
      <View style={[styles.block, { backgroundColor: block3 }]} />
      <View style={[styles.block, { backgroundColor: block2 }]} />
      <View style={[styles.block, { backgroundColor: block1 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  block: {
    width: 16,
    height: 3,
    borderRadius: 50,
  },
});
