import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

interface PuzzleData {
  data: {
    test: string;
    actual: string;
  };
  part1: {
    test: number;
    actual: number | null;
  };
  part2: {
    test: number;
    actual: number | null;
  };
}

async function getPuzzleData(filePath: string): Promise<PuzzleData> {
  const absolutePath = path.resolve(filePath);
  const fileContents = await fs.readFile(absolutePath, 'utf-8');
  return yaml.load(fileContents) as PuzzleData;
}

const TOP_N = 3;

type Frequency = 'most' | 'least';

function parseInput(input: string): number[] {
  return input
    .trim()
    .split('\n')
    .map((line, index) => {
      const id = Number(line.trim());
      if (!Number.isInteger(id)) {
        throw new Error(`Line ${index + 1}: expected an integer id, got "${line}"`);
      }
      return id;
    });
}

function countIds(ids: number[]): Map<number, number> {
  const counts = new Map<number, number>();
  for (const id of ids) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return counts;
}

// Ids sorted by count (descending for 'most', ascending for 'least'),
// then by id ascending so ties are deterministic.
function rankIds(counts: Map<number, number>, n: number, frequency: Frequency): number[] {
  const direction = frequency === 'most' ? -1 : 1;
  return [...counts]
    .sort(([idA, countA], [idB, countB]) => direction * (countA - countB) || idA - idB)
    .slice(0, n)
    .map(([id]) => id);
}

function product(values: number[]): number {
  return values.reduce((acc, value) => acc * value, 1);
}

// Product of the TOP_N most common ids.
function solvePart1(input: string): number {
  return product(rankIds(countIds(parseInput(input)), TOP_N, 'most'));
}

// Product of the TOP_N least common ids.
function solvePart2(input: string): number {
  return product(rankIds(countIds(parseInput(input)), TOP_N, 'least'));
}

async function main() {
  const puzzleData = await getPuzzleData(path.join(import.meta.dirname, 'data.yml'));
  // Part 1
  if (solvePart1)
  {
    const testResult = solvePart1(puzzleData.data.test);
    console.log(`Part 1 Test Result: ${testResult} (expected: ${puzzleData.part1.test})`);
    const actualResult = solvePart1(puzzleData.data.actual);
    console.log(`Part 1 Actual Result: ${actualResult} (answer: ${puzzleData.part1.actual})`);
  }
  // Part 2
  if (solvePart2)
  {
    const testResult = solvePart2(puzzleData.data.test);
    console.log(`Part 2 Test Result: ${testResult} (expected: ${puzzleData.part2.test})`);
    const actualResult = solvePart2(puzzleData.data.actual);
    console.log(`Part 2 Actual Result: ${actualResult} (answer: ${puzzleData.part2.actual})`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
