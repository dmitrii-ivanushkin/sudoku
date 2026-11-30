import { View, Text, StyleSheet } from "react-native";
import DailyChallenge from "@/components/organisms/DailyChallenge";
import MenuButton from "@/components/atoms/MenuButton";
import { Redirect, Stack, useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import ExperienceIndicator from "@/components/molecules/ExperienceIndicator";
import { getMaxXp } from "@/lib/utils/experience";
import { useState } from "react";
import NewGameBottomsheet from "@/components/organisms/NewGameBottomsheet";
import { useStoredTheme } from "@/lib/theme";
import { useGetUsers } from "@/lib/db/hooks/users/useGetUsers";
import LoadingScreen from "@/components/atoms/LoadingScreen";
import { IndexHeader } from "@/components/organisms/header";

const CONTENT_WIDTH = 296;

export default function IndexScreen() {
  const router = useRouter();
  const { colors } = useStoredTheme();
  const { data: users, status: usersStatus, error: usersError } = useGetUsers();

  const [isPresented, setIsPresented] = useState(false);

  if (usersStatus === "pending") return <LoadingScreen />;
  if (usersError) return null;
  if (usersStatus === "success" && users.length === 0)
    return <Redirect href="/onboarding" />;

  return (
    <>
      <Stack.Screen
        options={{ header: () => <IndexHeader user={users[0]} /> }}
      />
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: colors.text }]}>
              {users[0].title}
            </Text>
            <Text
              style={[
                styles.xp,
                {
                  color: colors.textSecondary,
                },
              ]}
            >
              {users[0].xp} / {getMaxXp(users[0].title)} XP
            </Text>
          </View>
          <ExperienceIndicator
            width={CONTENT_WIDTH}
            userXp={users[0].xp}
            maxXp={getMaxXp(users[0].title)}
          />
        </View>
        <DailyChallenge />
        <View style={styles.control}>
          {!!users[0].unfinishedSessionId && (
            <MenuButton
              onPress={() =>
                router.push(`/challenge/${users[0].unfinishedSessionId}`)
              }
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
    height: 96,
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
