import { useTheme } from "expo-router"
import { StyleSheet, View } from "react-native"

export default function Divider() {
  const { colors } = useTheme()

  return (
    <View style={[styles.divider, { backgroundColor: colors.border }]} />
  )
}

const styles = StyleSheet.create({
  divider: {
    width: "100%",
    height: 1,
  }
})
