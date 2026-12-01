import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

interface PuzzleData {
  data: {
    test: string;
    actual: string | null;
  };
  part1: {
    test: number;
    actual: number | null;
  };
  part2: {
    test: number | null;
    actual: number | null;
  };
}

async function getPuzzleData(filePath: string): Promise<PuzzleData> {
  const absolutePath = path.resolve(filePath);
  const fileContents = await fs.readFile(absolutePath, 'utf-8');
  return yaml.load(fileContents) as PuzzleData;
}

interface Point2D {
  x: number;
  y: number;
}

function parseInput(input: string): Point2D[] {
  return input
    .trim()
    .split('\n')
    .map((line, index) => {
      const [x, y] = line.split(',').map(Number);
      if (!Number.isInteger(x) || !Number.isInteger(y)) {
        throw new Error(`Line ${index + 1}: expected "x,y" integers, got "${line}"`);
      }
      return { x, y };
    });
}

// Tiles covered by the rectangle with opposite corners a and b, corners included.
function rectangleArea(a: Point2D, b: Point2D): number {
  return (Math.abs(a.x - b.x) + 1) * (Math.abs(a.y - b.y) + 1);
}

// Largest rectangle with two input tiles as opposite corners, over all pairs (O(n²)).
function solvePart1(input: string): number {
  const points = parseInput(input);
  let maxArea = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      maxArea = Math.max(maxArea, rectangleArea(points[i], points[j]));
    }
  }
  return maxArea;
}

interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

// A red tile seen as a corner of the loop.
interface Corner {
  point: Point2D;
  // Diagonal quadrant enclosed between the corner's two edges.
  enclosed: Point2D;
  // Convex: only the enclosed quadrant is inside the shape. Otherwise: the three other quadrants are.
  convex: boolean;
}

function boundsOf(a: Point2D, b: Point2D): Bounds {
  return {
    minX: Math.min(a.x, b.x),
    maxX: Math.max(a.x, b.x),
    minY: Math.min(a.y, b.y),
    maxY: Math.max(a.y, b.y),
  };
}

// Step (each component -1, 0 or 1) pointing from `from` towards `to`.
function direction(from: Point2D, to: Point2D): Point2D {
  return { x: Math.sign(to.x - from.x), y: Math.sign(to.y - from.y) };
}

// Sign of the turn from heading a to heading b.
function cross(a: Point2D, b: Point2D): number {
  return a.x * b.y - a.y * b.x;
}

// Turn at every red tile, in list order: +1 or -1 depending on the side it turns to.
function cornerTurns(points: Point2D[]): number[] {
  return points.map((point, i) => {
    const prev = points[(i - 1 + points.length) % points.length];
    const next = points[(i + 1) % points.length];
    const heading = direction(prev, point);
    if (heading.x !== 0 && heading.y !== 0) {
      throw new Error(`Red tiles ${prev.x},${prev.y} and ${point.x},${point.y} share no row or column`);
    }
    const turn = cross(heading, direction(point, next));
    if (turn === 0) {
      throw new Error(`Red tile ${point.x},${point.y} is not a 90° corner of the loop`);
    }
    return turn;
  });
}

// A simple closed loop turns one way exactly 4 more times than the other way;
// the sign of that difference tells which way the list runs.
function loopOrientation(turns: number[]): number {
  const total = turns.reduce((sum, turn) => sum + turn, 0);
  if (Math.abs(total) !== 4) {
    throw new Error(`Turns sum to ${total}, expected ±4: not a simple closed loop`);
  }
  return Math.sign(total);
}

// Corners turning the same way as the loop overall are convex.
function buildCorners(points: Point2D[]): Corner[] {
  const turns = cornerTurns(points);
  const orientation = loopOrientation(turns);
  return points.map((point, i) => {
    const toPrev = direction(point, points[(i - 1 + points.length) % points.length]);
    const toNext = direction(point, points[(i + 1) % points.length]);
    return {
      point,
      enclosed: { x: toPrev.x + toNext.x, y: toPrev.y + toNext.y },
      convex: turns[i] === orientation,
    };
  });
}

// Whether the rectangle from this corner towards `opposite` starts on the inside of the shape.
function startsInside(corner: Corner, opposite: Point2D): boolean {
  const quadrant = direction(corner.point, opposite);
  const isEnclosed = quadrant.x === corner.enclosed.x && quadrant.y === corner.enclosed.y;
  return corner.convex ? isEnclosed : !isEnclosed;
}

// Whether an outline edge passes through the rectangle's strict inside.
// Running along the rectangle's border or touching it doesn't count.
function crossesInside(edge: Bounds, rect: Bounds): boolean {
  return edge.maxX > rect.minX && edge.minX < rect.maxX
    && edge.maxY > rect.minY && edge.minY < rect.maxY;
}

// Largest rectangle with red opposite corners whose tiles are all red or green:
// it must start inside the shape at its first corner, and no outline edge may cross its inside.
// Rectangles whose corners share a row or column have no inside to test; they are skipped,
// on the assumption that a single row or column of tiles is never the largest.
function solvePart2(input: string): number {
  const points = parseInput(input);
  const corners = buildCorners(points);
  const edges = points.map((point, i) => boundsOf(point, points[(i + 1) % points.length]));
  let maxArea = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i];
      const b = points[j];
      const area = rectangleArea(a, b);
      if (area <= maxArea || a.x === b.x || a.y === b.y) continue;
      if (!startsInside(corners[i], b)) continue;
      const rect = boundsOf(a, b);
      if (edges.some(edge => crossesInside(edge, rect))) continue;
      maxArea = area;
    }
  }
  return maxArea;
}

function hasInput(input: string | null): input is string {
  return typeof input === 'string' && input.trim().length > 0;
}

async function main() {
  const puzzleData = await getPuzzleData(path.join(import.meta.dirname, 'data.yml'));
  const actualInput = puzzleData.data.actual;
  // Part 1
  if (solvePart1)
  {
    const testResult = solvePart1(puzzleData.data.test);
    console.log(`Part 1 Test Result: ${testResult} (expected: ${puzzleData.part1.test})`);
    if (hasInput(actualInput)) {
      const actualResult = solvePart1(actualInput);
      console.log(`Part 1 Actual Result: ${actualResult} (answer: ${puzzleData.part1.actual})`);
    }
  }
  // Part 2
  if (solvePart2)
  {
    const testResult = solvePart2(puzzleData.data.test);
    console.log(`Part 2 Test Result: ${testResult} (expected: ${puzzleData.part2.test})`);
    if (hasInput(actualInput)) {
      const actualResult = solvePart2(actualInput);
      console.log(`Part 2 Actual Result: ${actualResult} (answer: ${puzzleData.part2.actual})`);
    }
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
