inductive Twig where
  | empty
  | node (left right : Twig)
  deriving Repr, BEq

def hasFork : Twig -> Bool
  | .empty => false
  | .node .empty right => hasFork right
  | .node left .empty => hasFork left
  | .node (.node _ _) (.node _ _) => true
