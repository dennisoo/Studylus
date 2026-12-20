inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

def Tree.insert : Tree -> Nat -> Tree
  | .leaf, x => .node .leaf x .leaf
  | .node l v r, x =>
    if x < v then .node (l.insert x) v r
    else if v < x then .node l v (r.insert x)
    else .node l v r

def Tree.contains : Tree -> Nat -> Bool
  | .leaf, _ => false
  | .node l v r, x =>
    if x < v then l.contains x
    else if v < x then r.contains x
    else true

def Tree.toList : Tree -> List Nat
  | .leaf => []
  | .node l v r => l.toList ++ [v] ++ r.toList

def Tree.insertAll (t : Tree) : List Nat -> Tree
  | [] => t
  | x :: xs => (t.insert x).insertAll xs

def Tree.fromList (xs : List Nat) : Tree :=
  Tree.leaf.insertAll xs

def sortedUnique (xs : List Nat) : List Nat :=
  (Tree.fromList xs).toList
