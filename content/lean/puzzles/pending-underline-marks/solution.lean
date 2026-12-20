def underlinePairs (text : String) : String :=
  let rec rewrite (fuel : Nat) (rest : List Char) (change : Bool) : List Char :=
    match fuel, rest with
    | _, [] | 0, _ => []
    | fuel + 1, '_' :: digit :: tail =>
      if digit.isDigit then
        (if change then digit else '_') :: digit :: rewrite fuel tail (!change)
      else '_' :: rewrite fuel (digit :: tail) change
    | fuel + 1, c :: tail => c :: rewrite fuel tail change
  String.ofList (rewrite text.toList.length text.toList true)
