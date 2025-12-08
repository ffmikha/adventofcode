# Day 5

## Question

The number 36 is equal to two times the product of its digits.

What is the only (strictly positive) number that is equal to four times the product of its digits?

## Answer

```
C - 4ABC = -100A - 10B
C(1 - 4AB) = -100A - 10B
C = (-100A - 10B) / (1 - 4AB)
C = (100A + 10B) / (4AB - 1)
```

Constraints:
1. C in [1, 9]
2. 4AB - 1 > 0 → AB > 1/4
3. (4AB - 1) must divide (100A + 10B)

```
C = 10(10A + B) / (4AB - 1)
```

Testing values of A in [1, 9] and B in [1, 9] systematically:

```javascript
for (let A = 1; A <= 9; A++) {
  for (let B = 1; B <= 9; B++) {
    const C = 1.0 * (100 * A + 10 * B) / (4 * A * B - 1);
    if ([1, 2, 3, 4, 5, 6, 7, 8, 9].includes(C)) {
      console.log('Found:', 100 * A + 10 * B + C);
    }
  }
}
```

Only number found: **384**