import { View, StyleSheet } from "react-native";
import DailyChallenge from "@/components/DailyChallenge";
import MenuButton from "@/components/MenuButton";

export default function Index() {
  const hasUnfinishedGame = true; // TODO

  return (
    <View style={styles.container}>
      <DailyChallenge />
      <View style={styles.control}>
        {hasUnfinishedGame && (
          <MenuButton
            onPress={() => {}}
            variant="secondary"
            text="Continue"
            width={256}
          />
        )}
        <MenuButton onPress={() => {}} text="New Game" width={256} />
      </View>
      {/* TODO: levels */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  control: {
    gap: 18,
  },
});
