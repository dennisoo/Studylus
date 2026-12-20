def myReverse (xs : List Nat) : List Nat :=
  xs.foldr (fun x acc => x :: acc) []
