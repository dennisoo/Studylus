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
  1 <= t.a && t.a <= t.b && t.b <= t.c && t.c < t.a + t.b

-- Step 2
def genTriangle : Gen Triangle :=
  do
    let extra <- Gen.chooseNat
    let a := extra + 1
    let b <- between a (a + extra)
    let c <- between b (a + b - 1)
    return { a := a, b := b, c := c }

-- Step 3
def shrinkTriangle (t : Triangle) : List Triangle :=
  let candidates : List Triangle := [
    { a := t.a - 1, b := t.b, c := t.c },
    { a := t.a, b := t.b - 1, c := t.c },
    { a := t.a, b := t.b, c := t.c - 1 },
    { a := t.a - 1, b := t.b - 1, c := t.c },
    { a := t.a - 1, b := t.b, c := t.c - 1 },
    { a := t.a, b := t.b - 1, c := t.c - 1 },
    { a := t.a - 1, b := t.b - 1, c := t.c - 1 } ]
  candidates.filter (fun s => s.valid)
