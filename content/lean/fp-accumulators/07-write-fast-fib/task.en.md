The Fibonacci numbers `0, 1, 1, 2, 3, 5, 8, ...` start with `0` and `1`, and every next number is the sum of the two before it. The version with two recursive calls is far too slow for `fib 50`. Build the fast one in three steps that use two accumulators. Counting starts at `0`: `fib 0` is `0`, `fib 1` is `1`, `fib 2` is `1`.

**Step 1.** `fibLike a b n` is the number at position `n` of the sequence that starts with the two numbers `a` and `b`, where again every next number is the sum of the two before it. So `fibLike a b 0` is `a` and `fibLike a b 1` is `b`. For example `fibLike 2 1 5` is `11`, because the sequence is `2, 1, 3, 4, 7, 11`. Let the helper carry two neighbours along and take one step for each count of `n`.

**Step 2.** `fib n` is the Fibonacci number at position `n`. Use `fibLike`.

**Step 3.** `fibList n` is the list of the first `n` Fibonacci numbers, in order: `fibList 6` is `[0, 1, 1, 2, 3, 5]` and `fibList 0` is `[]`. Carry the two neighbours and the list so far. Remember that putting an item in front turns the order around. It must stay fast for `n = 20000`.

```lean
#eval fibLike 2 1 5
#eval fib 90
#eval fibList 6
```

show `11`, `2880067194370816120` and `[0, 1, 1, 2, 3, 5]`. The numbers become very big, but `Nat` has no upper limit.
