def scaffoldRead (board : List (List Nat)) (points : List (Nat × Nat)) : List (Sum Bool Nat) := 
  points.map fun (r,c) =>
    match board[r]? with
    | none => .inl false
    | some row =>
      match row[c]? with
      | none => .inl (!row.isEmpty)
      | some v => .inr v
