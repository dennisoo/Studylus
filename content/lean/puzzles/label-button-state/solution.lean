def buttonLabel (home : String) (presses : List (Option String)) : String :=
  presses.foldl (fun text press =>
    match press with
    | none => home
    | some "" => text
    | some label => label) home
