`cutCost(label, target)` returns the smallest total cost of cutting a printed label into pieces.

- Each hyphen is optional: cut there or erase it. Do not cut elsewhere. Preserve every letter in order.
- Consecutive finished pieces must not be equal as strings. Each piece costs the square of the difference between its length and the target.
- A nonempty label has 1–60 nonempty lowercase ASCII letter groups separated by single hyphens, at most 120 letters in total. The target is an integer from 1 to 120.
- An empty label has no pieces and costs zero.
