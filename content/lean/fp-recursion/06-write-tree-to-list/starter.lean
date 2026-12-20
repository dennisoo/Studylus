inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

def Tree.toList (t : Tree) : List Nat :=
  sorry
