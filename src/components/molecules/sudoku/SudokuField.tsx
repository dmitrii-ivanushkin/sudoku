import { useStoredTheme } from "@/lib/theme";
import { FieldCoordinates } from "@/lib/types";
import { Dimensions, Pressable, StyleSheet, View } from "react-native";

const windowMargin = 12;
const containerWidth = Dimensions.get("window").width - windowMargin * 2;
const squareWidth = containerWidth / 3;
const numberWidth = squareWidth / 3;

interface SudokuFieldProps {
  activeField: FieldCoordinates;
  onFieldClick: (coordinates: FieldCoordinates) => void;
}

export default function SudokuField({
  activeField,
  onFieldClick,
}: SudokuFieldProps) {
  const { colors, dark } = useStoredTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          boxShadow: `0px 2px 20px ${
            dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)"
          }`,
        },
      ]}
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.square,
            {
              backgroundColor: colors.card,
              outlineColor: colors.border,
            },
          ]}
        >
          {Array.from({ length: 9 }).map((_, n) => (
            <Pressable
              key={n}
              onPress={() => onFieldClick({ square: i + 1, num: n + 1 })}
              style={[
                styles.number,
                {
                  backgroundColor:
                    activeField.square === i + 1 && activeField.num === n + 1
                      ? colors.border
                      : colors.card,
                  outlineColor:
                    activeField.square === i + 1 && activeField.num === n + 1
                      ? colors.primary
                      : colors.border,
                },
              ]}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: containerWidth,
    height: containerWidth,
    marginHorizontal: windowMargin,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  square: {
    width: squareWidth,
    height: squareWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    outlineWidth: 2,
  },
  number: {
    width: numberWidth,
    height: numberWidth,
    outlineWidth: StyleSheet.hairlineWidth,
  },
});
