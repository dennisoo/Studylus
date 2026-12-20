-- A correct clamp, given for you to try your property on.
def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

def clampOk (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  let r := f lo hi x
  lo > hi || ((lo <= r && r <= hi) && (!(lo <= x && x <= hi) || r == x))
