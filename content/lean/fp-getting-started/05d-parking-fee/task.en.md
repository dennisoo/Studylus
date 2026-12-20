A car park charges by the hour. Build the price in four small functions, each using the one before it. The starter already has all four headers. Fill them in one after the other and run after each step.

1. `billableHours minutes` is the number of hours that are paid. Every started hour counts: `60` minutes are `1` hour, `61` minutes are `2` hours, `0` minutes are `0` hours.
2. `baseFee hours` is the price for that many hours. The first hour costs 4, every further hour 3. Zero hours cost nothing.
3. `parkingFee minutes hasDiscount` is the price to pay. It is `baseFee` of the billable hours, but never more than 20 per day. With a discount (`hasDiscount` is `true`) the capped price is halved, rounding down.
4. `receipt minutes hasDiscount` is text like `"2 h: 7 EUR"`: the billable hours, then `h:`, then the price from step 3, then `EUR`.

```lean
#eval billableHours 61
#eval baseFee 2
#eval parkingFee 361 false
#eval receipt 61 false
```

These show `2`, `7`, `20` and `"2 h: 7 EUR"`.

Later steps call earlier ones, so a wrong step 1 spoils everything after it. Note that `0 - 1` is `0` on `Nat`.
