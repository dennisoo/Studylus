-- A correct clamp, given for you to try your property on.
def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

def clampOk (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  sorry
