inductive Shipping where
  | pickup
  | courier (km : Nat)
  | post (kg : Nat)
  deriving Repr, BEq

def Shipping.fee (s : Shipping) : Nat :=
  match s with
  | .pickup => 0
  | .courier km => 5 + 2 * km
  | .post kg => 3 * kg
