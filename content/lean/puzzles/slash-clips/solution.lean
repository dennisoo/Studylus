def slashClips (text : String) : Nat :=
  let chars := text.toList
  let endings := (chars.zip (chars.drop 1 ++ ['/'])).countP
    (fun (a, b) => a == '!' && b == '/')
  chars.count '!' - endings
