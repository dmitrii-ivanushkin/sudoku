import { useQuery } from "@tanstack/react-query";
import { challenges } from "../../schema";
import { challengesKeys } from "../keys";
import { useDatabase } from "../../client";
import { eq } from "drizzle-orm";

export const useGetChallengeById = (id: number) => {
  const db = useDatabase();

  return useQuery({
    queryFn: async () => {
      const result = await db
        .select()
        .from(challenges)
        .where(eq(challenges.id, id));

      return result[0];
    },
    queryKey: challengesKeys.byId(id),
  });
};
