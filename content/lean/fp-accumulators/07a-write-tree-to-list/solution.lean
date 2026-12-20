inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α
  deriving Repr, BEq

-- Step 1
def Tree.onto {α : Type} (t : Tree α) (rest : List α) : List α :=
  match t with
  | .leaf => rest
  | .node l v r => l.onto (v :: r.onto rest)

-- Step 2
def Tree.toList {α : Type} (t : Tree α) : List α :=
  t.onto []

-- Step 3
def Tree.revOnto {α : Type} (t : Tree α) (rest : List α) : List α :=
  match t with
  | .leaf => rest
  | .node l v r => r.revOnto (v :: l.revOnto rest)

-- Step 4
def Tree.toListDesc {α : Type} (t : Tree α) : List α :=
  t.revOnto []
