def fibGo (a b : Nat) : Nat -> Nat
  | 0 => a
  | n + 1 => fibGo b (a + b) n

def fib (n : Nat) : Nat :=
  fibGo 0 1 n

inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree

def Tree.toList : Tree -> List Nat
  | .leaf => []
  | .node l v r => l.toList ++ v :: r.toList

def Tree.onto (t : Tree) (rest : List Nat) : List Nat :=
  match t with
  | .leaf => rest
  | .node l v r => l.onto (v :: r.onto rest)

def t : Tree := .node (.node .leaf 1 .leaf) 2 (.node (.node .leaf 3 .leaf) 4 .leaf)

#eval fib 100
#eval t.toList
#eval t.onto [99]
