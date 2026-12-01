export const usersKeys = {
  all: ["users"],
};

export const challengesKeys = {
  all: ["challenges"],
  byId: (id: number) => [...challengesKeys.all, "by-id", id],
  byDifficulties: () => [...challengesKeys.all, "group-by-difficulties"],
};
