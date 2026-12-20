A ticket shop has **settings**: the `currency` as text, the `discount` in percent, and a rule `roundUp` for rounding. All prices are whole numbers of **cents**. There is no floating point anywhere. The starter has the structure `Shop`, the type `Reader` with its `Monad` instance, and `Reader.read`, which gives the settings.

All functions below have the type `Reader Shop ...`. They **do not take the settings as an argument**. They get them with `Reader.read`, or by calling another function of the same kind. The tests run a function with `.run shop`.

**Step 1.** `discounted price` is the price after the discount. Let `cut` be `price * (100 - discount)` (with `Nat` subtraction). If `roundUp` is `false`, the result is `cut / 100`, rounded down. If `roundUp` is `true`, the result is `cut` divided by `100` and rounded **up**: `(cut + 99) / 100`.

**Step 2.** `label price` shows an amount as text: the whole part, a dot, **two** digits for the cents, a space, and the currency. For example `1205` cents in `EUR` is `"12.05 EUR"`, and `7` cents in `USD` is `"0.07 USD"`.

**Step 3.** `receiptLine name price` is `name`, a colon, a space, and then the `label` of the **discounted** price. For example `"Ticket: 9.00 EUR"`. Use the two functions above. Do not repeat their code.

**Step 4.** `total prices` is the sum of the discounted prices. Each price is discounted and rounded **on its own**, then they are added. The total of `[]` is `0`.

**Step 5.** `withDiscount percent part` runs `part` with the settings changed: the `discount` is replaced by `percent`, everything else stays. The part can be any `Reader Shop` value, for example `discounted 1000` or `receiptLine "Sale" 1000`. After the part, the changed settings are gone again: a function that calls `withDiscount` and then goes on works with the settings it had before.

**Step 6.** `twoPrices price sale` gives three numbers `(a, b, c)`. `a` is `discounted price`. `b` is `discounted price` with the discount `sale`. `c` is `discounted price` again, after the second step. Use `withDiscount` for `b`.

The tests start with four example shops (`shopA`, `shopB`, `shopC`, `shopD`). You do not need them for your solution.

For example, with a shop that has a discount of `10` and rounds down, `discounted 999` is `899` (`999 * 90 = 89910`, divided by `100` and rounded down), and with a discount of `25` and rounding up it is `750`.
