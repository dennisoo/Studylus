def couponCounts (rows : List (List Nat)) : List Nat :=
  rows.map fun row =>
    match row with
    | [] => 0
    | first :: rest =>
      if rest.getLastD first > first then 0
      else rest.countP (· > first)
