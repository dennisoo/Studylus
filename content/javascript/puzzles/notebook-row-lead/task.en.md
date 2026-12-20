Given rows of integers, `notebookIndex(rows)` returns their zero-based row numbers in notebook order.

- A row’s lead is its first nonzero number, or zero when it has none. Sort by increasing lead.
- For equal leads, the smaller absolute value of the row sum comes first. If both keys tie, keep the original order.
- Empty rows count as rows. An empty notebook returns an empty list. There are at most 200 rows, each with at most 50 integers from −100 to 100.

The code below gives wrong results for some inputs. Find the bug and fix it.
