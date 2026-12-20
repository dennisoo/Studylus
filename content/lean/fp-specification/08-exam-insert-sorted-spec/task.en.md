A function `f x xs` is meant to **insert** the number `x` into the list `xs`, which is **sorted** (ascending, equal values allowed). The result must be sorted again and must hold the values of `xs` and also `x`, each value as often as before. If `xs` is not sorted, nothing is promised.

The starter has `isSorted` and a correct `insertSorted`. In the properties below, `f` is the function that is tested. The tests use correct and wrong functions for it, and the property must tell them apart on the inputs given. Some library functions: `ys.isPerm zs` is `true` if the lists `ys` and `zs` have the same values, each as often (the order may differ), `xs.foldl g start` goes through `xs` from the left and combines the values with `g`.

**Step 1.** `insertOk f x xs` looks at one input. If `xs` is not sorted, the answer is `true`. Otherwise it is `true` if the result `f x xs` is sorted and has the same values as the list `x :: xs`, each as often as in `x :: xs`.

**Step 2.** `insertAllOk f xs` builds a list from the empty list by inserting the values of `xs` one after the other: first the first value of `xs`, then the second, and so on, always with `f`. In the function call `f y acc`, `y` is the value and `acc` the list built so far. It is `true` if the built list is sorted and has the same values as `xs`, each as often as in `xs`.

Example: `insertAllOk insertSorted [3, 1, 2]` builds `[3]`, then `[1, 3]`, then `[1, 2, 3]`, and is `true`.
