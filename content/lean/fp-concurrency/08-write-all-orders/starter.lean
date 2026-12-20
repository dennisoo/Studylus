inductive Step where
  | read
  | write (k : Nat)
  deriving Repr, BEq

inductive Who where
  | a
  | b
  deriving Repr, BEq

def interleavings {α : Type} (xs ys : List α) : List (List α) :=
  sorry

def play (start : Nat) (order : List (Who × Step)) : Nat :=
  sorry

def finals (start : Nat) (xs ys : List Step) : List Nat :=
  sorry

def hasRace (start : Nat) (xs ys : List Step) : Bool :=
  sorry
