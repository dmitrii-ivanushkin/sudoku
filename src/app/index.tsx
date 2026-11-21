import { View, Text, StyleSheet } from "react-native";
import DailyChallenge from "@/components/organisms/DailyChallenge";
import MenuButton from "@/components/atoms/MenuButton";
import { Titles } from "@/lib/types";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import ExperienceIndicator from "@/components/molecules/ExperienceIndicator";
import { getMaxXp } from "@/lib/utils/experience";
import { useState } from "react";
import NewGameBottomsheet from "@/components/organisms/NewGameBottomsheet";
import { useStoredTheme } from "@/lib/theme";

const CONTENT_WIDTH = 296;

export default function IndexScreen() {
  const router = useRouter();
  const { colors } = useStoredTheme();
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
                  color: colors.textSecondary,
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
        <DailyChallenge />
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
