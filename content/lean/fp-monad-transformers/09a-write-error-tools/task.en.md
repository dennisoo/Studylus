Write four small tools that work in **every** stack that has the abilities they ask for. None of them knows its stack. The tests run them in two stacks: `StateT Nat (Except String)`, which forgets the state at an error, and `ExceptT String (StateM Nat)`, which keeps it.

**Step 1.** `attempt step` runs `step` and never fails: the result is `some x` if `step` gives `x`, and `none` if it throws.

**Step 2.** `firstOf steps` runs the steps from the front until one works, and gives its result. The later steps are not run. If all of them fail, or if the list is empty, it throws `"nothing worked"`.

**Step 3.** `countFailures steps` runs **all** steps, from the front, and gives the number of those that failed.

**Step 4.** `restoring step` runs `step`. If it throws, the state is set back to what it was **before** the step, and then the **same** error is thrown again. In both stacks, `attempt (restoring step)` leaves the state unchanged if `step` fails.

For example, `restoring` makes a difference in `ExceptT String (StateM Nat)`: a step that adds `5` and then fails leaves the state as it was.

Use `try ... catch` and `throw`. If you write several lines inside `try` or `catch`, put each on its own line. And remember: `return` inside a `try` block ends the whole function. Use `pure` if you want to go on.
