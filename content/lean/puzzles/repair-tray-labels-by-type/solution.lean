def trayDifferences (labels : List (Sum Nat Nat)) : List Nat :=
  let rec scan : List (Sum Nat Nat) → List Nat
    | first :: second :: rest =>
      let later := scan (second :: rest)
      match first, second with
      | .inl a, .inr b | .inr a, .inl b => (Int.ofNat a - Int.ofNat b).natAbs :: later
      | _, _ => later
    | _ => []
  scan labels
