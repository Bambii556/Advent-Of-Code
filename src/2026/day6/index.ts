import type { Solution } from "../../types.ts";
import { solveCramer } from "../../utils/algos.ts";
import { getInputLines, parseNumbers } from "../../utils/input.ts";
import { dijkstra } from "../../utils/pathfinding.ts";

const parseGraph = (input: string) => {
  const graph = new Map<number, Map<number, number>>();
  const link = (a: number, b: number) => {
    if (!graph.has(a)) graph.set(a, new Map());
    graph.get(a)!.set(b, 1);
  };
  for (const line of getInputLines(input)) {
    const [id, rest] = line.split("-");
    for (const n of parseNumbers(rest)) {
      link(+id, n);
      link(n, +id);
    }
  }
  return graph;
};

const getCorners = (graph: Map<number, Map<number, number>>) =>
  [...graph].filter(([, nb]) => nb.size === 2).map(([id]) => id);

export const day6: Solution = {
  part1: async (input: string) => {
    const graph = parseGraph(input);
    const dists = getCorners(graph).map((c) => dijkstra(c, graph));
    let best = -1,
      bestMax = Infinity;
    for (const id of graph.keys()) {
      const m = Math.max(...dists.map((d) => d.get(id)!));
      if (m < bestMax) {
        bestMax = m;
        best = id;
      }
    }
    return best;
  },

  part2: async (input: string) => {
    const graph = parseGraph(input);
    const N = Math.round(Math.sqrt(graph.size));

    const example = !graph.has(2026);
    const targets = example
      ? [
          [11, 20],
          [10, 22],
          [12, 20],
        ]
      : [
          [47, 30],
          [29, 59],
          [56, 35],
        ];
    const queryId = example ? 7 : 2026;

    const corners = getCorners(graph);
    const dA = dijkstra(corners[0], graph);
    const B = corners.find((c) => dA.get(c) === N - 1)!;
    const dB = dijkstra(B, graph);
    const rc = (id: number) => {
      const c = (dA.get(id)! - dB.get(id)! + N - 1) / 2;
      return [dA.get(id)! - c, c];
    };

    const [p1, p2, p3] = [1, 2, 3].map(rc);
    const [t1, t2, t3] = targets;

    for (const s of [1, -1]) {
      const dr = p2[0] - p1[0],
        dc = s * (p2[1] - p1[1]);
      const sol = solveCramer(
        [
          [dr, -dc],
          [dc, dr],
        ],
        [t2[0] - t1[0], t2[1] - t1[1]],
      );

      // Not sure now!
      if (!sol) continue;

      const [a, b] = sol;
      const map = ([r, c]: number[]) => [r * a - s * c * b, r * b + s * c * a];
      const [m1, m2, m3] = [map(p1), map(p2), map(p3)];
      const o = [t1[0] - m1[0], t1[1] - m1[1]];
      if (
        [m2, m3].every(
          (m, i) =>
            Math.abs(m[0] + o[0] - targets[i + 1][0]) < 1e-6 &&
            Math.abs(m[1] + o[1] - targets[i + 1][1]) < 1e-6,
        )
      ) {
        const [x, y] = map(rc(queryId));
        return `${Math.round(x + o[0])},${Math.round(y + o[1])}`;
      }
    }

    // Please dont reach
    throw new Error("no orientation fits lights 1, 2, 3");
  },
};
