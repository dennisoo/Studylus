def chapterDial (start : Nat) (events : List (Sum Nat Bool)) : Nat × Nat :=
  let (chapter, failures, _, _) := events.foldl (fun (s : Nat × Nat × Bool × Option Nat) cmd =>
    let (page, bad, locked, draft) := s
    match cmd with
    | .inr true => (page, bad, !locked, none)
    | .inr false =>
      match draft with
      | none => (page, bad + 1, locked, none)
      | some n => (n, bad, locked, none)
    | .inl n =>
      if locked then (page, bad + 1, locked, none) else (page, bad, locked, some n))
    (start, 0, false, none)
  (chapter, failures)
