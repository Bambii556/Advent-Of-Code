import { joinLines } from "../../utils/input.ts";
import type { DayTests } from "../../utils/test_utils.ts";

export const tests: DayTests = {
  part1: [
    {
      input: joinLines("...#..", "......", "F...F.", "L..7..", "......", "...#.."),
      expected: 290521,
    },
    {
      input: joinLines("F-7", "|#|", "L-J"),
      expected: 50104,
    },
    {
      input: joinLines(
        "..........",
        ".|.F..|...",
        "..|....-..",
        "...L.F-..J",
        "L...#...-.",
        ".....-...|",
        "..7#L..|..",
        "|.........",
        "..||..-.-.",
        "..........",
      ),
      expected: 1853455,
    },
  ],
  part2: [
    {
      input: joinLines("...#..", "......", "F...F.", "L..7..", "......", "...#.."),
      expected: 662985,
    },
    {
      input: joinLines(
        "..........",
        ".|.F..|...",
        "..|....-..",
        "...L.F-..J",
        "L...#...-.",
        ".....-...|",
        "..7#L..|..",
        "|.........",
        "..||..-.-.",
        "..........",
      ),
      expected: 2663193,
    },
  ],
};
