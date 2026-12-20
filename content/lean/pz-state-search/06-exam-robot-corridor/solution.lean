inductive CorridorCmd where
  | turn
  | walk (steps : Nat)
  deriving Repr, BEq

def corridorRun (last : Nat) (blocked : List Nat) (commands : List CorridorCmd) :
    Nat × Bool × Nat :=
  let forward := fun (s : Nat × Bool × Nat) =>
    let (pos, right, misses) := s
    let allowed := if right then pos < last else pos > 0
    let dest := if right then pos + 1 else pos - 1
    if allowed && !(blocked.contains dest) then (dest, right, misses)
    else (pos, right, misses + 1)
  commands.foldl (fun (s : Nat × Bool × Nat) cmd =>
    match cmd with
    | .turn => (s.1, !s.2.1, s.2.2)
    | .walk n => Nat.repeat forward n s) (0, true, 0)
