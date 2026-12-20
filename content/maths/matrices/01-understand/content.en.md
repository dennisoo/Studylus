## A table of numbers

Two shops sell the same three things. Here are their prices.

```figure
{"type":"cells","alt":"A table with two rows and three columns. Shop A: apples 3, bread 2, milk 5. Shop B: apples 4, bread 1, milk 6. The entry for milk in shop B, 6, is highlighted.","caption":"Prices in two shops. The highlighted number is in row 1, column 2: milk costs 6 in shop B. Counting starts at 0.","rows":[{"label":"shop A","items":[3,2,5],"above":["apple","bread","milk"]},{"label":"shop B","items":[4,1,6],"on":[2]}]}
```

A table like this is a **matrix**. In maths you write it in round brackets:

```math
A = \begin{pmatrix} 3 & 2 & 5 \\ 4 & 1 & 6 \end{pmatrix}
```

In Python you store it as a list of rows, and each row is a list:

```python
prices = [[3, 2, 5], [4, 1, 6]]
print(len(prices), len(prices[0]))
print(prices[1][2])
```

Output:

```text
2 3
6
```

- The **shape** is rows × columns. This one has 2 rows and 3 columns, so it is a $2 \times 3$ matrix ("two by three").
- To read one entry, give the row first and the column second: `prices[row][column]`. So `prices[1][2]` is row 1, column 2.
- In maths the entry in row $i$, column $j$ is written $a_{ij}$. Maths counts from 1, Python from 0: the milk price in shop B is $a_{23} = 6$, and in Python `prices[1][2]`.
- A matrix is a rectangle: every row has the same length. A single row such as `[[1, 2, 3]]` is a $1 \times 3$ matrix, a single column such as `[[1], [2], [3]]` is a $3 \times 1$ matrix.

## Flip it: the transpose

Sometimes you want the shops as columns instead of rows. The **transpose** turns every row into a column. A $2 \times 3$ matrix becomes a $3 \times 2$ matrix. The transpose of $A$ is written $A^\mathsf{T}$:

```math
A^\mathsf{T} = \begin{pmatrix} 3 & 4 \\ 2 & 1 \\ 5 & 6 \end{pmatrix}
```

```figure
{"type":"cells","alt":"Top: a table with 2 rows and 3 columns, 3 2 5 and 4 1 6. Below it its transpose with 3 rows and 2 columns: 3 4, then 2 1, then 5 6. The first row of the top table and the first column of the lower table both hold 3, 2, 5.","caption":"Transposing turns rows into columns. Row 0 of the first table (3, 2, 5) is column 0 of the second table.","rows":[{"label":"before: 2 × 3","items":[3,2,5],"above":["col 0","col 1","col 2"],"on":[0,1,2]},{"label":"","items":[4,1,6]},{"label":"after: 3 × 2","items":[3,4],"above":["col 0","col 1"],"on":[0]},{"label":"","items":[2,1],"on":[0]},{"label":"","items":[5,6],"on":[0]}]}
```

```python
prices = [[3, 2, 5], [4, 1, 6]]
columns = len(prices[0])
transposed = []
for j in range(columns):
    transposed.append([row[j] for row in prices])
print(transposed)
```

Output:

```text
[[3, 4], [2, 1], [5, 6]]
```

Row $i$, column $j$ of the transpose is row $j$, column $i$ of the original: $(A^\mathsf{T})_{ij} = a_{ji}$, in Python `t[i][j]` is `m[j][i]`. A matrix that is equal to its own transpose, $A = A^\mathsf{T}$, is called **symmetric**. It must be square (as many rows as columns).

## Matrix times vector

You buy 2 apples, 1 bread and 3 milk. What does that cost in each shop? For one shop you multiply each price by its amount and add everything up. That is the **dot product** of the shop's row with the amounts.

```figure
{"type":"cells","alt":"Three rows of three cells. First the prices of shop B: 4, 1, 6. Below them the amounts: 2, 1, 3. Below that the products: 8, 1, 18, with the sum 27 next to them.","caption":"One row of the matrix meets the vector: multiply field by field, then add up. That is the dot product from the vectors topic.","rows":[{"label":"row of prices","items":[4,1,6],"above":["apple","bread","milk"],"on":[0,1,2]},{"label":"amounts","items":[2,1,3],"on":[0,1,2]},{"label":"multiplied","items":[8,1,18],"note":"sum: 27"}]}
```

