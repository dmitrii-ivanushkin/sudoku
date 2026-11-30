import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Storage from "expo-sqlite/kv-store";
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
      storage: createJSONStorage(() => Storage),
    },
  ),
);

export default useThemeStore;
