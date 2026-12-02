import LoadingScreen from "@/components/atoms/LoadingScreen";
import SudokuControls from "@/components/molecules/sudoku/SudokuControls";
import SudokuField from "@/components/molecules/sudoku/SudokuField";
import SudokuNumbers from "@/components/molecules/sudoku/SudokuNumbers";
import { useGetChallengeById } from "@/lib/db/hooks/challenges/useGetChallengeById";
import { BlockCoordinate, NumbersArray, NumbersShape } from "@/lib/types";
import { useNumbersArray } from "@/lib/utils/sudoku";
import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

const noActiveField: BlockCoordinate = { block: null, field: null };
const noUserNumbers =
  "000000000000000000000000000000000000000000000000000000000000000000000000000000000";

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams();

  const [activeField, setActiveField] =
    useState<BlockCoordinate>(noActiveField);
  const [userNumbers, setUserNumbers] = useState<NumbersArray>(
    useNumbersArray(noUserNumbers, NumbersShape.BLOCKS),
  );

  const {
    data: challenge,
    status: challengeStatus,
    error: challengeError,
  } = useGetChallengeById(Number(id));

  const initialNumbers = useNumbersArray(
    challenge?.clues || "",
    NumbersShape.BLOCKS,
  );

  if (challengeStatus === "pending") return <LoadingScreen />;
  if (challengeError || !challenge.clues || !id) return <Redirect href="/" />;

  const onFieldClick = (coordinate: BlockCoordinate) => {
    setActiveField(coordinate);
  };

  const onNumberClick = (value: number) => {
    if (activeField.block === null || activeField.field === null) return;

    console.log(activeField, value);

    const clonedUserNumbers = [...userNumbers];
    clonedUserNumbers[activeField.block][activeField.field] = value;

    console.log(clonedUserNumbers);

    setUserNumbers(clonedUserNumbers);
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
