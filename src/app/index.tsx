import { View, Text, StyleSheet } from "react-native";
import DailyChallenge from "@/components/DailyChallenge";
import MenuButton from "@/components/MenuButton";
import { Titles } from "@/lib/types";
import { useRouter, useTheme } from "expo-router";
import { Plus } from "lucide-react-native";
import ExperienceIndicator from "@/components/ExperienceIndicator";
import { themeColors } from "@/lib/theme";
import { getMaxXp } from "@/lib/utils/experience";
import { useState } from "react";
import NewGameBottomsheet from "@/components/NewGameBottomsheet";

const CONTENT_WIDTH = 296;

export default function IndexScreen() {
  const router = useRouter();
  const { colors, dark } = useTheme();
  const [isPresented, setIsPresented] = useState(false);

  const inProgressLevelId = 1; // TODO
  const hasUnfinishedGame = true; // TODO
  const title = Titles.NOVICE; // TODO
  const userXp = 100; // TODO
  const maxXp = getMaxXp(title);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
            <Text
              style={[
                styles.xp,
                {
                  color: dark
                    ? themeColors.dark.secondaryText
                    : themeColors.light.secondaryText,
                },
              ]}
            >
              {userXp} / {maxXp} XP
            </Text>
          </View>
          <ExperienceIndicator
            width={CONTENT_WIDTH}
            userXp={userXp}
            maxXp={maxXp}
          />
        </View>
        <DailyChallenge width={CONTENT_WIDTH} />
        <View style={styles.control}>
          {hasUnfinishedGame && (
            <MenuButton
              onPress={() => router.push(`/challenge/${inProgressLevelId}`)}
              variant="secondary"
              text="Continue"
            />
          )}
          <MenuButton
            icon={Plus}
            onPress={() => setIsPresented(true)}
            text="New Game"
          />
        </View>
      </View>
      <NewGameBottomsheet
        isPresented={isPresented}
        setIsPresented={setIsPresented}
      />
    </>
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
  hero: {
    gap: 18,
  },
  control: {
    gap: 18,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  xp: {
    fontWeight: "bold",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
});
