import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDatabase } from "../../client";
import { NewUser, users } from "../../schema";
import { usersKeys } from "../keys";

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const db = useDatabase();

  return useMutation({
    mutationFn: async (data: NewUser) => {
      const result = await db.insert(users).values(data).returning();
      return result[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersKeys.all });
    },
  });
};
