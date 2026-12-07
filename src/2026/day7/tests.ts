import { joinLines } from "../../utils/input.ts";
import type { DayTests } from "../../utils/test_utils.ts";

export const tests: DayTests = {
  part1: [
    {
      input: joinLines(
        "A is at 10606,13707",
        "B is +17,-161 from A",
        "C is -91,+60 from D",
        "E is at 10379,13888",
        "G is +0,-0 from H",
        "SHOVEL is between F and C",
        "F is at 9960,13817",
        "D is between E and B",
      ),
      expected: "10185,13797",
    },
  ],
  part2: [
    {
      input: joinLines(
        "A is at 0,0",
        "C is at 4,4",
        "B is between A and C",
        "B is +2,+2 from X",
      ),
      expected: "0,0",
    },
  ],
};
