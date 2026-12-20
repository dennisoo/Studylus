This `sumPrices(items)` helper crashes with `TypeError` on `[]` because `.reduce()` has no initial value. Fix it so `[]` returns `0` and arrays of `{ price }` sum cleanly.
