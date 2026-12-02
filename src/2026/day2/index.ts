import type { Solution } from "../../types.ts";
import { mod } from "../../utils/index.ts";

const COLORS = "roygbv";

const dist = (c: number, t: number) => mod(t - c - 1, 6) + 1;

export const day2: Solution = {
  part1: async (input: string) => {
    let current = 0;
    let total = 0;

    for (const ch of input.trim()) {
      const target = COLORS.indexOf(ch);
      total += dist(current, target);
      current = target;
    }

    return total;
  },

  part2: async (input: string) => {
    const left: number[] = Array(6).fill(0);
    for (const ch of input.trim()) {
      left[COLORS.indexOf(ch)]++;
    }

    let remaining = left.reduce((acc, val) => acc + val, 0);
    let current = 0;
    let total = 0;

    while (remaining > 0) {
      total += 6 * left[current];
      remaining -= left[current];
      left[current] = 0;

      if (remaining === 0) break;

      let best = -1;
      for (let i = 0; i < 6; i++) {
        if (
          left[i] > 0 &&
          (best < 0 || dist(current, i) > dist(current, best))
        ) {
          best = i;
        }
      }
      total += dist(current, best);
      left[best]--;
      remaining--;
      current = best;
    }

    return total;
  },
};
