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

  initialNumbers.forEach((element) => {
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
      for (let i = 0; i < DArray.length; i++) {
        if (i < 3) {
          DDArray[0].push(DArray[i]);
        } else if (i < 6) {
          DDArray[1].push(DArray[i]);
        } else if (i < 9) {
          DDArray[2].push(DArray[i]);
        } else if (i < 12) {
          DDArray[0].push(DArray[i]);
        } else if (i < 15) {
          DDArray[1].push(DArray[i]);
        } else if (i < 18) {
          DDArray[2].push(DArray[i]);
        } else if (i < 21) {
          DDArray[0].push(DArray[i]);
        } else if (i < 24) {
          DDArray[1].push(DArray[i]);
        } else if (i < 27) {
          DDArray[2].push(DArray[i]); // END 3 blocks
        } else if (i < 30) {
          DDArray[3].push(DArray[i]);
        } else if (i < 33) {
          DDArray[4].push(DArray[i]);
        } else if (i < 36) {
          DDArray[5].push(DArray[i]);
        } else if (i < 39) {
          DDArray[3].push(DArray[i]);
        } else if (i < 42) {
          DDArray[4].push(DArray[i]);
        } else if (i < 45) {
          DDArray[5].push(DArray[i]);
        } else if (i < 48) {
          DDArray[3].push(DArray[i]);
        } else if (i < 51) {
          DDArray[4].push(DArray[i]);
        } else if (i < 54) {
          DDArray[5].push(DArray[i]); // END 3 blocks
        } else if (i < 57) {
          DDArray[6].push(DArray[i]);
        } else if (i < 60) {
          DDArray[7].push(DArray[i]);
        } else if (i < 63) {
          DDArray[8].push(DArray[i]);
        } else if (i < 66) {
          DDArray[6].push(DArray[i]);
        } else if (i < 69) {
          DDArray[7].push(DArray[i]);
        } else if (i < 72) {
          DDArray[8].push(DArray[i]);
        } else if (i < 75) {
          DDArray[6].push(DArray[i]);
        } else if (i < 78) {
          DDArray[7].push(DArray[i]);
        } else if (i < 81) {
          DDArray[8].push(DArray[i]); // END 3 blocks
        }
      }

      return DDArray;
    case NumbersShape.ROWS:
      for (let i = 0; i < DArray.length; i++) {
        if (i < 9) {
          DDArray[0].push(DArray[i]);
        } else if (i < 18) {
          DDArray[1].push(DArray[i]);
        } else if (i < 27) {
          DDArray[2].push(DArray[i]);
        } else if (i < 36) {
          DDArray[3].push(DArray[i]);
        } else if (i < 45) {
          DDArray[4].push(DArray[i]);
        } else if (i < 54) {
          DDArray[5].push(DArray[i]);
        } else if (i < 63) {
          DDArray[6].push(DArray[i]);
        } else if (i < 72) {
          DDArray[7].push(DArray[i]);
        } else if (i < 81) {
          DDArray[8].push(DArray[i]);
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
