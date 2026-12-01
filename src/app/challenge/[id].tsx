import LoadingScreen from "@/components/atoms/LoadingScreen";
import SudokuControls from "@/components/molecules/sudoku/SudokuControls";
import SudokuField from "@/components/molecules/sudoku/SudokuField";
import SudokuNumbers from "@/components/molecules/sudoku/SudokuNumbers";
import { useGetChallengeById } from "@/lib/db/hooks/challenges/useGetChallengeById";
import { FieldCoordinates, FieldNumbers } from "@/lib/types";
import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

const noActiveField: FieldCoordinates = { box: null, tile: null };

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams();

  const [activeField, setActiveField] =
    useState<FieldCoordinates>(noActiveField);
  const [userNumbers, setUserNumbers] = useState<FieldNumbers>(new Map());

  const {
    data: challenge,
    status: challengeStatus,
    error: challengeError,
  } = useGetChallengeById(Number(id));

  if (challengeStatus === "pending") return <LoadingScreen />;
  if (challengeError || !challenge.clues || !id) return <Redirect href="/" />;

  const onFieldClick = (coordinates: FieldCoordinates) => {
    setActiveField(coordinates);
  };

  const onNumberClick = (value: number) => {
    if (!activeField.box || !activeField.tile) return;

    const clonedMap = new Map(userNumbers);
    clonedMap.set(`${activeField.box}-${activeField.tile}`, value);

    setUserNumbers(clonedMap);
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
      <SudokuNumbers
        initialNumbers={initialNumbers}
        userNumbers={userNumbers}
        onNumberClick={onNumberClick}
      />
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
