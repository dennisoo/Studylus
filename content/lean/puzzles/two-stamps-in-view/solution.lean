def firstLabel (labels : List String) (opening closing : Char) : Option Nat :=
  let rec scan (rest : List String) (index : Nat) : Option Nat :=
    match rest with
    | [] => none
    | label :: tail =>
      let chars := label.toList
      if chars.length ≥ 2 && chars.head? == some opening && chars.getLast? == some closing then
        some index
      else scan tail (index + 1)
  scan labels 0
