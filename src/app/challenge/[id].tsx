import SudokuControls from "@/components/molecules/sudoku/SudokuControls";
import SudokuField from "@/components/molecules/sudoku/SudokuField";
import SudokuNumbers from "@/components/molecules/sudoku/SudokuNumbers";
import { FieldCoordinates } from "@/lib/types";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

const noActiveField = { square: null, num: null };

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams();
  const [activeField, setActiveField] =
    useState<FieldCoordinates>(noActiveField);

  console.log(id); // TODO

  const onFieldClick = (coordinates: FieldCoordinates) => {
    setActiveField(coordinates); // TODO
  };

  const onNumberClick = (num: number) => {
    console.log(num); // TODO
  };

  return (
    <View style={styles.container}>
      <SudokuField activeField={activeField} onFieldClick={onFieldClick} />
      <SudokuControls />
      <SudokuNumbers onNumberClick={onNumberClick} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
});
