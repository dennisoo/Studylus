structure Run where
  count : Nat
  value : Nat
  deriving Repr, BEq

def repeatItem (n x : Nat) : List Nat :=
  sorry

def decode (runs : List Run) : List Nat :=
  sorry

def encode (xs : List Nat) : List Run :=
  sorry

def longestRun (xs : List Nat) : Nat :=
  sorry
