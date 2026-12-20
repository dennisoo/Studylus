def permitParts (label : String) : Option (String × String) :=
  let chars := label.toList
  let rec scan (rest : List Char) (index : Nat) (latest : Option Nat) : Option Nat :=
    match rest with
    | a :: middle :: b :: tail =>
      let next := if a.isDigit && middle == '.' && b.isAlpha then some (index + 1) else latest
      scan (middle :: b :: tail) (index + 1) next
    | _ => latest
  (scan chars 0 none).map fun index =>
    (String.ofList (chars.take index), String.ofList (chars.drop (index + 1)))
