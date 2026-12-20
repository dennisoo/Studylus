import Plausible
open Plausible

def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

-- Wrong: it treats `hi` as if it was not part of the range.
def clampOff (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x >= hi then hi - 1 else x

-- No counterexample.
#eval Testable.check (forall lo hi x : Nat, lo <= hi -> lo <= clamp lo hi x /\ clamp lo hi x <= hi)

-- A counterexample. The seed makes the run repeatable.
#eval Testable.check (forall lo hi x : Nat, lo <= hi -> lo <= clampOff lo hi x /\ clampOff lo hi x <= hi) { randomSeed := some 1 }
