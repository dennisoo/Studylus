A function `f` of the type `Nat -> Nat -> Nat -> Nat` is meant to **clamp**: `f lo hi x` forces the number `x` into the range from `lo` to `hi`. The rules are:

1. If `lo > hi`, the range is empty. Nothing is demanded then: every result is fine.
2. Otherwise the result `r` must lie in the range: `lo <= r` and `r <= hi`.
3. In addition, if `x` is already in the range (`lo <= x` and `x <= hi`), the result must be `x` itself.

Write `clampOk f lo hi x`. It gets the function `f` **and one single input** `lo`, `hi`, `x`. It answers `true` if the result `f lo hi x` is acceptable for these inputs by the rules, and `false` if a rule is broken. It looks at this one input only.

The starter contains `clamp`, a correct function, so you can try `#eval clampOk clamp 2 8 5`. The tests give your property other functions too, some correct and some wrong. It must answer `false` where a wrong function breaks a rule, and `true` where the function is fine for that input.

A hint for the Bool: "if A then B" is `!A || B`.
