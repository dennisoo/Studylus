def clampLow (lo hi x : Nat) : Nat :=
  if x <= lo then lo + 1 else if x > hi then hi else x

def inRange (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || (lo <= f lo hi x && f lo hi x <= hi)

def keepsInside (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || !(lo <= x && x <= hi) || f lo hi x == x

#eval inRange clampLow 2 8 0
#eval inRange clampLow 5 5 5
#eval inRange clampLow 9 3 4
#eval keepsInside clampLow 2 8 2
#eval keepsInside clampLow 2 8 5
#eval keepsInside clampLow 2 8 20
