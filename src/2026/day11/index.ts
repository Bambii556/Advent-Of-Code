import type { Solution } from "../../types.ts";
import { getInputLines, mergeRanges } from "../../utils/index.ts";

const RE =
  /^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/;

type Interval = [Low: number, High: number];

const parseLine = (line: string) => {
  const match = RE.exec(line);
  if (!match) throw new Error(`Bad instruction: ${line}`);
  const [, addText, flipText, comparison, limitText] = match;
  const isAdd = addText !== undefined;
  return {
    isAdd,
    amount: +(isAdd ? addText : flipText),
    comparison,
    limit: +limitText,
  };
};

export const day11: Solution = {
  part1: async (input: string) => {
    let acc = 2026;
    for (const line of getInputLines(input)) {
      const { isAdd, amount, comparison, limit } = parseLine(line);
      if (comparison === "<" && !(acc < limit)) continue;
      if (comparison === ">" && !(acc > limit)) continue;
      acc = isAdd ? acc + amount : amount - acc;
    }
    return acc;
  },

  part2: async (input: string) => {
    const clipToRegion = (
      intervals: Interval[],
      [regionLow, regionHigh]: Interval,
    ): Interval[] =>
      intervals
        .map(
          ([low, high]): Interval => [
            Math.max(low, regionLow),
            Math.min(high, regionHigh),
          ],
        )
        .filter(([low, high]) => low <= high);

    const everything: Interval = [-Infinity, Infinity];
    const nothing: Interval = [1, 0]; // empty

    let possibleAccValues: Interval[] = [[2026, 2026]];

    for (const line of getInputLines(input).reverse()) {
      const { isAdd, amount, comparison, limit } = parseLine(line);

      let guardedRegion = everything;
      let unguardedRegion = nothing;
      if (comparison === "<") {
        guardedRegion = [-Infinity, limit - 1];
        unguardedRegion = [limit, Infinity];
      } else if (comparison === ">") {
        guardedRegion = [limit + 1, Infinity];
        unguardedRegion = [-Infinity, limit];
      }

      const runForward = ([low, high]: Interval): Interval =>
        isAdd ? [low + amount, high + amount] : [amount - high, amount - low];
      const runBackward = ([low, high]: Interval): Interval =>
        isAdd ? [low - amount, high - amount] : [amount - high, amount - low];

      possibleAccValues = mergeRanges([
        // things changed
        ...clipToRegion(possibleAccValues, unguardedRegion),
        // undo things
        ...clipToRegion(possibleAccValues, runForward(guardedRegion)).map(
          runBackward,
        ),
      ]);
    }

    return possibleAccValues.reduce(
      (total, [low, high]) => total + high - low + 1,
      0,
    );
  },
};
