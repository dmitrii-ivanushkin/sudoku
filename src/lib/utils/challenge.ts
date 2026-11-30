import { Levels } from "../db/schema";

export const generateRandomIdByLevel = (level: Levels): number => {
  // TODO
  switch (level) {
    case Levels.EASY:
      return 1;
    case Levels.MEDIUM:
      return 2;
    case Levels.HARD:
      return 3;
    case Levels.EXTREME:
      return 4;
  }
};
