import type { Solution } from "../../types.ts";
import { isInBounds, parseGrid, sum } from "../../utils/index.ts";

type Direction = "U" | "D" | "L" | "R";
type Board = string[][];

// row/col step for each direction
const DIRECTION_OFFSETS: Record<Direction, [number, number]> = {
  U: [-1, 0],
  D: [1, 0],
  L: [0, -1],
  R: [0, 1],
};
const OPPOSITE: Record<Direction, Direction> = { U: "D", D: "U", L: "R", R: "L" };
const DIRECTIONS = Object.keys(DIRECTION_OFFSETS) as Direction[];

// which two directions each trace connects to
const TRACE_CONNECTIONS: Record<string, string> = {
  "|": "UD",
  "-": "LR",
  F: "DR",
  "7": "DL",
  L: "UR",
  J: "UL",
};
const PRINT_TIME: Record<string, number> = {
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13,
};

const connectionsKey = (directions: string[]) => [...directions].sort().join("");
const TRACE_BY_CONNECTIONS = Object.fromEntries(
  Object.entries(TRACE_CONNECTIONS).map(([trace, dirs]) => [connectionsKey([...dirs]), trace]),
);

const getNeighbour = (board: Board, r: number, c: number, direction: Direction) => {
  const [rowStep, colStep] = DIRECTION_OFFSETS[direction];
  return isInBounds(r + rowStep, c + colStep, board)
    ? board[r + rowStep][c + colStep]
    : undefined;
};

const isTrace = (tile: string | undefined): tile is string =>
  tile !== undefined && tile in TRACE_CONNECTIONS;

// neighbour is a placed trace that connects back to us
const neighbourConnectsToUs = (board: Board, r: number, c: number, direction: Direction) => {
  const neighbour = getNeighbour(board, r, c, direction);
  return isTrace(neighbour) && TRACE_CONNECTIONS[neighbour].includes(OPPOSITE[direction]);
};

// neighbour is on the board, not an obstruction, and doesn't refuse to connect to us
const canConnect = (board: Board, r: number, c: number, direction: Direction) => {
  const neighbour = getNeighbour(board, r, c, direction);
  if (neighbour === undefined || neighbour === "#") return false;
  return neighbour === "." || TRACE_CONNECTIONS[neighbour].includes(OPPOSITE[direction]);
};

// fills every damaged trace that is forced; returns false if the board is impossible
const propagate = (board: Board) => {
  let hasAnyRepairedTraces = true;
  while (hasAnyRepairedTraces) {
    hasAnyRepairedTraces = false;

    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        const tile = board[r][c];
        if (tile === "#") continue;

        // a placed trace must be able to reach both of its neighbours
        if (tile !== ".") {
          const reachable = [...TRACE_CONNECTIONS[tile]].every((d) =>
            canConnect(board, r, c, d as Direction),
          );
          if (!reachable) return false;
          continue;
        }

        const forcedDirections = DIRECTIONS.filter((d) => neighbourConnectsToUs(board, r, c, d));
        const possibleDirections = DIRECTIONS.filter((d) => canConnect(board, r, c, d));
        if (forcedDirections.length > 2 || possibleDirections.length < 2) return false;

        const chosenDirections =
          forcedDirections.length === 2 ? forcedDirections
          : possibleDirections.length === 2 ? possibleDirections
          : null;
        if (!chosenDirections) continue;

        board[r][c] = TRACE_BY_CONNECTIONS[connectionsKey(chosenDirections)];
        hasAnyRepairedTraces = true;
      }
    }
  }
  return true;
};

// Union-Find over the placed traces; returns the size of every closed loop
const getClosedLoopSizes = (board: Board) => {
  const width = board[0].length;
  const parent = Array.from({ length: board.length * width }, (_, i) => i);
  const size = parent.map(() => 1);
  const find = (x: number): number => {
    if (parent[x] === x) return x;
    parent[x] = find(parent[x]);
    return parent[x];
  };
  const closedLoopTiles: number[] = [];

  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < width; c++) {
      if (!isTrace(board[r][c])) continue;

      // each edge is visited once, from its right/down end
      for (const direction of ["R", "D"] as const) {
        if (!TRACE_CONNECTIONS[board[r][c]].includes(direction)) continue;
        if (!neighbourConnectsToUs(board, r, c, direction)) continue;

        const [rowStep, colStep] = DIRECTION_OFFSETS[direction];
        const rootA = find(r * width + c);
        const rootB = find((r + rowStep) * width + c + colStep);
        if (rootA === rootB) {
          closedLoopTiles.push(rootA);
          continue;
        }
        parent[rootA] = rootB;
        size[rootB] += size[rootA];
      }
    }
  }
  return closedLoopTiles.map((tile) => size[find(tile)]);
};

const solveSingleLoop = (board: Board, freeTiles: number): Board | null => {
  if (!propagate(board)) return null;

  const loopSizes = getClosedLoopSizes(board);
  if (loopSizes.some((loopSize) => loopSize < freeTiles)) return null;

  const openTile = board
    .flatMap((row, r) => row.map((tile, c) => [tile, r, c] as const))
    .find(([tile]) => tile === ".");
  if (!openTile) return loopSizes.length === 1 ? board : null;

  const [, r, c] = openTile;
  for (const [trace, directions] of Object.entries(TRACE_CONNECTIONS)) {
    if (![...directions].every((d) => canConnect(board, r, c, d as Direction))) continue;

    const boardCopy = board.map((row) => [...row]);
    boardCopy[r][c] = trace;
    const solved = solveSingleLoop(boardCopy, freeTiles);
    if (solved) return solved;
  }
  return null;
};

const calculatePrintTime = (board: Board) =>
  sum(
    board.flatMap((row, r) =>
      row.map((tile, c) => (PRINT_TIME[tile] ?? 0) * (1 + r + 1000 * c)),
    ),
  );

export const day9: Solution = {
  part1: async (input: string) => {
    const board = parseGrid(input);
    propagate(board);
    return calculatePrintTime(board);
  },

  part2: async (input: string) => {
    const board = parseGrid(input);
    const freeTiles = sum(board.map((row) => row.filter((tile) => tile !== "#").length));
    const solved = solveSingleLoop(board, freeTiles);
    if (!solved) throw new Error("No single loop found");
    return calculatePrintTime(solved);
  },
};
