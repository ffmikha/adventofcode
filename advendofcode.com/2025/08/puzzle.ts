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

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function parseInput(input: string): Point3D[] {
  return input.trim().split('\n').map(line => {
    const [x, y, z] = line.split(',').map(Number);
    return { x, y, z };
  });
}

function distance(a: Point3D, b: Point3D): number {
  return Math.sqrt(
    Math.pow(a.x - b.x, 2) +
    Math.pow(a.y - b.y, 2) +
    Math.pow(a.z - b.z, 2)
  );
}

function nClosestPairs3D(points: Point3D[], n: number): [number, number, number][] {
  const maxHeap: [number, number, number][] = [];
  
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const d = distance(points[i], points[j]);
      
      if (maxHeap.length < n) {
        maxHeap.push([i, j, d]);
        maxHeap.sort((a, b) => b[2] - a[2]); // Keep max at front
      } else if (d < maxHeap[0][2]) {
        maxHeap[0] = [i, j, d];
        maxHeap.sort((a, b) => b[2] - a[2]);
      }
    }
  }
  
  return maxHeap.sort((a, b) => a[2] - b[2]);
}

// Union-Find as pure functions
type UnionFindState = { parent: number[]; rank: number[]; sizes: number[]; components: number };

const createUnionFind = (n: number): UnionFindState => ({
  parent: Array.from({ length: n }, (_, i) => i),
  rank: Array(n).fill(0),
  sizes: Array(n).fill(1),
  components: n,
});

const find = (state: UnionFindState, x: number): number => {
  if (state.parent[x] !== x) {
    state.parent[x] = find(state, state.parent[x]); // Path compression
  }
  return state.parent[x];
};

const union = (state: UnionFindState, x: number, y: number): boolean => {
  const rootX = find(state, x);
  const rootY = find(state, y);
  if (rootX === rootY) return false;

  if (state.rank[rootX] < state.rank[rootY]) {
    state.parent[rootX] = rootY;
    state.sizes[rootY] += state.sizes[rootX];
  } else if (state.rank[rootX] > state.rank[rootY]) {
    state.parent[rootY] = rootX;
    state.sizes[rootX] += state.sizes[rootY];
  } else {
    state.parent[rootY] = rootX;
    state.sizes[rootX] += state.sizes[rootY];
    state.rank[rootX]++;
  }
  state.components--;
  return true;
};

const getComponentSizes = (state: UnionFindState): number[] => {
  const roots = new Set(state.parent.map((_, i) => find(state, i)));
  return [...roots].map(r => state.sizes[r]);
};

function solvePart1(input: string, connections: number = 10): number {
  const points = parseInput(input);
  const closestPairs = nClosestPairs3D(points, connections);
  
  const uf = createUnionFind(points.length);
  closestPairs.forEach(([i, j]) => union(uf, i, j));
  
  return getComponentSizes(uf)
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((product, size) => product * size, 1);
}

function findLastMergingEdge(points: Point3D[]): [Point3D, Point3D, number] {
  // Generate all edges as [i, j, distance]
  const edges = points.flatMap((p1, i) =>
    points.slice(i + 1).map((p2, j) => [i, i + 1 + j, distance(p1, p2)] as [number, number, number])
  ).sort((a, b) => a[2] - b[2]);

  // Kruskal's algorithm: add edges in order until fully connected
  const uf = createUnionFind(points.length);
  const lastEdge = edges.reduce<[number, number, number] | null>((last, [i, j, d]) => {
    if (uf.components === 1) return last; // Already done, skip remaining
    if (union(uf, i, j)) {
      return [i, j, d]; // This edge merged two components
    }
    return last;
  }, null);

  return [points[lastEdge![0]], points[lastEdge![1]], lastEdge![2]];
}

function solvePart2(input: string): number {
  const points = parseInput(input);
  const [p1, p2, _dist] = findLastMergingEdge(points);
  return p1.x * p2.x;
}

async function main() {
  const puzzleData = await getPuzzleData(path.join(import.meta.dirname, 'data.yml'));
  // Part 1
  if (solvePart1)
  {
    const testResult = solvePart1(puzzleData.data.test, 10);
    console.log(`Part 1 Test Result: ${testResult} (expected: ${puzzleData.part1.test})`);
    const actualResult = solvePart1(puzzleData.data.actual, 1000);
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