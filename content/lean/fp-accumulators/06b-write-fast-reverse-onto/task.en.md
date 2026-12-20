The slow reverse of the first lesson used `++` and needed `n * (n - 1) / 2` steps. Here you build the fast one from the accumulator, in three small steps. In all three, **do not use** `++`, `List.reverse`, `List.reverseAux`, `List.foldl` or `List.range`. All functions must work for lists with a million items.

**Step 1.** `reverseOnto acc xs` reverses `xs` and puts the result **in front of** `acc`. So the accumulator is a list too, and it is where the reversed items go: `reverseOnto [9, 8] [1, 2, 3]` is `[3, 2, 1, 9, 8]`. With `acc = []` you get the plain reverse. Think of the sentence: `reverseOnto acc xs` is the reversed `xs`, followed by `acc`.

**Step 2.** `fastReverse xs` is `xs` reversed. Use `reverseOnto` with the right start value.

**Step 3.** The order of an accumulator turns around, and sometimes that is exactly what you want. `countUp n` is the list `[0, 1, 2, ..., n - 1]`: `countUp 4` is `[0, 1, 2, 3]` and `countUp 0` is `[]`. Write it with a helper that **counts down** from `n` and puts each number in front of the accumulator. Think about which number comes first.

```lean
#eval reverseOnto [9, 8] [1, 2, 3]
#eval fastReverse ["a", "b", "c"]
#eval countUp 4
```

show `[3, 2, 1, 9, 8]`, `["c", "b", "a"]` and `[0, 1, 2, 3]`.
