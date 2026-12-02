import type { DayTests } from "../../utils/test_utils.ts";

const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

export const tests: DayTests = {
  part1: [
    {
      input,
      expected: 186276,
    },
  ],
  part2: [
    {
      input,
      expected: 193050,
    },
  ],
};
