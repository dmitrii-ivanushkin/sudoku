import { useTheme } from "expo-router";
import { View, StyleSheet, Text } from "react-native";
import Streak from "./Streak";

export default function Header() {
  const { colors, dark } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          boxShadow: `0px 2px 20px ${
            dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)"
          }`,
        },
      ]}
    >
      <View>
        <Text style={[styles.logo, { color: colors.text }]}>Sudoku</Text>
      </View>
      <View>
        <Streak />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
