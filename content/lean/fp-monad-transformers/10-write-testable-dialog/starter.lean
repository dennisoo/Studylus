class Console (m : Type -> Type) where
  say : String -> m Unit
  ask : m (Option String)

structure Script where
  input : List String
  output : List String
  deriving Repr, BEq

instance : Console (StateM Script) where
  say text := sorry
  ask := sorry

instance {σ : Type} {m : Type -> Type} [Monad m] [Console m] : Console (StateT σ m) where
  say text := sorry
  ask := sorry

def askNumber {m : Type -> Type} [Monad m] [Console m] (tries : Nat) : m (Option Nat) :=
  sorry

def addRounds {m : Type -> Type} [Monad m] [Console m] [MonadStateOf Nat m] (rounds : Nat) : m Unit :=
  sorry
