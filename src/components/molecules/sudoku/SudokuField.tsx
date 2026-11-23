import { useStoredTheme } from "@/lib/theme";
import { FieldCoordinates, FieldNumbers } from "@/lib/types";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";

const windowMargin = 12;
const containerWidth = Dimensions.get("window").width - windowMargin * 2;
const boxWidth = containerWidth / 3;
const numberWidth = boxWidth / 3;

enum NumberType {
  INITIAL,
  USER,
}

interface SudokuFieldProps {
  initialNumbers: FieldNumbers;
  userNumbers: FieldNumbers;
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
    box: number,
    tile: number,
  ): { value: number; type: NumberType } | null => {
    const initialValue = initialNumbers.get(`${box}-${tile}`);
    if (initialValue) {
      return { value: initialValue, type: NumberType.INITIAL };
    }

    const userValue = userNumbers.get(`${box}-${tile}`);
    if (userValue) {
      return { value: userValue, type: NumberType.USER };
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
      {Array.from({ length: 9 }).map((_, box) => (
        <View
          key={box}
          style={[
            styles.box,
            {
              backgroundColor: colors.card,
              outlineColor: colors.border,
            },
          ]}
        >
          {Array.from({ length: 9 }).map((_, tile) => {
            const numberPair = getFieldNumberByCoordinates(box + 1, tile + 1);

            return (
              <Pressable
                key={tile}
                onPress={() => onFieldClick({ box: box + 1, tile: tile + 1 })}
                style={[
                  styles.numberContainer,
                  {
                    backgroundColor:
                      activeField.box === box + 1 &&
                      activeField.tile === tile + 1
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
  box: {
    width: boxWidth,
    height: boxWidth,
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
