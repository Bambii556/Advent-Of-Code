import { pointToString, stringToPoint } from "../conversions.ts";
import type { Point } from "../index.ts";

/**
 * Set of (row, col) points, so you never hand-write `${r},${c}` keys.
 *
 * @example
 * const seen = new PointSet(getAllCoordsOfCharacter(grid, "#"));
 * seen.has(2, 3); // true if (2,3) was added
 */
export default class PointSet {
  private keys = new Set<string>();

  constructor(points?: Iterable<Point>) {
    if (points) for (const [a, b] of points) this.add(a, b);
  }

  add(a: number, b: number): this {
    this.keys.add(pointToString(a, b));
    return this;
  }

  has(a: number, b: number): boolean {
    return this.keys.has(pointToString(a, b));
  }

  delete(a: number, b: number): boolean {
    return this.keys.delete(pointToString(a, b));
  }

  get size(): number {
    return this.keys.size;
  }

  *[Symbol.iterator](): IterableIterator<Point> {
    for (const key of this.keys) yield stringToPoint(key);
  }
}
