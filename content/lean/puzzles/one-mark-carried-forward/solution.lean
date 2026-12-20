def forwardMarks (fields : List String) (letter : Char) : List Nat :=
  let rec scan (remaining : List String) (bonus : Bool) : List Nat :=
    match remaining with
    | [] => []
    | field :: rest =>
      let chars := field.toList
      let count := chars.count letter
      (count + if bonus && count > 0 then 1 else 0) ::
        scan rest (chars.head? == some letter && chars.getLast? == some ':')
  scan fields false
