def myReverse (xs : List Nat) : List Nat :=
  match xs with
  | [] => []
  | x :: rest => myReverse rest ++ [x]
