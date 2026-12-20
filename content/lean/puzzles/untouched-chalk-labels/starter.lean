def unmarked (board : List (List Bool)) (stamps : List (Nat × Nat)) : List Nat := 
  board.zipIdx.map fun (row, r) =>
    row.count true - (stamps.filter fun (sr, c) =>
      sr == r && row[c]? == some true).length
