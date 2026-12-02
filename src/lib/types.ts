export type ThemeOption = "system" | "light" | "dark";

export enum NumbersShape {
  BLOCKS,
  ROWS,
  COLS,
}

export enum NumberType {
  INITIAL,
  USER,
}

export type BlockCoordinate = { block: number | null; field: number | null };

export type NumbersArray = number[][];
