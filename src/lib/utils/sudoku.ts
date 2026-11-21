import { FieldNumber } from "../types";

export const getMissingNumbers = (n: number): number => {
  switch (n) {
    case 1:
      return 1; // TODO
    case 2:
      return 1; // TODO
    case 3:
      return 1; // TODO
    case 4:
      return 1; // TODO
    case 5:
      return 1; // TODO
    case 6:
      return 1; // TODO
    case 7:
      return 1; // TODO
    case 8:
      return 1; // TODO
    case 9:
      return 1; // TODO
    default:
      return 0; // TODO
  }
};

export const getInitialNumbers = (id: number): FieldNumber[] => {
  if (id % 2 == 0) {
    return [
      { square: 1, num: 2, value: 1 },
      { square: 2, num: 3, value: 2 },
      { square: 3, num: 4, value: 3 },
      { square: 4, num: 5, value: 4 },
      { square: 5, num: 6, value: 5 },
      { square: 6, num: 7, value: 6 },
      { square: 7, num: 8, value: 7 },
      { square: 8, num: 9, value: 8 },
      { square: 9, num: 1, value: 9 },
    ];
  }

  return [
    { square: 1, num: 1, value: 1 },
    { square: 2, num: 1, value: 2 },
    { square: 3, num: 1, value: 3 },
    { square: 4, num: 1, value: 4 },
    { square: 5, num: 1, value: 5 },
    { square: 6, num: 1, value: 6 },
    { square: 7, num: 1, value: 7 },
    { square: 8, num: 1, value: 8 },
    { square: 9, num: 1, value: 9 },
  ];
};
