A **parser** reads the front of a text. Here a text is a list of characters. The type is in the starter:

```lean
structure Parser (α : Type) where
  run : List Char -> Option (α × List Char)
```

`p.run input` is `none` if the parser fails. If it succeeds, it is `some (result, rest)`: the result, and the characters that are left. A parser that fails has consumed nothing: the next parser starts again on the same `input`. The starter provides these helpers.

- `Parser.fail` always fails.
- `item` takes the next character (it fails on empty input).
- `sat p` takes the next character only if `p` says `true` for it, and fails otherwise.
- `char c` reads exactly the character `c`.
- `orElse p q` runs `p`. If `p` fails, it runs `q` on the **same** input as `p`.

The goal is to read lists of numbers like `[1,22,3]`. The format is: `[`, then **zero or more** numbers separated by `,`, then `]`. There are no spaces. `[]` is the empty list. A number is one or more digits, and leading zeros are allowed (`007` is `7`).

**Step 1.** Write `instance : Monad Parser` (the two `sorry`). `pure x` succeeds with `x` and consumes nothing. `bind p f` runs `p`. If `p` fails, it fails. Otherwise it runs `f` on the result of `p`, **on the characters that `p` left**.

**Step 2.** `manyN k p` runs `p` as often as it can, but **at most `k` times**, and gives the list of results. It never fails: when `p` fails, it stops, and the characters of the failed try are not consumed. Write it by recursion on `k`. This is how the loop is kept finite.

`many p` is `manyN` with the number of characters of the input as the limit. Write it with `Parser.mk (fun input => ...)`. This works because every success of a parser that consumes at least one character uses up one character, so there cannot be more successes than characters. (All the parsers the tests give to `many` consume at least one character.)

**Step 3.** `digit` reads a digit character and gives its value as a `Nat`. `Char.isDigit` tells if a character is a digit, and `c.toNat - '0'.toNat` is its value. `number` reads **one or more** digits and gives the number they write, for example `123` for the characters `1`, `2`, `3`. It fails if there is no digit.

**Step 4.** `numberList` reads one list in the format above from the front of the input, and leaves the rest. It fails on `[1,]`, `[1,2` and `[,1]`. In a `do` block, use `let _ <- char ','` to read a comma and discard the returned `Char`.

**Step 5.** `parseNumbers s` runs `numberList` on `s.toList`, the list of characters in `s`. It succeeds only if **all** the characters are used. If something is left over, the result is `none`.

For example `numberList.run "[1,22,3]rest".toList` leaves the characters of `"rest"`, but `parseNumbers "[1,22,3]rest"` is `none`.

The tests use two helper parsers, `headLen` and `pairOf`. You do not need them.
