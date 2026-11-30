import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";

export const DB_NAME = "sudoku.db";

export const useDatabase = () => {
  const expoDb = useSQLiteContext();
  return drizzle(expoDb);
};
