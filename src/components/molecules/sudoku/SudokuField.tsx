import { useStoredTheme } from "@/lib/theme";
import { FieldCoordinates, FieldNumber } from "@/lib/types";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";

const windowMargin = 12;
const containerWidth = Dimensions.get("window").width - windowMargin * 2;
const squareWidth = containerWidth / 3;
const numberWidth = squareWidth / 3;

enum NumberType {
  INITIAL,
  USER,
}

interface SudokuFieldProps {
  initialNumbers: FieldNumber[];
  userNumbers: FieldNumber[];
  activeField: FieldCoordinates;
  onFieldClick: (coordinates: FieldCoordinates) => void;
}

export default function SudokuField({
  initialNumbers,
  userNumbers,
  activeField,
  onFieldClick,
}: SudokuFieldProps) {
  const { colors, dark } = useStoredTheme();

  const getFieldNumberByCoordinates = (
    square: number,
    num: number,
  ): { value: number; type: NumberType } | null => {
    for (let i = 0; i < initialNumbers.length; i++) {
      const e = initialNumbers[i];
      if (e.square === square && e.num === num) {
        return { value: e.value, type: NumberType.INITIAL };
      }
    }

    for (let i = 0; i < userNumbers.length; i++) {
      const e = userNumbers[i];
      if (e.square === square && e.num === num) {
        return { value: e.value, type: NumberType.USER };
      }
    }

    return null;
  };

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
      {Array.from({ length: 9 }).map((_, s) => (
        <View
          key={s}
          style={[
            styles.square,
            {
              backgroundColor: colors.card,
              outlineColor: colors.border,
            },
          ]}
        >
          {Array.from({ length: 9 }).map((_, n) => {
            const numberPair = getFieldNumberByCoordinates(s + 1, n + 1);

            return (
              <Pressable
                key={n}
                onPress={() => onFieldClick({ square: s + 1, num: n + 1 })}
                style={[
                  styles.numberContainer,
                  {
                    backgroundColor:
                      activeField.square === s + 1 && activeField.num === n + 1
                        ? colors.secondary
                        : colors.card,
                    outlineColor: colors.border,
                  },
                ]}
              >
                {numberPair && (
                  <Text
                    style={[
                      styles.fieldNumber,
                      {
                        color:
                          numberPair.type === NumberType.INITIAL
                            ? colors.text
                            : colors.primary,
                      },
                    ]}
                  >
                    {numberPair.value}
                  </Text>
                )}
              </Pressable>
            );
          })}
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
  numberContainer: {
    width: numberWidth,
    height: numberWidth,
    outlineWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
  },
  fieldNumber: {
    fontSize: 28,
  },
});
