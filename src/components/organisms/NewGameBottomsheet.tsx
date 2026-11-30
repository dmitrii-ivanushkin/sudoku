import { BottomSheet, RNHostView } from "@expo/ui";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import LevelIcon from "@/components/molecules/LevelIcon";
import { useStoredTheme } from "@/lib/theme";
import { Levels } from "@/lib/db/schema";

const CHALLENGE_OPTIONS = {
  Easy: "Plenty of clues and straightforward logic",
  Medium: "Fewer clues and more challenging patterns",
  Hard: "Limited clues and advanced solving techniques",
  Extreme: "Very few clues and complex logical deductions",
} satisfies Record<Levels, string>;

interface NewGameBottomsheetProps {
  isPresented: boolean;
  setIsPresented: (is: boolean) => void;
}

export default function NewGameBottomsheet({
  isPresented,
  setIsPresented,
}: NewGameBottomsheetProps) {
  const router = useRouter();
  const { colors } = useStoredTheme();

  const handleCreateChallengeByLevel = (level: Levels) => {
    setIsPresented(false);
    const id = 1; // TODO
    router.push(`/challenge/${id}`);
  };

  return (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={() => setIsPresented(false)}
      snapPoints={["half", "full"]}
      containerColor={colors.card}
    >
      {(Object.keys(CHALLENGE_OPTIONS) as Levels[]).map((key) => (
        <RNHostView key={key} matchContents={{ vertical: true }}>
          <Pressable
            style={styles.row}
            onPress={() => handleCreateChallengeByLevel(key)}
          >
            <View style={styles.col}>
              <Text style={[styles.rowTitle, { color: colors.text }]}>
                {key}
              </Text>
              <Text
                style={[
                  styles.rowDesc,
                  {
                    color: colors.textSecondary,
                  },
                ]}
              >
                {CHALLENGE_OPTIONS[key]}
              </Text>
            </View>
            <LevelIcon level={key} />
          </Pressable>
        </RNHostView>
      ))}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },
  col: {
    height: 48,
    justifyContent: "center",
    gap: 4,
  },
  rowTitle: {
    fontSize: 16,
  },
  rowDesc: {
    fontSize: 12,
  },
});
