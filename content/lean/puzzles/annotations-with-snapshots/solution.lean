def noteSnapshots (text : String) (first second : Char) : List (Nat × Nat) :=
  let (_, _, stack) := text.toList.foldl (fun (a, b, living) c =>
    if c == first then (a + 1, b, living)
    else if c == second then (a, b + 1, living)
    else if c == ':' then (a, b, (a, b) :: living)
    else if c == '~' then (a, b, living.drop 1)
    else (a, b, living)) ((0, 0, []) : Nat × Nat × List (Nat × Nat))
  stack.reverse
