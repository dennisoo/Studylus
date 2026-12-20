inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

def Tree.mirror : Tree -> Tree
  | .leaf => .leaf
  | .node l v r => .node r.mirror v l.mirror
