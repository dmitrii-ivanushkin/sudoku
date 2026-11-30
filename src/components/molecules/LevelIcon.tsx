import { View, StyleSheet } from "react-native";
import { useStoredTheme } from "@/lib/theme";
import { Levels } from "@/lib/db/schema";

interface LevelIconProps {
  level: Levels;
}

export default function LevelIcon({ level }: LevelIconProps) {
  const { colors } = useStoredTheme();

  let block1 = colors.border;
  let block2 = colors.border;
  let block3 = colors.border;
  let block4 = colors.border;

  switch (level) {
    case Levels.EASY:
      block1 = colors.info;
      break;
    case Levels.MEDIUM:
      block1 = colors.success;
      block2 = colors.success;
      break;
    case Levels.HARD:
      block1 = colors.warning;
      block2 = colors.warning;
      block3 = colors.warning;
      break;
    case Levels.EXTREME:
      block1 = colors.error;
      block2 = colors.error;
      block3 = colors.error;
      block4 = colors.error;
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
