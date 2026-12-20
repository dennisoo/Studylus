def attempt {m : Type -> Type} [Monad m] [MonadExceptOf String m] {α : Type}
    (step : m α) : m (Option α) :=
  sorry

def firstOf {m : Type -> Type} [Monad m] [MonadExceptOf String m] {α : Type}
    (steps : List (m α)) : m α :=
  sorry

def countFailures {m : Type -> Type} [Monad m] [MonadExceptOf String m]
    (steps : List (m Unit)) : m Nat :=
  sorry

def restoring {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m]
    {α : Type} (step : m α) : m α :=
  sorry
