def attempt {m : Type -> Type} [Monad m] [MonadExceptOf String m] {α : Type}
    (step : m α) : m (Option α) := do
  try
    let x <- step
    pure (some x)
  catch _ =>
    pure none

def firstOf {m : Type -> Type} [Monad m] [MonadExceptOf String m] {α : Type} :
    List (m α) -> m α
  | [] => throw "nothing worked"
  | step :: rest => do
    try
      step
    catch _ =>
      firstOf rest

def countFailures {m : Type -> Type} [Monad m] [MonadExceptOf String m] :
    List (m Unit) -> m Nat
  | [] => pure 0
  | step :: rest => do
    let failed <- try (do step; pure 0) catch _ => pure 1
    let others <- countFailures rest
    pure (failed + others)

def restoring {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m]
    {α : Type} (step : m α) : m α := do
  let before <- get
  try
    step
  catch e =>
    set before
    throw e
