import { useStoredTheme } from "@/lib/theme";
import { Dimensions, StyleSheet, View } from "react-native";

const windowMargin = 12;
const containerWidth = Dimensions.get("window").width - windowMargin * 2;
const squareWidth = containerWidth / 3;
const numberWidth = squareWidth / 3;

export default function SudokuField() {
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
          {Array.from({ length: 9 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.number,
                {
                  backgroundColor: colors.card,
                  outlineColor: colors.border,
                },
              ]}
            ></View>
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
