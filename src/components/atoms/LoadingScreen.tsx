import { useStoredTheme } from "@/lib/theme";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function LoadingScreen() {
  const { colors } = useStoredTheme();

  return (
    <View style={styles.container}>
      <ActivityIndicator size={48} color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
