def caseGap (text : String) : Option Nat :=
  let rec inspect (rest : List Char) (previous : Option Char) (index : Nat) : Option Nat :=
    match rest with
    | [] => none
    | ' ' :: tail =>
      let following := tail.dropWhile (· == ' ')
      match previous, following.head? with
      | some a, some b =>
        if (a.isUpper && b.isLower) || (a.isLower && b.isUpper) then some index
        else inspect tail none (index + 1)
      | _, _ => inspect tail none (index + 1)
    | c :: tail => inspect tail (some c) (index + 1)
  inspect text.toList none 0
