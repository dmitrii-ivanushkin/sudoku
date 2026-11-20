import { BottomSheet, Column, Text as NativeText } from "@expo/ui";
import { useTheme } from "expo-router";

interface NewGameBottomsheetProps {
  isPresented: boolean;
  setIsPresented: (is: boolean) => void
}

export default function NewGameBottomsheet({ isPresented, setIsPresented }: NewGameBottomsheetProps) {
  const { colors } = useTheme()

  return (
    <BottomSheet isPresented={isPresented} onDismiss={() => setIsPresented(false)} snapPoints={['half', 'full']} containerColor={colors.card}>
      <Column spacing={12}>
        <NativeText>Drag down or tap the overlay to dismiss.</NativeText>
      </Column>
    </BottomSheet>
  )
}
