The tab `Inventory.lean` (read only) holds a module with the type `Inventory`, a stock of named goods such as `"bolt"` or `"nut"`. Open it and read it. The module keeps the rule that **every name is stored at most once, and every stored count is above 0**. To protect that rule, the constructor and the field are `private`: **your file cannot use them**, and Lean reports an error if you try. You work with the public functions only:

- `Inventory.empty` is the stock without goods.
- `inv.count name` is how many pieces of `name` are in stock (`0` if none).
- `inv.total` is the number of all pieces together.
- `inv.add name k` puts `k` more pieces in. `inv.take? name k` takes `k` pieces out, and gives `none` if fewer than `k` are in stock (then nothing is taken).

An **order** is a list of lines `(name, k)`: `k` pieces of `name`. The same name may occur in several lines.

Write these functions in your file. They may only use the public functions of `Inventory`.

**Step 1.** `restock inv delivery` puts every line of the delivery into the stock, using `add`.

**Step 2.** `shortages inv order` is the list of the **names** of the lines that cannot be filled from the stock `inv` **taken alone**: the lines for which `inv.count name` is **smaller** than `k`. Each line is judged on its own against `inv`, the lines do not use each other up. The names are in the order of the lines, and a name occurs once for every line that fails.

**Step 3.** `fulfil inv order` is `some inv'` if all lines can be filled **one after another**: the stock `inv'` is what remains after the first line is taken, then the second, and so on. As soon as one line cannot be filled from what is left, the result is `none`. With a name that occurs twice, both lines must fit together. An empty order gives `some inv`.

**Step 4.** `fillable order inv` is `true` exactly when `fulfil inv order` is a `some`.

For example, with a stock of 5 bolts and 2 nuts, the order `[("bolt", 3), ("nut", 1)]` can be filled and leaves 2 bolts and 1 nut. The order `[("bolt", 3), ("bolt", 3)]` cannot (6 are needed), but `shortages` says `[]` for it, because each line alone fits.

The examples and hints use two names that are defined in the tests: `stock` is the stock with 5 bolts and 2 nuts, and `counts o` turns an `Option Inventory` into `none`, or into `some` of the triple (bolts, nuts, `total`). You do not have to define them.
