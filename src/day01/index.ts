import { lines, readInput } from "../utils/input.ts";

// this implementation is absolute shit...
// it is 11:30pm and I just want to sleep
const run = () => {
  const input = readInput(import.meta.url, "example.txt");
  const items = lines(input);

  const mostCommonItems: [number, number][] = [];
  const alreadyVisitedItems: number[] = [];

  // check occurance of each item
  for (let i = 0; i < items.length; i++) {
    const numberToCheck = +items[i]!;

    if (alreadyVisitedItems.includes(numberToCheck)) {
      continue;
    }

    const itemAmount = getMatchingCount(i, numberToCheck, items);
    compareWithMostCommon(mostCommonItems, numberToCheck, itemAmount);

    alreadyVisitedItems.push(numberToCheck);
  }

  console.log(calculateSum(mostCommonItems));
};

const part1 = (input: string) => {};

const getMatchingCount = (
  itemIndex: number,
  numberToCheck: number,
  items: string[],
) => {
  let itemAmount = 1;

  for (let j = 0; j < items.length; j++) {
    if (j === itemIndex) {
      // skip the same index to be checked
      continue;
    }

    const currentNumber = +items[j]!;

    if (currentNumber === numberToCheck) {
      itemAmount += 1;
    }
  }

  return itemAmount;
};

const compareWithMostCommon = (
  mostCommonItems: [number, number][],
  numberToCheck: number,
  itemAmount: number,
) => {
  if (mostCommonItems.length !== 3) {
    mostCommonItems.push([numberToCheck, itemAmount]);
  } else {
    // replace the least common entry, not just the first smaller one
    let minIdx = 0;
    mostCommonItems.forEach(([, amount], k) => {
      if (amount < mostCommonItems[minIdx]![1]) minIdx = k;
    });

    if (itemAmount > mostCommonItems[minIdx]![1]) {
      mostCommonItems[minIdx] = [numberToCheck, itemAmount];
    }
  }
  return mostCommonItems;
};

const calculateSum = (items: [number, number][]) => {
  let finalNum = 1;

  items.forEach(([num, _]) => {
    finalNum *= num;
  });

  return finalNum;
};

run();
