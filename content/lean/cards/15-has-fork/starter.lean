inductive Twig where
  | empty
  | node (left right : Twig)
  deriving Repr, BEq

def hasFork (tree : Twig) : Bool :=
  sorry
