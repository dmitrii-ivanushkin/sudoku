import Card from "@/components/Card";
import Divider from "@/components/Divider";
import Picker from "@/components/Picker";
import useThemeStore from "@/lib/store/useThemeStore";
import { themeColors } from "@/lib/theme";
import { ThemeOption } from "@/lib/types";
import { useTheme } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";

const CONTENT_WIDTH = 296;

const THEME_OPTIONS = {
  system: "System",
  light: "Light",
  dark: "Dark",
} satisfies Record<ThemeOption, string>;

export default function SettingsScreen() {
  const { colors, dark } = useTheme();
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const version = Constants.expoConfig?.version ?? "?.?.?"; // TODO

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              App theme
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
              Choose color mode
            </Text>
          </View>
          <Picker<ThemeOption>
            options={THEME_OPTIONS}
            value={theme}
            setValue={setTheme}
          />
        </View>
        <Divider />
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              About app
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
          <View style={styles.col}>
            <Text
              style={[
                styles.rowValue,
                {
                  color: dark
                    ? themeColors.dark.secondaryText
                    : themeColors.light.secondaryText,
                },
              ]}
            >
              v{version}
            </Text>
          </View>
        </View>
      </Card>
      <Text
        style={[
          styles.footnote,
          {
            color: dark
              ? themeColors.dark.secondaryText
              : themeColors.light.secondaryText,
          },
        ]}
      >
        Sudoku: open-source project by Dmitrii Ivanushkin
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 36,
    alignSelf: "center",
    width: CONTENT_WIDTH,
    gap: 24,
  },
  card: {
    gap: 18,
    paddingHorizontal: 0,
  },
  row: {
    flexDirection: "row",
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "space-between",
  },
  col: {
    height: 48,
    justifyContent: "center",
    gap: 4,
  },
  footnote: {
    textAlign: "center",
    fontSize: 12,
  },
  rowTitle: {
    fontSize: 16,
  },
  rowDesc: {
    fontSize: 12,
  },
  rowValue: {
    fontSize: 16,
    marginRight: 4,
  },
});
