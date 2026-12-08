import { joinLines } from "../../utils/input.ts";
import type { DayTests } from "../../utils/test_utils.ts";

export const tests: DayTests = {
  part1: [
    {
      input: joinLines("Seed: abcde", "Password start: 60", "Password length: 8"),
      expected: "dceacbed",
    },
  ],
  part2: [
    {
      input: joinLines("Seed: abcde", "Password start: 60", "Password length: 8"),
      expected: "edebcaac",
    },
  ],
};
