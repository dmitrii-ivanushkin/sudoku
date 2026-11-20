import { View, Text, StyleSheet } from "react-native";
import DailyChallenge from "@/components/DailyChallenge";
import MenuButton from "@/components/MenuButton";
import { Titles } from "@/lib/types";
import { useTheme } from "expo-router";
import { Plus } from "lucide-react-native";
import ExperienceIndicator from "@/components/ExperienceIndicator";
import { themeColors } from "@/lib/theme";
import { getMaxXp } from "@/lib/utils/experience";

export default function Index() {
  const { colors, dark } = useTheme()

  const hasUnfinishedGame = true; // TODO
  const title = Titles.NOVICE // TODO
  const userXp = 10; // TODO
  const maxXp = getMaxXp(title)

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.xp, { color: dark ? themeColors.dark.secondaryText : themeColors.light.secondaryText }]}>{userXp} / {maxXp} XP</Text>
        </View>
        <ExperienceIndicator width={256} userXp={userXp} maxXp={maxXp} />
      </View>
      <DailyChallenge />
      <View style={styles.control}>
        {hasUnfinishedGame && (
          <MenuButton
            onPress={() => { }}
            variant="secondary"
            text="Continue"
          />
        )}
        <MenuButton icon={Plus} onPress={() => { }} text="New Game" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignSelf: "center",
    width: 256,
    gap: 64,
  },
  hero: {
    gap: 18,
  },
  control: {
    gap: 18,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  xp: {
    fontWeight: "bold"
  },
  title: {
    fontSize: 32,
    fontWeight: "bold"
  }
});
