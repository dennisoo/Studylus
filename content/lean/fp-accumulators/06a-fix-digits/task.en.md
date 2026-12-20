`digits n` should give the decimal digits of the number `n` as a list, **the most significant digit first**: `digits 1234` is `[1, 2, 3, 4]`, `digits 1203` is `[1, 2, 0, 3]`, and `digits 0` is `[0]`.

It works with an accumulator: `digitsGo acc n` has the digits found so far in `acc`. The last digit of `n` is `n % 10`, and what is left of the number is `n / 10` (whole-number division).

The code below compiles, but it gives wrong results for most numbers. Fix it.
