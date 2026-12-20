structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

instance : Monad Logged where
  pure x := Logged.mk [] x
  bind a f :=
    let b := f a.value
    Logged.mk (a.notes ++ b.notes) b.value

structure State (σ α : Type) where
  run : σ -> α × σ

instance {σ : Type} : Monad (State σ) where
  pure x := State.mk (fun s => (x, s))
  bind m f := State.mk (fun s =>
    let (x, s2) := m.run s
    (f x).run s2)

def State.get {σ : Type} : State σ σ := State.mk (fun s => (s, s))
def State.set {σ : Type} (s : σ) : State σ Unit := State.mk (fun _ => ((), s))
def State.modify {σ : Type} (f : σ -> σ) : State σ Unit := State.mk (fun s => ((), f s))

def mapSteps {m : Type -> Type} [Monad m] {α β : Type} (f : α -> m β) : List α -> m (List β)
  | [] => pure []
  | x :: rest => do
    let y <- f x
    let ys <- mapSteps f rest
    pure (y :: ys)

def foldSteps {m : Type -> Type} [Monad m] {α β : Type} (f : β -> α -> m β) (init : β) : List α -> m β
  | [] => pure init
  | x :: rest => do
    let next <- f init x
    foldSteps f next rest

def keepSteps {m : Type -> Type} [Monad m] {α : Type} (check : α -> m Bool) : List α -> m (List α)
  | [] => pure []
  | x :: rest => do
    let ok <- check x
    let kept <- keepSteps check rest
    pure (if ok then x :: kept else kept)

def repeatSteps {m : Type -> Type} [Monad m] {α : Type} : Nat -> m α -> m (List α)
  | 0, _ => pure []
  | n + 1, step => do
    let x <- step
    let xs <- repeatSteps n step
    pure (x :: xs)
