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

interface Worksheet {
  columns: Array<{
    values: number[];
    operation: '*' | '+';
  }>;
}

function parseWorksheet(data: string): Worksheet {
  const lines = data.trim().split('\n');
  const operationLine = lines.pop();
  if (!operationLine) {
    throw new Error('No operation line found in worksheet data');
  }
  const operations = operationLine.trim().split(/\s+/).map(op => (op === '*' ? '*' : '+'));
  const columns: Array<{ values: number[]; operation: '*' | '+' }> = operations.map(op => ({
    values: [],
    operation: op,
  }));

  for (const line of lines) {
    const values = line.trim().split(/\s+/).map(numStr => parseInt(numStr, 10));
    values.forEach((value, index) => {
      columns[index].values.push(value);
    });
  }

  return { columns };
}

function parseWorksheetActual(data: string): Worksheet {
  const lines = data.trimEnd().split('\n');
  const operationLine = lines.pop();
  if (!operationLine) {
    throw new Error('No operation line found in worksheet data');
  }
  
  // Find max line length
  const maxLen = Math.max(...lines.map(l => l.length), operationLine.length);
  
  const operationPositions: number[] = [];
  for (let i = 0; i < operationLine.length; i++) {
    if (operationLine[i] === '*' || operationLine[i] === '+') {
      operationPositions.push(i);
    }
  }
  
  const columns: Array<{ values: number[]; operation: '*' | '+' }> = operationPositions.map(pos => ({
    values: [],
    operation: operationLine[pos] as '*' | '+',
  }));
  
  for (let charCol = 0; charCol < maxLen; charCol++) {
    let numberStr = '';
    for (const line of lines) {
      const char = charCol < line.length ? line[charCol] : ' ';
      if (char !== ' ') {
        numberStr += char;
      }
    }
    if (numberStr.length > 0) {
      let opIdx = 0;
      for (let i = 0; i < operationPositions.length; i++) {
        if (operationPositions[i] <= charCol) {
          opIdx = i;
        } else {
          break;
        }
      }
      columns[opIdx].values.push(parseInt(numberStr, 10));
    }
  }

  return { columns };
}

  

function calculateWorksheet(worksheet: Worksheet): number {
  let total = 0;
  for (const column of worksheet.columns) {
    let columnResult: number;
    if (column.operation === '+') {
      columnResult = column.values.reduce((sum, val) => sum + val, 0);
    } else { // operation is '*'
      columnResult = column.values.reduce((prod, val) => prod * val, 1);
    }
    total += columnResult;
  }
  return total;
}

const solvePart1 = (data: string): number => {
  const worksheet = parseWorksheet(data);
  return calculateWorksheet(worksheet);
};

const solvePart2 = (data: string): number => {
  const worksheet = parseWorksheetActual(data);
  return calculateWorksheet(worksheet);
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