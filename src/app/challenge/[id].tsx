import { useLocalSearchParams, useTheme } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams();
  const { colors } = useTheme()

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>{id}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: 32,
  }
})
