import { int, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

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

export const challenges = sqliteTable("challenges", {
  id: int().primaryKey({ autoIncrement: true }),
  level: text().$type<Levels>().notNull().default(Levels.EASY),
  day: text(),
});

export const gameSessions = sqliteTable("game_sessions", {
  id: int().primaryKey({ autoIncrement: true }),
  valuesState: text("values_state", { mode: "json" }),
  draftsState: text("drafts_state", { mode: "json" }),
  challengeId: integer("challenge_id").references(() => challenges.id),
  duration: integer().notNull().default(0),
  finished: integer({ mode: "boolean" }),
});

export const users = sqliteTable("users", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().$type<Titles>().notNull().default(Titles.NOVICE),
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
