import { useTheme } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

interface MenuButtonProps {
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "big" | "small";
  width?: number | string;
  text: string;
}

export default function MenuButton({
  onPress,
  variant = "primary",
  size = "big",
  width,
  text,
}: MenuButtonProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.buttonContainer,
        {
          backgroundColor:
            variant === "primary" ? colors.primary : "transparent",
          borderColor: variant === "ghost" ? "transparent" : colors.primary,
          width: width,
        },
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          {
            color: variant === "primary" ? "white" : colors.primary,
            fontSize: size === "big" ? 16 : 12,
          },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 50,
    borderWidth: 1,
  },
  buttonText: {
    fontWeight: "bold",
  },
});
