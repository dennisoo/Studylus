def totalTravel (start : Nat) (steps : List Int) : Nat :=
  let rec walk (left : List Int) (total : Nat) : Nat :=
    match left with
    | [] => total
    | x :: xs => walk xs (total + x.natAbs)
  walk steps start
