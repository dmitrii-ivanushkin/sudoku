export const userKeys = {
  all: ["users"],
  detail: (id: number) => [...userKeys.all, "detail", id],
};
