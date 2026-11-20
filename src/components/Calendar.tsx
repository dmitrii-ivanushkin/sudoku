import { useTheme } from "expo-router";
import { StyleSheet, View, Text } from "react-native";
import { format, eachDayOfInterval, addDays, isBefore } from "date-fns";
import { themeColors } from "@/lib/theme";
import {
  isDayBeforeToday,
  isDayCompleted,
  isDayToday,
} from "@/lib/utils/calendar";

interface CalendarProps {
  today: Date;
}

export default function Calendar({ today }: CalendarProps) {
  const { colors, dark } = useTheme();

  const year = today.getFullYear();
  const month = today.getMonth();
  const days = new Date(year, month, 0).getDate();

  const daysOfWeek = eachDayOfInterval({
    start: new Date(year, month, 0),
    end: addDays(new Date(year, month, 0), 6),
  });

  const weekDays = daysOfWeek.map((day) => format(day, "EEEEEE"));

  return (
    <View style={styles.container}>
      {weekDays.map((text, i) => (
        <View key={`weekday=${i}`} style={styles.item}>
          <Text
            style={[
              styles.day,
              {
                color: dark
                  ? themeColors.dark.secondaryText
                  : themeColors.light.secondaryText,
              },
            ]}
          >
            {text}
          </Text>
        </View>
      ))}
      {Array.from({ length: days }, (_, i) => {
        const isToday = isDayToday(i + 1, today);
        const isBeforeToday = isDayBeforeToday(i + 1, month, year, today);
        const isCompleted = isDayCompleted(i + 1);

        return (
          <View key={`day=${i}`} style={styles.item}>
            <Text
              style={[
                styles.day,
                {
                  color: isToday ? "white" : colors.text,
                  backgroundColor: isToday
                    ? isCompleted
                      ? themeColors.common.green
                      : themeColors.common.red
                    : undefined,
                  fontWeight: isToday ? "bold" : undefined,
                },
              ]}
            >
              {i + 1}
            </Text>
            {isBeforeToday && !isToday && (
              <View
                style={[
                  styles.completedMarker,
                  {
                    backgroundColor: isCompleted
                      ? themeColors.common.green
                      : themeColors.common.red,
                  },
                ]}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  item: {
    width: 24,
    margin: 5,
    alignItems: "center",
  },
  completedMarker: {
    width: 3,
    height: 3,
    borderRadius: 50,
  },
  day: {
    fontSize: 12,
    borderRadius: 50,
    paddingVertical: 1.5,
    paddingHorizontal: 2.5,
  },
});
