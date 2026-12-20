def wallErase (text : String) : String :=
  let reversed := text.toList.foldl (fun kept c =>
    if c == '~' then
      match kept with
      | [] => []
      | head :: rest => if head == '|' then kept else rest
    else c :: kept) []
  String.ofList reversed.reverse
