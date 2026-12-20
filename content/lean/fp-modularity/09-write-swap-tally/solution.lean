import Tally

structure PairTally where
  pairs : List (String × Nat)
  deriving Repr

def PairTally.bump (w : String) : List (String × Nat) -> List (String × Nat)
  | [] => [(w, 1)]
  | (v, n) :: rest => if v == w then (v, n + 1) :: rest else (v, n) :: PairTally.bump w rest

def PairTally.lookup (w : String) : List (String × Nat) -> Nat
  | [] => 0
  | (v, n) :: rest => if v == w then n else PairTally.lookup w rest

instance : Tally PairTally where
  empty := PairTally.mk []
  add w c := PairTally.mk (PairTally.bump w c.pairs)
  count w c := PairTally.lookup w c.pairs
  total c := c.pairs.foldl (fun acc p => acc + p.2) 0
  distinct c := c.pairs.length
