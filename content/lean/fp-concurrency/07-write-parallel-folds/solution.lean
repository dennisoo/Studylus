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
  let tasks := xs.map (fun x => Task.spawn (fun _ => f x))
  tasks.map (fun task => task.get)

def foldChunks {α β : Type} (size : Nat) (piece : List α -> β) (combine : β -> β -> β)
    (empty : β) (xs : List α) : β :=
  (mapTasks piece (chunks size xs)).foldl combine empty

def countWhere {α : Type} (size : Nat) (test : α -> Bool) (xs : List α) : Nat :=
  foldChunks size (fun part => (part.filter test).length) (fun a b => a + b) 0 xs

def joinWords (size : Nat) (words : List String) : String :=
  foldChunks size String.join (fun a b => a ++ b) "" words

def largest : Nat -> Tree -> Nat
  | _, .leaf => 0
  | 0, .node l v r => max v (max (largest 0 l) (largest 0 r))
  | depth + 1, .node l v r =>
    let left := Task.spawn (fun _ => largest depth l)
    let right := largest depth r
    max v (max left.get right)
