The tab `Tally.lean` (read only) defines the class `Tally`: a **counter for words**. Other code is written against the class: `Tally.add` counts one more word, `Tally.count` asks how often a word was seen, `Tally.total` gives the number of all words seen, and `Tally.distinct` gives the number of different words. The file also has the generic functions `Tally.addAll`, `Tally.ofWords` and `Tally.repeats`, and a first representation `ListTally`, which simply keeps every word in a list.

That representation is simple, but slow for many equal words. Your job is a **second representation**, `PairTally`, behind the same class. The user code must not notice the change. `PairTally` keeps a list of pairs `(word, count)`. The starter has the structure and an instance with the five functions to write.

The rules of the representation (its invariant):

- Every word occurs in **at most one** pair, and every count is **at least 1**.
- `Tally.empty` has no pairs.
- `Tally.add w c`: if `w` already has a pair, its count goes up by 1 and the pair **keeps its place**. If not, a new pair `(w, 1)` is put at the **end** of the list.
- `Tally.count w c` is the count of the pair of `w`, or `0` if there is none.
- `Tally.total c` is the sum of all counts. `Tally.distinct c` is the number of pairs.

For example `Tally.ofWords ["to", "be", "or", "to"]` as a `PairTally` has the pairs `[("to", 2), ("be", 1), ("or", 1)]`. In the tests, `(x : PairTally)` after a value tells Lean which instance to use. Your instance must give the same `count`, `total` and `distinct` as `ListTally` for every list of words. Helper functions are allowed; write them before the instance.

```lean
#eval (Tally.ofWords ["to", "be", "or", "to"] : PairTally).pairs
#eval Tally.count "to" (Tally.ofWords ["to", "be", "or", "to"] : PairTally)
#eval Tally.repeats (Tally.ofWords ["x", "x", "x", "y"] : PairTally)
```

show `[("to", 2), ("be", 1), ("or", 1)]`, `2` and `2`.
