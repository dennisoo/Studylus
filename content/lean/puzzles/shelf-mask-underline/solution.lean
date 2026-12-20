def shelfMask (mask ink : String) : Option String :=
  let rec read : List Char -> List Char -> Option (List Char)
    | [], supply => if supply.isEmpty then some [] else none
    | '?' :: '?' :: tail, supply => (read tail supply).map ('?' :: ·)
    | '?' :: tail, c :: cs => (read tail cs).map (c :: ·)
    | '?' :: _, [] => none
    | c :: tail, supply => (read tail supply).map (c :: ·)
  (read mask.toList ink.toList).map String.ofList
