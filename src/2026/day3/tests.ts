import { joinLines } from "../../utils/index.ts";
import type { DayTests } from "../../utils/test_utils.ts";

export const tests: DayTests = {
  part1: [
    {
      input: joinLines("#...#", ".....", ".....", ".....", "#...#"),
      expected: 1,
    },
    {
      input: joinLines(".#..#", ".....", ".....", ".#..#", "....."),
      expected: 1,
    },
    {
      input: joinLines(".....", ".....", ".##..", ".##..", "....."),
      expected: 1,
    },
    {
      input: joinLines("#.###", ".##.#", "##.##", ".#.#.", ".##.#"),
      expected: 1,
    },
    { input: joinLines("#..#", ".##.", ".##.", "#..#"), expected: 2 },
    {
      input: joinLines("#...#", ".....", "..#.#", ".....", "#.#.#"),
      expected: 2,
    },
    {
      input: joinLines(
        "#...#..",
        ".......",
        "..#...#",
        ".......",
        "#...#..",
        ".......",
        "..#...#",
      ),
      expected: 2,
    },
    {
      input: joinLines(".##..", ".##.#", ".....", "#.##.", "..##."),
      expected: 2,
    },
    {
      input: joinLines("#.#.#", ".....", "#.#.#", ".....", "#.#.#"),
      expected: 5,
    },
    {
      input: joinLines("#####", "#####", "#####", "#####", "#####"),
      expected: 30,
    },
  ],
  part2: [
    {
      input: joinLines("#...#", ".....", ".....", ".....", "#...#"),
      expected: 1,
    },
    {
      input: joinLines(".#...", "....#", ".....", "#....", "...#."),
      expected: 1,
    },
    {
      input: joinLines("..#..", ".....", "#...#", ".....", "..#.."),
      expected: 1,
    },
    {
      input: joinLines(
        "....#..",
        ".......",
        "#......",
        ".......",
        "......#",
        ".......",
        "..#....",
      ),
      expected: 1,
    },
    {
      input: joinLines(
        "#..#..#",
        ".......",
        ".......",
        "#..#..#",
        ".......",
        ".......",
        "#..#..#",
      ),
      expected: 6,
    },
    {
      input: joinLines(
        "..#....",
        "....#..",
        ".#....#",
        "...#...",
        "#....#.",
        "..#....",
        "....#..",
      ),
      expected: 6,
    },
    {
      input: joinLines("#.###", ".##.#", "##.##", ".#.#.", ".##.#"),
      expected: 5,
    },
    {
      input: joinLines(
        "#######",
        "#######",
        "#######",
        "#######",
        "#######",
        "#######",
        "#######",
      ),
      expected: 196,
    },
  ],
};
