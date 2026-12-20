def captionLines (width : Nat) (tokens : List String) : List String :=
  let step := fun (lines : List String) (token : String) =>
    if token == "" then lines else
      match lines with
      | [] => [token]
      | line :: older =>
        let joined := line ++ " " ++ token
        if joined.length <= width then joined :: older else token :: lines
  (tokens.foldl step []).reverse
