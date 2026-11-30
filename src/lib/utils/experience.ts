import { Title } from "../db/schema";

export const getMaxXp = (title: Title): number => {
  switch (title) {
    case Title.NOVICE:
      return 1000;
    case Title.STUDENT:
      return 5_0000;
    case Title.SCHOLAR:
      return 25_000;
    case Title.VETERAN:
      return 100_000;
  }
};
