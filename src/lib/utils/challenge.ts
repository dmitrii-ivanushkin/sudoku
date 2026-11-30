import { Levels } from "../db/schema";

export const getLevelByDay = (day: number): Levels => {
  const easyBp = Math.floor(Math.random() * (8 - 1) + 1);
  const mediumBp = Math.floor(Math.random() * (16 - 9) + 9);
  const hardBp = Math.floor(Math.random() * (24 - 17) + 17);

  if (day <= easyBp) {
    return Levels.EASY;
  } else if (day <= mediumBp) {
    return Levels.MEDIUM;
  } else if (day <= hardBp) {
    return Levels.HARD;
  } else {
    return Levels.EXTREME;
  }
};
