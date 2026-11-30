import { useRouter } from "expo-router";
import { View, StyleSheet, Text } from "react-native";
import { Check, Play } from "lucide-react-native";
import DifficultyIcon from "@/components/molecules/DifficultyIcon";
import Calendar from "../molecules/Calendar";
import MenuButton from "@/components/atoms/MenuButton";
import { isDayCompleted } from "@/lib/utils/calendar";
import { format } from "date-fns";
import Card from "@/components/atoms/Card";
import { useStoredTheme } from "@/lib/theme";
import { getDifficultyByDay } from "@/lib/utils/challenge";

export default function DailyChallenge() {
  const router = useRouter();
  const { colors } = useStoredTheme();

  const today = new Date();
  const isCompleted = isDayCompleted(Number(format(today, "dd")));
  const difficulty = getDifficultyByDay(Number(format(today, "dd")));
  const dailyChallengeId = 1; // TODO

  return (
    <Card>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Daily challenge
        </Text>
        <DifficultyIcon difficulty={difficulty} />
      </View>
      <View style={styles.body}>
        <Calendar today={today} />
      </View>
      <View style={styles.footer}>
        {isCompleted ? (
          <>
            <Check size={16} color={colors.success} />
            <Text style={[styles.completeText, { color: colors.success }]}>
              Completed
            </Text>
          </>
        ) : (
          <MenuButton
            icon={Play}
            width="100%"
            onPress={() => router.push(`/challenge/${dailyChallengeId}`)}
            variant="ghost"
            text="Start Challenge"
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
  },
});