For shop B that is $4 \cdot 2 + 1 \cdot 1 + 6 \cdot 3 = 27$. Do this for every row, and you have multiplied the matrix by the vector `[2, 1, 3]`. The result has one number per row. Work out shop A in your head first, then check it:

```python
def times_vector(m, v):
    return [sum(a * b for a, b in zip(row, v)) for row in m]


prices = [[3, 2, 5], [4, 1, 6]]
print(times_vector(prices, [2, 1, 3]))
```

Output:

```text
[23, 27]
```

The vector needs as many numbers as the matrix has columns. A matrix with $m$ rows and $n$ columns times a vector of length $n$ gives a vector of length $m$. Entry $i$ of the result is row $i$ times the vector:

```math
(Av)_i = \sum_{j=1}^{n} a_{ij}\, v_j
```

The sign $\sum$ (sigma, "sum") means: add up the term after it for every $j$ from 1 to $n$. Written out, $(Av)_i = a_{i1} v_1 + a_{i2} v_2 + \dots + a_{in} v_n$, the dot product of row $i$ with $v$.

This is the idea behind many models. Let each row be one example (one house) and each column one feature (size, rooms, age). The weights are a vector with one number per feature. Matrix times weights gives one prediction per row. A linear model does exactly this, then adds a fixed intercept.

## Matrix times matrix

To multiply two matrices, fill each entry of the result with a dot product: **row** of the first matrix with **column** of the second:

```math
(AB)_{ij} = \sum_{k=1}^{n} a_{ik}\, b_{kj}
```

```figure
{"type":"cells","alt":"Three rows of three cells. Row 0 of A: 1, 2, 3. Column 1 of B read downwards: 8, 10, 12. The products: 8, 20, 36, with the sum 64 next to them.","caption":"One entry of the result: row 0 of A meets column 1 of B. $8 + 20 + 36 = 64$.","rows":[{"label":"A, row 0","items":[1,2,3],"above":["field 0","field 1","field 2"],"on":[0,1,2]},{"label":"B, column 1","items":[8,10,12],"on":[0,1,2]},{"label":"multiplied","items":[8,20,36],"note":"sum: 64"}]}
```

```figure
{"type":"cells","alt":"The result of A times B is a table with 2 rows and 2 columns: 58 and 64 in the first row, 139 and 154 in the second. The entry 64 in row 0, column 1 is highlighted.","caption":"$A$ is $2 \\times 3$, $B$ is $3 \\times 2$, so the result is $2 \\times 2$. The highlighted entry is the one from the picture above.","rows":[{"label":"AB","items":[58,64],"above":["col 0","col 1"],"on":[1]},{"label":"","items":[139,154]}]}
```

Each entry needs a row and a column of the same length. So the number of **columns** of $A$ must equal the number of **rows** of $B$. $A$ ($m \times n$) times $B$ ($n \times p$) gives an $m \times p$ matrix.

```python
def multiply(a, b):
    columns = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, col)) for col in columns] for row in a]


a = [[1, 2, 3], [4, 5, 6]]
b = [[7, 8], [9, 10], [11, 12]]
print(multiply(a, b))

c = [[1, 2], [3, 4]]
swap = [[0, 1], [1, 0]]
print(multiply(c, swap))
print(multiply(swap, c))
print(multiply(c, [[1, 0], [0, 1]]) == c)
```

Output:

```text
[[58, 64], [139, 154]]
[[2, 1], [4, 3]]
[[3, 4], [1, 2]]
True
```

- `zip(*b)` hands out the columns of `b`, one by one.
- **The order matters.** `c` times `swap` swaps the columns of `c`, but `swap` times `c` swaps its rows. In general $AB$ and $BA$ differ, and one of them may not even exist.
- The **identity matrix** has 1 on the diagonal and 0 everywhere else. Multiplying by it changes nothing, like multiplying a number by 1: $AI = IA = A$.
- This version does not check whether the shapes fit. Mismatched shapes would silently be cut short by `zip`. Checking them is your job in the exam.

## NumPy does it in one step

With NumPy, `np.array(a) @ np.array(b)` gives the same numbers, `.T` gives the transpose, and NumPy raises a `ValueError` if the shapes do not fit. In the exercises here you write it with plain lists, so you see what `@` does.
