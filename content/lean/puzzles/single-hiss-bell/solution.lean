def quietHisses (text : String) : Nat :=
  let words := text.toList.foldr (fun c chunks =>
    if c == ' ' then [] :: chunks
    else match chunks with
      | [] => [[c]]
      | head :: tail => (c :: head) :: tail) [[]]
  (words.map fun word =>
    if word.any Char.isUpper then 0
    else (word.zip (word.drop 1 |>.zip ((word.drop 2) ++ [' ']))).countP
      (fun (a, b, c) => "aeiou".toList.contains a && b == 's' && c != 's')).sum
