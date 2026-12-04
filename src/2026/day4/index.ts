import type { Solution } from "../../types.ts";
import { getInputLines, sum } from "../../utils/index.ts";

const minPeriod = (code: string) => {
  for (let p = 1; p <= code.length; p++) {
    const slots: string[] = Array(p).fill("?");
    let ok = true;
    for (let i = 0; i < code.length && ok; i++) {
      const c = code[i];
      if (c === "?") continue;
      const s = i % p;
      if (slots[s] === "?") {
        slots[s] = c;
      } else if (slots[s] !== c) {
        ok = false;
      }
    }
    if (ok) return p;
  }
  return code.length;
};

export const day4: Solution = {
  part1: async (input: string) => {
    return sum(getInputLines(input).map(minPeriod));
  },

  part2: async (input: string) => {
    return minPeriod(getInputLines(input).join(""));
  },
};
