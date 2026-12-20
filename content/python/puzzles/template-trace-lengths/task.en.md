Given a string of semicolon-separated rows, `size(book)` returns the length of the last row's finished text.

- Each lowercase ASCII letter supplies itself. Each uppercase ASCII letter supplies an earlier row's entire finished text: A means the first row, B the second, and so on.
- Within a row, join pieces left to right. Ignore empty pieces. If the last letter so far equals the first letter of the next piece, keep only one copy at that join.
- A row may be empty. Empty input means one empty row. There are at most 26 rows, 100 characters each; all references are valid.

The code below gives wrong results for some inputs. Find the bug and fix it.
