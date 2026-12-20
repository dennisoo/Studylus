def coveredMiddle (marks left right : Nat) : Nat :=
  if marks == 0 then 0 else
    let a := (marks-1)/2
    let b := marks/2
    let hit (i : Nat) := decide (i < left ∨ marks-i ≤ right)
    (if hit a then 1 else 0) + (if a != b && hit b then 1 else 0)
