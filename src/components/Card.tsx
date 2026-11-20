import { useTheme } from "expo-router";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

interface CardProps {
  width: number,
  height: number,
  children: ReactNode
}

export default function Card({ width, height, children }: CardProps) {
  const { colors, dark } = useTheme()

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          backgroundColor: colors.card,
          borderColor: colors.border,
          boxShadow: `0px 2px 20px ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)"
            }`,
        },
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "space-between",
    borderRadius: 20,
    padding: 24,
    borderWidth: StyleSheet.hairlineWidth,
  },
})
