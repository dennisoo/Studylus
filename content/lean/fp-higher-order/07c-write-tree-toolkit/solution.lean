inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α
  deriving Repr, BEq

def Tree.fold {α β : Type} (leaf : β) (node : β -> α -> β -> β) : Tree α -> β
  | .leaf => leaf
  | .node l v r => node (l.fold leaf node) v (r.fold leaf node)

def Tree.size {α : Type} (t : Tree α) : Nat :=
  t.fold 0 (fun l _ r => l + 1 + r)

def Tree.sum (t : Tree Nat) : Nat :=
  t.fold 0 (fun l v r => l + v + r)

def Tree.depth {α : Type} (t : Tree α) : Nat :=
  t.fold 0 (fun l _ r => max l r + 1)

def Tree.toList {α : Type} (t : Tree α) : List α :=
  t.fold [] (fun l v r => l ++ v :: r)

def Tree.map {α β : Type} (f : α -> β) (t : Tree α) : Tree β :=
  t.fold Tree.leaf (fun l v r => Tree.node l (f v) r)

def Tree.mirror {α : Type} (t : Tree α) : Tree α :=
  t.fold Tree.leaf (fun l v r => Tree.node r v l)

def Tree.any {α : Type} (p : α -> Bool) (t : Tree α) : Bool :=
  t.fold false (fun l v r => l || p v || r)

def Tree.largest (t : Tree Nat) : Option Nat :=
  t.fold none (fun l v r => some (max v (max (l.getD v) (r.getD v))))
