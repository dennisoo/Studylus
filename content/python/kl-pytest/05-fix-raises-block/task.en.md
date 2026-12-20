`withdraw(balance, amount)` is correct: it returns the new balance and raises a `ValueError` if there is not enough money. Taking out the whole balance is allowed and leaves `0`.

`test_withdraw()` passes, but it would also pass if `withdraw` calculated the new balance wrongly. Find out why, and fix the **test**, not the function.
