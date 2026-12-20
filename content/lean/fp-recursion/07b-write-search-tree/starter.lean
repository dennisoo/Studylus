inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

def Tree.insert (t : Tree) (x : Nat) : Tree :=
  sorry

def Tree.contains (t : Tree) (x : Nat) : Bool :=
  sorry

def Tree.toList (t : Tree) : List Nat :=
  sorry

def Tree.insertAll (t : Tree) (xs : List Nat) : Tree :=
  sorry

def Tree.fromList (xs : List Nat) : Tree :=
  sorry

def sortedUnique (xs : List Nat) : List Nat :=
  sorry
