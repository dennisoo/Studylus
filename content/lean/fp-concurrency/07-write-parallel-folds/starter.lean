def chunks {α : Type} (size : Nat) (xs : List α) : List (List α) :=
  if size == 0 then [xs]
  else go xs.length xs
where
  go : Nat -> List α -> List (List α)
    | 0, _ => []
    | _, [] => []
    | fuel + 1, ys => ys.take size :: go fuel (ys.drop size)

inductive Tree where
  | leaf
  | node (left : Tree) (value : Nat) (right : Tree)

def mapTasks {α β : Type} (f : α -> β) (xs : List α) : List β :=
  sorry

def foldChunks {α β : Type} (size : Nat) (piece : List α -> β) (combine : β -> β -> β)
    (empty : β) (xs : List α) : β :=
  sorry

def countWhere {α : Type} (size : Nat) (test : α -> Bool) (xs : List α) : Nat :=
  sorry

def joinWords (size : Nat) (words : List String) : String :=
  sorry

def largest (depth : Nat) (t : Tree) : Nat :=
  sorry
