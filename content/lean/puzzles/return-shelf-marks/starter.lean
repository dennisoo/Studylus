def shelfReturn (start : Nat) (events : List (Option Nat)) : Nat :=
  let final := events.foldl (fun (s : Nat × Option Nat) event =>
    match event with
    | some next => (next, some next)
    | none => (s.2.getD s.1, none)) (start, none)
  final.1
