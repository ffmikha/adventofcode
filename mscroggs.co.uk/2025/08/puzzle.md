# Day 8

## Multiplication Square

```
1  2  3
2  A  B
3  C  D
```

Where:
- A = 2 × 2
- B = 2 × 3
- C = 3 × 2
- D = 3 × 3

## Working

**Bottom row sum:**

3 + C + D = 3 + 3 × 2 + 3 × 3 = 3 + 6 + 9 = 18

Sum of n × i for i from 1 to n:

For n = 3:
- sum of 3 × i for i from 1 to 3 → 3 × 1 + 3 × 2 + 3 × 3 → 3 + 6 + 9 → 18

Should be the same as:
- 3 × sum of i for i from 1 to 3 → 3 × (1 + 2 + 3) → 3 × 6 = 18

Then the actual expression is:
- n × sum of i for i from 1 to n
- or: **n × T(n)** (triangle number)

## Sum of all numbers in the multiplication square

```
sum of m × T(n) for m from 1 to n
= T(n) × sum of m for m from 1 to n
= T(n) × T(n)
= T(n)²
```

Expanded:
```
(1/2 × n × (n + 1))²
= 1/4 × n² × (n + 1)²
= 1/4 × n² × (n² + 2n + 1)
= 1/4 × n⁴ + 1/2 × n³ + 1/4 × n² = 2025
```

Solving: **n = 9**

## Answer

Bottom row sum:
- 9 × T(9) = 9 × (1/2 × 9 × 10) = 9 × 45 = **405**