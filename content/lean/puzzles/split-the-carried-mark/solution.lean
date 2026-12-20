def carryMarks (marks : List (Option (Nat × Nat))) : List Nat :=
  let rec scan (rest : List (Option (Nat × Nat))) (last : Option Nat) : List Nat :=
    match rest with
    | [] => []
    | none :: tail => scan tail none
    | some (left, right) :: tail =>
      let emit := match last with
        | some prior => if left > prior then left else right
        | none => right
      emit :: scan tail (some emit)
  scan marks none
