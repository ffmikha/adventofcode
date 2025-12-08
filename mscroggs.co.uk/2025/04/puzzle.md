# Day 4

## Question

Some numbers can be written as the sum of four consecutive numbers, for example: 142 = 34 + 35 + 36 + 37.

What is the mean of all the three-digit numbers that can be written as the sum of four consecutive numbers?

## Answer

```
B = A + 1
C = A + 2
D = A + 3

A + B + C + D = 4A + 6
```

**Minimum A:**
- 4A + 6 = 100 → A = (100 - 6) / 4 = 23.5 → 24
- 4 × 24 + 6 = 102

**Maximum A:**
- 4A + 6 = 999 → A = (999 - 6) / 4 = 248.25 → 248
- 4 × 248 + 6 = 998

A = [24, 248]

(Sum of 4A + 6 for A in [24, 248]) / (248 - 24 + 1) = 123750 / 225 = **550**