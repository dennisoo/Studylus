def panePairs (board : List (List (Option Nat))) : List (Option Bool) := 
  let rec scan (rows : List (List (Option Nat))) : List (Option Bool) :=
    match rows with
    | [] => []
    | [_] => [none]
    | a :: b :: rest =>
      let positions := fun (line : List (Option Nat)) =>
        line.zipIdx.filterMap (fun (t,c) => t.map fun _ => c)
      let left := positions a
      let right := positions b
      let overlap := match left.head?, left.getLast?, right.head?, right.getLast? with
        | some l, some r, some x, some y => l <= y && x <= r
        | _, _, _, _ => false
      some overlap :: scan rest
  scan board
