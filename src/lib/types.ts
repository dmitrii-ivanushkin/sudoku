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

export type FieldCoordinates = { box: number | null; tile: number | null };

export type FieldNumbers = Map<string, number>;
