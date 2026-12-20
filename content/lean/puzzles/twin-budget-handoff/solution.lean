def leadChanges (moves : List (Int × Int)) : List Nat :=
  let rec go (gap : Int) (leader : Option Bool) (index : Nat) : List (Int × Int) → List Nat
    | [] => []
    | (a, b) :: rest =>
      let next := gap + a - b
      if next == 0 then go next leader (index + 1) rest
      else
        let left := next > 0
        let later := go next (some left) (index + 1) rest
        if leader == some (!left) then index :: later else later
  go 0 none 0 moves
