import { useTheme } from "expo-router";
import { View, StyleSheet, Text } from "react-native";
import { Levels } from "@/lib/types";
import { Check } from "lucide-react-native";
import LevelIcon from "./LevelIcon";
import { themeColors } from "@/lib/theme";
import Calendar from "./Calendar";
import MenuButton from "./MenuButton";
import { isDayCompleted } from "@/lib/utils/calendar";
import { format } from "date-fns";

export default function DailyChallenge() {
  const { colors, dark } = useTheme();

  const today = new Date();
  const isCompleted = isDayCompleted(Number(format(today, "dd")));
  const level = Levels.EXPERT; // TODO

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
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Daily challenge
        </Text>
        <LevelIcon level={level} />
      </View>
      <View style={styles.body}>
        <Calendar today={today} />
      </View>
      <View style={styles.footer}>
        {isCompleted ? (
          <>
            <Check size={16} color={themeColors.common.green} />
            <Text style={styles.completeText}>Completed</Text>
          </>
        ) : (
          <MenuButton
            width="100%"
            onPress={() => {}}
            variant="ghost"
            text="Start challenge"
            size="small"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 312,
    width: 256,
    flexDirection: "column",
    justifyContent: "space-between",
    borderRadius: 20,
    padding: 24,
    borderWidth: StyleSheet.hairlineWidth,
  },
  header: {
    height: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  body: {
    flex: 1,
    justifyContent: "center",
  },
  footer: {
    height: 32,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  completeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: themeColors.common.green,
  },
});
