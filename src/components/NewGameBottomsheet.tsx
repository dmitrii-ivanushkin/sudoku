import { themeColors } from "@/lib/theme";
import { Levels } from "@/lib/types";
import { BottomSheet, RNHostView } from "@expo/ui";
import { useRouter, useTheme } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import LevelIcon from "./LevelIcon";
import { generateRandomIdByLevel } from "@/lib/utils/challenge";

interface NewGameBottomsheetProps {
  isPresented: boolean;
  setIsPresented: (is: boolean) => void;
}

export default function NewGameBottomsheet({
  isPresented,
  setIsPresented,
}: NewGameBottomsheetProps) {
  const router = useRouter();
  const { colors, dark } = useTheme();

  const easyId = generateRandomIdByLevel(Levels.EASY);
  const mediumId = generateRandomIdByLevel(Levels.MEDIUM);
  const hardId = generateRandomIdByLevel(Levels.HARD);
  const extremeId = generateRandomIdByLevel(Levels.EXTREME);

  return (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={() => setIsPresented(false)}
      snapPoints={["half", "full"]}
      containerColor={colors.card}
    >
      <RNHostView matchContents={{ vertical: true }}>
        <Pressable
          style={styles.row}
          onPress={() => {
            setIsPresented(false);
            router.push(`/challenge/${easyId}`);
          }}
        >
          <View style={styles.col}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>Easy</Text>
            <Text
              style={[
                styles.rowDesc,
                {
                  color: dark
                    ? themeColors.dark.secondaryText
                    : themeColors.light.secondaryText,
                },
              ]}
            >
              Build version
            </Text>
          </View>
          <LevelIcon level={Levels.EASY} />
        </Pressable>
      </RNHostView>
      <RNHostView matchContents={{ vertical: true }}>
        <Pressable
          style={styles.row}
          onPress={() => {
            setIsPresented(false);
            router.push(`/challenge/${mediumId}`);
          }}
        >
          <View style={styles.col}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Medium
            </Text>
            <Text
              style={[
                styles.rowDesc,
                {
                  color: dark
                    ? themeColors.dark.secondaryText
                    : themeColors.light.secondaryText,
                },
              ]}
            >
              Build version
            </Text>
          </View>
          <LevelIcon level={Levels.MEDIUM} />
        </Pressable>
      </RNHostView>
      <RNHostView matchContents={{ vertical: true }}>
        <Pressable
          style={styles.row}
          onPress={() => {
            setIsPresented(false);
            router.push(`/challenge/${hardId}`);
          }}
        >
          <View style={styles.col}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>Hard</Text>
            <Text
              style={[
                styles.rowDesc,
                {
                  color: dark
                    ? themeColors.dark.secondaryText
                    : themeColors.light.secondaryText,
                },
              ]}
            >
              Build version
            </Text>
          </View>
          <LevelIcon level={Levels.HARD} />
        </Pressable>
      </RNHostView>
      <RNHostView matchContents={{ vertical: true }}>
        <Pressable
          style={styles.row}
          onPress={() => {
            setIsPresented(false);
            router.push(`/challenge/${extremeId}`);
          }}
        >
          <View style={styles.col}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Extreme
            </Text>
            <Text
              style={[
                styles.rowDesc,
                {
                  color: dark
                    ? themeColors.dark.secondaryText
                    : themeColors.light.secondaryText,
                },
              ]}
            >
              Build version
            </Text>
          </View>
          <LevelIcon level={Levels.EXTREME} />
        </Pressable>
      </RNHostView>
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
