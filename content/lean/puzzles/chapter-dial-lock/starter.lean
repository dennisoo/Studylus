def chapterDial (start : Nat) (events : List (Sum Nat Bool)) : Nat × Nat :=
  let (chapter, failures, _) := events.foldl (fun (s : Nat × Nat × Option Nat) cmd =>
    let (page, bad, dial) := s
    match cmd with
    | .inr true => (page, bad, if dial.isSome then none else some page)
    | .inl n =>
      if dial.isNone then (page, bad + 1, none) else (page, bad, some n)
    | .inr false =>
      match dial with
      | none => (page, bad + 1, none)
      | some n =>
        if n == page then (page, bad + 1, some page)
        else (n, bad, some n)) (start, 0, some start)
  (chapter, failures)
