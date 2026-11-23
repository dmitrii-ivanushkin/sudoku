import { FieldNumbers } from "../types";

export const getMissingNumbers = (
  value: number,
  initialNumbers: FieldNumbers,
  userNumbers: FieldNumbers,
): number => {
  const valuesMap = new Map([
    [1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [5, 0],
    [6, 0],
    [7, 0],
    [8, 0],
    [9, 0],
  ]);

  Array.from(initialNumbers.entries()).forEach((element) => {
    if (element[1] === value) {
      const curCnt = valuesMap.get(value) ?? 0;
      valuesMap.set(value, curCnt + 1);
    }
  });

  Array.from(userNumbers.entries()).forEach((element) => {
    if (element[1] === value) {
      const curCnt = valuesMap.get(value) ?? 0;
      valuesMap.set(value, curCnt + 1);
    }
  });

  const valuesArr = Array.from(valuesMap.entries());

  for (let i = 0; i < valuesArr.length; i++) {
    const curCnt = valuesMap.get(value) ?? 0;
    return 9 - curCnt;
  }

  return 9;
};

export const getInitialNumbers = (id: number): FieldNumbers => {
  // TODO
  const example = new Map([
    ["1-2", 1],
    ["2-2", 2],
    ["3-3", 3],
    ["4-4", 4],
    ["5-5", 5],
    ["6-6", 6],
    ["7-7", 7],
    ["8-8", 9],
    ["9-9", 8],
  ]);

  if (id % 2 === 0) {
    return example;
  }

  return example;
};
