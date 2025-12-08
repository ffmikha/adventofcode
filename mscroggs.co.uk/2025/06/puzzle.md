```
A+B*C = 20
+ * -
D+E*F = 26
* / +
G*H-I = 28
    = 11
  = 2
= 32
```

ABCDEFGHI are all digits from 1 to 9 used only once

```
(A+B)*C = 20
(D+E)*F = 26
G*H-I = 28

(A+D)*G = 32
B*E/H = 2
C-F+I = 11
```

`B*E = 2*H`
- H cannot be 1, 2, 3, 4, 5, 7, 8
- H could be 6 with B and E being 3 and 4
- H could be 9 with B and E being 3 and 6

`G*H-I = 28`, so `G*H` in [29,37]
- if H is 6, G would be 5 (30)
- if H is 9, G would be 4 (36)

`(A+D)*G = 32`, `A+D = 32 / G`
- 32 / 5 doesn't work
- 32 / 4 = 8
- `A+D = 8`

=> so H is 9, G is 4, I is 8

`E = 18 / B` (3 or 6)

`D+E = 26 / F`
- F must divide 26, could only be 1 or 2
- D+E could never add up to 26, so F must be 2
- `D+E = 13`

- H = 9
- G = 4
- I = 8
- `E = 18 / B` (3 or 6)
- `E = 13 - D` (10 or 7) cannot be 10, so D is 7

- D = 7
- E = 6
- B = 3
- A = 1

`(A+B)*C = 20`
- C = 5

Looking for `A*B*C*E*H`
`1 * 3 * 5 * 6 * 9` = **810**