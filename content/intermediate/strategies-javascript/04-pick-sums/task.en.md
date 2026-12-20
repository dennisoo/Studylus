Write `pickSums(numbers, target)`. It returns an array of **all** selections of `numbers` that add up to `target`. You can use each number in `numbers` at most once, and a selection keeps the order of `numbers`.

The order of the results matters: for each number, first try to **take** it, then to **leave** it. So selections with the first number come before those without it.

For `[3, 4, 2, 1]` and the target 5, the result is `[[3, 2], [4, 1]]`. If a number appears twice in `numbers`, both count as different numbers. For the target 0, the empty selection is the only result.

All numbers are whole numbers greater than 0. Leave `numbers` unchanged.
