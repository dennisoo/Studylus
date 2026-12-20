`badHeader(lines)` returns the zero-based index of the first invalid line, or -1 if every line is valid.

- Each line contains 1 to 40 ASCII digits. Its last digit is the check digit.
- Start at the data digit immediately before it and move left. Multiply the data digits by the repeating weights 1, 2, 3 in that order. Add the products.
- The check digit must equal the last decimal digit of the sum. No data digits give a sum of zero. Leading zeros still occupy positions. An empty list is valid.

The code below gives wrong results for some inputs. Find the bug and fix it.
