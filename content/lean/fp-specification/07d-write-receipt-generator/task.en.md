A **receipt** lists the prices of the things that were bought, and the total price:

```lean
structure Receipt where
  items : List Nat
  total : Nat
```

A receipt is **valid** when `total` is the sum of the numbers in `items`. For example `{ items := [3, 4], total := 7 }` is valid, and `{ items := [3, 4], total := 8 }` is not. A random receipt with two unrelated fields would almost always be invalid, so a test needs a generator that builds only valid ones.

**Step 1.** Write `Receipt.valid r`. It is `true` if the total of `r` is the sum of its items.

**Step 2.** Write `genReceipt : Gen Receipt`, a generator of valid receipts. In the starter, `between lo hi` is given: a random number from `lo` to `hi`, both included. Use the notation from the lesson: a `do` block, `let x <- ...` for a random value, `return` for the result. `Gen.listOf g` is a generator for lists whose values come from the generator `g`; the length depends on the size that the test runner gives.

The tests draw 60 samples from your generator (with the sizes 0 to 11) and demand:

- every sample is generated, and **all samples are valid**;
- the 60 samples contain **at least 10 different** receipts;
- **some** sample has **no items**, and **some** sample has **three or more items**.

(The tests check validity themselves, they do not use your `Receipt.valid` for that. The random values are not compared with fixed numbers.)
