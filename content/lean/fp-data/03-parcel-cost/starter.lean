structure Parcel where
  weight : Nat
  express : Bool
  deriving Repr, BEq

def Parcel.cost (p : Parcel) : Nat :=
  sorry
