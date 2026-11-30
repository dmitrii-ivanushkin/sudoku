import { int, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export enum Difficulty {
  EASY = "Easy",
  MEDIUM = "Medium",
  HARD = "Hard",
  EXTREME = "Extreme",
}

export enum Title {
  NOVICE = "Novice",
  STUDENT = "Student",
  SCHOLAR = "Scholar",
  VETERAN = "Veteran",
}

export const challenges = sqliteTable("challenges", {
  id: int().primaryKey({ autoIncrement: true }),
  difficulty: text().$type<Difficulty>().notNull().default(Difficulty.EASY),
  clues: text(),
  solution: text(),
  day: text(),
});

export const gameSessions = sqliteTable("game_sessions", {
  id: int().primaryKey({ autoIncrement: true }),
  userValues: text("user_values"),
  drafts: text(),
  challengeId: integer("challenge_id").references(() => challenges.id),
  duration: integer().notNull().default(0),
  finished: integer({ mode: "boolean" }),
});

export const users = sqliteTable("users", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().$type<Title>().notNull().default(Title.NOVICE),
  xp: int().notNull().default(0),
  streakCount: int("streak_count").notNull().default(0),
  unfinishedSessionId: integer("unfinished_session_id").references(
    () => gameSessions.id,
  ),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type GameSession = typeof gameSessions.$inferSelect;
export type NewGameSession = typeof gameSessions.$inferInsert;

export type Challenge = typeof challenges.$inferSelect;
export type NewChallenge = typeof challenges.$inferInsert;
