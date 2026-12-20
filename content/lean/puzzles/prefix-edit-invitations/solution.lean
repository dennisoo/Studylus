def inviteCounts (names : List String) (requests : List (String × Nat)) : List Nat :=
  let stem := (String.join (requests.map Prod.fst)).toList
  let empty := Array.replicate 81 (Array.replicate 81 0)
  let table := names.foldl (fun (t : Array (Array Nat)) word =>
    let chars := word.toList
    let shared := ((stem.zip chars).takeWhile fun pair => pair.1 == pair.2).length
    t.modify chars.length (fun row =>
      (List.range (shared+1)).foldl (fun (r : Array Nat) i => r.modify i (· + 1)) row)) empty
  let (_, counts) := requests.foldl (fun (s : Nat × List Nat) req =>
    let width := s.1 + req.1.length
    let row := table.getD req.2 #[]
    (width, row.getD width 0 :: s.2)) (0, [])
  counts.reverse
