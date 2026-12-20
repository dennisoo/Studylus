A calendar app stores the days of the week as an enumeration. The type is given:

```lean
inductive Weekday where
  | mon
  | tue
  | wed
  | thu
  | fri
  | sat
  | sun
  deriving Repr, BEq
```

Write four functions. The later ones may use the earlier ones.

1. `Weekday.number`: Monday is `1`, Tuesday `2`, and so on up to Sunday, which is `7`.
2. `Weekday.ofNumber`: the other direction. It takes a `Nat` and returns an `Option Weekday`: `some day` for `1` to `7`, and `none` for every other number. Match on the number itself, with number patterns like `| 1 =>`, and put a `_` arm last.
3. `Weekday.isWeekend`: `true` for Saturday and Sunday.
4. `Weekday.advance d n`: the day that comes `n` days after `d`. The week wraps around: 1 day after Sunday is Monday, and 7 days after any day is the same day. Compute the number of the target day, turn it back into a day with `Weekday.ofNumber`, and use `match` on the `Option`. (The result is never `none` if you compute the number correctly, but Lean still wants both arms. Return `d` in the `none` arm.)

For example, `Weekday.advance .sat 3` is `Weekday.tue`, and `Weekday.ofNumber 8` is `none`.

Hint for step 4: first move to counting from 0 (`number - 1`), add `n`, take the remainder after division by 7 (`%`), and move back to counting from 1.
