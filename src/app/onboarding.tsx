import { View, Text, StyleSheet } from "react-native";
import { Redirect } from "expo-router";
import { useStoredTheme } from "@/lib/theme";
import MenuButton from "@/components/atoms/MenuButton";
import LoadingScreen from "@/components/atoms/LoadingScreen";
import { useGetUsers } from "@/lib/db/hooks/users/useGetUsers";
import { useCreateUser } from "@/lib/db/hooks/users/useCreateUser";
import { Titles } from "@/lib/db/schema";

const CONTENT_WIDTH = 296;

export default function OnboardingScreen() {
  const { colors } = useStoredTheme();
  const { data: users, status: usersStatus, error: usersError } = useGetUsers();
  const { mutateAsync: createUser, isPending: isCreatePending } =
    useCreateUser();

  const handleCreate = async () => {
    await createUser({
      title: Titles.NOVICE,
      xp: 0,
      unfinishedSessionId: null,
      streakCount: 0,
    });
  };

  if (usersStatus === "pending") return <LoadingScreen />;
  if (usersError) return null;
  if (usersStatus === "success" && users.length !== 0)
    return <Redirect href="/" />;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        Welcome to Sudoku!
      </Text>
      <MenuButton
        isPending={isCreatePending}
        onPress={handleCreate}
        text="Get Started"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: "center",
    justifyContent: "center",
    width: CONTENT_WIDTH,
    gap: 48,
  },
  title: {
    textAlign: "center",
    fontSize: 32,
    fontWeight: "bold",
  },
});
