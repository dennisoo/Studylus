def quietLengths (words : List String) (forbidden : List Char) (stop : String) : List Nat :=
  let rec scan : List String → List Nat
    | [] => []
    | word :: rest =>
      if word == stop then []
      else if word.toList.any forbidden.contains then scan rest
      else word.toList.length :: scan rest
  scan words
