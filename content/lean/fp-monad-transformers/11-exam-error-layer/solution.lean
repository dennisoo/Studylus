structure WithError (ε : Type) (m : Type -> Type) (α : Type) where
  run : m (Except ε α)

instance {ε : Type} {m : Type -> Type} [Monad m] : Monad (WithError ε m) where
  pure x := WithError.mk (pure (.ok x))
  bind a f := WithError.mk (do
    match (<- a.run) with
    | .error e => pure (.error e)
    | .ok x => (f x).run)

def WithError.fail {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (e : ε) : WithError ε m α :=
  WithError.mk (pure (.error e))

instance {ε : Type} {m : Type -> Type} [Monad m] : MonadLift m (WithError ε m) where
  monadLift step := WithError.mk (do
    let x <- step
    pure (.ok x))

def recover {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (step : WithError ε m α)
    (handler : ε -> WithError ε m α) : WithError ε m α :=
  WithError.mk (do
    match (<- step.run) with
    | .error e => (handler e).run
    | .ok x => pure (.ok x))

def always {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (step : WithError ε m α)
    (cleanup : m Unit) : WithError ε m α :=
  WithError.mk (do
    let result <- step.run
    cleanup
    pure result)

def failures {ε : Type} {m : Type -> Type} [Monad m] {α : Type} (check : α -> WithError ε m Unit) :
    List α -> m (List ε)
  | [] => pure []
  | item :: rest => do
    let result <- (check item).run
    let others <- failures check rest
    match result with
    | .error e => pure (e :: others)
    | .ok _ => pure others
