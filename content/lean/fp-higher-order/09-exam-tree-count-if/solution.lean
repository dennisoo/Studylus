inductive Tree (α : Type) where
  | leaf : Tree α
  | node : Tree α -> α -> Tree α -> Tree α
  deriving Repr, BEq

def Tree.fold {α β : Type} (leaf : β) (node : β -> α -> β -> β) : Tree α -> β
  | .leaf => leaf
  | .node l v r => node (l.fold leaf node) v (r.fold leaf node)

def countIf (p : Nat -> Bool) (t : Tree Nat) : Nat :=
  t.fold 0 (fun l v r => (if p v then 1 else 0) + l + r)
