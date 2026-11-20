import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemeOption } from "../types";

interface ThemeState {
  theme: ThemeOption;
  setTheme: (newTheme: ThemeOption) => void;
}

const useThemeStore = create(
  persist<ThemeState>(
    (set) => ({
      theme: "system",
      setTheme: (newTheme) => set({ theme: newTheme }),
    }),
    {
      name: "sudoku-theme-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export default useThemeStore;
