import type { Solution } from "../../types.ts";
import { getInputLines, getFrequencyMap, product } from "../../utils/index.ts";

export const day1: Solution = {
  part1: async (input: string) => {

    const ids = getInputLines(input);
    const frequencyMap = getFrequencyMap(ids);

    const [a, b, c] = [...frequencyMap].sort((a, b) => b[1] - a[1]);

    return product([Number(a[0]), Number(b[0]), Number(c[0])]);
  },

  part2: async (input: string) => {

    const ids = getInputLines(input);
    const frequencyMap = getFrequencyMap(ids);

    const [a, b, c] = [...frequencyMap].sort((a, b) =>a[1] - b[1]);

    return product([Number(a[0]), Number(b[0]), Number(c[0])]);
  },
};
