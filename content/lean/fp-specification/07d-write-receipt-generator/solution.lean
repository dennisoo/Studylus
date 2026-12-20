import Plausible
open Plausible

-- A receipt: the prices of the things that were bought, and the total price.
structure Receipt where
  items : List Nat
  total : Nat
  deriving Repr, BEq

-- Given: a random number from lo to hi, both included (it needs lo <= hi).
def between (lo hi : Nat) : Gen Nat := do
  let k <- Gen.choose Nat 0 (hi - lo) (by omega)
  return lo + k

-- Step 1
def Receipt.valid (r : Receipt) : Bool :=
  r.total == r.items.foldl (fun a b => a + b) 0

-- Step 2
def genReceipt : Gen Receipt :=
  do
    let items <- Gen.listOf (between 1 50)
    return { items := items, total := items.foldl (fun a b => a + b) 0 }
