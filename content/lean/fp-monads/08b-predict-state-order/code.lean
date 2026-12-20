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

def tick : State Nat Nat := do
  let n <- State.get
  State.set (n + 1)
  pure n

def tickAfter : State Nat Nat := do
  State.modify (fun n => n + 1)
  State.get

def pairUp : State Nat (Nat × Nat) := do
  let a <- tick
  let b <- tick
  pure (b, a)

def doubleThenTick : State Nat Nat := do
  State.modify (fun n => n * 2)
  tick

def tickThenDouble : State Nat Nat := do
  let n <- tick
  State.modify (fun m => m * 2)
  pure n

#eval tick.run 5
#eval tickAfter.run 5
#eval pairUp.run 5
#eval doubleThenTick.run 5
#eval tickThenDouble.run 5
