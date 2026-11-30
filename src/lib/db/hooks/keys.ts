export const usersKeys = {
  all: ["users"],
};

export const challengesKeys = {
  all: ["challenges"],
  byDifficulties: () => [...challengesKeys.all, "group-by-difficulties"],
};
