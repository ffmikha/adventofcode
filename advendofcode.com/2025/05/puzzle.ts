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
    actual: number;
  };
  part2: {
    test: number;
    actual: number;
  };
}

async function getPuzzleData(filePath: string): Promise<PuzzleData> {
  const absolutePath = path.resolve(filePath);
  const fileContents = await fs.readFile(absolutePath, 'utf-8');
  return yaml.load(fileContents) as PuzzleData;
}

interface InputData {
  ranges: Array<{ start: number; end: number }>;
  ids: number[];
}

type IngredientType = 'fresh' | 'spoiled';

function parseInput(data: string): InputData {
  const [rangesPart, idsPart] = data.split('\n\n');
  const ranges = rangesPart.split('\n').map(line => {
    const [startStr, endStr] = line.split('-');
    return { start: parseInt(startStr, 10), end: parseInt(endStr, 10) };
  });
  const ids = idsPart.split('\n').map(idStr => parseInt(idStr, 10));
  return { ranges, ids };
}

function classifyIngredient(data: InputData): Map<number, IngredientType> {
  const classification = new Map<number, IngredientType>();
  for (const id of data.ids) {
    let isFresh = false;
    for (const range of data.ranges) {
      if (id >= range.start && id <= range.end) {
        isFresh = true;
        break;
      }
    }
    classification.set(id, isFresh ? 'fresh' : 'spoiled');
  }
  return classification;
}

function solvePart1(data: string): number {
  const inputData = parseInput(data);
  const classification = classifyIngredient(inputData);
  let freshCount = 0;
  for (const type of classification.values()) {
    if (type === 'fresh') {
      freshCount++;
    }
  }
  return freshCount;
}

function solvePart2(data: string): number {
  const inputData = parseInput(data);
  
  // Sort ranges by start value
  const sortedRanges = [...inputData.ranges].sort((a, b) => a.start - b.start);
  
  // Merge overlapping ranges
  const merged: Array<{ start: number; end: number }> = [];
  for (const range of sortedRanges) {
    if (merged.length === 0 || merged[merged.length - 1].end < range.start - 1) {
      // No overlap, add new range
      merged.push({ start: range.start, end: range.end });
    } else {
      // Overlapping or adjacent, extend the current range
      merged[merged.length - 1].end = Math.max(merged[merged.length - 1].end, range.end);
    }
  }
  
  // Count total unique values from merged ranges
  let total = 0;
  for (const range of merged) {
    total += range.end - range.start + 1;
  }
  return total;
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
    console.log(`Part 2 Actual Result: ${actualResult}`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});