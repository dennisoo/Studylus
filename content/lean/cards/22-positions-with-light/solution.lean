def litPositions (lights : List Bool) : List Nat :=
  let rec walk (left : List Bool) (index : Nat) (found : List Nat) : List Nat :=
    match left with
    | [] => found.reverse
    | light :: rest =>
      walk rest (index + 1) (if light then index :: found else found)
  walk lights 0 []
