structure Costed (α : Type) where
  cost : Nat
  value : α
  deriving Repr, BEq

instance : Monad Costed where
  pure x := sorry
  bind a f := sorry

def spend (n : Nat) : Costed Unit :=
  sorry

def position (target : Nat) (xs : List Nat) : Costed (Option Nat) :=
  sorry
