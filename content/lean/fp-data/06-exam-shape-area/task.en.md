Write `Shape.area` for this type:

```lean
inductive Shape where
  | square (side : Nat)
  | rect (width height : Nat)
  | triangle (base height : Nat)
  deriving Repr, BEq
```

The area of a square is side times side, of a rectangle width times height, and of a triangle base times height divided by 2. Use whole-number division (`/` on `Nat` rounds down). For example, a triangle with base 5 and height 3 has area `7`.
