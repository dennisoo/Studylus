`relabel labels swaps` takes labels and one-use replacement pairs. Return one output label for each original label, in order.

- For each original label, use the earliest unused pair whose first number equals that label. Output its second number and mark the pair used, even if its numbers are equal.
- If no pair matches, output the original label. Never apply another pair to the output of the same step.
- Either list may be empty.
