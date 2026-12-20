You sort items into groups while you walk through a list **once**. The order of the items inside each group must stay as in the input. The lists can be long (the tests use 300000 items), and `List.partition` and `List.filter` are not allowed: you write the walk yourself.

1. `splitBy p xs` gives a pair of lists: first all items for which `p` is `true`, then all others. In both lists the items are in the same order as in `xs`. For example `splitBy (fun x => x > 3) [5, 1, 4, 2, 6]` is `([5, 4, 6], [1, 2])`.
2. `splitAround pivot xs` sorts the numbers into three groups, as a value of the structure `Parts` from the starter: `small` has the items smaller than `pivot`, `same` the items equal to `pivot`, `large` the bigger items. Again, the order inside each group is the order in `xs`. `splitAround 3 [5, 3, 1, 3, 4]` has `small := [1]`, `same := [3, 3]` and `large := [5, 4]`.
3. `splitAlternate xs` deals the items alternately, like cards: the 1st, 3rd, 5th, ... item (counting from 1) go to the first list, the 2nd, 4th, ... item to the second list, both in their original order. This works for lists of any type. For example `splitAlternate ["a", "b", "c", "d", "e"]` is `(["a", "c", "e"], ["b", "d"])`.

Solve each with accumulators, so that the recursive call is the last thing the function does.
