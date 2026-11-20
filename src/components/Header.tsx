import { useTheme } from "expo-router";
import { View, StyleSheet } from "react-native";
import Streak from "./Streak";
import { Settings } from "lucide-react-native";
import { themeColors } from "@/lib/theme";

export default function Header() {
  const { colors, dark } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          boxShadow: `0px 2px 20px ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)"
            }`,
        },
      ]}
    >
      <View>
        <Streak />
      </View>
      <View>
        <Settings color={dark ? themeColors.dark.secondaryText : themeColors.light.secondaryText} />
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
