import { useQuery } from "@tanstack/react-query";
import { users } from "../../schema";
import { usersKeys } from "../keys";
import { useDatabase } from "../../client";

export const useGetUsers = () => {
  const db = useDatabase();

  return useQuery({
    queryFn: async () => {
      const result = await db.select().from(users);
      return result;
    },
    queryKey: usersKeys.all,
  });
};
