# Union-Find (Disjoint Set Union)

A data structure that tracks **groups of connected elements** with two operations.

## The Core Idea

Each element points to a "parent". Elements in the same group eventually point to the same **root**.

```
Initial: Each element is its own parent (5 separate groups)
  0    1    2    3    4
  ↓    ↓    ↓    ↓    ↓
  0    1    2    3    4

After union(0, 1): 
  0 ← 1    2    3    4      (1 points to 0)

After union(2, 3):
  0 ← 1    2 ← 3    4       (3 points to 2)

After union(0, 2):
  0 ← 1    
  ↑
  2 ← 3    4                (2 now points to 0)
```

## The Two Operations

### `find(x)` - "What group is x in?"

Follow parent pointers until you reach the root:

```typescript
const find = (state, x) => {
  if (state.parent[x] !== x) {
    // x is not a root, follow the chain
    state.parent[x] = find(state, state.parent[x]); // Path compression!
  }
  return state.parent[x];
};
```

```
find(3):  3 → 2 → 0  (returns 0)
find(1):  1 → 0      (returns 0)

Same root? Same group!
```

### `union(x, y)` - "Merge the groups containing x and y"

```typescript
const union = (state, x, y) => {
  const rootX = find(state, x);
  const rootY = find(state, y);
  if (rootX === rootY) return false; // Already same group!
  
  state.parent[rootX] = rootY; // Point one root to the other
  return true;
};
```

## Two Optimizations

### 1. Path Compression (in `find`)

When finding the root, **update all nodes along the path** to point directly to root:

```
Before find(3):     After find(3):
    0                   0
    ↑                 ↑ ↑ ↑
    2                 1 2 3   (flat!)
    ↑
    3
```

### 2. Union by Rank (in `union`)

Always attach the **shorter tree under the taller one** to keep trees flat:

```typescript
if (state.rank[rootX] < state.rank[rootY]) {
  state.parent[rootX] = rootY;  // Attach shorter under taller
} else if (state.rank[rootX] > state.rank[rootY]) {
  state.parent[rootY] = rootX;
} else {
  state.parent[rootY] = rootX;
  state.rank[rootX]++;  // Same height, so new tree is 1 taller
}
```

## Why So Fast?

With both optimizations, `find` and `union` are nearly **O(1)** — technically O(α(n)) where α is the inverse Ackermann function, which is ≤ 4 for any realistic input size.

## Visual Summary

```
parent: [0, 0, 0, 2, 4]   ← who is my parent?
         ↑  ↑  ↑  ↑  ↑
index:   0  1  2  3  4

Group 1: {0, 1, 2, 3}  (all lead to root 0)
Group 2: {4}           (root is itself)

find(3) → 3's parent is 2 → 2's parent is 0 → 0's parent is 0 ✓ return 0
find(4) → 4's parent is 4 ✓ return 4

union(3, 4) → find(3)=0, find(4)=4 → set parent[4]=0 → now all connected!
```
