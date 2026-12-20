def joinDashes (parts : List String) : String :=
  let joined := parts.foldr (fun part (rest : Option String) =>
    some (match rest with
      | none => part
      | some text => part ++ "-" ++ text)) none
  joined.getD ""
