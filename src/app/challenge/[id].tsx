import SudokuControls from "@/components/molecules/sudoku/SudokuControls";
import SudokuField from "@/components/molecules/sudoku/SudokuField";
import SudokuNumbers from "@/components/molecules/sudoku/SudokuNumbers";
import { FieldCoordinates, FieldNumber } from "@/lib/types";
import { getInitialNumbers } from "@/lib/utils/sudoku";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

const noActiveField: FieldCoordinates = { square: null, num: null };

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams();
  const [activeField, setActiveField] =
    useState<FieldCoordinates>(noActiveField);
  const [userNumbers, setUserNumbers] = useState<FieldNumber[]>([]);

  const initialNumbers = getInitialNumbers(Number(id));

  const onFieldClick = (coordinates: FieldCoordinates) => {
    setActiveField(coordinates);
  };

  const onNumberClick = (value: number) => {
    if (!activeField.square || !activeField.num) return;

    // TODO decouple

    setUserNumbers([
      ...userNumbers,
      { square: activeField.square, num: activeField.num, value: value },
    ]);
  };

  return (
    <View style={styles.container}>
      <SudokuField
        activeField={activeField}
        onFieldClick={onFieldClick}
        initialNumbers={initialNumbers}
        userNumbers={userNumbers}
      />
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
