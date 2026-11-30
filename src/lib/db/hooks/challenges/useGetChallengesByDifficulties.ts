import { useQuery } from "@tanstack/react-query";
import { challenges, gameSessions } from "../../schema";
import { challengesKeys } from "../keys";
import { useDatabase } from "../../client";
import { eq, notExists, min } from "drizzle-orm";

export const useGetChallengesByDifficulty = ({ isNew }: { isNew: boolean }) => {
  const db = useDatabase();

  return useQuery({
    queryFn: async () => {
      const result = await db
        .select({
          difficulty: challenges.difficulty,
          id: min(challenges.id),
        })
        .from(challenges)
        .where(
          isNew
            ? notExists(
                db
                  .select()
                  .from(gameSessions)
                  .where(eq(challenges.id, gameSessions.challengeId)),
              )
            : undefined,
        )
        .groupBy(challenges.difficulty);

      return result;
    },
    queryKey: challengesKeys.byDifficulties(),
  });
};
