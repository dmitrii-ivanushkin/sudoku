import { StyleSheet, View, Text } from "react-native";
import { format, eachDayOfInterval, addDays } from "date-fns";
import {
  isDayBeforeToday,
  isDayCompleted,
  isDayToday,
} from "@/lib/utils/calendar";
import { useStoredTheme } from "@/lib/theme";

interface CalendarProps {
  today: Date;
}

export default function Calendar({ today }: CalendarProps) {
  const { colors } = useStoredTheme();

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
                color: colors.textSecondary,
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
                      ? colors.success
                      : colors.error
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
                      ? colors.success
                      : colors.error,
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
