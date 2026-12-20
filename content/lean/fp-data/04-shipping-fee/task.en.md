A shop offers three ways to deliver an order. The type is given:

```lean
inductive Shipping where
  | pickup
  | courier (km : Nat)
  | post (kg : Nat)
  deriving Repr, BEq
```

Write `Shipping.fee`, the fee in cents:

- `pickup` is free
- `courier` costs 5 plus 2 per kilometre
- `post` costs 3 per kilogram

For example, a courier for 10 km costs `25`, and `post` for 4 kg costs `12`. Use `match` and handle every constructor.
