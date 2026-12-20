structure Parcel where
  weight : Nat
  express : Bool
  deriving Repr, BEq

def Parcel.cost (p : Parcel) : Nat :=
  let base := 2 * p.weight
  if p.express then base + 10 else base
