def flagReceipts (events : List (String × Bool)) : List String :=
  let (receipts, _) := events.foldl (fun (s : List String × List String) e =>
    let (out, on) := s
    if on.contains e.1 == e.2 then (out, on)
    else (e.1 :: out, if e.2 then e.1 :: on else on.erase e.1)) ([], [])
  receipts.reverse
