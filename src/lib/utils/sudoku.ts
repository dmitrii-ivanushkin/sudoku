import { NumbersArray, NumbersShape } from "../types";

export const getMissingNumbers = (
  value: number,
  initialNumbers: NumbersArray,
  userNumbers: NumbersArray,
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

export const useInitialNumbersArray = (
  initialNumbers: string,
  shape: NumbersShape,
): NumbersArray => {
  const DArray = initialNumbers.split("").map((n) => Number(n));
  let DDArray = new Array(9);

  switch (shape) {
    case NumbersShape.BLOCKS:
      // TODO

      return DDArray;
    case NumbersShape.ROWS:
      for (let i = 0; i < DArray.length; i++) {
        if (i < 9) {
          DDArray[0].push(DArray[i]);
        } else if (i < 18) {
          DDArray[1].push(DDArray[i]);
        } else if (i < 27) {
          DDArray[2].push(DDArray[i]);
        } else if (i < 36) {
          DDArray[3].push(DDArray[i]);
        } else if (i < 45) {
          DDArray[4].push(DDArray[i]);
        } else if (i < 54) {
          DDArray[5].push(DDArray[i]);
        } else if (i < 63) {
          DDArray[6].push(DDArray[i]);
        } else if (i < 72) {
          DDArray[7].push(DDArray[i]);
        } else if (i < 81) {
          DDArray[8].push(DDArray[i]);
        }
      }

      return DDArray;
    case NumbersShape.COLS:
      // TODO
      // for (let i = 0; i < DArray.length; i++) {
      //   if (i === 0 || i % 9 === 0) {
      //     DDArray[0].push(DArray[i]);
      //   } else if (i === 1 || i % 10 === 0) {
      //     DDArray[1].push(DDArray[i]);
      //   } else if (i === 2 || i % 11 === 0) {
      //     DDArray[2].push(DDArray[i]);
      //   } else if (i < 36) {
      //     DDArray[3].push(DDArray[i]);
      //   } else if (i < 45) {
      //     DDArray[4].push(DDArray[i]);
      //   } else if (i < 54) {
      //     DDArray[5].push(DDArray[i]);
      //   } else if (i < 63) {
      //     DDArray[6].push(DDArray[i]);
      //   } else if (i < 72) {
      //     DDArray[7].push(DDArray[i]);
      //   } else if (i < 81) {
      //     DDArray[8].push(DDArray[i]);
      //   }
      // }

      return DDArray;
  }
};
