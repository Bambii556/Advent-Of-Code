import { describe, expect, test } from "bun:test";
import {
  minOf,
  buildAdjacency,
  matrix,
  mapValues,
  sideCells,
  bfsGridDistances,
  dijkstraMulti,
  crt,
  Graph,
  gcdArray,
  gcdLarge,
  getAdjacentInBounds,
  getAdjacentWithDiagonalsInBounds,
  getDivisors,
  getPrimeFactors,
  integerSqrt,
  isPerfectSquare,
  joinLines,
  mergeRanges,
  modInverse,
  modPow,
  PointSet,
  parseNumbers,
  polygonBoundaryPoints,
  polygonInteriorPoints,
  setEquals,
  shoelaceArea,
  symmetricDifference,
  transpose,
} from "./index.ts";

describe("number helpers", () => {
  test("gcdArray", () => {
    expect(gcdArray([12, 18, 24])).toBe(6);
    expect(gcdArray([])).toBe(0);
    expect(gcdLarge(0, 0)).toBe(0);
  });

  test("getDivisors", () => {
    expect(getDivisors(12)).toEqual([1, 2, 3, 4, 6, 12]);
    expect(getDivisors(1)).toEqual([1]);
    expect(getDivisors(0)).toEqual([]);
  });

  test("integerSqrt / isPerfectSquare", () => {
    expect(integerSqrt(99)).toBe(9);
    expect(integerSqrt(0)).toBe(0);
    expect(isPerfectSquare(144)).toBe(true);
    expect(isPerfectSquare(145)).toBe(false);
    expect(isPerfectSquare(-1)).toBe(false);
  });

  test("modPow / modInverse / crt", () => {
    expect(modPow(2, 10, 1000)).toBe(24);
    expect(modInverse(3n, 11n)).toBe(4n);
    expect(modInverse(2n, 4n)).toBeNull();
    expect(crt([2, 3, 2], [3, 5, 7])).toBe(23n);
    expect(crt([0, 0], [2, 3])).toBe(0n);
    expect(crt([0, 0], [2, 4])).toBeNull();
  });

  test("getPrimeFactors handles zero", () => {
    expect(getPrimeFactors(0)).toEqual([]);
    expect(getPrimeFactors(1)).toEqual([]);
    expect(getPrimeFactors(60)).toEqual([2, 2, 3, 5]);
  });
});

describe("grid and polygon helpers", () => {
  const grid = [
    [1, 2],
    [3, 4],
  ];

  test("adjacent coords stay in bounds", () => {
    expect(getAdjacentInBounds(0, 0, grid)).toEqual([
      [1, 0],
      [0, 1],
    ]);
    expect(getAdjacentWithDiagonalsInBounds(0, 0, grid)).toEqual([
      [1, 0],
      [0, 1],
      [1, 1],
    ]);
  });

  test("shoelace area and Pick's theorem", () => {
    const square: [number, number][] = [
      [0, 0],
      [4, 0],
      [4, 3],
      [0, 3],
    ];
    const area = shoelaceArea(square);
    const boundary = polygonBoundaryPoints(square);
    expect(area).toBe(12);
    expect(boundary).toBe(14);
    expect(polygonInteriorPoints(area, boundary)).toBe(6);
  });
});

describe("collection helpers", () => {
  test("mergeRanges does not mutate input", () => {
    const input: [number, number][] = [
      [1, 3],
      [2, 6],
      [8, 10],
    ];
    expect(mergeRanges(input)).toEqual([
      [1, 6],
      [8, 10],
    ]);
    expect(input).toEqual([
      [1, 3],
      [2, 6],
      [8, 10],
    ]);
  });

  test("transpose handles an empty matrix", () => {
    expect(transpose([])).toEqual([]);
  });

  test("set helpers", () => {
    expect([...symmetricDifference(new Set([1, 2]), new Set([2, 3]))]).toEqual([
      1, 3,
    ]);
    expect(setEquals(new Set([1, 2]), new Set([2, 1]))).toBe(true);
    expect(setEquals(new Set([1]), new Set([1, 2]))).toBe(false);
  });
});

