import type { Solution } from "../../types.ts";
import { getInputLines } from "../../utils/input.ts";

export const day7: Solution = {
  part1: async (input: string) => {
    const rules = new Map<string, string>();
    const memo = new Map<string, [number, number]>();

    for (const line of getInputLines(input))
      rules.set(line.split(" ")[0], line);

    const resolve = (name: string): [number, number] => {
      if (memo.has(name)) return memo.get(name)!;

      const line = rules.get(name)!;
      const abs = line.match(/is at (-?\d+),(-?\d+)/);
      const off = line.match(/is ([+-]\d+),([+-]\d+) from (\w+)/);
      const mid = line.match(/between (\w+) and (\w+)/);
      let p: [number, number];

      if (abs) {
        p = [+abs[1], +abs[2]];
      } else if (off) {
        const [x, y] = resolve(off[3]);
        p = [x + +off[1], y + +off[2]];
      } else {
        const [a, b] = [resolve(mid![1]), resolve(mid![2])];
        p = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      }
      memo.set(name, p);
      return p;
    };

    return resolve("SHOVEL").join(",");
  },

  // X is never defined, only referenced, so solve every line as a linear equation at once.
  part2: async (input: string) => {
    const lines = getInputLines(input);
    const names = [...new Set(lines.flatMap((l) => l.match(/\b[A-Z]+\b/g)!))];
    const col = new Map(names.map((n, i) => [n, i]));
    const n = names.length;

    const rows = lines.map((line) => {
      const r = new Array<number>(n + 2).fill(0);
      const abs = line.match(/^(\w+) is at (-?\d+),(-?\d+)/);
      const off = line.match(/^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/);
      const mid = line.match(/^(\w+) is between (\w+) and (\w+)/);
      if (abs) {
        r[col.get(abs[1])!] = 1;
        [r[n], r[n + 1]] = [+abs[2], +abs[3]];
      } else if (off) {
        r[col.get(off[1])!] = 1;
        r[col.get(off[4])!] -= 1;
        [r[n], r[n + 1]] = [+off[2], +off[3]];
      } else {
        r[col.get(mid![1])!] = 2;
        r[col.get(mid![2])!] -= 1;
        r[col.get(mid![3])!] -= 1;
      }
      return r;
    });

    const x = col.get("X")!;
    let pivotRow = 0;
    let xRow = -1;

    for (let c = 0; c < n && pivotRow < rows.length; c++) {
      let best = pivotRow;
      for (let i = pivotRow; i < rows.length; i++)
        if (Math.abs(rows[i][c]) > Math.abs(rows[best][c])) best = i;
      if (Math.abs(rows[best][c]) < 1e-9) continue;
      [rows[pivotRow], rows[best]] = [rows[best], rows[pivotRow]];
      const pivot = rows[pivotRow][c];
      rows[pivotRow] = rows[pivotRow].map((v) => v / pivot);
      for (let i = 0; i < rows.length; i++) {
        const f = rows[i][c];
        if (i !== pivotRow && f)
          rows[i] = rows[i].map((v, j) => v - f * rows[pivotRow][j]);
      }
      if (c === x) xRow = pivotRow;
      pivotRow++;
    }

    const row = rows[xRow];
    if (
      xRow < 0 ||
      !row.slice(0, n).every((v, j) => j === x || Math.abs(v) < 1e-9)
    ) {
      throw new Error("X is not uniquely determined");
    }

    return `${row[n]},${row[n + 1]}`;
  },
};
