import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

interface PuzzleData {
  part1: {
    test: { data: string; expected: number };
    actual: { data: string };
  };
  part2: {
    test: { data: string; expected: number };
    actual: { data: string };
  };
}

async function getPuzzleData(filePath: string): Promise<PuzzleData> {
  const absolutePath = path.resolve(filePath);
  const fileContents = await fs.readFile(absolutePath, 'utf-8');
  return yaml.load(fileContents) as PuzzleData;
}

type TileType = 'empty' | 'paperRoll' | 'none';

interface GridInfo {
  data: string;
  width: number;
  height: number;
}

function parseGrid(grid: string): GridInfo {
  const width = grid.indexOf('\n');
  const height = (grid.length + 1) / (width + 1);
  return { data: grid, width, height };
}

function identifyTile(position: { x: number; y: number }, grid: GridInfo): TileType {
  if (position.x < 0 || position.x >= grid.width || position.y < 0 || position.y >= grid.height) {
    return 'none';
  }
  const index = position.y * (grid.width + 1) + position.x;
  const char = grid.data[index];
  if (char === '@') return 'paperRoll';
  return 'empty';
}

function getNeighbors(position: { x: number; y: number }, grid: GridInfo): Map<{ x: number; y: number }, TileType> {
  const deltas = [
    { dx: -1, dy: -1 }, { dx: 0, dy: -1 }, { dx: 1, dy: -1 },
    { dx: -1, dy: 0 },                   { dx: 1, dy: 0 },
    { dx: -1, dy: 1 },  { dx: 0, dy: 1 },  { dx: 1, dy: 1 },
  ];

  const neighbors = new Map<{ x: number; y: number }, TileType>();
  for (const delta of deltas) {
    const neighborPos = { x: position.x + delta.dx, y: position.y + delta.dy };
    neighbors.set(neighborPos, identifyTile(neighborPos, grid));
  }
  return neighbors;
}

function markRemovableTiles(data: string): string {
  const grid = parseGrid(data);
  const result = data.split(''); // Convert to array for mutation

  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      const pos = { x, y };
      const neighbors = getNeighbors(pos, grid);
      let paperRollCount = 0;
      for (const tileType of neighbors.values()) {
        if (tileType === 'paperRoll') {
          paperRollCount++;
        }
      }
      if (identifyTile(pos, grid) === 'paperRoll' && paperRollCount < 4) {
        const index = y * (grid.width + 1) + x;
        result[index] = 'x';
      }
    }
  }
  return result.join('');
}

function solvePart1(data: string): number {
  return markRemovableTiles(data).split('').filter(char => char === 'x').length;
}

function solvePart2(data: string): number {
  let currentGrid = data;
  let totalRemoved = 0;
  let iteration = 0;

  while (true) {
    console.log('Iteration #', ++iteration);
    const markedGrid = markRemovableTiles(currentGrid);
    const removedThisRound = (markedGrid.match(/x/g) || []).length;
    if (removedThisRound === 0) break;
    totalRemoved += removedThisRound;
    currentGrid = markedGrid.split('\n').map(line => line.replace(/x/g, '.')).join('\n');
  }

  return totalRemoved;
}

async function main() {
  const puzzleData = await getPuzzleData(path.join(import.meta.dirname, 'data.yml'));
  // Part 1
  if (solvePart1)
  {
    const testResult = solvePart1(puzzleData.part1.test.data);
    console.log(`Part 1 Test Result: ${testResult} (expected: ${puzzleData.part1.test.expected})`);
    const actualResult = solvePart1(puzzleData.part1.actual.data);
    console.log(`Part 1 Actual Result: ${actualResult}`);
  }
  // Part 2
  if (solvePart2)
  {
    const testResult = solvePart2(puzzleData.part2.test.data);
    console.log(`Part 2 Test Result: ${testResult} (expected: ${puzzleData.part2.test.expected})`);
    const actualResult = solvePart2(puzzleData.part2.actual.data);
    console.log(`Part 2 Actual Result: ${actualResult}`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});