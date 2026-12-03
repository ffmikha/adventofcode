import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

interface TestCase {
  input: string;
  expected: number;
}

interface PartData {
  tests: TestCase[];
  actual: number | null;
}

interface PuzzleData {
  data: {
    actual: string;
  };
  part1: PartData;
  part2: PartData;
}

async function getPuzzleData(filePath: string): Promise<PuzzleData> {
  const absolutePath = path.resolve(filePath);
  const fileContents = await fs.readFile(absolutePath, 'utf-8');
  return yaml.load(fileContents) as PuzzleData;
}

// Waypoints repeat in this order along the track; positions are 1..6.
const WAYPOINTS = 'roygbv';
const WAYPOINT_COUNT = WAYPOINTS.length;
const START_POSITION = 1; // The wagon starts on R.

// Part 2 order: all Rs first (the wagon starts on R), then the other
// colours in reverse track order.
const REORDER = 'rvbgyo';

function colourRank(order: string, colour: string, index: number): number {
  const rank = order.indexOf(colour);
  if (rank === -1) {
    throw new Error(`Instruction ${index + 1}: unknown waypoint "${colour}"`);
  }
  return rank;
}

function waypointPosition(colour: string, index: number): number {
  return colourRank(WAYPOINTS, colour, index) + 1;
}

// Total distance travelled: each instruction moves forward to the next
// waypoint of that colour. If it is not further along in the current set,
// the wagon crosses into the next set (same colour = one full set ahead).
function solvePart1(input: string): number {
  let currentPos = START_POSITION;
  let distanceTravelled = 0;
  [...input.trim()].forEach((colour, index) => {
    const nextPos = waypointPosition(colour, index);
    if (nextPos > currentPos) {
      distanceTravelled += nextPos - currentPos;
    } else {
      distanceTravelled += nextPos + WAYPOINT_COUNT - currentPos;
    }
    currentPos = nextPos;
  });
  return distanceTravelled;
}

function reorderProgram(input: string): string {
  return [...input.trim()]
    .map((colour, index) => ({ colour, rank: colourRank(REORDER, colour, index) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ colour }) => colour)
    .join('');
}

// Distance travelled after reordering the program by REORDER.
function solvePart2(input: string): number {
  return solvePart1(reorderProgram(input));
}

function runPart(
  label: string,
  solve: (input: string) => number,
  part: PartData,
  actualInput: string,
): void {
  for (const { input, expected } of part.tests) {
    const result = solve(input);
    const status = result === expected ? 'PASS' : 'FAIL';
    console.log(`${label} Test ${input}: ${result} (expected: ${expected}) ${status}`);
  }
  if (actualInput.trim() === '') {
    console.log(`${label} Actual Result: skipped (no puzzle input in data.yml)`);
    return;
  }
  console.log(`${label} Actual Result: ${solve(actualInput)} (answer: ${part.actual})`);
}

async function main() {
  const puzzleData = await getPuzzleData(path.join(import.meta.dirname, 'data.yml'));
  runPart('Part 1', solvePart1, puzzleData.part1, puzzleData.data.actual);
  runPart('Part 2', solvePart2, puzzleData.part2, puzzleData.data.actual);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
