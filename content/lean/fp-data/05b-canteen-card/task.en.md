A canteen card has a balance in cents and can be blocked. The structure is given:

```lean
structure Card where
  balance : Nat
  blocked : Bool
  deriving Repr, BEq
```

Write three functions. Each one builds on the one before.

1. `Card.canPay c price` is `true` when the card is not blocked **and** the balance is at least `price`. A price equal to the balance is fine.
2. `Card.pay c price` returns `some` of a new card with `price` taken from the balance, or `none` if the payment is not possible. Everything else on the card stays as it was. Use `canPay`.
3. `Card.payTwice c first second` pays `first` and then `second`. It returns `some` of the final card only if **both** payments work, one after the other. Use `match` on the result of the first `pay`: if it is `none`, the answer is `none`; if it is `some` of a new card, pay the second price with that card.

For example, with a card that has 10 cents, `Card.pay` of 4 gives `some { balance := 6, blocked := false }`. Paying 6 and then 6 does not work, because after the first payment only 4 cents are left. `Nat` subtraction stops at 0, so make sure you check before you subtract.
