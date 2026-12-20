def batchEcho (tickets : List Nat) : Option Nat :=
  let rec read (prev current : List Nat) : List Nat → Option Nat
    | [] => none
    | 0 :: rest => read (current ++ prev) [] rest
    | x :: rest => if prev.contains x then some x else read prev (x :: current) rest
  read [] [] tickets
