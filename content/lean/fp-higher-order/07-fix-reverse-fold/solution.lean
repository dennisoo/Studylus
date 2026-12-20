def myReverse (xs : List Nat) : List Nat :=
  xs.foldl (fun acc x => x :: acc) []
