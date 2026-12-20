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

def mapSteps {m : Type -> Type} [Monad m] {α β : Type} (f : α -> m β) (xs : List α) : m (List β) :=
  sorry

def foldSteps {m : Type -> Type} [Monad m] {α β : Type} (f : β -> α -> m β) (init : β) (xs : List α) : m β :=
  sorry

def keepSteps {m : Type -> Type} [Monad m] {α : Type} (check : α -> m Bool) (xs : List α) : m (List α) :=
  sorry

def repeatSteps {m : Type -> Type} [Monad m] {α : Type} (n : Nat) (step : m α) : m (List α) :=
  sorry
