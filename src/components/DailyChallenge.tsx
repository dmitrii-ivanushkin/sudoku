import { useRouter, useTheme } from "expo-router";
import { View, StyleSheet, Text } from "react-native";
import { Levels } from "@/lib/types";
import { Check, Play } from "lucide-react-native";
import LevelIcon from "./LevelIcon";
import { themeColors } from "@/lib/theme";
import Calendar from "./Calendar";
import MenuButton from "./MenuButton";
import { isDayCompleted } from "@/lib/utils/calendar";
import { format } from "date-fns";
import Card from "./Card";

interface DailyChallengeProps {
  width: number;
}

export default function DailyChallenge({ width }: DailyChallengeProps) {
  const router = useRouter();
  const { colors } = useTheme();

  const today = new Date();
  const isCompleted = isDayCompleted(Number(format(today, "dd")));
  const level = Levels.EXTREME; // TODO
  const dailyChallengeId = 1; // TODO

  return (
    <Card>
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
            icon={Play}
            width="100%"
            onPress={() => router.push(`/challenge/${dailyChallengeId}`)}
            variant="ghost"
            text="Start challenge"
            size="small"
          />
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 48,
    marginHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  body: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "semibold",
  },
  completeText: {
    fontSize: 12,
    fontWeight: "semibold",
    color: themeColors.common.green,
  },
});
