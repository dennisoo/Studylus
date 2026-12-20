def trayDifferences (labels : List (Sum Nat Nat)) : List Nat :=
  let rec scan : List (Sum Nat Nat) → List Nat
    | first :: second :: rest =>
      let later := scan (second :: rest)
      match first, second with
      | .inl a, .inr b | .inr a, .inl b => (a - b) :: later
      | _, _ => later
    | _ => []
  scan labels
