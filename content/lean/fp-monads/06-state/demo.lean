structure State (σ α : Type) where
  run : σ -> α × σ

instance {σ : Type} : Monad (State σ) where
  pure x := State.mk (fun s => (x, s))
  bind m f := State.mk (fun s =>
    let (x, s2) := m.run s
    (f x).run s2)

def State.get {σ : Type} : State σ σ := State.mk (fun s => (s, s))
def State.set {σ : Type} (s : σ) : State σ Unit := State.mk (fun _ => ((), s))

inductive Tree (α : Type) where
  | leaf : Tree α
  | node : Tree α -> α -> Tree α -> Tree α

def Tree.toList {α : Type} : Tree α -> List α
  | .leaf => []
  | .node l x r => l.toList ++ [x] ++ r.toList

def number {α : Type} : Tree α -> State Nat (Tree (Nat × α))
  | .leaf => pure .leaf
  | .node l x r => do
    let l2 <- number l
    let n <- State.get
    State.set (n + 1)
    let r2 <- number r
    pure (.node l2 (n, x) r2)

def numberRightFirst {α : Type} : Tree α -> State Nat (Tree (Nat × α))
  | .leaf => pure .leaf
  | .node l x r => do
    let r2 <- numberRightFirst r
    let n <- State.get
    State.set (n + 1)
    let l2 <- numberRightFirst l
    pure (.node l2 (n, x) r2)

def sample : Tree String :=
  .node (.node .leaf "a" .leaf) "b" (.node .leaf "c" .leaf)

#eval ((number sample).run 1).fst.toList
#eval ((numberRightFirst sample).run 1).fst.toList
