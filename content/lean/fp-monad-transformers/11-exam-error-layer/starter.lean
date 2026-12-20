structure WithError (ε : Type) (m : Type -> Type) (α : Type) where
  run : m (Except ε α)

instance {ε : Type} {m : Type -> Type} [Monad m] : Monad (WithError ε m) where
  pure x := sorry
  bind a f := sorry

def WithError.fail {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (e : ε) : WithError ε m α :=
  sorry

instance {ε : Type} {m : Type -> Type} [Monad m] : MonadLift m (WithError ε m) where
  monadLift step := sorry

def recover {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (step : WithError ε m α)
    (handler : ε -> WithError ε m α) : WithError ε m α :=
  sorry

def always {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (step : WithError ε m α)
    (cleanup : m Unit) : WithError ε m α :=
  sorry

def failures {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (check : α -> WithError ε m Unit)
    (items : List α) : m (List ε) :=
  sorry
