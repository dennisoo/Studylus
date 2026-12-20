A vending machine has some credit and a stock. Customers put in coins and buy things, and many things can go wrong. The starter has the state and the stack:

```lean
structure Vending where
  credit : Nat
  stock : List (String × Nat)
  deriving Repr, BEq

abbrev Machine := StateT Vending (Except String)
```

The stock has pairs of a name and how many are left. The given function `priceOf name` is a step in `Except String`. It fails for unknown names. Lean lifts it, so you can use it directly in a `do` block of `Machine`.

**Step 1.** `insertCoin coin` adds the coin to the credit. Only `10`, `20`, `50` and `100` are coins. For another number it fails with `"no such coin: 30"` (with that number).

**Step 2.** `takeOne name` takes one item with this name out of the stock. If the stock has no such name, or `0` of them, it fails with `"sold out: tea"` (with that name). The order of the list does not change, and an item with `0` left stays in the list. Each name is in the list at most once.

**Step 3.** `buy name` gets the price. If the credit is too small, it fails with the missing amount, for example `"30 missing"`. Otherwise it takes one item and makes the credit smaller by the price. The result is the price. Check the price first, then the credit, then the stock.

**Step 4.** `buyAll names` buys all of them, from the front, and gives the sum of the prices.

**Step 5.** `refund` gives the whole credit back: the result is the credit, and after it the credit is `0`.
