def padRawWords (words : List String) : List String :=
  let rec scan (remaining : List String) (width : Nat) : List String :=
    match remaining with
    | [] => []
    | word :: rest =>
      let chars := word.toList
      let padded := match chars.head? with
        | none => word
        | some c => String.ofList (List.replicate (width - chars.length) c ++ chars)
      padded :: scan rest padded.toList.length
  scan words 0
