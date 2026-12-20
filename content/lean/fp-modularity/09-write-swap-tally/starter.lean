import Tally

structure PairTally where
  pairs : List (String × Nat)
  deriving Repr

instance : Tally PairTally where
  empty := sorry
  add w c := sorry
  count w c := sorry
  total c := sorry
  distinct c := sorry
