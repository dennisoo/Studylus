This `isPresent(value)` helper wrongly rejects `0`, `""`, and `false`. Fix it so it returns `false` only for `null` and `undefined`, and `true` for every other value.