describe("Graph.findShortestPath", () => {
  const neighbors: Record<string, string[]> = {
    a: ["b"],
    b: ["a", "c"],
    c: ["b"],
  };
  const getNeighbors = (node: string) => neighbors[node];

  test("start distance of 0 is not treated as missing", () => {
    const graph = new Graph<string>();
    expect(graph.findShortestPath("a", (n) => n === "c", getNeighbors)).toEqual(
      { path: ["a", "b", "c"], cost: 2 },
    );
    expect(graph.findShortestPath("a", (n) => n === "a", getNeighbors)).toEqual(
      { path: ["a"], cost: 0 },
    );
  });
});

describe("PointSet", () => {
  test("add, has, delete, size and iteration", () => {
    const set = new PointSet([[1, 2]]);
    set.add(3, 4);
    expect(set.has(1, 2)).toBe(true);
    expect(set.has(2, 1)).toBe(false);
    expect(set.size).toBe(2);
    expect([...set]).toEqual([
      [1, 2],
      [3, 4],
    ]);
    expect(set.delete(1, 2)).toBe(true);
    expect(set.size).toBe(1);
  });
});

describe("parseNumbers", () => {
  test("splits on comma by default and accepts a separator", () => {
    expect(parseNumbers("1,2,-3")).toEqual([1, 2, -3]);
    expect(parseNumbers(" 4 5 6 ", " ")).toEqual([4, 5, 6]);
  });
});

describe("joinLines", () => {
  test("joins rows with newlines", () => {
    expect(joinLines("a", "b")).toBe("a\nb");
  });
});

describe("dijkstraMulti / bfsGridDistances", () => {
  test("dijkstraMulti uses the nearest source", () => {
    const adj: [number, number][][] = [[[1, 5]], [[2, 1]], [], [[2, 2]]];
    expect(dijkstraMulti([0, 3], adj)).toEqual([0, 5, 2, 0]);
  });

  test("bfsGridDistances walks open cells from many sources", () => {
    const d = bfsGridDistances(["..#", "#.."], [[0, 0]]);
    expect(d.get(1 * 3 + 2)).toBe(3);
    expect(d.has(0 * 3 + 2)).toBe(false);
  });
});

describe("sideCells / mapValues", () => {
  test("sideCells returns each edge as [row, col]", () => {
    expect(sideCells(0, 2, 3)).toEqual([[0, 0], [1, 0]]);
    expect(sideCells(1, 2, 3)).toEqual([[0, 2], [1, 2]]);
    expect(sideCells(2, 2, 3)).toEqual([[0, 0], [0, 1], [0, 2]]);
    expect(sideCells(3, 2)).toEqual([[1, 0], [1, 1]]);
  });

  test("mapValues keeps keys", () => {
    expect(mapValues({ a: 1, b: 2 }, (v) => v * 2)).toEqual({ a: 2, b: 4 });
  });
});

describe("matrix / buildAdjacency", () => {
  test("matrix builds from (row, col)", () => {
    expect(matrix(2, 3, (r, c) => r * 3 + c)).toEqual([[0, 1, 2], [3, 4, 5]]);
  });

  test("buildAdjacency feeds dijkstraMulti", () => {
    const { adj, addEdge } = buildAdjacency(3);
    addEdge(0, 1, 2);
    addEdge(1, 2, 3, true);
    expect(dijkstraMulti([0], adj)).toEqual([0, 2, 5]);
    expect(dijkstraMulti([2], adj)).toEqual([Infinity, Infinity, 0]);
  });
});

describe("minOf", () => {
  test("returns the smallest mapped value, Infinity when empty", () => {
    expect(minOf([3, 1, 2], (n) => n * 2)).toBe(2);
    expect(minOf([], () => 1)).toBe(Infinity);
  });
});
