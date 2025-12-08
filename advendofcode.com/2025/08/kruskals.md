# Kruskal's Algorithm

A **greedy algorithm** for building a Minimum Spanning Tree (MST) — the set of edges that connects all nodes with the minimum total weight.

## The Strategy

1. **Sort all edges by weight** (shortest first)
2. **Add edges smallest-first**, skipping any that would create a cycle
3. **Stop when all nodes are connected** (n-1 edges for n nodes)

## Example

```
Points: A  B  C  D  (4 separate components)

Edges sorted by distance:
  B-C (1), A-B (2), C-D (3), A-C (5), A-D (6), B-D (7)

Step 1: B-C (dist 1) → merge B,C     → Components: A, {B,C}, D
Step 2: A-B (dist 2) → merge A,B,C   → Components: {A,B,C}, D  
Step 3: C-D (dist 3) → merge all     → Components: {A,B,C,D} ✅ DONE!

Skipped: A-C, A-D, B-D (would create cycles)

MST edges: B-C, A-B, C-D
Total weight: 1 + 2 + 3 = 6
```

## The Key Question

At each step, Kruskal's needs to answer:

> "Are these two nodes already connected?"

If yes → skip the edge (would create a cycle)
If no → add the edge and merge the components

## Why Union-Find?

Without Union-Find, checking connectivity requires BFS/DFS: **O(n) per edge**.

With Union-Find, it's nearly **O(1) per edge**.

```
Kruskal's: "Should I add edge A-B?"
           "Are A and B already connected?"
                    ↓
Union-Find: find(A) == find(B)?  
            - Yes → skip (would create cycle)
            - No  → union(A, B), add edge
```

## Implementation

```typescript
function kruskal(points: Point[]): Edge[] {
  // Generate all edges as [i, j, distance]
  const edges = points.flatMap((p1, i) =>
    points.slice(i + 1).map((p2, j) => 
      [i, i + 1 + j, distance(p1, p2)] as [number, number, number]
    )
  ).sort((a, b) => a[2] - b[2]); // Sort by distance

  const uf = createUnionFind(points.length);
  const mstEdges: Edge[] = [];

  for (const [i, j, d] of edges) {
    if (union(uf, i, j)) {
      mstEdges.push([i, j, d]); // Edge added to MST
      if (uf.components === 1) break; // All connected!
    }
  }

  return mstEdges;
}
```

## Complexity

| Step | Time |
|------|------|
| Generate edges | O(n²) |
| Sort edges | O(n² log n) |
| Process edges with Union-Find | O(n² × α(n)) ≈ O(n²) |
| **Total** | **O(n² log n)** |

## Finding the Last Merging Edge

For this puzzle, we needed the **last edge that connects everything** — the "bottleneck" of the MST. This is simply the last edge successfully added before `components === 1`.

```typescript
const lastEdge = edges.reduce((last, [i, j, d]) => {
  if (uf.components === 1) return last; // Already done
  if (union(uf, i, j)) {
    return [i, j, d]; // This edge merged two components
  }
  return last;
}, null);
```
