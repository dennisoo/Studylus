def witnessInitials (text : String) : String :=
  let fields := text.toList.foldr (fun c chunks =>
    if c == ',' then [] :: chunks
    else match chunks with
      | head :: tail => (c :: head) :: tail
      | [] => [[c]]) [[]]
  String.ofList (fields.filterMap fun field =>
    if field.count ':' != 1 then none
    else
      let left := (field.takeWhile (· != ':')).filter Char.isAlpha
      let right := ((field.dropWhile (· != ':')).drop 1).filter Char.isAlpha
      if left.isEmpty || right.isEmpty || left.length == right.length then none
      else if left.length > right.length then left.head? else right.head?)
