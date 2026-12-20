def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

def clampWrong : Nat -> Nat -> Nat -> Nat :=
  fun _ _ _ => 0

-- Property: for one input, is the result inside the range?
def inRange (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || (lo <= f lo hi x && f lo hi x <= hi)

-- Property: a number that is already inside stays as it is.
def keepsInside (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || !(lo <= x && x <= hi) || f lo hi x == x

#eval clamp 2 8 20
#eval inRange clamp 2 8 20
#eval inRange clampWrong 2 8 20
#eval keepsInside clamp 2 8 5
#eval keepsInside (fun lo _ _ => lo) 2 8 5
