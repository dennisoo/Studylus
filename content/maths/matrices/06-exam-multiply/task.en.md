Write `multiply(a, b)`. Both are matrices (lists of rows, at least one row and one column each, all rows of one matrix have the same length). Return the matrix product $AB$ of `a` and `b` as a new matrix: entry `[i][j]` is the dot product of row `i` of `a` with column `j` of `b`: $(AB)_{ij} = \sum_k a_{ik}\, b_{kj}$.

A product only exists if `a` has as many columns as `b` has rows. If not, raise a `ValueError`.

For example, a $2 \times 3$ matrix times a $3 \times 2$ matrix gives a $2 \times 2$ matrix. Do not change `a` or `b`.

Use plain lists, without NumPy.
