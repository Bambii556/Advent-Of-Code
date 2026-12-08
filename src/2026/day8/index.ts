import type { Solution } from "../../types.ts";
import {
  binarySearchAnswer,
  findNumbers,
  getInputLines,
} from "../../utils/index.ts";

const MAX_STEP = 200000000;

const findPass = (input: string, offset: number) => {
  const [seedLine, startLine, lengthLine] = getInputLines(input);
  const seed = seedLine.split(": ")[1];
  const start = findNumbers(startLine)[0];
  const length = findNumbers(lengthLine)[0];
  const seedLength = seed.length;

  const charAt = (position: number) => {
    while (position > seedLength) {
      const step = binarySearchAnswer(
        1,
        MAX_STEP,
        (candidate: number) =>
          seedLength + (candidate * (candidate + 1)) / 2 >= position,
      );
      const lengthBeforeStep = seedLength + (step * (step - 1)) / 2;
      const offsetInChunk = position - lengthBeforeStep;
      position = 2 * step - offsetInChunk;
    }
    return seed[position - 1];
  };

  let password = "";
  for (let i = 0; i < length; i++) {
    password += charAt(start + offset + i);
  }

  return password;
};

export const day8: Solution = {
  part1: async (input: string) => {
    return findPass(input, 0);
  },

  part2: async (input: string) => {
    return findPass(input, 100000000000000);
  },
};
