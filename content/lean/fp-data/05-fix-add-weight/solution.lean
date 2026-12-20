structure Parcel where
  weight : Nat
  express : Bool
  deriving Repr, BEq

def Parcel.addWeight (p : Parcel) (extra : Nat) : Parcel :=
  { p with weight := p.weight + extra }
