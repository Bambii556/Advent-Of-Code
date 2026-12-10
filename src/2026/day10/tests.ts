import { joinLines } from "../../utils/index.ts";
import type { DayTests } from "../../utils/test_utils.ts";

const region1 = joinLines(
  "###################",
  "#@#...#@....#@....#",
  "#.#.#.#.###.#.#####",
  "#...#.#.#.#.#.#...#",
  "#.#####.#.#.#.#.#.#",
  "#....S#...#S#...#S#",
  "###################",
);

const region2 = joinLines(
  "#########################",
  "#@..#.#@....#@..#.#@....#",
  "#.###.#.#####.#.#.#####.#",
  "#.....#.#...#.#.#.#.#...#",
  "#####.#.#.###.###.#.#.###",
  "#....S#....S#....S#....S#",
  "#########################",
);

const region3 = joinLines(
  "#########################",
  "#@..#...#@....#.#@......#",
  "#.#.#.#.#.#####.#.#.#####",
  "#.#...#.#.#.....#.#.....#",
  "#.#######.#.###.#.#####.#",
  "#...#...#.#...#.#.#...#.#",
  "#.#.#.###.###.#.#.###.#.#",
  "#.#....S#.....#S#...#..S#",
  "#########################",
);

export const tests: DayTests = {
  part1: [
    {
      input: [region1, region2, region3].join("\n\n"),
      expected: 48384,
    },
    { input: region1, expected: 28, description: "region 1 alone" },
    { input: region2, expected: 36, description: "region 2 alone" },
    { input: region3, expected: 48, description: "region 3 alone" },
  ],
  part2: [
    {
      input: [region1, region2, region3].join("\n\n"),
      expected: 11424,
    },
    { input: region1, expected: 21, description: "region 1 alone" },
    { input: region2, expected: 16, description: "region 2 alone" },
    { input: region3, expected: 34, description: "region 3 alone" },
  ],
};
