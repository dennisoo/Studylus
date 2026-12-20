`shelf(rows)` returns the greatest width of a level shelf. The board has at most 100 equal-length rows of at most 100 digits.

- Pick two adjacent rows and the same nonempty stretch of columns in both. Start the two totals at zero and add the digits from left to right.
- The lower total must be strictly higher after each column except the last. At the last column the totals must be equal. A single column with equal digits qualifies.
- Return zero if nothing qualifies, including when there are fewer than two rows or no columns.

The code below gives wrong results for some inputs. Find the bug and fix it.
