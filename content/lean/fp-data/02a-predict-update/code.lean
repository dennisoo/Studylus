structure Parcel where
  weight : Nat
  express : Bool
  deriving Repr

def a : Parcel := { weight := 5, express := true }
def b : Parcel := { a with weight := a.weight + 2 }
def c : Parcel := { b with express := false }

#eval a
#eval b
#eval c
#eval a.weight + c.weight
