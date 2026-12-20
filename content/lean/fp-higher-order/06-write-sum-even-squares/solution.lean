def sumEvenSquares (xs : List Nat) : Nat :=
  xs |>.filter (fun x => x % 2 == 0) |>.map (fun x => x * x) |>.foldl (fun acc x => acc + x) 0
