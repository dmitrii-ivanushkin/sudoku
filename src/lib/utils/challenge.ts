import { Difficulty } from "../db/schema";

export const getDifficultyByDay = (day: number): Difficulty => {
  const easyBp = Math.floor(Math.random() * (8 - 1) + 1);
  const mediumBp = Math.floor(Math.random() * (16 - 9) + 9);
  const hardBp = Math.floor(Math.random() * (24 - 17) + 17);

  if (day <= easyBp) {
    return Difficulty.EASY;
  } else if (day <= mediumBp) {
    return Difficulty.MEDIUM;
  } else if (day <= hardBp) {
    return Difficulty.HARD;
  } else {
    return Difficulty.EXTREME;
  }
};
