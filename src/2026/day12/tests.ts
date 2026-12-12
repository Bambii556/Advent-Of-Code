import { joinLines } from "../../utils/index.ts";
import type { DayTests } from "../../utils/test_utils.ts";

const room = (name: string, rec: string[], mundane: string[]) =>
  joinLines(`Room "${name}":`, "", ...rec, "", ...mundane, "", "");

const example = [
  room("T", ["92tt9", "2929t", "TTt2T", "ttt29", "99t9t"], ["##.##", "##..#", "..#..", "#...#", "##.##"]),
  room("t", ["t9tt9", "9t2tt", "t9t9t", "tt22t", "9tt29"], ["##.##", "##..#", "..#..", "#..##", "##.##"]),
  room("9", ["92229", "ttt9t", "t2ttt", "t9t29", "9tt9t"], ["##.##", "###.#", "..#..", "#.###", "##.##"]),
  room("2", ["92299", "222t2", "222t2", "9t222", "29229"], ["##.##", "#..##", "..#..", "##..#", "##.##"]),
].join("\n");

export const tests: DayTests = {
  part1: [{ input: example, expected: 19472200 }],
  part2: [],
};
