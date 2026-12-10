import type { Solution } from "../../types.ts";
import PriorityQueue from "../../utils/classes/PriorityQueue.ts";
import {
  FastQ,
  getAdjacentInBounds,
  getAllCoordsOfCharacter,
  parseGrid,
  product,
} from "../../utils/index.ts";

function distFrom(grid: string[][], [sr, sc]: [number, number]) {
  const distances: Map<string, number> = new Map();
  distances.set(`${sr},${sc}`, 0);
  const queue = FastQ.fromArray<[number, number]>([[sr, sc]]);
  for (let cur = queue.popFront(); cur; cur = queue.popFront()) {
    const [r, c] = cur;
    for (const [nr, nc] of getAdjacentInBounds(r, c, grid)) {
      const k = `${nr},${nc}`;
      if (grid[nr][nc] !== "#" && !distances.has(k)) {
        distances.set(k, (distances.get(`${r},${c}`) ?? Infinity) + 1);
        queue.addBack([nr, nc]);
      }
    }
  }
  return distances;
}

function solveRegion(text: string) {
  const grid = parseGrid(text);
  const robots = getAllCoordsOfCharacter(grid, "@");
  const shelters = getAllCoordsOfCharacter(grid, "S");
  const cost = robots.map(([r, c]) => {
    const distances = distFrom(grid, [r, c]);
    return shelters.map(([sr, sc]) => distances.get(`${sr},${sc}`) ?? Infinity);
  });
  const dp = new Array(1 << shelters.length).fill(Infinity);
  dp[0] = 0; // Base
  for (let mask = 0; mask < dp.length; mask++) {
    const i = mask.toString(2).replace(/0/g, "").length;
    if (i >= robots.length) continue;
    for (let s = 0; s < shelters.length; s++) {
      if (!(mask & (1 << s))) {
        dp[mask | (1 << s)] = Math.min(
          dp[mask | (1 << s)],
          dp[mask] + cost[i][s],
        );
      }
    }
  }
  return Math.min(
    ...dp.filter(
      (_, mask) => mask.toString(2).replace(/0/g, "").length === robots.length,
    ),
  );
}
// A* over the set of robot positions. Robots are cell ids (r * W + c), kept sorted.
function broadcast(grid: string[][], robots: [number, number][]) {
  const W = grid[0].length;
  const cells = grid.length * W;
  const open = (id: number) => grid[Math.floor(id / W)][id % W] !== "#";
  // neighbour tables: up, down, left, right (-1 = wall)
  const OFFSETS = [-W, W, -1, 1];
  const nb = OFFSETS.map((o) =>
    Array.from({ length: cells }, (_, id) =>
      open(id) && open(id + o) ? id + o : -1,
    ),
  );
  // h = distance from each cell to its nearest shelter (consistent: one move changes it by <= 1)
  const h = new Array(cells).fill(Infinity);
  const q = new FastQ<number>();
  for (const [r, c] of getAllCoordsOfCharacter(grid, "S")) {
    h[r * W + c] = 0;
    q.addBack(r * W + c);
  }
  for (let id = q.popFront(); id !== undefined; id = q.popFront()) {
    for (const t of nb)
      if (t[id] >= 0 && h[t[id]] === Infinity) {
        h[t[id]] = h[id] + 1;
        q.addBack(t[id]);
      }
  }
  const heur = (ps: number[]) => Math.max(...ps.map((id) => h[id]));
  const start = robots.map(([r, c]) => r * W + c).sort((a, b) => a - b);
  const best = new Map<string, number>([[start.join(","), 0]]);
  const pq = new PriorityQueue<[number, number[]]>();
  pq.push(heur(start), [0, start]);
  while (true) {
    const top = pq.pop();
    if (!top) return Infinity;
    const [g, ps] = top;
    if (best.get(ps.join(",")) !== g) continue; // stale entry
    if (heur(ps) === 0) return g;
    for (let d = 0; d < 4; d++) {
      // front-first: ascending id for up/left, descending for down/right
      const order = d % 2 === 0 ? ps : [...ps].reverse();
      const occupied = new Set(ps);
      const moved = order.map((id) => {
        const t = nb[d][id];
        if (t < 0 || occupied.has(t)) return id;
        occupied.delete(id);
        occupied.add(t);
        return t;
      });
      moved.sort((a, b) => a - b);
      const k = moved.join(",");
      if ((best.get(k) ?? Infinity) > g + 1) {
        best.set(k, g + 1);
        pq.push(g + 1 + heur(moved), [g + 1, moved]);
      }
    }
  }
}

export const day10: Solution = {
  part1: async (input: string) => {
    return product(
      input
        .trim()
        .split(/\n\s*\n/)
        .map(solveRegion),
    );
  },

  part2: async (input: string) => {
    return product(
      input
        .trim()
        .split(/\n\s*\n/)
        .map((text) => {
          const grid = parseGrid(text);
          return broadcast(grid, getAllCoordsOfCharacter(grid, "@"));
        }),
    );
  },
};
