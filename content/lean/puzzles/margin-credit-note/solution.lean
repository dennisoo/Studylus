def creditBreak (notes : List (Nat × Int)) (tolerance : Nat) : Option Nat :=
  let rec scan (rest : List (Nat × Int)) (label start index : Nat) (total prior : Int) :
      Option Nat :=
    match rest with
    | [] => if (total - prior).natAbs > tolerance then some start else none
    | (nextLabel, credit) :: tail =>
      if nextLabel == label then scan tail label start (index + 1) (total + credit) prior
      else if (total - prior).natAbs > tolerance then some start
      else scan tail nextLabel index (index + 1) credit (prior + total)
  match notes with
  | [] => none
  | (label, credit) :: tail => scan tail label 0 1 credit 0
