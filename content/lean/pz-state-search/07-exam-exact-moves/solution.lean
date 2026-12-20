def exactMoves (moves : List Int) (steps : Nat) (start goal : Int) : Option (List Int) :=
  let rec visit (left : Nat) (reading : Int) : Option (List Int) :=
    match left with
    | 0 => if reading == goal then some [] else none
    | n + 1 =>
      moves.findSome? (fun move =>
        (visit n (reading + move)).map (fun tail => move :: tail))
  visit steps start
