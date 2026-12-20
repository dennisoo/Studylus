def unmarked (board : List (List Bool)) (stamps : List (Nat × Nat)) : List Nat := 
  board.zipIdx.map fun (row, r) =>
    (row.zipIdx.filter fun (used, c) => used && !stamps.contains (r, c)).length
