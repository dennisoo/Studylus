inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α
  deriving Repr, BEq

-- Step 1
def Tree.onto {α : Type} (t : Tree α) (rest : List α) : List α :=
  sorry

-- Step 2
def Tree.toList {α : Type} (t : Tree α) : List α :=
  sorry

-- Step 3
def Tree.revOnto {α : Type} (t : Tree α) (rest : List α) : List α :=
  sorry

-- Step 4
def Tree.toListDesc {α : Type} (t : Tree α) : List α :=
  sorry
