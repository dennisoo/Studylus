import Plausible
open Plausible

-- A triangle with sides a, b, c.
structure Triangle where
  a : Nat
  b : Nat
  c : Nat
  deriving Repr, BEq

-- Given: a random number from lo to hi, both included (it needs lo <= hi).
def between (lo hi : Nat) : Gen Nat := do
  let k <- Gen.choose Nat 0 (hi - lo) (by omega)
  return lo + k

-- Step 1
def Triangle.valid (t : Triangle) : Bool :=
  sorry

-- Step 2
def genTriangle : Gen Triangle :=
  sorry

-- Step 3
def shrinkTriangle (t : Triangle) : List Triangle :=
  sorry
