inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

def Tree.toList : Tree -> List Nat
  | .leaf => []
  | .node l v r => l.toList ++ [v] ++ r.toList
