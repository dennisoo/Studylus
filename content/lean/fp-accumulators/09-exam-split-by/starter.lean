structure Parts where
  small : List Nat
  same : List Nat
  large : List Nat
  deriving Repr, BEq

def splitBy (p : Nat -> Bool) (xs : List Nat) : Prod (List Nat) (List Nat) :=
  sorry

def splitAround (pivot : Nat) (xs : List Nat) : Parts :=
  sorry

def splitAlternate {α : Type} (xs : List α) : Prod (List α) (List α) :=
  sorry
