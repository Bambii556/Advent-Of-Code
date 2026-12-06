import { joinLines } from "../../utils/input.ts";
import type { DayTests } from "../../utils/test_utils.ts";

const input = joinLines(
  "7-8",
  "6-9,8",
  "1-4,6",
  "5-7,6,2",
  "9-2,4",
  "3-1",
  "8-3",
);

export const tests: DayTests = {
  part1: [
    {
      input: input,
      expected: 6,
    },
  ],
  part2: [
    {
      input: input,
      expected: "12,22",
      description: "targets 11,20 / 10,22 / 12,20, asks ID 7",
    },
  ],
};
