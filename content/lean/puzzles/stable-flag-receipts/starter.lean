def flagReceipts (events : List (String × Bool)) : List String :=
  let (receipts, _) := events.foldl (fun (s : List String × Option (String × Bool)) e =>
    let (out, previous) := s
    let old := match previous with
      | some (name, value) => name == e.1 && value
      | none => false
    (if old == e.2 then out else e.1 :: out, some e)) ([], none)
  receipts.reverse
