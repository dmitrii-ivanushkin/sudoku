import SudokuControls from "@/components/molecules/sudoku/SudokuControls";
import SudokuField from "@/components/molecules/sudoku/SudokuField";
import SudokuNumbers from "@/components/molecules/sudoku/SudokuNumbers";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams();

  console.log(id); // TODO

  return (
    <View style={styles.container}>
      <SudokuField />
      <SudokuControls />
      <SudokuNumbers />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
  },
});
