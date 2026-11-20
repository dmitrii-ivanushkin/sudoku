import { themeColors } from "@/lib/theme";
import { type LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text } from "react-native";

interface MenuButtonProps {
  icon?: LucideIcon;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "big" | "small";
  width?: number | string;
  text: string;
}

export default function MenuButton({
  icon: Icon,
  onPress,
  variant = "primary",
  size = "big",
  width,
  text,
}: MenuButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.buttonContainer,
        {
          backgroundColor:
            variant === "primary" ? themeColors.common.primary : "transparent",
          borderColor:
            variant === "ghost" ? "transparent" : themeColors.common.primary,
          width: width,
        },
      ]}
    >
      {Icon && (
        <Icon
          style={styles.icon}
          size={size === "big" ? 20 : 16}
          color={variant === "primary" ? "white" : themeColors.common.primary}
        />
      )}
      <Text
        style={[
          styles.buttonText,
          {
            color: variant === "primary" ? "white" : themeColors.common.primary,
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
    gap: 4,
  },
  icon: {
    paddingBottom: 1,
  },
  buttonText: {
    fontWeight: "semibold",
  },
});
