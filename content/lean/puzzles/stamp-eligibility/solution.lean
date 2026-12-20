def stampFields (text : String) (code : Char) : Nat :=
  let fields := text.toList.foldr (fun c chunks =>
    if c == ',' then [] :: chunks
    else match chunks with
      | [] => [[c]]
      | head :: tail => (c :: head) :: tail) [[]]
  fields.countP fun field =>
    field.count '*' == 1 &&
      (field.zip (field.drop 1)).any (fun (a, b) => a == code && b == '*')
