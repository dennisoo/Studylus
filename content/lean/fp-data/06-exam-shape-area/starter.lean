inductive Shape where
  | square (side : Nat)
  | rect (width height : Nat)
  | triangle (base height : Nat)
  deriving Repr, BEq

def Shape.area (s : Shape) : Nat :=
  sorry
