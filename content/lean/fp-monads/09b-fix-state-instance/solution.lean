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

def State.fresh : State Nat Nat := State.mk (fun n => (n, n + 1))

def labelPair (a b : String) : State Nat (String × String) := do
  let i <- State.fresh
  let j <- State.fresh
  pure (a ++ toString i, b ++ toString j)

def labelAll : List String -> State Nat (List String)
  | [] => pure []
  | x :: rest => do
    let i <- State.fresh
    let tail <- labelAll rest
    pure ((x ++ toString i) :: tail)

def total : List Nat -> State Nat Unit
  | [] => pure ()
  | x :: rest => do
    State.modify (fun t => t + x)
    total rest

def bump : State Nat Nat := do
  State.modify (fun n => n + 10)
  State.get
