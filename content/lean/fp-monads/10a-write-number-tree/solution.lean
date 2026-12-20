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

def fresh : State Nat Nat := do
  let n <- State.get
  State.set (n + 1)
  pure n

def number {α : Type} : Tree α -> State Nat (Tree Nat)
  | Tree.leaf => pure Tree.leaf
  | Tree.node l _ r => do
    let l2 <- number l
    let n <- fresh
    let r2 <- number r
    pure (Tree.node l2 n r2)

def labelId (label : String) : State (List String) Nat := do
  let seen <- State.get
  match seen.findIdx? (fun x => x == label) with
  | some i => pure i
  | none =>
    State.set (seen ++ [label])
    pure seen.length

def numberLabels : Tree String -> State (List String) (Tree Nat)
  | Tree.leaf => pure Tree.leaf
  | Tree.node l label r => do
    let l2 <- numberLabels l
    let n <- labelId label
    let r2 <- numberLabels r
    pure (Tree.node l2 n r2)
