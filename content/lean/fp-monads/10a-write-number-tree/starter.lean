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

inductive Tree (α : Type) where
  | leaf : Tree α
  | node : Tree α -> α -> Tree α -> Tree α
  deriving Repr, BEq

def Tree.single {α : Type} (x : α) : Tree α :=
  Tree.node Tree.leaf x Tree.leaf

def fresh : State Nat Nat :=
  sorry

def number {α : Type} (t : Tree α) : State Nat (Tree Nat) :=
  sorry

def labelId (label : String) : State (List String) Nat :=
  sorry

def numberLabels (t : Tree String) : State (List String) (Tree Nat) :=
  sorry
