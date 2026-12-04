import { joinLines } from "../../utils/index.ts";
import type { DayTests } from "../../utils/test_utils.ts";

export const tests: DayTests = {
  part1: [
    { input: "rgbrgbrgbr", expected: 3 },
    { input: "?rv", expected: 2 },
    { input: "o??v???y", expected: 5 },
    { input: "??bg?v??", expected: 4 },
    { input: "??b?????", expected: 1 },
    { input: "???", expected: 1 },
    {
      input: joinLines(
        "rgbrgbrgbr",
        "?rv",
        "o??v???y",
        "??bg?v??",
        "??b?????",
        "???",
      ),
      expected: 16,
    },
  ],
  part2: [
    {
      input: joinLines(
        "rro??",
        "?g",
        "?g???",
        "??r?????",
        "??g?",
        "??",
        "yy?v?o",
        "???v",
        "b?g??",
        "?y??v?or",
        "????r?o",
        "??",
        "?????",
        "?r??v?r",
      ),
      expected: 16,
    },
  ],
};
