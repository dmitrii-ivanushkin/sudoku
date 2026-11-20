import { themeColors } from "@/lib/theme";
import { Host } from "@expo/ui";
import {
  DropdownMenuItem,
  ExposedDropdownMenu,
  ExposedDropdownMenuBox,
  OutlinedTextField,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { height, menuAnchor } from "@expo/ui/jetpack-compose/modifiers";
import { useTheme } from "expo-router";
import { ChevronDown } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Text } from "react-native";

interface PickerProps<T extends string> {
  options: Record<T, string>;
  value: T;
  setValue: (newTheme: T) => void;
}

export default function Picker<T extends string>({
  options,
  value,
  setValue,
}: PickerProps<T>) {
  const { colors, dark } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const selectedLabel = useNativeState(options[value]);
  const handleLabelChange = useCallback(
    (value: T) => {
      "worklet";
      // Documented way of doing it
      selectedLabel.value = options[value]; // eslint-disable-line react-hooks/immutability
    },
    [selectedLabel, options],
  );

  return (
    <Host
      matchContents={{ vertical: true }}
      style={{ width: 112 }}
      seedColor={themeColors.common.primary}
    >
      <ExposedDropdownMenuBox
        expanded={expanded}
        onExpandedChange={setExpanded}
      >
        <OutlinedTextField
          value={selectedLabel}
          readOnly
          modifiers={[menuAnchor(), height(48)]}
          colors={{
            unfocusedContainerColor: colors.card,
            focusedContainerColor: colors.card,
            focusedTextColor: colors.text,
            unfocusedTextColor: colors.text,
            focusedIndicatorColor: colors.border,
            unfocusedIndicatorColor: colors.border,
          }}
        >
          <OutlinedTextField.TrailingIcon>
            <ChevronDown color={colors.border} />
          </OutlinedTextField.TrailingIcon>
        </OutlinedTextField>
        <ExposedDropdownMenu
          containerColor={dark ? colors.border : colors.background}
          expanded={expanded}
          onDismissRequest={() => setExpanded(false)}
        >
          {(Object.keys(options) as T[]).map((key) => (
            <DropdownMenuItem
              key={key}
              onClick={() => {
                setValue(key);
                setExpanded(false);
                handleLabelChange(key);
              }}
            >
              <DropdownMenuItem.Text>
                <Text style={{ color: colors.text }}>{options[key]}</Text>
              </DropdownMenuItem.Text>
            </DropdownMenuItem>
          ))}
        </ExposedDropdownMenu>
      </ExposedDropdownMenuBox>
    </Host>
  );
}
