import type { Solution } from "../../types.ts";
import { getAllCoordsOfCharacter, parseGrid } from "../../utils/index.ts";

export const day3: Solution = {
  part1: async (input: string) => {
    const grid = parseGrid(input.trim());
    const trees = getAllCoordsOfCharacter(grid, "#");
    const set = new Set(trees.map(([r, c]) => `${r},${c}`));

    let count = 0;
    for (const [r, c] of trees) {
      for (const [r2, c2] of trees) {
        const d = c2 - c;
        if (r2 !== r || d <= 0) continue;
        if (set.has(`${r + d},${c}`) && set.has(`${r + d},${c2}`)) {
          count++;
        }
      }
    }

    return count;
  },

  part2: async (input: string) => {
    const grid = parseGrid(input.trim());
    const trees = getAllCoordsOfCharacter(grid, "#");
    const set = new Set(trees.map(([r, c]) => `${r},${c}`));

    let count = 0;
    for (const [r, c] of trees) {
      for (const [r2, c2] of trees) {
        if (r === r2 && c === c2) continue;
        const dr = r2 - r;
        const dc = c2 - c;
        if (
          set.has(`${r2 - dc},${c2 + dr}`) &&
          set.has(`${r - dc},${c + dr}`)
        ) {
          count++;
        }
      }
    }

    return count / 4;
  },
};
