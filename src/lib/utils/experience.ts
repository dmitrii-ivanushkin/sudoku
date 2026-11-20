import { Titles } from "../types";

export const getMaxXp = (title: Titles) => {
  switch (title) {
    case Titles.NOVICE:
      return 1000;
    case Titles.STUDENT:
      return 5_0000
    case Titles.SCHOLAR:
      return 25_000
    case Titles.VETERAN:
      return 100_000
    default:
      return 0
  }
}
