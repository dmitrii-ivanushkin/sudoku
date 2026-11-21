export enum Levels {
  EASY = "Easy",
  MEDIUM = "Medium",
  HARD = "Hard",
  EXTREME = "Extreme",
}

export enum Titles {
  NOVICE = "Novice",
  STUDENT = "Student",
  SCHOLAR = "Scholar",
  VETERAN = "Veteran",
}

export type ThemeOption = "system" | "light" | "dark";

export type FieldCoordinates = { square: number | null; num: number | null };

export type FieldNumber = { square: number; num: number; value: number };
