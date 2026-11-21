import { useStoredTheme } from "@/lib/theme";
import { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

interface CardProps {
  style?: Partial<ViewStyle>;
  children: ReactNode;
}

export default function Card({ style, children }: CardProps) {
  const { colors, dark } = useStoredTheme();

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
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "space-between",
    borderRadius: 20,
    padding: 24,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
