inductive Shipping where
  | pickup
  | courier (km : Nat)
  | post (kg : Nat)
  deriving Repr, BEq

def Shipping.fee (s : Shipping) : Nat :=
  sorry
