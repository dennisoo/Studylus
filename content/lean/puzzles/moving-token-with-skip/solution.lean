def skipWalk (start : Int) (traps moves : List Int) : Int :=
  let (last, _) := moves.foldl (fun (s : Int × Bool) delta =>
    if s.2 then (s.1, false) else
      let arrived := s.1 + delta
      (arrived, traps.contains arrived)) (start, false)
  last
