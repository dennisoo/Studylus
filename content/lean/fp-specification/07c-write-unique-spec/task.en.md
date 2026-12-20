`unique xs` is meant to remove repeated values from a list of numbers. Which occurrence stays does not matter, but these three rules must hold for the result `r`:

1. **No repeats:** no value appears twice in `r`.
2. **Nothing is lost:** every value that appears in `xs` also appears in `r`.
3. **Same order:** `r` is a **sublist** of `xs`: you get `r` by deleting some values of `xs`, without changing the order of the others. (So `r` also contains nothing new.)

For example `[3, 1, 2]` is a correct result for `[3, 1, 3, 2, 1]`, and `[3, 2, 1]` is a correct result too (it keeps the *last* occurrence of every value).

Write `uniqueOk f xs`. It gets the function `f` that is tested and **one single input** list `xs`. It answers `true` if the result `f xs` obeys all three rules for this input, and `false` otherwise.

These library functions help. For lists `xs` and `r`: `xs.count y` is how many times `y` appears in `xs`, `xs.contains y` is `true` if `y` appears in `xs`, `xs.all p` is `true` if `p` holds for every value of `xs` (also if `xs` is empty), and `r.isSublist xs` is `true` if `r` is a sublist of `xs`.

The tests try your property on correct functions and on wrong ones: a function that loses values, one that sorts, one that turns the list around, one that keeps repeats, and more. Each wrong function must be rejected for an input where it is wrong, and a correct function must never be rejected.
