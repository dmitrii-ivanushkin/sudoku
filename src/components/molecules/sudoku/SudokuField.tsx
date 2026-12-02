import { useStoredTheme } from "@/lib/theme";
import { BlockCoordinate, NumbersArray, NumberType } from "@/lib/types";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";

const windowMargin = 12;
const containerWidth = Dimensions.get("window").width - windowMargin * 2;
const blockWidth = containerWidth / 3;
const numberWidth = blockWidth / 3;

interface SudokuFieldProps {
  initialNumbers: NumbersArray;
  userNumbers: NumbersArray;
  activeField: BlockCoordinate;
  onFieldClick: (coordinate: BlockCoordinate) => void;
}

export default function SudokuField({
  initialNumbers,
  userNumbers,
  activeField,
  onFieldClick,
}: SudokuFieldProps) {
  const { colors, dark } = useStoredTheme();

  const getFieldNumberByCoordinates = (
    block: number,
    field: number,
  ): { value: number; type: NumberType } | null => {
    const initialValue = initialNumbers[block][field];
    if (initialValue) {
      return { value: initialValue, type: NumberType.INITIAL };
    }

    const userValue = userNumbers[block][field];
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
      {Array.from({ length: 9 }).map((_, block) => (
        <View
          key={block}
          style={[
            styles.block,
            {
              backgroundColor: colors.card,
              outlineColor: colors.border,
            },
          ]}
        >
          {Array.from({ length: 9 }).map((_, field) => {
            const numberPair = getFieldNumberByCoordinates(block, field);

            return (
              <Pressable
                key={field}
                onPress={() => onFieldClick({ block: block, field: field })}
                style={[
                  styles.numberContainer,
                  {
                    backgroundColor:
                      activeField.block === block && activeField.field === field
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
  block: {
    width: blockWidth,
    height: blockWidth,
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
