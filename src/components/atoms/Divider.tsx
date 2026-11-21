import { useStoredTheme } from "@/lib/theme";
import { StyleSheet, View } from "react-native";

export default function Divider() {
  const { colors } = useStoredTheme();

  return <View style={[styles.divider, { backgroundColor: colors.border }]} />;
}

const styles = StyleSheet.create({
  divider: {
    width: "100%",
    height: StyleSheet.hairlineWidth,
  },
});
