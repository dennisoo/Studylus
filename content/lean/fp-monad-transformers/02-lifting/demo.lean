structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

def WithState.get {σ : Type} {m : Type -> Type} [Monad m] : WithState σ m σ :=
  WithState.mk (fun s => pure (s, s))

def WithState.set {σ : Type} {m : Type -> Type} [Monad m] (s : σ) : WithState σ m Unit :=
  WithState.mk (fun _ => pure ((), s))

instance {σ : Type} {m : Type -> Type} [Monad m] : MonadLift m (WithState σ m) where
  monadLift step := WithState.mk (fun s => do
    let x <- step
    pure (x, s))

def positive (n : Int) : Except String Int :=
  if n > 0 then pure n else throw s!"not positive: {n}"

def deposit (n : Int) : WithState Int (Except String) Unit := do
  let amount <- positive n
  let balance <- WithState.get
  WithState.set (balance + amount)

#eval (deposit 20).run 100
#eval (deposit (-5)).run 100
