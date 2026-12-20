inductive CorridorCmd where
  | turn
  | walk (steps : Nat)
  deriving Repr, BEq

def corridorRun (last : Nat) (blocked : List Nat) (commands : List CorridorCmd) : Nat × Bool × Nat :=
  sorry
