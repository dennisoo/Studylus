inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α
  deriving Repr, BEq

-- Step 1
def Tree.fold {α β : Type} (leaf : β) (node : β -> α -> β -> β) : Tree α -> β :=
  sorry

-- Step 2
def Tree.size {α : Type} (t : Tree α) : Nat :=
  sorry

def Tree.sum (t : Tree Nat) : Nat :=
  sorry

def Tree.depth {α : Type} (t : Tree α) : Nat :=
  sorry

-- Step 3
def Tree.toList {α : Type} (t : Tree α) : List α :=
  sorry

-- Step 4
def Tree.map {α β : Type} (f : α -> β) (t : Tree α) : Tree β :=
  sorry

def Tree.mirror {α : Type} (t : Tree α) : Tree α :=
  sorry

-- Step 5
def Tree.any {α : Type} (p : α -> Bool) (t : Tree α) : Bool :=
  sorry

def Tree.largest (t : Tree Nat) : Option Nat :=
  sorry
