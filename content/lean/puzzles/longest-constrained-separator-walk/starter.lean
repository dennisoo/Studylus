def seamWalk (fields : List String) : Nat :=
  let rec walk (rest : List String) (previous : Option Char) (seam : Option Char)
      (length : Nat) (best : Nat) : Nat :=
    match rest with
    | [] => best
    | field :: tail =>
      let next := field.toList.head?
      let current := if previous == next && next.isSome then next else none
      let length :=
        if current.isNone then 1
        else if current == seam then 1
        else length + 1
      walk tail field.toList.getLast? current length (max best length)
  walk fields none none 0 0
