import Card from "@/components/atoms/Card";
import { useStoredTheme } from "@/lib/theme";
import { FieldNumbers } from "@/lib/types";
import { getMissingNumbers } from "@/lib/utils/sudoku";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";

const windowMargin = 12;
const containerWidth = Dimensions.get("window").width - windowMargin * 2;

interface SudokuNumbersProps {
  initialNumbers: FieldNumbers;
  userNumbers: FieldNumbers;
  onNumberClick: (value: number) => void;
}

export default function SudokuNumbers({
  initialNumbers,
  userNumbers,
  onNumberClick,
}: SudokuNumbersProps) {
  const { colors } = useStoredTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: 9 }).map((_, n) => (
        <Pressable key={n} onPress={() => onNumberClick(n + 1)}>
          <Card style={styles.numberCard}>
            <Text style={[styles.numberLabel, { color: colors.primary }]}>
              {n + 1}
            </Text>
            <Text style={[styles.numberDesc, { color: colors.textSecondary }]}>
              {getMissingNumbers(n + 1, initialNumbers, userNumbers)}
            </Text>
          </Card>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: containerWidth,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  numberCard: {
    alignItems: "center",
    padding: 8,
    borderRadius: 10,
    gap: 2,
  },
  numberLabel: {
    fontSize: 28,
  },
  numberDesc: {
    fontSize: 12,
  },
});
