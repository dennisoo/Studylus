A rota knows **shifts**. A `Shift` has a weekday `wd` (`0` for Monday up to `6` for Sunday) and a start hour `hr` (`0` up to `23`). The invariant is: **`wd` is at most 6 and `hr` is at most 23**. The constructor and the fields are `private`, and `Shift.make?` is the way to make a shift.

Shifts are ordered like in a calendar: first by weekday, and if the weekday is the same, by start hour. Two shifts with the same weekday and the same hour are **equal**, and `compare` has to say `Ordering.eq` for them.

The code compiles, but it breaks two rules:

- `Shift.make?` accepts shifts that the invariant forbids.
- The `Ord` instance of `Shift` does not follow the rules of `compare`. For example, a shift must not be bigger than itself.

Fix the code. Change as little as you can. The functions `earliest`, `countUpTo` and `sortShifts` are right as they are: they depend on `compare` and `<=`, and work once the instance is right. In the tests, `Shift.mk` is used to build values without the check, which is possible because everything is in one file.

For example `(Shift.make? 3 24).map Shift.hour` has to be `none`, and `compare` of two shifts on Tuesday at 9 has to be `Ordering.eq`.

The examples and hints use `sh d h`, which is defined in the tests: it is `Shift.mk d h`, the shift on weekday `d` at hour `h`. You do not have to define it.
