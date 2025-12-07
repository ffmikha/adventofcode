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
  };
}

async function getPuzzleData(filePath: string): Promise<PuzzleData> {
  const absolutePath = path.resolve(filePath);
  const fileContents = await fs.readFile(absolutePath, 'utf-8');
  return yaml.load(fileContents) as PuzzleData;
}

type Source = 'S';
type Beam = '|';
type Splitter = '^';
type Nothing = '.';
type CellType = Source | Beam | Splitter | Nothing;

function processManifold(data: string): string {
  const lines = data.trimEnd().split('\n');
  const grid = lines.map(line => line.split('') as CellType[]);

  const height = grid.length;
  const width = grid[0].length;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cell = grid[y][x];
      if (cell === 'S' || cell === '|') {
        // emit beam downwards 1 row
        const yy = y + 1;
        if (yy < height) {
          const belowCell = grid[yy][x];
          if (belowCell === '.') {
            grid[yy][x] = '|';
          } else if (belowCell === '^') {
            // split beam
            if (x > 0 && grid[yy][x - 1] === '.') {
              grid[yy][x - 1] = '|';
            }
            if (x < width - 1 && grid[yy][x + 1] === '.') {
              grid[yy][x + 1] = '|';
            }
          } else {
            // beam is blocked
          }
        }
      }
    }
  }

  return grid.map(row => row.join('')).join('\n');
}
      
function solvePart1(data: string): number {
  const finalState = processManifold(data);
  let splitCount = 0;
  const lines = finalState.split('\n');
  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[y].length; x++) {
      if (lines[y][x] === '^') {
        // check directly above for Beams
        if (y > 0) {
          if (lines[y - 1][x] === '|') {
            splitCount++;
          }
        }
      }
    }
  }
  return splitCount;
}

function solvePart2(data: string): number {
  // count the total number of different paths the beam can take from Source to bottom
  const finalState = processManifold(data);
  const lines = finalState.split('\n');
  const height = lines.length;
  const width = lines[0].length;

  let pathCounts = new Map<number, number>();

  // find all Sources in the top row
  for (let x = 0; x < width; x++) {
    if (lines[0][x] === 'S') {
      pathCounts.set(x, 1);
    }
  }

  // process row by row
  for (let y = 0; y < height - 1; y++) {
    const nextPathCounts = new Map<number, number>();
    
    for (const [x, count] of pathCounts) {
      const belowCell = lines[y + 1][x];
      if (belowCell === '|') {
        // beam continues straight down
        nextPathCounts.set(x, (nextPathCounts.get(x) || 0) + count);
      } else if (belowCell === '^') {
        // beam splits
        if (x > 0 && lines[y + 1][x - 1] === '|') {
          nextPathCounts.set(x - 1, (nextPathCounts.get(x - 1) || 0) + count);
        }
        if (x < width - 1 && lines[y + 1][x + 1] === '|') {
          nextPathCounts.set(x + 1, (nextPathCounts.get(x + 1) || 0) + count);
        }
      }
    }
    
    pathCounts = nextPathCounts;
  }

  // sum all paths that reached the bottom
  let totalPaths = 0;
  for (const count of pathCounts.values()) {
    totalPaths += count;
  }
  return totalPaths;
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