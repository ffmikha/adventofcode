# 🎄 Advent of Code & Puzzle Solutions

Programming puzzle solutions from various sites.

## 📁 Structure

```
├── advendofcode.com/     # Advent of Code puzzles
│   └── 2025/
│       └── 01/           # Day 1
├── mscroggs.co.uk/       # Matthew Scroggs math puzzles
│   └── 2025/
│       └── 01/           # Day 1
```

## 🛠️ Tech Stack

- **Runtime**: Node.js with TypeScript
- **Package Manager**: pnpm
- **Data Format**: YAML

## 🚀 Usage

### Install dependencies

```bash
pnpm install
```

### Run a puzzle

```bash
node <path>/puzzle.ts
```

Example:
```bash
node advendofcode.com/2025/01/puzzle.ts
```

## 📝 Puzzle Format

Each adventofcode.com puzzle contains:
- `puzzle.ts`: TypeScript solution
- `data.yml`: Test and actual input data
- `puzzle.md` (optional): Notes and explanations

Each mscroggs.co.uk puzzle contains a `puzzle.md` with the question and the worked answer; each year also has a `clues.md` collecting the daily clues for the final puzzle.

## 📅 Progress 2025

| Day | adventofcode.com | mscroggs.co.uk | AI Assisted |
|-----|------------------|----------------|-------------|
| 1   | ✅               | ✅             |             |
| 2   | ✅               | ✅             |             |
| 3   | ✅               | ✅             |             |
| 4   | ✅               | ✅             |             |
| 5   | ✅               | ✅             |             |
| 6   | ✅               | ✅             |             |
| 7   | ✅               | ✅             |             |
| 8   | ✅               |                | ✅          |
| 9   | ✅               |                | ✅          |

## 📅 Progress 2026

| Day | adventofcode.com | mscroggs.co.uk | AI Assisted |
|-----|------------------|----------------|-------------|
| 1   | ✅               | ✅             | ✅          |
| 2   | ✅               | ✅             | ✅          |

## 🤖 AI Assistance Details

| Year | Day | Puzzle | Description |
|------|-----|--------|-------------|
| 2025 | 8   | adventofcode.com | Explaining part 2's problem and suggesting an algorithm |
| 2025 | 9   | adventofcode.com | Part 1: checking the approach and the area formula. Part 2: counterexamples to the proposed checks (slot, outside notch, loop direction), then implementing the agreed check and cross-checking it with a brute-force solver |
| 2026 | 1   | adventofcode.com | Implementing the user's approach in code |
| 2026 | 1   | mscroggs.co.uk | Checking the approach and the answer (flagged a missing number) |
| 2026 | 2   | adventofcode.com | Part 1: implementing the user's approach. Part 2: implementing the user's reordering and confirming it is optimal (proof sketch and brute-force check) |
| 2026 | 2   | mscroggs.co.uk | Checking the approach and the answer |
