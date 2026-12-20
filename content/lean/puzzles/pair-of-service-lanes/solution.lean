def laneFinish (work rest : Nat) (jobs : List (Nat × Nat)) : Nat :=
  let (_, finish) := jobs.foldl (fun (s : Nat × Nat) (a, b) =>
    let nextA := s.1 + a
    (nextA, max nextA s.2 + b)) (0, 0)
  finish + ((finish - 1) / work) * rest
