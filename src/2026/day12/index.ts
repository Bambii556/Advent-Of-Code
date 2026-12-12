import type { Solution } from "../../types.ts";
import {
  bfsGridDistances,
  buildAdjacency,
  dijkstraMulti,
  getInputGroups,
  mapValues,
  matrix,
  minOf,
  sideCells,
} from "../../utils/index.ts";

const LEFT = 0;
const RIGHT = 1;
const TOP = 2;
const BOTTOM = 3;
const ALL_SIDES = [LEFT, RIGHT, TOP, BOTTOM];

type SideDistances = number[][];
type RoomName = string;

const sideDistancesOfMaze = (maze: string[]): SideDistances => {
  const size = maze.length;
  const openCellsOnSide = (side: number) =>
    sideCells(side, size).filter(([row, col]) => maze[row][col] === ".");

  const distancesFromEachSide = ALL_SIDES.map((side) =>
    bfsGridDistances(maze, openCellsOnSide(side)),
  );

  return matrix(4, 4, (fromSide, toSide) =>
    minOf(
      openCellsOnSide(toSide),
      ([row, col]) =>
        distancesFromEachSide[fromSide].get(row * size + col) ?? Infinity,
    ),
  );
};

const expandOneLevel = (
  recursiveGrids: Record<RoomName, string[]>,
  smallerBlocks: Record<RoomName, SideDistances>,
): Record<RoomName, SideDistances> =>
  mapValues(recursiveGrids, (recursiveGrid) => {
    const size = recursiveGrid.length;

    const nodeId = (row: number, col: number, side: number) =>
      (row * size + col) * 4 + side;
    const { adj: graph, addEdge } = buildAdjacency(size * size * 4);

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const block = smallerBlocks[recursiveGrid[row][col]];

        for (const fromSide of ALL_SIDES) {
          for (const toSide of ALL_SIDES) {
            const steps = block[fromSide][toSide];
            if (fromSide !== toSide && steps < Infinity) {
              addEdge(
                nodeId(row, col, fromSide),
                nodeId(row, col, toSide),
                steps,
                true,
              );
            }
          }
        }

        if (col + 1 < size) {
          addEdge(nodeId(row, col, RIGHT), nodeId(row, col + 1, LEFT));
        }
        if (row + 1 < size) {
          addEdge(nodeId(row, col, BOTTOM), nodeId(row + 1, col, TOP));
        }
      }
    }

    const outerEdgeNodes = (side: number) =>
      sideCells(side, size).map(([row, col]) => nodeId(row, col, side));

    const distancesFromEachSide = ALL_SIDES.map((side) =>
      dijkstraMulti(outerEdgeNodes(side), graph),
    );

    return matrix(4, 4, (fromSide, toSide) =>
      minOf(
        outerEdgeNodes(toSide),
        (node) => distancesFromEachSide[fromSide][node],
      ),
    );
  });

export const day12: Solution = {
  part1: async (input: string) => {
    const groups = getInputGroups(input).filter((group) => group.length);
    const recursiveGrids: Record<RoomName, string[]> = {};
    const mazes: Record<RoomName, string[]> = {};
    const EXPANSIONS = 8;

    for (let i = 0; i < groups.length; i += 3) {
      const roomName = groups[i][0].match(/"(.)"/)![1];
      recursiveGrids[roomName] = groups[i + 1];
      mazes[roomName] = groups[i + 2];
    }

    let blocks = mapValues(mazes, sideDistancesOfMaze);

    for (let step = 0; step <= EXPANSIONS; step++) {
      blocks = expandOneLevel(recursiveGrids, blocks);
    }

    return blocks.T[LEFT][RIGHT];
  },

  part2: async (input: string) => {
    return "Not implemented yet";
  },
};
