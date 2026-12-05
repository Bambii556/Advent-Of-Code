import type { Solution } from "../../types.ts";
import { sum } from "../../utils/index.ts";

const press = (b: string, v: number) => {
  if (b === "oct") return Number(v.toString(8));
  if (b === "bksp") return Math.floor(v / 10);
  if (b[0] === "*") return v * Number(b.slice(1));
  if (b[0] === "/") return Math.floor(v / Number(b.slice(1)));
  if (b.includes("->")) {
    const [from, to] = b.split("->");
    return Number(String(v).replaceAll(from, to));
  }
  return v === 0 ? Number(b) : Number(`${v}${b}`);
};

export const day5: Solution = {
  part1: async (input: string) => {
    const buttons = [...input.matchAll(/\[([^\]]+)\]/g)].map((b) => b[1]);
    const seen = new Set([0]);
    let frontier = new Set([0]);

    for (let i = 0; i < 3; i++) {
      const next = new Set<number>();
      for (const v of frontier) {
        for (const b of buttons) {
          next.add(press(b, v));
        }
      }
      for (const v of next) seen.add(v);
      frontier = next;
    }

    return sum([...seen]);
  },

  part2: async (input: string) => {
    const buttons = [...input.matchAll(/\[([^\]]+)\]/g)].map((b) => b[1]);
    const seen = new Set([0]);
    const stack = [0];

    while (stack.length) {
      const v = stack.pop()!;
      for (const b of buttons) {
        const n = press(b, v);
        if (n <= 9999 && !seen.has(n)) {
          seen.add(n);
          stack.push(n);
        }
      }
    }

    return sum([...seen]);
  },
};
