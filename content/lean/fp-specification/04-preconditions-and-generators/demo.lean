import Plausible
open Plausible

def between (lo hi : Nat) : Gen Nat := do
  let k <- Gen.choose Nat 0 (hi - lo) (by omega)
  return lo + k

structure Window where
  start : Nat
  stop : Nat
  deriving Repr

instance : Arbitrary Window where
  arbitrary := do
    let a <- between 0 20
    let b <- between a 20
    return { start := a, stop := b }

instance : Shrinkable Window := {}

-- The generator keeps the rule start <= stop.
#eval Testable.check (forall w : Window, w.start <= w.stop)
