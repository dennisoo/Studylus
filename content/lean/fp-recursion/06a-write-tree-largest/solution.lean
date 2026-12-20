inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

def Tree.largest : Tree -> Option Nat
  | .leaf => none
  | .node l v r =>
    match l.largest, r.largest with
    | none, none => some v
    | some a, none => some (max v a)
    | none, some b => some (max v b)
    | some a, some b => some (max v (max a b))
