structure Cents where
  amount : Nat
  deriving Repr, BEq, Ord

def twoDigits (n : Nat) : String :=
  if n < 10 then "0" ++ toString n else toString n

instance : ToString Cents where
  toString c := s!"{c.amount / 100}.{twoDigits (c.amount % 100)}"

instance : Add Cents where
  add a b := Cents.mk (a.amount + b.amount)

instance : OfNat Cents n where
  ofNat := Cents.mk n

instance : LT Cents := ltOfOrd

#eval toString ((40 : Cents) + 2)
#eval (Cents.mk 3) < (Cents.mk 5)
